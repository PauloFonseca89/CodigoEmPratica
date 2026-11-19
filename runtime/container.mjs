import {spawn,execFileSync} from 'node:child_process';
import {mkdir,mkdtemp,readFile,writeFile,rm} from 'node:fs/promises';
import path from 'node:path';
import {randomUUID} from 'node:crypto';
const root=path.resolve('.local/container-cases');
function docker(args){return process.platform==='win32'?['wsl',['-d','Ubuntu','--user','root','--exec','docker',...args]]:['docker',args];}
export async function runContainer(code,task,cases){
  let config;try{config=JSON.parse((await readFile('.local/container-image.json','utf8')).replace(/^\uFEFF/,''));}catch{return cases.map(()=>({status:'infrastructure',message:'Prepara os contentores: powershell -File scripts/prepare-containers.ps1'}));}
  if(!/^sha256:[a-f0-9]{64}$/.test(config.image))throw Error('Identificador de imagem inválido.');
  await mkdir(root,{recursive:true});const directory=await mkdtemp(path.join(root,'caso-'));
  const name='codigo-'+randomUUID();
  try{
    await writeFile(path.join(directory,'submission.txt'),code);await writeFile(path.join(directory,'cases.json'),JSON.stringify({engine:task.engine,cases}));
    await writeFile(path.join(directory,'driver.py'),await readFile(new URL('./container/driver.py',import.meta.url)));
    const linuxDirectory=process.platform==='win32'?execFileSync('wsl',['-d','Ubuntu','--exec','wslpath','-a',directory],{encoding:'utf8',windowsHide:true}).trim():directory;
    const [binary,args]=docker(['run','--rm','--name',name,'--pull=never','--network=none','--read-only','--cap-drop=ALL','--security-opt=no-new-privileges','--user=10001:10001','--memory=512m','--memory-swap=512m','--cpus=1','--pids-limit=128','--ulimit','fsize=16384:16384','--tmpfs','/tmp:rw,noexec,nosuid,size=32m','--tmpfs','/work:rw,nosuid,size=64m,uid=10001,gid=10001,mode=0700','--mount',`type=bind,src=${linuxDirectory},dst=/input,readonly`,config.image,'python3','/input/driver.py']);
    return await new Promise(resolve=>{
      let output='',diagnostic='',done=false;const child=spawn(binary,args,{windowsHide:true,stdio:['ignore','pipe','pipe']});
      const stop=()=>{const [bin,argv]=docker(['rm','-f',name]);const cleanup=spawn(bin,argv,{windowsHide:true,stdio:'ignore'});cleanup.on('error',()=>{});};
      const finish=result=>{if(done)return;done=true;clearTimeout(timer);child.kill();stop();resolve(result);};
      const timer=setTimeout(()=>finish(cases.map(()=>({status:'timeout',message:'Tempo limite do contentor. Verifica ciclos e processos pendentes.'}))),45000);
      child.stdout.on('data',b=>{output+=b;if(output.length>1000000)finish(cases.map(()=>({status:'runtime',message:'Limite de saída excedido.'})));});child.stderr.on('data',b=>diagnostic=(diagnostic+b).slice(-1200));
      child.on('error',e=>finish(cases.map(()=>({status:'infrastructure',message:e.message}))));
      child.on('close',()=>{if(done)return;try{finish(JSON.parse(output));}catch{finish(cases.map(()=>({status:'infrastructure',message:'O contentor não devolveu resultados. '+diagnostic})));}});
    });
  }finally{if(path.resolve(directory).startsWith(root+path.sep))await rm(directory,{recursive:true,force:true,maxRetries:3});}
}
