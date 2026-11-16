import test from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from '../server.mjs';
import {runNode} from '../runtime/node.mjs';
import {runDOM} from '../runtime/dom.mjs';
import {packFiles,unpackFiles} from '../public/submissions.js';
import {lessonMeta} from '../public/lesson-meta.js';
import {lessons} from '../public/content/all-javascript.js';
import {projectArchive} from '../runtime/archive.mjs';
test('Node real recusa rede, escuta, processos, workers e ficheiros exteriores',async()=>{
  const probes=[
    'export async function f(){try{await fetch("https://example.com");return false;}catch{return true;}}',
    'import {createServer} from "node:net";export async function f(){return new Promise(resolve=>{const s=createServer();s.once("error",()=>resolve(true));try{s.listen(0,"127.0.0.1",()=>{s.close();resolve(false);});}catch{resolve(true);}});}',
    'import {spawnSync} from "node:child_process";export function f(){try{spawnSync(process.execPath,["--version"]);return false;}catch{return true;}}',
    'import {Worker} from "node:worker_threads";export function f(){try{new Worker("while(true){}",{eval:true});return false;}catch{return true;}}',
    'import {readFile} from "node:fs/promises";export async function f(){try{await readFile("../../../../package.json");return false;}catch{return true;}}',
    'import {writeFile} from "node:fs/promises";export async function f(){try{await writeFile("../fora-do-exercicio.txt","x");return false;}catch{return true;}}'
  ];
  for(const source of probes){const [out]=await runNode(source,{entry:'f'},[{input:[]}]);assert.ok((out.status==='ok'&&out.actual===true)||(out.status==='runtime'&&/ERR_ACCESS_DENIED/.test(out.message)),source+' '+JSON.stringify(out));}
});
test('Node repõe dados e termina ciclo infinito',async()=>{
  const task={entry:'f'};
  const code='import {readFile,writeFile} from "node:fs/promises";export async function f(){const n=JSON.parse(await readFile("data/n.json","utf8"));await writeFile("data/n.json",JSON.stringify(n+1));return n;}';
  const outputs=await runNode(code,task,[{input:[],files:{'data/n.json':'0'}},{input:[],files:{'data/n.json':'0'}}]);assert.deepEqual(outputs.map(o=>o.actual),[0,0]);
  const [out]=await runNode('export function f(){while(true){}}',task,[{input:[]}]);assert.equal(out.status,'timeout');
});
test('DOM nativo tem origem opaca, rede bloqueada e documentos repostos',async()=>{
 const server=createServer();await new Promise(r=>server.listen(0,'127.0.0.1',r));const origin=`http://127.0.0.1:${server.address().port}`;
 try{
  const source='async function f(r){let storage=false,network=false;try{localStorage.getItem("x");}catch{storage=true;}try{await fetch("'+origin+'/favicon.svg");}catch{network=true;}globalThis.visitas=(globalThis.visitas||0)+1;r.textContent=JSON.stringify([storage,network,globalThis.visitas]);}';
  const cases=[1,2].map(()=>({input:[],observe:{texto:{selector:'#app',read:'text'}}}));
  const outputs=await runDOM(source,{entry:'f'},cases,origin);for(const out of outputs){assert.equal(out.status,'ok');assert.equal(out.actual.texto,'[true,true,1]');}
  const [loop]=await runDOM('function f(){while(true){}}',{entry:'f'},[cases[0]],origin);assert.equal(loop.status,'timeout',JSON.stringify(loop));
 }finally{await new Promise(r=>server.close(r));}
});
test('projetos validam nomes, tamanho e formato sem aceitar caminhos arbitrários',()=>{
 const task={files:{'src/main.mjs':''}};
 assert.deepEqual(unpackFiles(packFiles({'src/main.mjs':'export const x=1;'}),task),{'src/main.mjs':'export const x=1;'});
 assert.throws(()=>unpackFiles(packFiles({'../progresso.json':'x'}),task));
 assert.throws(()=>unpackFiles('x'.repeat(300001),task));
 assert.throws(()=>unpackFiles('{}',task));
});
test('índice leve corresponde a todas as aulas JavaScript',()=>{
 for(const l of lessons){assert.equal(lessonMeta[l.id].title,l.title);assert.ok(lessonMeta[l.id].source.endsWith('.js'));}
});
test('ZIP de cada projeto inclui contratos, ferramentas e ficheiros, sem perfil de QA',async()=>{
 for(const slug of ['modulos','tarefas','pesquisa','inventario','manutencao','exame-construcao','exame-manutencao']){
  const archive=await projectArchive(slug);assert.equal(archive.readUInt32LE(0),0x04034b50);const text=archive.toString('utf8');assert.ok(text.includes(slug+'/README.md'));assert.ok(text.includes(slug+'/tools/check.mjs'));assert.ok(text.includes(slug+'/task.json'));assert.ok(!text.includes('/DevToolsActivePort'));
 }
 assert.equal(await projectArchive('../'),null);
});
