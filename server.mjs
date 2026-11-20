import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { lessons as sqlLessons } from './public/content/sql.js';
import { summarize } from './public/evaluator.js';
import { grade } from './runtime/grade.mjs';
import { lessons as advancedLessons } from './public/content/advanced.js';
import { projectArchive } from './runtime/archive.mjs';
import {taskForActivity} from './public/submissions.js';
import {lessons as javaLessons} from './public/content/java.js';
import {lessons as securityLessons} from './public/content/security.js';
const executableLessons=[...advancedLessons,...javaLessons,...securityLessons];
const root=path.resolve(fileURLToPath(new URL('./public/',import.meta.url)));
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.json':'application/json; charset=utf-8'};
export function runSQL(code,cases,ordered=true){return new Promise(resolve=>{
  const worker=spawn(process.execPath,['--max-old-space-size=48','--disable-warning=ExperimentalWarning',fileURLToPath(new URL('./sql-worker.mjs',import.meta.url))],{stdio:['pipe','pipe','pipe'],windowsHide:true});
  let settled=false;
  let output='';
  const finish=outputs=>{if(settled)return;settled=true;clearTimeout(timer);worker.kill();resolve(outputs);};
  const timer=setTimeout(()=>finish(cases.map(()=>({status:'timeout',message:'Tempo limite SQL de 1500 ms. Reduz o trabalho da consulta.'}))),1500);
  worker.stdout.on('data',chunk=>{output+=chunk;if(output.length>1000000)finish(cases.map(()=>({status:'runtime',message:'O resultado excede o limite de 1 MB.'})));});
  worker.stderr.resume();
  worker.stdin.on('error',()=>{});
  worker.once('error',e=>finish(cases.map(()=>({status:'runtime',message:e.message.slice(0,600)}))));
  worker.once('close',exitCode=>{if(settled)return;try{finish(JSON.parse(output));}catch{finish(cases.map(()=>({status:'runtime',message:'O ambiente SQL terminou sem resultado ('+exitCode+').'})));}});
  worker.stdin.end(JSON.stringify({code,cases,ordered}));
});}
export function createServer(){
  let sqlRunning=0;
  return http.createServer(async(req,res)=>{
    const host=req.headers.host||'';
    if(!/^127\.0\.0\.1:\d+$/.test(host)){res.writeHead(403).end('Usa o endereço 127.0.0.1 indicado no terminal.');return;}
    res.setHeader('X-Content-Type-Options','nosniff');
    res.setHeader('Referrer-Policy','same-origin');
    res.setHeader('Cache-Control','no-store');
    const url=new URL(req.url,'http://'+host);
    if(url.pathname.startsWith('/api/projetos/')&&req.method==='GET'){
      const match=url.pathname.match(/^\/api\/projetos\/([a-z-]+)\.zip$/);
      if(!match){res.writeHead(404).end();return;}
      try{const archive=await projectArchive(match[1]);if(!archive){res.writeHead(404).end();return;}res.writeHead(200,{'Content-Type':'application/zip','Content-Disposition':`attachment; filename="codigo-${match[1]}.zip"`});res.end(archive);}catch{res.writeHead(404).end('Projeto não encontrado.');}
      return;
    }
    if(url.pathname==='/api/javascript'&&req.method==='POST'){
      if(req.headers.origin!=='http://'+host||req.headers['content-type']!=='application/json'){res.writeHead(403).end();return;}
      if(sqlRunning>=2){res.writeHead(429).end('Aguarda que termine uma das execuções.');return;}
      let body='';try{
        for await(const chunk of req){body+=chunk;if(Buffer.byteLength(body)>1000000){res.writeHead(413).end();return;}}
        const {lessonId,activity,mode,code}=JSON.parse(body);
        const lesson=executableLessons.find(l=>l.id===lessonId),task=taskForActivity(lesson,activity);
        if(!lesson||!task||!['run','submit'].includes(mode)||typeof code!=='string'||code.length>300000||!task.runtime){res.writeHead(400).end();return;}
        sqlRunning++;let result;
        try{result=await grade(code,task,mode,'http://'+host);}finally{sqlRunning--;}
        res.writeHead(200,{'Content-Type':'application/json; charset=utf-8'}).end(JSON.stringify(result));
      }catch(error){res.writeHead(400,{'Content-Type':'application/json; charset=utf-8'}).end(JSON.stringify({message:String(error.message).slice(0,1000)}));}
      return;
    }
    if(url.pathname==='/api/sql'&&req.method==='POST'){
      if(req.headers.origin!=='http://'+host||req.headers['content-type']!=='application/json'){res.writeHead(403).end();return;}
      if(sqlRunning>=2){res.writeHead(429).end('Há demasiadas consultas em curso.');return;}
      let body='';
      try{
        for await(const chunk of req){body+=chunk;if(Buffer.byteLength(body)>60000){res.writeHead(413).end();return;}}
        const {lessonId,activity,mode,code,practice=false}=JSON.parse(body);
        const lesson=sqlLessons.find(l=>l.id===lessonId);const task=lesson?.[activity];
        if(!lesson||!['guided','solo'].includes(activity)||!['run','submit'].includes(mode)||typeof code!=='string'||code.length>50000){res.writeHead(400).end();return;}
        if(typeof practice!=='boolean'){res.writeHead(400).end();return;}
        const cases=mode==='run'&&practice&&task.practiceCases?task.practiceCases:task.cases.filter(t=>mode==='submit'||!t.extra);
        sqlRunning++;
        let outputs;try{outputs=await runSQL(code,cases,task.ordered);}finally{sqlRunning--;}
        const result=summarize(cases,outputs);res.writeHead(200,{'Content-Type':'application/json; charset=utf-8'}).end(JSON.stringify(result));
      }catch{if(!res.writableEnded)res.writeHead(400).end('Pedido inválido.');}
      return;
    }
    if(req.method!=='GET'&&req.method!=='HEAD'){res.writeHead(405).end();return;}
    if(url.pathname==='/dom-sandbox.html')res.setHeader('Content-Security-Policy',"default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' blob:; style-src 'unsafe-inline'; connect-src 'none'; img-src data:; worker-src 'none'; frame-src 'none'; form-action 'none'; base-uri 'none'; sandbox allow-scripts");
    else if(url.pathname==='/sandbox.html')res.setHeader('Content-Security-Policy',"default-src 'none'; script-src 'unsafe-inline' 'unsafe-eval' blob:; worker-src blob:; connect-src 'none'; frame-ancestors 'self'; sandbox allow-scripts");
    else res.setHeader('Content-Security-Policy',"default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data:; connect-src 'self'; frame-src 'self'; worker-src 'none'; object-src 'none'; base-uri 'none'; frame-ancestors 'none'");
    try{
      let pathname=decodeURIComponent(url.pathname);if(pathname==='/')pathname='/index.html';
      const target=path.resolve(root,'.'+pathname);
      if(!target.startsWith(root+path.sep)||!mime[path.extname(target)]){res.writeHead(404).end();return;}
      const bytes=await readFile(target);res.writeHead(200,{'Content-Type':mime[path.extname(target)]});res.end(req.method==='HEAD'?undefined:bytes);
    }catch{res.writeHead(404).end('Ficheiro não encontrado.');}
  });
}
if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href){
  const port=Number(process.env.PORT||4173);const server=createServer();
  server.on('error',error=>{console.error(error.code==='EADDRINUSE'?`A porta ${port} já está ocupada. Fecha a outra instância ou define $env:PORT=4174.`:error.message);process.exitCode=1;});
  server.listen(port,'127.0.0.1',()=>console.log(`\n  Código em Prática\n  Abre http://127.0.0.1:${port}\n  Mantém este terminal aberto. Ctrl+C para terminar.\n`));
}
