// Copiado para cada projeto: valida a entrega sem importar código no processo HTTP.
import {readFile} from 'node:fs/promises';
import {createServer} from 'node:http';
import {Worker} from 'node:worker_threads';
import {runNode} from './node.mjs';
import {runDOM} from './dom.mjs';
import {summarize} from './evaluator.js';
import {packFiles} from './submissions.js';
const root=new URL('../',import.meta.url),task=JSON.parse(await readFile(new URL('task.json',root),'utf8'));
const files={};for(const name of Object.keys(task.files||{'main.mjs':''}))files[name]=await readFile(new URL(name,root),'utf8');
const code=task.files?packFiles(files):files['main.mjs'];
const server=createServer(async(req,res)=>{if(req.url!=='/dom-sandbox.html'){res.writeHead(404).end();return;}res.setHeader('Content-Security-Policy',"default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' blob:; style-src 'unsafe-inline'; connect-src 'none'; worker-src 'none'; frame-src 'none'; form-action 'none'; base-uri 'none'; sandbox allow-scripts");res.setHeader('Content-Type','text/html; charset=utf-8');res.end('<!doctype html><html><head><meta charset="utf-8"></head><body></body></html>');});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const outputs=[];
try{
  const origin=`http://127.0.0.1:${server.address().port}`;
  for(const test of task.cases){
    const engine=test.engine||task.runtime;
    let output;
    if(engine==='dom')[output]=await runDOM(code,task,[test],origin);
    else if(engine)[output]=await runNode(code,task,[test]);
    else output=await new Promise(resolve=>{const worker=new Worker(new URL('./project-worker.mjs',import.meta.url),{workerData:{code,entry:task.entry,test},resourceLimits:{maxOldGenerationSizeMb:64}});const timer=setTimeout(()=>{worker.terminate();resolve({status:'timeout',message:'Tempo limite.'});},1500);worker.once('message',out=>{clearTimeout(timer);worker.terminate();resolve(out);});worker.once('error',e=>{clearTimeout(timer);resolve({status:'runtime',message:e.message});});});
    outputs.push(output);
  }
  const result=summarize(task.cases,outputs);
  for(const r of result.results)console.log((r.status==='passed'?'✓':'✗')+' '+r.label+(r.status==='passed'?'':' · '+r.status+' '+(r.message||JSON.stringify({esperado:r.expected,obtido:r.actual}))));
  console.log(`${result.passed}/${result.total} critérios passaram.`);if(result.status!=='passed')process.exitCode=1;
}finally{await new Promise(r=>server.close(r));}
