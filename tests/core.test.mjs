import test,{before,after} from 'node:test';
import assert from 'node:assert/strict';
import {Worker} from 'node:worker_threads';
import {lessons as js} from '../public/content/all-javascript.js';
import {lessons as sql} from '../public/content/sql.js';
import {executeCase,summarize} from '../public/evaluator.js';
import {fresh,complete,available,record,validate,save,load} from '../public/progress.js';
import {catalog,allLessonIds} from '../public/catalog.js';
import {runSQL,createServer} from '../server.mjs';
import {grade} from '../runtime/grade.mjs';
import {lessons as javaLessons} from '../public/content/java.js';
import {lessons as securityLessons} from '../public/content/security.js';
let gradeServer,gradeOrigin;
before(async()=>{gradeServer=createServer();await new Promise(r=>gradeServer.listen(0,'127.0.0.1',r));gradeOrigin=`http://127.0.0.1:${gradeServer.address().port}`;});
after(async()=>{await new Promise(r=>gradeServer.close(r));});
async function evaluateTask(task,source){
  if(task.kind==='answer')return summarize(task.cases,task.cases.map(()=>({status:'ok',actual:source.trim()})));
  if(task.runtime)return grade(source,task,'submit',gradeOrigin);
  const outputs=[];for(const c of task.cases)outputs.push(await executeCase(source,task.entry,c));
  return summarize(task.cases,outputs);
}

