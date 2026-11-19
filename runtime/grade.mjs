import {runNode} from './node.mjs';
import {runDOM} from './dom.mjs';
import {summarize} from '../public/evaluator.js';
import {runContainer} from './container.mjs';
export async function grade(code,task,mode,origin){
  if(task.runtime==='container'){const cases=task.cases.filter(c=>mode==='submit'||!c.extra);return summarize(cases,await runContainer(code,task,cases));}
  const cases=task.cases.filter(c=>mode==='submit'||!c.extra),outputs=new Array(cases.length);
  for(const engine of new Set(cases.map(c=>c.engine||task.runtime))){
    const indices=cases.map((c,i)=>[c,i]).filter(([c])=>(c.engine||task.runtime)===engine);
    const selected=indices.map(([c])=>c);
    const results=engine==='dom'?await runDOM(code,task,selected,origin):await runNode(code,task,selected);
    for(const [i,entry] of indices.entries())outputs[entry[1]]=results[i];
  }
  return summarize(cases,outputs);
}
