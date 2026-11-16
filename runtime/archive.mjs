import {readdir,readFile} from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
const projects=new Set(['modulos','tarefas','pesquisa','inventario','manutencao','exame-construcao','exame-manutencao']);
const table=Array.from({length:256},(_,n)=>{for(let i=0;i<8;i++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0;});
function crc(bytes){let value=0xffffffff;for(const byte of bytes)value=table[(value^byte)&255]^(value>>>8);return (value^0xffffffff)>>>0;}
export function zip(files){
  const local=[],central=[];let offset=0;
  for(const [name,content] of Object.entries(files)){
    const filename=Buffer.from(name),bytes=Buffer.isBuffer(content)?content:Buffer.from(content),checksum=crc(bytes);
    const header=Buffer.alloc(30);header.writeUInt32LE(0x04034b50);header.writeUInt16LE(20,4);header.writeUInt16LE(0x800,6);header.writeUInt16LE(0x21,12);header.writeUInt32LE(checksum,14);header.writeUInt32LE(bytes.length,18);header.writeUInt32LE(bytes.length,22);header.writeUInt16LE(filename.length,26);
    local.push(header,filename,bytes);
    const entry=Buffer.alloc(46);entry.writeUInt32LE(0x02014b50);entry.writeUInt16LE(20,4);entry.writeUInt16LE(20,6);entry.writeUInt16LE(0x800,8);entry.writeUInt16LE(0x21,14);entry.writeUInt32LE(checksum,16);entry.writeUInt32LE(bytes.length,20);entry.writeUInt32LE(bytes.length,24);entry.writeUInt16LE(filename.length,28);entry.writeUInt32LE(offset,42);central.push(entry,filename);
    offset+=header.length+filename.length+bytes.length;
  }
  const directory=Buffer.concat(central),end=Buffer.alloc(22);end.writeUInt32LE(0x06054b50);end.writeUInt16LE(Object.keys(files).length,8);end.writeUInt16LE(Object.keys(files).length,10);end.writeUInt32LE(directory.length,12);end.writeUInt32LE(offset,16);
  return Buffer.concat([...local,directory,end]);
}
export async function projectArchive(slug){
  if(!projects.has(slug))return null;
  const root=fileURLToPath(new URL('../projetos/'+slug+'/',import.meta.url)),files={};
  async function walk(directory,relative=''){
    for(const entry of await readdir(directory,{withFileTypes:true})){
      if(entry.name.startsWith('.local')||entry.name==='.git'||entry.name==='node_modules'||entry.isSymbolicLink())continue;
      const name=relative+entry.name,target=path.join(directory,entry.name);
      if(entry.isDirectory())await walk(target,name+'/');else if(entry.isFile())files[slug+'/'+name]=await readFile(target);
    }
  }
  await walk(root);return zip(files);
}
