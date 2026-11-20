import test from 'node:test';
import assert from 'node:assert/strict';
import {lessons} from '../public/content/all-javascript.js';
import {catalog} from '../public/catalog.js';
import {executeCase,summarize} from '../public/evaluator.js';
import {fresh,record,complete,validate,available,stepsReady} from '../public/progress.js';
const first=catalog[0].modules[0].lessons.map(id=>lessons.find(l=>l.id===id));
async function evaluate(task,source){return summarize(task.cases,task.kind==='answer'?task.cases.map(()=>({status:'ok',actual:source.trim()})):await Promise.all(task.cases.map(c=>executeCase(source,task.entry,c))));}
for(const lesson of first)for(const step of lesson.steps)for(const [variant,task] of [['passo',step.task],['outro-caso',step.retry]])test(`${lesson.id}/${step.id}/${variant}: objetivo, alternativas e erro`,async()=>{
 for(const code of [task.reference,task.alternative])assert.equal((await evaluate(task,code)).status,'passed',JSON.stringify(await evaluate(task,code)));
 assert.notEqual((await evaluate(task,task.mutant)).status,'passed');
});
test('todos os passos iniciais têm pré-requisitos praticados antes',()=>{
 const known=new Set();
 for(const lesson of first){assert.equal(new Set(lesson.steps.map(s=>s.id)).size,lesson.steps.length,'IDs de passos não se podem repetir.');for(const step of lesson.steps){
  for(const requirement of step.requires)assert.ok(known.has(requirement),`${lesson.id}/${step.id} exige ${requirement} antes de praticar`);
  assert.ok(step.explanation.length>=2&&step.explanation.length<=5);assert.ok(step.task.prompt&&step.example);
  for(const concept of step.introduces)known.add(concept);
 }}
});
test('migração v1 guarda aprovações antigas, mas não aprova competências novas',()=>{
 const old={version:1,drafts:{'js-valores:solo':'// meu trabalho'},attempts:[],passed:{'js-ola:guided':true,'js-ola:solo':true},quizzes:{'js-ola':true},current:'js-ola',theme:'dark'};
 const migrated=validate(old);assert.ok(complete(migrated,'js-ola'));assert.ok(migrated.legacyCompleted['js-ola']);assert.equal(migrated.drafts['js-valores:solo'],old.drafts['js-valores:solo']);
 assert.ok(available(migrated,'js-contas'));assert.ok(!complete(migrated,'js-contas'));assert.deepEqual(validate(JSON.parse(JSON.stringify(migrated))),migrated);
});
test('Executar não aprova passos; retomar conserva rascunhos e não desbloqueia por treino',()=>{
 const state=fresh();record(state,'js-ola','step-primeira-mensagem','run',{status:'passed',passed:2,total:2},'// rascunho');assert.ok(!state.passed['js-ola:step-primeira-mensagem']);
 record(state,'js-ola','retry-primeira-mensagem','submit',{status:'passed',passed:2,total:2},'// treino');assert.ok(!stepsReady(state,'js-ola'));
 for(const step of first[0].steps)record(state,'js-ola','step-'+step.id,'submit',{status:'passed',passed:2,total:2},step.task.reference);
 assert.ok(stepsReady(state,'js-ola'));state.positions['js-ola']='step-mudar-mensagem';assert.deepEqual(validate(JSON.parse(JSON.stringify(state))),state);
 assert.throws(()=>validate({...state,positions:{'js-ola':'step-inventado'}}));
});
test('feedback distingue número de texto na consola',async()=>{
 const task=first.find(l=>l.id==='js-contas').steps[0].task;
 const result=await evaluate(task,'console.log("12");');assert.equal(result.status,'incorrect');assert.match(result.results[0].message,/número.*texto.*aspas/);
});
