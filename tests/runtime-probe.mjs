import assert from 'node:assert/strict';
import {runNode} from '../runtime/node.mjs';
import {runDOM} from '../runtime/dom.mjs';
import {createServer} from '../server.mjs';
const task={entry:'f',runtime:'node'};
for(const [code,input,expected] of [
  ['export const f=n=>n+1;',[2],3],
  ['import {readFile} from "node:fs/promises";export const f=p=>readFile(p,"utf8");',['data/a.txt'],'local'],
  ['export async function f(){try{await fetch("https://example.com");return false;}catch{return true;}}',[],true],
  ['import {readFile} from "node:fs/promises";export async function f(){try{await readFile("../../package.json");return false;}catch{return true;}}',[],true]
]){
 const [out]=await runNode(code,task,[{input,files:{'data/a.txt':'local'}}]);console.log(out);assert.equal(out.status,'ok');assert.equal(out.actual,expected);
}
const server=createServer();await new Promise(r=>server.listen(0,'127.0.0.1',r));
try{const [out]=await runDOM('function f(root){root.innerHTML="<button>A</button>";root.querySelector("button").onclick=e=>e.target.textContent="B";} ',{entry:'f'},[{input:[],actions:[{selector:'button',event:'click'}],observe:{text:{selector:'button',read:'text'}},expected:{text:'B'}}],`http://127.0.0.1:${server.address().port}`);console.log(out);assert.equal(out.status,'ok');assert.deepEqual(out.actual,{text:'B'});}finally{await new Promise(r=>server.close(r));}
