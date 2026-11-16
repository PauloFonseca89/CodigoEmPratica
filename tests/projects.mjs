import {cp,mkdir,mkdtemp,readFile,writeFile} from 'node:fs/promises';
import {spawn} from 'node:child_process';
import path from 'node:path';
import assert from 'node:assert/strict';
import {lessons} from '../public/content/advanced.js';
import {unpackFiles} from '../public/submissions.js';
import {nodeRuntime} from '../runtime/node.mjs';
const root=path.resolve('.local/project-checks');await mkdir(root,{recursive:true});
const runtime=nodeRuntime(),report=[];
function command(cwd,args){return new Promise((resolve,reject)=>{const child=spawn(process.execPath,args,{cwd,env:{...process.env,CODIGO_NODE:runtime},windowsHide:true,stdio:['ignore','pipe','pipe']});let output='';child.stdout.on('data',b=>output+=b);child.stderr.on('data',b=>output+=b);child.on('error',reject);const timer=setTimeout(()=>{child.kill();reject(Error('Projeto excedeu o tempo: '+cwd));},90000);child.on('close',code=>{clearTimeout(timer);resolve({code,output});});});}
async function start(cwd){
 const child=spawn(process.execPath,['tools/server.mjs'],{cwd,env:{...process.env,PORT:'0'},windowsHide:true,stdio:['ignore','pipe','pipe']});let output='',origin;child.stdout.on('data',b=>{output+=b;origin=output.match(/http:\/\/127\.0\.0\.1:\d+/)?.[0];});child.stderr.on('data',b=>output+=b);
 for(let i=0;i<200&&!origin;i++)await new Promise(r=>setTimeout(r,30));
 if(!origin){child.kill();throw Error('Servidor do projeto não arrancou: '+output);}
 return {origin,stop:()=>new Promise(resolve=>{child.once('exit',resolve);child.kill();})};
}
for(const lesson of lessons.filter(l=>l.project)){
 const target=await mkdtemp(path.join(root,lesson.project+'-'));
 await cp(path.resolve('projetos',lesson.project),target,{recursive:true,filter:source=>!source.split(path.sep).includes('.local')&&!source.split(path.sep).includes('node_modules')});
 const initial=await command(target,['tools/check.mjs']);assert.notEqual(initial.code,0,'O projeto inicial deve ter trabalho por fazer: '+lesson.project);
 const files=unpackFiles(lesson.solo.reference,lesson.solo);for(const [name,content] of Object.entries(files)){await mkdir(path.dirname(path.join(target,name)),{recursive:true});await writeFile(path.join(target,name),content);}
 const corrected=await command(target,['tools/check.mjs']);assert.equal(corrected.code,0,lesson.project+'\n'+corrected.output);
 const exported=await command(target,['tools/export.mjs']);assert.equal(exported.code,0,exported.output);const bundle=await readFile(path.join(target,'.local/entrega.json'),'utf8');assert.deepEqual(unpackFiles(bundle,lesson.solo),files);
 if(['tarefas','pesquisa','inventario','exame-construcao'].includes(lesson.project)){
  const app=await start(target);
  try{
   if(lesson.project==='inventario'||lesson.project==='exame-construcao'){
    const endpoint=lesson.project==='inventario'?'/produtos':'/chamados';
    const body=lesson.project==='inventario'?{nome:'Teste',quantidade:0}:{titulo:'Persistência'};
    const response=await fetch(app.origin+endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});assert.equal(response.status,201);const created=await response.json();
    await app.stop();const reopened=await start(target);try{const records=await(await fetch(reopened.origin+endpoint)).json();assert.deepEqual(records,[created]);}finally{await reopened.stop();}
   }else {const response=await fetch(app.origin);assert.equal(response.status,200);assert.match(await response.text(),/<script type="module">/);if(lesson.project==='pesquisa'){assert.deepEqual(await(await fetch(app.origin+'/api/pesquisa?q=an')).json(),['Ana','Anabela','André']);}}
  }finally{if(!['inventario','exame-construcao'].includes(lesson.project))await app.stop();}
 }
 report.push({project:lesson.project,starterFails:true,referencePasses:true,exportMatches:true});console.log('✓ '+lesson.project+': inicial falha, referência passa, entrega exportável'+(['inventario','exame-construcao'].includes(lesson.project)?', HTTP e reinício persistem dados':''));
}
await writeFile(path.join(root,'report.json'),JSON.stringify(report,null,2));console.log(report.length+' projetos independentes verificados em cópias; originais preservados.');
