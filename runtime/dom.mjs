import {spawn} from 'node:child_process';
import {existsSync} from 'node:fs';
import {mkdir,mkdtemp,rm} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {executeDOMCase} from '../public/dom-evaluator.js';
import {unpackFiles} from '../public/submissions.js';
const profiles=fileURLToPath(new URL('../.local/dom/',import.meta.url));
export const browserExecutable=()=>process.env.BROWSER_EXE||['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','/usr/bin/chromium','/usr/bin/google-chrome'].find(existsSync);
export async function runDOM(code,task,cases,origin){
  const executable=browserExecutable();if(!executable)throw Error('Instala Chrome ou Edge para a avaliação DOM, ou define BROWSER_EXE.');
  const files=unpackFiles(code,task);await mkdir(profiles,{recursive:true});const profile=await mkdtemp(path.join(profiles,'case-'));
  const child=spawn(executable,['--headless=new','--disable-gpu','--no-first-run','--no-default-browser-check','--disable-background-networking','--disable-background-mode','--disable-extensions','--disable-sync','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{stdio:['ignore','ignore','pipe'],windowsHide:true});
  let diagnostic='',socket,browserSocket,id=0;const pending=new Map();
  child.stderr.on('data',chunk=>diagnostic=(diagnostic+chunk).slice(-5000));
  const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms));
  async function connect(url){const ws=new WebSocket(url);await new Promise((resolve,reject)=>{const timer=setTimeout(()=>reject(Error('Sem ligação ao navegador de avaliação.')),5000);ws.onopen=()=>{clearTimeout(timer);resolve();};ws.onerror=()=>{clearTimeout(timer);reject(Error('Navegador indisponível.'));};});return ws;}
  const send=(method,params={})=>new Promise((resolve,reject)=>{const key=++id;const timer=setTimeout(()=>{pending.delete(key);reject(Error('Tempo limite DOM.'));},4000);pending.set(key,{resolve:r=>{clearTimeout(timer);resolve(r);},reject:e=>{clearTimeout(timer);reject(e);}});socket.send(JSON.stringify({id:key,method,params}));});
  try{
    let port;for(let i=0;i<150&&!port;i++){port=Number(diagnostic.match(/DevTools listening on ws:\/\/127\.0\.0\.1:(\d+)\//)?.[1]);if(!port)await wait(50);}
    if(!port)throw Error('O navegador de avaliação não arrancou. '+diagnostic.slice(-400));
    const version=await(await fetch('http://127.0.0.1:'+port+'/json/version')).json();browserSocket=await connect(version.webSocketDebuggerUrl);
    const targets=await(await fetch('http://127.0.0.1:'+port+'/json/list')).json();socket=await connect(targets.find(t=>t.type==='page').webSocketDebuggerUrl);
    const loaded=new Set();
    socket.onmessage=event=>{const message=JSON.parse(event.data);if(message.id){const item=pending.get(message.id);pending.delete(message.id);message.error?item?.reject(Error(message.error.message)):item?.resolve(message.result);}if(message.method==='Page.lifecycleEvent'&&message.params.name==='load')loaded.add(message.params.loaderId);if(message.method==='Fetch.requestPaused'){const {requestId,request}=message.params;send(request.url===origin+'/dom-sandbox.html'?'Fetch.continueRequest':'Fetch.failRequest',request.url===origin+'/dom-sandbox.html'?{requestId}:{requestId,errorReason:'BlockedByClient'}).catch(()=>{});}};
    await send('Page.enable');await send('Page.setLifecycleEventsEnabled',{enabled:true});await send('Fetch.enable',{patterns:[{urlPattern:'*'}]});
    const outputs=[];
    for(const test of cases){
      let evaluationStarted=0;
      try{
        await send('Emulation.setDeviceMetricsOverride',{width:test.viewport||1000,height:800,deviceScaleFactor:1,mobile:false});
        const navigation=await send('Page.navigate',{url:origin+'/dom-sandbox.html'});
        // Esperar pelo loader novo evita observar o documento anterior durante a navegação.
        if(navigation.loaderId){for(let i=0;i<200&&!loaded.has(navigation.loaderId);i++)await wait(25);if(!loaded.has(navigation.loaderId))throw Error('O documento DOM não carregou.');}
        const source=files[test.entryFile||task.entryFile||'main.mjs'];
        evaluationStarted=Date.now();
        const result=await send('Runtime.evaluate',{expression:`(${executeDOMCase.toString()})(${JSON.stringify(source)},${JSON.stringify(test.entry||task.entry)},${JSON.stringify(test)},${JSON.stringify(files)})`,awaitPromise:true,returnByValue:true,timeout:1500});
        outputs.push(result.exceptionDetails?{status:'runtime',message:result.exceptionDetails.text}:result.result.value);
      }catch(error){const expired=/limite|timed out|execution was terminated/i.test(error.message)||(/internal error/i.test(error.message)&&evaluationStarted&&Date.now()-evaluationStarted>=1400);outputs.push({status:expired?'timeout':'runtime',message:expired?'Tempo limite DOM de 1500 ms. Verifica ciclos e operações pendentes.':error.message});if(outputs.at(-1).status==='timeout'){while(outputs.length<cases.length)outputs.push(outputs.at(-1));break;}}
    }
    return outputs;
  }finally{
    if(browserSocket?.readyState===WebSocket.OPEN){browserSocket.send(JSON.stringify({id:1,method:'Browser.close'}));await Promise.race([new Promise(resolve=>browserSocket.onclose=resolve),wait(2000)]);browserSocket.close();}
    socket?.close();if(child.exitCode===null)child.kill();
    // Apenas o perfil novo, criado acima, dentro de .local/dom.
    if(path.resolve(profile).startsWith(path.resolve(profiles)+path.sep))await rm(profile,{recursive:true,force:true,maxRetries:10,retryDelay:150}).catch(()=>{});
  }
}
