import {spawn} from 'node:child_process';
import {existsSync} from 'node:fs';
import {mkdir,writeFile,readFile} from 'node:fs/promises';
import path from 'node:path';
import assert from 'node:assert/strict';
import {createServer} from '../server.mjs';
import {lessons as js} from '../public/content/all-javascript.js';
import {lessons as sql} from '../public/content/sql.js';
import {lessons as javaLessons} from '../public/content/java.js';
import {lessons as securityLessons} from '../public/content/security.js';
import {catalog} from '../public/catalog.js';
for(const arg of process.argv.slice(2)){if(arg.startsWith('--module='))process.env.QA_MODULE=arg.slice(9);if(arg.startsWith('--course='))process.env.QA_COURSE=arg.slice(9);}

// QA sem pacotes: Chrome DevTools Protocol e WebSocket nativo do Node 24.
// O perfil de teste é novo e nunca toca no perfil habitual do utilizador.
const executable=process.env.BROWSER_EXE||[
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/usr/bin/chromium','/usr/bin/google-chrome'
].find(existsSync);
if(!executable)throw Error('Define BROWSER_EXE com o caminho para Chrome ou Edge.');
const artifacts=path.resolve('.local/qa');
const profile=path.resolve(process.env.QA_PROFILE||'.local/browser-'+Date.now());
if(!profile.startsWith(path.resolve('.local')+path.sep)||!/^browser-\d+$/.test(path.basename(profile)))throw Error('O perfil de QA deve pertencer a .local/browser-<data>.');
await mkdir(profile,{recursive:true});await mkdir(artifacts,{recursive:true});
const server=createServer();await new Promise(resolve=>server.listen(Number(process.env.QA_PORT||0),'127.0.0.1',resolve));
const origin=`http://127.0.0.1:${server.address().port}`;
const checks=[],errors=[],requests=[];
let browser,socket,client;
let browserEndpoint;
let loadedDocuments=new Set();
const sleep=ms=>new Promise(resolve=>setTimeout(resolve,ms));
async function until(fn,label,timeout=18000){const start=Date.now();while(Date.now()-start<timeout){try{const value=await fn();if(value)return value;}catch{}await sleep(70);}throw Error('Tempo excedido: '+label);}
async function startBrowser(){
  console.log('A iniciar navegador de teste…');
  browser=spawn(executable,['--headless=new','--disable-gpu','--no-first-run','--no-default-browser-check','--disable-background-networking','--disable-background-mode','--disable-extensions','--disable-component-update','--disable-sync','--remote-debugging-port=0','--user-data-dir='+profile,'about:blank'],{stdio:['ignore','ignore','pipe'],windowsHide:true});
  let diagnostic='';browser.stderr.on('data',chunk=>diagnostic=(diagnostic+chunk).slice(-4000));
  let exit;browser.once('exit',code=>exit=code);
  // stderr evita um bloqueio de partilha do DevToolsActivePort no Windows
  // quando o mesmo perfil é reaberto. Não depende de ficheiros de descoberta.
  const port=await until(()=>{if(exit!==undefined)throw Error('Browser terminou: '+exit);return Number(diagnostic.match(/DevTools listening on ws:\/\/127\.0\.0\.1:(\d+)\//)?.[1]);},'arranque do navegador').catch(e=>{throw Error(e.message+'; saída '+exit+'; '+diagnostic);});
  const version=await (await fetch('http://127.0.0.1:'+port+'/json/version')).json();browserEndpoint=version.webSocketDebuggerUrl;
  const targets=await until(async()=>{const r=await fetch('http://127.0.0.1:'+port+'/json/list');const t=await r.json();return t.find(t=>t.type==='page');},'alvo CDP');
  socket=new WebSocket(targets.webSocketDebuggerUrl);await new Promise((resolve,reject)=>{socket.onopen=resolve;socket.onerror=reject;});
  let sequence=0;const pending=new Map();
  loadedDocuments=new Set();
  client={send:(method,params={})=>new Promise((resolve,reject)=>{const id=++sequence;const timer=setTimeout(()=>{pending.delete(id);reject(Error('CDP sem resposta: '+method+' '+(params.expression||'').slice(0,140)));},12000);pending.set(id,{resolve:r=>{clearTimeout(timer);resolve(r);},reject:e=>{clearTimeout(timer);reject(e);}});socket.send(JSON.stringify({id,method,params}));})};
  socket.onmessage=event=>{
    const message=JSON.parse(event.data);
    if(message.id){const p=pending.get(message.id);pending.delete(message.id);if(message.error)p?.reject(Error(JSON.stringify(message.error)));else p?.resolve(message.result);}
    if(message.method==='Runtime.exceptionThrown')errors.push(message.params.exceptionDetails.text+': '+(message.params.exceptionDetails.exception?.description||''));
    if(message.method==='Page.javascriptDialogOpening')console.log('Diálogo de QA: '+message.params.type+' · '+message.params.message);
    if(message.method==='Network.requestWillBeSent')requests.push(message.params.request.url);
    if(message.method==='Page.lifecycleEvent'&&message.params.name==='load')loadedDocuments.add(message.params.loaderId);
    if(message.method==='Fetch.requestPaused'){
      const {requestId,request}=message.params;
      // Simula ausência de Internet, mantendo apenas o servidor local.
      const local=request.url.startsWith(origin+'/')||request.url.startsWith('blob:')||request.url==='about:blank';
      client.send(local?'Fetch.continueRequest':'Fetch.failRequest',local?{requestId}:{requestId,errorReason:'InternetDisconnected'}).catch(()=>{});
    }
  };
  await client.send('Runtime.enable');await client.send('Page.enable');await client.send('Page.setLifecycleEventsEnabled',{enabled:true});await client.send('Network.enable');await client.send('Fetch.enable',{patterns:[{urlPattern:'*'}]});
  await client.send('Emulation.setDeviceMetricsOverride',{width:1440,height:1000,deviceScaleFactor:1,mobile:false});
  console.log('Navegador pronto em '+origin);
}
async function evaluate(expression){const r=await client.send('Runtime.evaluate',{expression,awaitPromise:true,returnByValue:true,userGesture:true});if(r.exceptionDetails)throw Error(r.exceptionDetails.exception?.description||r.exceptionDetails.text);return r.result.value;}
async function navigate(hash=''){const navigation=await client.send('Page.navigate',{url:origin+'/'+hash});if(navigation.loaderId)await until(()=>loadedDocuments.has(navigation.loaderId),'carregamento do documento');await until(()=>evaluate(`location.href===${JSON.stringify(origin+'/'+hash)} && !!document.querySelector('.dashboard, .course-page, #editor')`),'página');}
async function lesson(id){await evaluate(`location.hash=${JSON.stringify('#lesson/'+id)}`);await until(()=>evaluate(`document.querySelector('#editor') && document.querySelector('h1').textContent===${JSON.stringify([...js,...sql,...javaLessons,...securityLessons].find(l=>l.id===id).title)}`),'aula '+id);}
async function setCode(code){await evaluate(`{ const e=document.querySelector('#editor');e.value=${JSON.stringify(code)};e.dispatchEvent(new Event('input',{bubbles:true})); }`);}
async function setSubmission(code,task){
  if(!task?.files)return setCode(code);
  const files=JSON.parse(code).files;
  for(const [name,source] of Object.entries(files)){
    await evaluate(`{const b=[...document.querySelectorAll('#file-tabs button')].find(b=>b.textContent===${JSON.stringify(name)});if(!b)throw Error('Ficheiro em falta: '+${JSON.stringify(name)});b.click();}`);
    await setCode(source);
  }
}
async function click(selector){await evaluate(`document.querySelector(${JSON.stringify(selector)}).click()`);}
async function run(code,expected='passed',mode='submit',task){
  const before=await evaluate('JSON.parse(localStorage.getItem("codigo-em-pratica:v1")).attempts.at(-1)?.at||""');
  await setSubmission(code,task);await click('#'+mode);
  const attempt=await until(()=>evaluate(`(()=>{const a=JSON.parse(localStorage.getItem('codigo-em-pratica:v1')).attempts;return a.at(-1)?.at!==${JSON.stringify(before)}?a.at(-1):null;})()`),'resultado '+expected,40000);
  assert.equal(attempt.status,expected,await evaluate('document.querySelector("#results").textContent'));
  return attempt;
}
async function screenshot(name){const shot=await client.send('Page.captureScreenshot',{format:'png',captureBeyondViewport:false});await writeFile(path.join(artifacts,name+'.png'),Buffer.from(shot.data,'base64'));}
function passed(label){checks.push(label);console.log('✓ '+label);}
async function prepareSteps(l,verify=false){
  if(!l.steps)return;
  for(const [index,step] of l.steps.entries()){
    await evaluate(`{const select=document.querySelector('#step-select');select.value=${JSON.stringify('step-'+step.id)};select.dispatchEvent(new Event('change'));}`);
    if(verify&&index===1){
      await setCode('// rascunho próprio do segundo passo\nconsole.log("A tentar");');
      await navigate('#lesson/'+l.id);
      assert.equal(await evaluate('document.querySelector("#step-select").value'),'step-'+step.id);
      assert.match(await evaluate('document.querySelector("#editor").value'),/rascunho próprio/);
      await click('#step-back');
      assert.equal(await evaluate('document.querySelector("#editor").value'),l.steps[0].task.reference);
      await click('#step-next');
      assert.match(await evaluate('document.querySelector("#editor").value'),/rascunho próprio/);
      passed('Voltar atrás e recarregar retomam o passo atual e conservam ambos os rascunhos');
    }
    if(l.id==='js-contas'&&index===0){
      await run('console.log("12");','incorrect','submit');
      assert.match(await evaluate('document.querySelector("#results").textContent'),/número.*texto.*aspas/);
      await client.send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});await click('[data-tab="reading"]');
      assert.ok(await evaluate('document.documentElement.scrollWidth<=innerWidth'));
      await screenshot('passos-leitura');
      await client.send('Emulation.setDeviceMetricsOverride',{width:1440,height:1000,deviceScaleFactor:1,mobile:false});
      passed('Número versus texto tem feedback acessível; leitura por passos cabe em 390 px');
    }
    if(verify&&index===0){
      assert.equal(await evaluate('document.querySelector("[data-activity=guided]").disabled'),true);
      assert.equal(await evaluate('document.querySelector("#show-solution").disabled'),true);
      await run(step.task.reference,'passed','run');
      assert.equal(await evaluate('document.querySelector("#step-next").disabled'),true);
      await click('#show-solution');assert.equal(await evaluate('document.querySelector("#solution-content").hidden'),false);
      await click('#solution-content button');await run(step.retry.reference,'passed','submit');
      assert.equal(await evaluate('JSON.parse(localStorage.getItem("codigo-em-pratica:v1")).passed["js-ola:step-primeira-mensagem"]'),undefined);
      await evaluate(`{const select=document.querySelector('#step-select');select.value=${JSON.stringify('step-'+step.id)};select.dispatchEvent(new Event('change'));}`);
      assert.equal(await evaluate('document.querySelector("#editor").value'),step.task.reference);
    }
    await run(step.task.reference,'passed','submit');
    assert.equal(await evaluate('document.querySelector("#step-next").disabled'),false);
  }
  if(verify)passed('Passos: solução após tentativa, treino independente e avanço só depois de Submeter');
  await click('[data-activity="guided"]');
}
async function stopBrowser(){
  if(browserEndpoint){
    await new Promise(resolve=>{
      const closing=new WebSocket(browserEndpoint);
      const timer=setTimeout(()=>{closing.close();resolve();},4000);
      closing.onopen=()=>closing.send(JSON.stringify({id:1,method:'Browser.close'}));
      closing.onclose=closing.onerror=()=>{clearTimeout(timer);resolve();};
    });
    browserEndpoint=undefined;
  }
  socket?.close();
  if(browser&&!browser.killed)await new Promise(resolve=>{if(browser.exitCode!==null)return resolve();browser.once('exit',resolve);setTimeout(()=>{browser.kill();resolve();},4000).unref();});
}
try{
  await startBrowser();await navigate();
  if(!process.env.QA_REOPEN_ONLY){
  assert.match(await evaluate('document.body.innerText'),/CONTINUAR A APRENDER/);
  assert.equal(await evaluate('document.querySelectorAll(".course-card").length'),4);
  assert.ok(await evaluate('document.documentElement.scrollWidth<=innerWidth'));
  await screenshot('inicio-desktop');passed('Início desktop: quatro percursos, continuação e progresso, sem transbordo');
  await navigate('#lesson/js-valores');
  assert.match(await evaluate('document.querySelector("main").textContent'),/ainda está fechada/);
  passed('Navegação direta não abre uma aula bloqueada');
  await lesson('js-ola');
  await prepareSteps(js.find(l=>l.id==='js-ola'),true);
  assert.ok(await evaluate('document.querySelector(".practice-panel").getBoundingClientRect().left > document.querySelector(".reading-panel").getBoundingClientRect().left'));
  await screenshot('aula-desktop');
  await run(js[0].guided.alternative,'passed','run');
  assert.equal(await evaluate('JSON.parse(localStorage.getItem("codigo-em-pratica:v1")).passed["js-ola:guided"]'),undefined);
  await run('console.log("sem aspa);','syntax');
  await run('throw new Error("falha de diagnóstico");','runtime');
  // As capacidades da Worker ficam limitadas pelo navegador e pela CSP.
  await run('console.log(parent.document.title);','runtime');
  await run('await fetch("https://example.com");','syntax'); // await no nível de função normal
  await run('function bloqueio(){return fetch("https://example.com");} bloqueio().catch(()=>{}); console.log("Olá, oficina!");');
  await setCode('while (true) {}');await click('#submit');
  assert.match(await evaluate('document.querySelector("#execution-status").textContent'),/executar/);
  const start=Date.now();await setCode('console.log("rascunho durante execução");');assert.ok(Date.now()-start<500,'Editor bloqueado');
  await click('[data-tab="code"]');
  await until(()=>evaluate('document.querySelector("#run-state").textContent.includes("Tempo limite")'),'ciclo infinito',6000);
  assert.equal(await evaluate('document.querySelector("#editor").value'),'console.log("rascunho durante execução");');
  passed('Sintaxe, execução, ciclo infinito, estado imediato e escrita durante a execução');
  await run(js[0].guided.reference);
  await run(js[0].guided.alternative);
  await client.send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
  await click('[data-tab="reading"]');await click('[data-tab="code"]');
  const draft=await evaluate('document.querySelector("#editor").value');
  await click('[data-tab="results"]');assert.equal(await evaluate('document.querySelector("#editor").value'),draft);
  await click('[data-tab="code"]');
  assert.ok(await evaluate('document.documentElement.scrollWidth<=innerWidth'));
  assert.equal(await evaluate('getComputedStyle(document.querySelector(".reading-panel")).display'),'none');
  await screenshot('aula-estreita');
  await click('#theme');assert.equal(await evaluate('document.querySelector("#editor").dataset.theme'),'light');
  passed('Ecrã de 390 px: separadores preservam código, sem transbordo, tema claro');
  await client.send('Emulation.setDeviceMetricsOverride',{width:1440,height:1000,deviceScaleFactor:1,mobile:false});
  // Testar redimensionamento por teclado, com foco visível.
  await evaluate('document.querySelector(".splitter").focus()');
  await client.send('Input.dispatchKeyEvent',{type:'keyDown',key:'ArrowRight',code:'ArrowRight',windowsVirtualKeyCode:39});
  await client.send('Input.dispatchKeyEvent',{type:'keyUp',key:'ArrowRight',code:'ArrowRight',windowsVirtualKeyCode:39});
  assert.equal(await evaluate('document.querySelector(".splitter").getAttribute("aria-valuenow")'),'52');
  assert.ok(await evaluate('document.querySelector(".reading-panel").getBoundingClientRect().width/document.querySelector(".split-panels").getBoundingClientRect().width > .51'));
  await evaluate('document.querySelector("#toggle-index").focus()');
  await client.send('Input.dispatchKeyEvent',{type:'keyDown',key:'Enter',code:'Enter',windowsVirtualKeyCode:13,text:'\r',unmodifiedText:'\r'});
  await client.send('Input.dispatchKeyEvent',{type:'keyUp',key:'Enter',code:'Enter',windowsVirtualKeyCode:13});
  assert.equal(await evaluate('document.querySelector("#toggle-index").getAttribute("aria-expanded")'),'true');
  passed('Teclado: recolher índice e redimensionar painéis');
  const selected=process.env.QA_MODULE?catalog.flatMap(c=>c.modules).find(m=>m.id===process.env.QA_MODULE).lessons:process.env.QA_COURSE?catalog.find(c=>c.id===process.env.QA_COURSE).modules.flatMap(m=>m.lessons||[]):null;
  for(const l of [...js,...sql,...javaLessons,...securityLessons].filter(l=>!selected||selected.includes(l.id))){
    if(l.id!=='js-ola')await lesson(l.id);
    if(l.id!=='js-ola')await prepareSteps(l);
    for(const a of ['guided','solo']){
      await click(`[data-activity="${a}"]`);
      if(l.id==='js-conversoes'&&a==='guided'){
        await run(l[a].mutant,'incorrect','submit');
        assert.match(await evaluate('document.querySelector("#results").textContent'),/Espaços não são quantidade/);
        await click('#hint');await click('#hint');
        assert.equal(await evaluate('document.querySelectorAll("#hints p").length'),2);
        const beforePractice=await evaluate('document.querySelector("#editor").value');
        await click('#practice-data');
        assert.equal(await evaluate('document.querySelector("#editor").value'),beforePractice);
        assert.equal(await evaluate('document.querySelector("#practice-data").getAttribute("aria-pressed")'),'true');
        await run(l[a].reference,'passed','run');
        assert.match(await evaluate('document.querySelector("#results").textContent'),/Campo zero/);
        assert.equal(await evaluate('JSON.parse(localStorage.getItem("codigo-em-pratica:v1")).passed["js-conversoes:guided"]'),undefined);
        await click('#practice-data');
        passed('Conversão: erro de vazio, dicas graduais e novos dados sem apagar código nem aprovar por Executar');
      }
      if(l.id==='js-testes-iniciais'&&a==='solo'){
        await run(l[a].mutant,'incorrect','submit');
        assert.match(await evaluate('document.querySelector("#results").textContent'),/limiteExcluido/);
        assert.match(await evaluate('document.querySelector("#results").textContent'),/campo false/);
        await run('function verificar(portes){throw new Error("sempre");}','incorrect','submit');
        passed('Testes escritos pelo aluno aceitam a correta e precisam de encontrar a regressão de fronteira');
      }
      if(l.id==='js-referencias'&&a==='guided'){
        await run(l[a].mutant,'incorrect','submit');
        assert.match(await evaluate('document.querySelector("#results").textContent'),/alterou os dados de entrada/);
        passed('Referências: o alias que altera a reserva é recusado com feedback concreto');
      }
      if(l.id==='js-valores'&&a==='guided'){
        await run(`async function totalLinha(p,q){try{await fetch(${JSON.stringify(origin+'/favicon.svg')});return -999;}catch{return p*q;}}`);
        await run('function totalLinha(p,q){try{indexedDB.open("progresso");return -999;}catch{return p*q;}}');
        await run('function totalLinha(p,q){return typeof process === "undefined" && typeof localStorage === "undefined" ? p*q : -999;}');
        passed('Sandbox impede rede mesmo local, IndexedDB, localStorage e capacidades Node');
      }
      if(l.id==='js-desconto'&&a==='solo'){
        await run(l[a].mutant,'passed','run');
        await run(l[a].mutant,'incorrect','submit');
        await run('function totalFinal(c){if(c<0)return NaN;return c>=10000?Math.round(c*.9):c;}','incorrect');
        assert.match(await evaluate('document.querySelector("#results").textContent'),/NaN/);
        passed('Desconto: erro no valor exato do limite passa os casos públicos e falha na submissão');
      }
      await run(l[a].reference,'passed','submit',l[a]);
    }
    assert.match(await evaluate('document.querySelector("#completion").textContent'),/O que falta/);
    await evaluate(`document.querySelector('input[name="answer"][value="${l.quiz.answer}"]').checked=true`);
    await click('#quiz-form button');
    assert.match(await evaluate('document.querySelector("#completion").textContent'),/Aula concluída/);
    if(l.id==='js-exame-construcao'){
      await client.send('Emulation.setDeviceMetricsOverride',{width:390,height:844,deviceScaleFactor:1,mobile:true});
      await click('[data-tab="code"]');
      assert.ok(await evaluate('document.documentElement.scrollWidth<=innerWidth'));
      assert.ok(await evaluate('document.querySelector(".editor-toolbar").getBoundingClientRect().bottom<=innerHeight+1'));
      assert.ok(await evaluate('document.querySelector("#editor").getBoundingClientRect().height>=90'));
      await screenshot('projeto-estreito');
      await client.send('Emulation.setDeviceMetricsOverride',{width:1440,height:1000,deviceScaleFactor:1,mobile:false});
      await screenshot('projeto-desktop');
      passed('Projeto de cinco ficheiros em ecrã estreito: ações visíveis e código preservado');
    }
    passed(l.id+': dois exercícios, teste curto e conclusão pela interface');
  }
  }
  if(process.env.QA_MODULE&&!process.env.QA_REOPEN_ONLY){
    const full=await evaluate('localStorage.getItem("codigo-em-pratica:v1")');
    async function importStepFixture(text,name){
      const file=path.join(artifacts,name+'.json');await writeFile(file,text);await click('#data-button');
      await evaluate('document.querySelector("#data-message").textContent=""');await client.send('DOM.enable');
      const {root}=await client.send('DOM.getDocument');const {nodeId}=await client.send('DOM.querySelector',{nodeId:root.nodeId,selector:'#import'});
      const accept=e=>{const m=JSON.parse(e.data);if(m.method==='Page.javascriptDialogOpening')client.send('Page.handleJavaScriptDialog',{accept:true}).catch(()=>{});};socket.addEventListener('message',accept);
      try{await client.send('DOM.setFileInputFiles',{nodeId,files:[file]});await until(()=>evaluate('document.querySelector("#data-message").textContent.includes("importado")'),'migração dos passos');await evaluate('document.querySelector("#data-dialog").close()');}
      finally{socket.removeEventListener('message',accept);}
    }
    const old={version:1,drafts:{'js-ola:solo':'// rascunho da edição antiga\nconsole.log("Pronto para aprender.");'},attempts:[],passed:{'js-ola:guided':true,'js-ola:solo':true},quizzes:{'js-ola':true},current:'js-ola',theme:'dark'};
    await importStepFixture(JSON.stringify(old),'steps-legacy');await navigate('#lesson/js-ola');await click('[data-activity="solo"]');
    assert.match(await evaluate('document.querySelector("#editor").value'),/edição antiga/);assert.match(await evaluate('document.querySelector("#completion").textContent'),/Aula concluída/);
    await navigate('#lesson/js-tipos');assert.match(await evaluate('document.querySelector("main").textContent'),/ainda está fechada/);
    await navigate('#lesson/js-contas');assert.equal(await evaluate('document.querySelector("#step-next").disabled'),true);
    await importStepFixture(full,'steps-restore');await navigate('#lesson/js-contas');
    passed('Importação v1 conserva aprovação e código antigos sem aprovar as aulas e passos novos');
  }
  if(!process.env.QA_REOPEN_ONLY&&!process.env.QA_MODULE){
    // Simula uma exportação anterior apenas neste perfil de QA descartável.
    const full=await evaluate('localStorage.getItem("codigo-em-pratica:v1")');
    // Importa pelos controlos reais: editar localStorage por fora seria reposto
    // pelo guardado em pagehide da aplicação ainda aberta.
    async function importQAProgress(data,name){
      const file=path.join(artifacts,name+'.json');await writeFile(file,data);
      await click('#data-button');await client.send('DOM.enable');
      await evaluate('document.querySelector("#data-message").textContent=""');
      const {root}=await client.send('DOM.getDocument');const {nodeId}=await client.send('DOM.querySelector',{nodeId:root.nodeId,selector:'#import'});
      const accept=event=>{const m=JSON.parse(event.data);if(m.method==='Page.javascriptDialogOpening')client.send('Page.handleJavaScriptDialog',{accept:true}).catch(()=>{});};
      socket.addEventListener('message',accept);
      try{await client.send('DOM.setFileInputFiles',{nodeId,files:[file]});await until(()=>evaluate('document.querySelector("#data-message").textContent.includes("importado")'),'importação de caderno QA');}
      finally{socket.removeEventListener('message',accept);}
    }
    const old=JSON.parse(full);
    for(const id of ['js-conversoes','js-testes-iniciais','js-referencias']){delete old.passed[id+':guided'];delete old.passed[id+':solo'];delete old.quizzes[id];delete old.drafts[id+':guided'];delete old.drafts[id+':solo'];}
    old.attempts=[];old.drafts['js-encomendas:solo']='// rascunho de uma edição anterior';
    await importQAProgress(JSON.stringify(old),'legacy-progress');
    await navigate('#lesson/js-encomendas');
    // Navegação recarrega a aplicação a partir do mesmo caderno.
    await click('[data-activity="solo"]');
    assert.equal(await evaluate('document.querySelector("#editor").value'),'// rascunho de uma edição anterior');
    assert.match(await evaluate('document.querySelector("#completion").textContent'),/Aula concluída/);
    // Uma aula antiga concluída reabre; nova aula em falta continua obrigatória.
    await navigate('#lesson/js-testes-iniciais');
    assert.match(await evaluate('document.querySelector("main").textContent'),/ainda está fechada/);
    await importQAProgress(full,'restore-progress');
    await navigate('#lesson/js-ciclos');
    passed('Caderno anterior conserva aprovação e rascunho acessível; novas aulas mantêm a sequência obrigatória');
  }
  const saved=await evaluate('localStorage.getItem("codigo-em-pratica:v1")');
  assert.ok(JSON.parse(saved).attempts.every(a=>Number.isInteger(a.assessmentVersion)),'Novas tentativas registam a versão da avaliação.');
  await writeFile(path.join(artifacts,'full-progress.json'),saved);
  await stopBrowser();
  await sleep(800);
  const samePort=server.address().port;
  await new Promise(resolve=>server.close(resolve));
  await new Promise(resolve=>server.listen(samePort,'127.0.0.1',resolve));
  // Reabrir o mesmo perfil, na mesma origem, depois de ambos os processos fecharem.
  await startBrowser();await navigate();
  assert.equal(await evaluate('localStorage.getItem("codigo-em-pratica:v1")'),saved);
  await lesson(process.env.QA_MODULE?'js-contas':'js-ciclos');assert.match(await evaluate('document.querySelector("#completion").textContent'),/Aula concluída/);
  const currentHash=await evaluate('location.hash');await click('.skip');assert.equal(await evaluate('location.hash'),currentHash);assert.equal(await evaluate('document.activeElement.id'),'main');
  passed('Atalho para o conteúdo mantém a aula e coloca o foco no painel principal');
  passed('Reiniciar servidor e navegador mantém rascunhos, tentativas, testes e desbloqueios');
  // Exportação pelo botão real e importação pelo input de ficheiro real.
  const expectedExport=await evaluate('localStorage.getItem("codigo-em-pratica:v1")');
  await click('#data-button');
  const downloads=path.join(artifacts,'export-'+Date.now());await mkdir(downloads,{recursive:true});
  await client.send('Browser.setDownloadBehavior',{behavior:'allow',downloadPath:downloads});
  await click('#export');
  const backup=path.join(downloads,'codigo-em-pratica-progresso.json');
  await until(()=>readFile(backup,'utf8'),'exportação');
  assert.deepEqual(JSON.parse(await readFile(backup,'utf8')),JSON.parse(expectedExport));
  await client.send('DOM.enable');const {root}=await client.send('DOM.getDocument');const {nodeId}=await client.send('DOM.querySelector',{nodeId:root.nodeId,selector:'#import'});
  let dialogCount=0;
  const dialogListener=event=>{const m=JSON.parse(event.data);if(m.method==='Page.javascriptDialogOpening'){dialogCount++;client.send('Page.handleJavaScriptDialog',{accept:true}).catch(()=>{});}};
  socket.addEventListener('message',dialogListener);
  await client.send('DOM.setFileInputFiles',{nodeId,files:[backup]});
  await until(()=>evaluate('document.querySelector("#data-message").textContent.includes("importado")'),'importação');
  passed('Exportar e importar o caderno através dos controlos da interface');
  const beforeInvalid=await evaluate('localStorage.getItem("codigo-em-pratica:v1")');
  const invalid=path.join(downloads,'invalido.json');await writeFile(invalid,'{"version":99}');
  await client.send('DOM.setFileInputFiles',{nodeId,files:[invalid]});
  await until(()=>evaluate('document.querySelector("#data-message").textContent.includes("inválido")'),'importação inválida');
  assert.equal(await evaluate('localStorage.getItem("codigo-em-pratica:v1")'),beforeInvalid);
  socket.removeEventListener('message',dialogListener);
  assert.equal(dialogCount,1,'Só a importação válida deve pedir confirmação.');
  passed('Importação inválida preserva o caderno atual');
  assert.equal(requests.filter(url=>/^https?:/.test(url)&&!url.startsWith(origin+'/')).length,0);
  assert.equal(errors.length,0,errors.join('\n'));
  passed('Fluxo completo com Internet externa bloqueada; sem exceções JavaScript não tratadas');
  const scope=process.env.QA_MODULE?{module:process.env.QA_MODULE}:process.env.QA_COURSE?{course:process.env.QA_COURSE}:{courses:'all'};
  const screenshots=['inicio-desktop.png','aula-desktop.png','aula-estreita.png','passos-leitura.png',...(!process.env.QA_MODULE?['projeto-desktop.png','projeto-estreito.png']:[])];
  const report=JSON.stringify({scope,checks,errors,screenshots},null,2);
  await writeFile(path.join(artifacts,process.env.QA_REOPEN_ONLY?'reopen-report.json':'report.json'),report);
  if(process.env.QA_MODULE)await writeFile(path.join(artifacts,'report-'+process.env.QA_MODULE+'.json'),report);
  if(process.env.QA_COURSE)await writeFile(path.join(artifacts,'report-course-'+process.env.QA_COURSE+'.json'),report);
  console.log(`\n${checks.length} verificações passaram. Evidência: ${artifacts}`);
}catch(error){
  console.error(error);
  if(client){try{await screenshot('falha');}catch{} }
  process.exitCode=1;
}finally{await stopBrowser();await new Promise(resolve=>server.close(resolve));}