for(const lesson of js){
  for(const a of ['guided','solo']){
    const task=lesson[a];
    test(`${lesson.id}/${a}: duas soluções diferentes e um erro comum`,async()=>{
      for(const source of [task.reference,task.alternative]){
        const result=await evaluateTask(task,source);
        assert.equal(result.status,'passed',JSON.stringify(result));
        if(task.practiceCases){const outputs=[];for(const c of task.practiceCases)outputs.push(await executeCase(source,task.entry,c));assert.equal(summarize(task.practiceCases,outputs).status,'passed',JSON.stringify(outputs));}
      }
      for(const source of [task.mutant,...(task.mutants||[])]){
      const result=await evaluateTask(task,source);
      assert.notEqual(result.status,'passed',JSON.stringify(result));
      assert.ok(result.results.some(r=>['incorrect','runtime'].includes(r.status)),'O erro comum deve falhar por comportamento ou falha não tratada, nunca por indisponibilidade do ambiente.');
      }
    });
  }
}
for(const lesson of sql){for(const a of ['guided','solo']){const task=lesson[a];test(`${lesson.id}/${a}: SQL equivalente e erro comum`,async()=>{
  for(const source of [task.reference,task.alternative]){const result=summarize(task.cases,await runSQL(source,task.cases));assert.equal(result.status,'passed',JSON.stringify(result));}
  const result=summarize(task.cases,await runSQL(task.mutant,task.cases));assert.equal(result.status,'incorrect',JSON.stringify(result));
});}}
test('catálogo só anuncia aulas que existem; cada módulo termina num desafio',()=>{
  const all=[...js,...sql,...javaLessons,...securityLessons];
  assert.deepEqual(new Set(allLessonIds),new Set(all.map(l=>l.id)));
  for(const m of catalog.flatMap(c=>c.modules).filter(m=>m.lessons)){const last=all.find(l=>l.id===m.lessons.at(-1));assert.equal(last.challenge,true);}
  for(const l of all){assert.ok(l.objective&&l.example&&l.paragraphs.length>=3);assert.ok(l.quiz.options[l.quiz.answer]);for(const a of ['guided','solo'])assert.ok(l[a].cases.some(c=>c.extra));}
});
test('classifica sintaxe, execução, retorno incorreto e mutação',async()=>{
  const t={input:[[1,2]],expected:[1,2]};
  assert.equal((await executeCase('function f( {','f',t)).status,'syntax');
  assert.equal((await executeCase('function f(){ throw Error("falha prevista"); }','f',t)).status,'runtime');
  assert.equal(summarize([t],[await executeCase('function f(){return 0;}','f',t)]).status,'incorrect');
  assert.match((await executeCase('function f(a){a.push(3);return a;}','f',t)).message,/alterou/);
  const numeric=await executeCase('function f(){return NaN;}','f',{input:[]});
  assert.ok(Number.isNaN(numeric.actual));
  assert.equal(summarize([{input:[],expected:null}],[numeric]).status,'incorrect','NaN não pode ser convertido em null e aprovado.');
});
test('um ciclo infinito é terminado fora da thread principal',async()=>{
  const worker=new Worker(new URL('./js-worker.mjs',import.meta.url),{workerData:{code:'function f(){while(true){}}',entry:'f',test:{input:[]}},resourceLimits:{maxOldGenerationSizeMb:32}});
  await new Promise(resolve=>setTimeout(resolve,200));await worker.terminate();assert.ok(true);
});
test('progressão exige ambos os exercícios, submissão e teste curto; módulos incluem desafio',()=>{
  const s=fresh();assert.ok(available(s,'js-ola'));assert.ok(!available(s,'js-valores'));assert.ok(available(s,'sql-select'));assert.ok(!available(s,'js-ciclos'));
  record(s,'js-ola','guided','run',{status:'passed',passed:1,total:1},'código');assert.ok(!s.passed['js-ola:guided']);
  for(const id of catalog[0].modules[0].lessons){
    for(const step of js.find(l=>l.id===id).steps||[])record(s,id,'step-'+step.id,'submit',{status:'passed',passed:2,total:2},step.task.reference);
    assert.ok(available(s,id));for(const a of ['guided','solo'])record(s,id,a,'submit',{status:'passed',passed:2,total:2},'código');
    assert.ok(!complete(s,id));s.quizzes[id]=true;assert.ok(complete(s,id));
    if(id!=='js-desconto')assert.ok(!available(s,'js-ciclos'));
  }
  assert.ok(available(s,'js-ciclos'));assert.ok(available(s,'js-ola'));
});
test('atualização curricular conserva caderno v1 e exige só as novas aulas em falta',()=>{
  const old=fresh();
  for(const id of ['js-ola','js-valores','js-funcoes','js-desconto','js-ciclos','js-arrays','js-objetos','js-encomendas']){
    old.passed[id+':guided']=true;old.passed[id+':solo']=true;old.quizzes[id]=true;
    old.drafts[id+':solo']='// trabalho anterior de '+id;
  }
  old.attempts=[{id:'js-desconto',activity:'solo',mode:'submit',status:'passed',at:'2026-11-16',passed:6,total:6,code:'// versão anterior'}];
  delete old.stepsVersion;
  const restored=validate(JSON.parse(JSON.stringify(old)));assert.deepEqual(restored.drafts,old.drafts);assert.deepEqual(restored.passed,old.passed);
  assert.ok(complete(restored,'js-encomendas'));assert.ok(available(restored,'js-encomendas'),'Uma aula aprovada continua acessível para rever o trabalho.');assert.ok(available(restored,'js-contas'));assert.ok(!available(restored,'js-testes-iniciais'));assert.ok(!available(restored,'js-set'),'Trabalho novo exige todas as aulas anteriores, incluindo as acrescentadas.');
  record(restored,'js-conversoes','guided','submit',{status:'passed',passed:7,total:7},'// nova tentativa',1);
  assert.equal(validate(restored).attempts.at(-1).assessmentVersion,1);
  assert.equal(restored.drafts['js-encomendas:solo'],old.drafts['js-encomendas:solo']);
  assert.throws(()=>validate({...restored,attempts:[{...restored.attempts.at(-1),assessmentVersion:0}]}));
});
test('testes do aluno precisam aceitar código correto e rejeitar cada bug; feedback aponta a lacuna',async()=>{
  const task=js.find(l=>l.id==='js-testes-iniciais').solo;
  for(const source of ['function verificar(f){}','function verificar(f){throw new Error("sempre");}']){
    const result=await evaluateTask(task,source);assert.equal(result.status,'incorrect');assert.match(result.results[0].message,/campo false/);
  }
  // Um teste que só verifica abaixo/acima deixa escapar exatamente o limiar.
  const result=await evaluateTask(task,task.mutant);assert.equal(result.results[0].actual.limiteExcluido,false);
  assert.equal(result.results[0].actual.sempreGratis,true);assert.equal(result.results[0].actual.semprePago,true);
});
test('exportação, importação, rascunhos e reabertura sem objetos partilhados',()=>{
  const s=fresh();s.drafts['js-ola:guided']='console.log("rascunho");';record(s,'js-ola','solo','submit',{status:'incorrect',passed:0,total:2},'tentativa');s.quizzes['js-ola']=true;
  const memory=new Map(),storage={setItem:(k,v)=>memory.set(k,v),getItem:k=>memory.get(k)};save(s,storage);const reopened=load(storage);assert.deepEqual(reopened,s);assert.notEqual(reopened,s);assert.deepEqual(validate(JSON.parse(JSON.stringify(s))),s);
  assert.throws(()=>validate({...s,version:99}));assert.throws(()=>validate({...s,drafts:{evil:'x'}}));assert.throws(()=>validate({...s,passed:[]}));
});
test('SQL: escrita, ficheiros, extensões e PRAGMA bloqueados',async()=>{
  for(const code of ["ATTACH DATABASE 'fora.db' AS fora",'DELETE FROM vendas','PRAGMA database_list',"SELECT load_extension('x')", "SELECT readfile('package.json')", "SELECT * FROM pragma_database_list"]){
    const [output]=await runSQL(code,[{seed:'normal'}]);assert.equal(output.status,'runtime',code+': '+JSON.stringify(output));
  }
  const task=sql[0].guided;assert.equal(summarize(task.cases,await runSQL(task.reference,task.cases)).status,'passed');
});
test('consulta SQL ilimitada tem tempo limite',async()=>{
  const [output]=await runSQL('WITH RECURSIVE x(n) AS (SELECT 1 UNION ALL SELECT n+1 FROM x) SELECT sum(n) FROM x',[{seed:'normal'}]);assert.equal(output.status,'timeout',JSON.stringify(output));
});
test('SQL compara nomes das colunas e respeita ordem apenas quando exigida',async()=>{
  const task=sql[2].guided;
  const result=summarize(task.cases,await runSQL('SELECT estado,COUNT(*) AS errado FROM vendas GROUP BY estado ORDER BY estado',task.cases));
  assert.equal(result.status,'incorrect');assert.match(result.results[0].message,/Colunas esperadas/);
  const c={input:[],expected:[[1],[2]],ordered:false};
  assert.equal(summarize([c],[{status:'ok',actual:[[2],[1]]}]).status,'passed');
  assert.equal(summarize([{...c,ordered:true}],[{status:'ok',actual:[[2],[1]]}]).status,'incorrect');
  assert.equal(summarize([c],[{status:'ok',actual:[[1],[1],[2]]}]).status,'incorrect');
});
test('HTTP local, CSP de isolamento e validação da origem',async()=>{
  const server=createServer();await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));const origin=`http://127.0.0.1:${server.address().port}`;
  try{
    const page=await fetch(origin);assert.equal(page.status,200);assert.match(await page.text(),/Código em Prática/);assert.match(page.headers.get('content-security-policy'),/worker-src 'none'/);
    const sandbox=await fetch(origin+'/sandbox.html');assert.equal(sandbox.status,200);assert.match(sandbox.headers.get('content-security-policy'),/connect-src 'none'/);assert.match(sandbox.headers.get('content-security-policy'),/sandbox allow-scripts/);
    assert.equal((await fetch(origin+'/api/sql',{method:'POST',headers:{Origin:'https://outro.example','Content-Type':'application/json'},body:'{}'})).status,403);
    const response=await fetch(origin+'/api/sql',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},body:JSON.stringify({lessonId:'sql-select',activity:'guided',mode:'submit',code:sql[0].guided.reference})});assert.equal((await response.json()).status,'passed');
    assert.equal((await fetch(origin+'/../package.json')).status,404);
  }finally{await new Promise(resolve=>server.close(resolve));}
});
