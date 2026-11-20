import test from 'node:test';
import assert from 'node:assert/strict';
import {lessons as javaLessons} from '../public/content/java.js';
import {lessons as securityLessons} from '../public/content/security.js';
import {grade} from '../runtime/grade.mjs';
import {summarize} from '../public/evaluator.js';
import {runSQL} from '../server.mjs';
import {lessons as sql} from '../public/content/sql.js';
for(const lesson of [...javaLessons,...securityLessons])for(const activity of ['guided','solo']){
 const task=lesson[activity];
 test(`${lesson.id}/${activity}: duas soluções e erro comum no contentor`,async()=>{
  const check=source=>task.kind==='answer'?summarize(task.cases,task.cases.map(()=>({status:'ok',actual:source.trim()}))):grade(source,task,'submit');
  for(const source of [task.reference,task.alternative]){const result=await check(source);assert.equal(result.status,'passed',JSON.stringify(result));}
  const result=await check(task.mutant);assert.ok(['incorrect','runtime'].includes(result.status),JSON.stringify(result));
 });
}
test('contentor: sem rede, sem escrita na raiz e ciclo infinito termina',async()=>{
 const task={runtime:'container',engine:'python',cases:[{input:[],expected:'bloqueado',harness:'print(verificar())'}]};
 const code='def verificar():\n    import socket\n    rede=False\n    escrita=False\n    try: socket.create_connection(("1.1.1.1",80),0.2);rede=True\n    except OSError: pass\n    try: open("/etc/fora","w").write("teste");escrita=True\n    except OSError: pass\n    return "aberto" if rede or escrita else "bloqueado"';
 assert.equal((await grade(code,task,'submit')).status,'passed');
 assert.equal((await grade('def verificar():\n    while True: pass',task,'submit')).status,'timeout');
});
test('SQL: escrita só nas tabelas do contrato e bases repostas',async()=>{
 const task=sql.find(l=>l.id==='sql-escrever').guided;
 for(const code of ['DELETE FROM clientes;',"ATTACH DATABASE '/tmp/fora' AS fora;",'PRAGMA writable_schema=ON;','CREATE TABLE fora(x);']){
  const [r]=await runSQL(code,[task.cases[0]]);assert.equal(r.status,'runtime',JSON.stringify(r));
 }
 for(let i=0;i<2;i++)assert.equal((await runSQL(task.reference,[task.cases[0]]))[0].status,'ok');
});
