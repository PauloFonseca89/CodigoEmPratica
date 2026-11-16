import {spawn,execFileSync} from 'node:child_process';
import {mkdtemp,mkdir,writeFile,rm} from 'node:fs/promises';
import {existsSync} from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {unpackFiles} from './submissions.js';
const runtimeDir=fileURLToPath(new URL('./',import.meta.url));
const local=fileURLToPath(new URL('../.local/cases/',import.meta.url));
let binary;
export function nodeRuntime(){
  if(binary)return binary;
  const candidates=[process.env.CODIGO_NODE,fileURLToPath(new URL("../../../.local/runtime/node.exe",import.meta.url)),fileURLToPath(new URL('../.local/runtime/node.exe',import.meta.url)),process.execPath].filter(Boolean);
  for(const candidate of candidates){
    try{if(!existsSync(candidate))continue;const help=execFileSync(candidate,['--help'],{encoding:'utf8',windowsHide:true,maxBuffer:1000000});if(help.includes('--allow-net')&&help.includes('--permission'))return binary=candidate;}catch{}
  }
  throw Error('Prepara o ambiente Node uma vez: node scripts/install-runtime.mjs. É necessário Node com permissões de rede (>=26.1), ou CODIGO_NODE com esse executável.');
}
function safeFile(root,name){if(!/^[a-zA-Z0-9_./-]+$/.test(name)||name.split('/').includes('..')||path.isAbsolute(name))throw Error('Caminho não autorizado.');const target=path.resolve(root,name);if(!target.startsWith(root+path.sep))throw Error('Caminho fora do exercício.');return target;}
export async function runNode(code,task,cases){
  const executable=nodeRuntime(),files=unpackFiles(code,task),outputs=[];
  await mkdir(local,{recursive:true});
  for(const test of cases){
    const directory=await mkdtemp(path.join(local,'node-'));
    try{
      const writable=path.join(directory,'data');await mkdir(writable);
      for(const [name,content] of Object.entries({...task.fixtures,...files,...test.files})){
        const target=safeFile(directory,name);await mkdir(path.dirname(target),{recursive:true});await writeFile(target,content);
      }
      const entryFile=safeFile(directory,test.entryFile||task.entryFile||'main.mjs');
      const output=await new Promise(resolve=>{
        const child=spawn(executable,['--permission','--allow-fs-read='+runtimeDir,'--allow-fs-read='+directory,'--allow-fs-write='+writable,'--max-old-space-size=64','--disable-warning=ExperimentalWarning',path.join(runtimeDir,'node-case.mjs')],{cwd:directory,env:{SystemRoot:process.env.SystemRoot||''},stdio:['pipe','pipe','pipe'],windowsHide:true});
        let out='',diagnostic='',done=false;const finish=value=>{if(done)return;done=true;clearTimeout(timer);child.kill();resolve(value);};
        const timer=setTimeout(()=>finish({status:'timeout',message:'Tempo limite de 2500 ms no processo Node. Verifica ciclos e operações pendentes.'}),2500);
        child.stdout.on('data',chunk=>{out+=chunk;if(out.length>1000000)finish({status:'runtime',message:'Limite de saída excedido.'});});child.stderr.on('data',chunk=>diagnostic=(diagnostic+chunk).slice(-800));child.stdin.on('error',()=>{});
        child.once('error',error=>finish({status:'infrastructure',message:error.message}));
        child.once('close',()=>{if(done)return;try{const line=out.trim().split('\n').findLast(line=>line.startsWith('CODIGO_RESULTADO:'));finish(JSON.parse(line.slice(17)));}catch{finish({status:'runtime',message:'O processo terminou sem devolver um resultado válido. '+diagnostic});}});
        child.stdin.end(JSON.stringify({entryFile,entry:test.entry||task.entry,test}));
      });
      outputs.push(output);
    }finally{
      // O alvo foi criado por mkdtemp dentro de .local/cases, sem caminhos do aluno.
      const resolved=path.resolve(directory);if(resolved.startsWith(path.resolve(local)+path.sep))await rm(resolved,{recursive:true,force:true,maxRetries:5,retryDelay:100});
    }
  }
  return outputs;
}
