import { catalog, allLessonIds } from './catalog.js';
import {lessonMeta} from './lesson-meta.js';
export const STORAGE_KEY='codigo-em-pratica:v1';
export const fresh=()=>({version:1,stepsVersion:1,securityStepsVersion:1,positions:{},legacyCompleted:{},drafts:{},attempts:[],passed:{},quizzes:{},current:'js-ola',theme:'dark'});
export const activitiesFor=id=>['guided','solo',...(lessonMeta[id]?.steps||[]).flatMap(s=>['step-'+s,'retry-'+s])];
export const stepsReady=(state,id)=>Boolean(state.legacyCompleted?.[id])||(lessonMeta[id]?.steps||[]).every(s=>state.passed[id+':step-'+s]);
export function load(storage=globalThis.localStorage){try{const raw=storage.getItem(STORAGE_KEY);return raw?validate(JSON.parse(raw)):fresh();}catch{return fresh();}}
export function save(state,storage=globalThis.localStorage){storage.setItem(STORAGE_KEY,JSON.stringify(state));}
export function complete(state,id){return Boolean(state.passed[id+':guided']&&state.passed[id+':solo']&&state.quizzes[id]&&stepsReady(state,id));}
export function available(state,id){const course=catalog.find(c=>c.modules.some(m=>m.lessons?.includes(id)));if(!course)return false;if(complete(state,id))return true;const sequence=course.modules.flatMap(m=>m.lessons||[]);const i=sequence.indexOf(id);return sequence.slice(0,i).every(x=>complete(state,x));}
export function nextLesson(state,courseId='javascript'){const course=catalog.find(c=>c.id===courseId);return course?.modules.flatMap(m=>m.lessons||[]).find(id=>!complete(state,id));}
export function record(state,id,activity,mode,result,code,assessmentVersion=1){
  state.drafts[id+':'+activity]=code;
  state.attempts.push({id,activity,mode,at:new Date().toISOString(),status:result.status,passed:result.passed,total:result.total,code,assessmentVersion});
  state.attempts=state.attempts.slice(-100);
  while(state.attempts.length>1&&JSON.stringify(state.attempts).length>750000)state.attempts.shift();
  if(mode==='submit'&&result.status==='passed')state.passed[id+':'+activity]=true;
  return state;
}
export function validate(data){
  if(!data||data.version!==1||typeof data.drafts!=='object'||!data.drafts||Array.isArray(data.drafts)||!data.passed||typeof data.passed!=='object'||Array.isArray(data.passed)||!data.quizzes||typeof data.quizzes!=='object'||Array.isArray(data.quizzes)||!Array.isArray(data.attempts))throw Error('Formato de caderno inválido. Utiliza uma exportação da escola.');
  const out=fresh();const keys=new Set(allLessonIds.flatMap(x=>activitiesFor(x).map(a=>x+':'+a)));
  if(data.stepsVersion!==undefined&&data.stepsVersion!==1)throw Error('Versão dos passos inválida.');
  if(data.securityStepsVersion!==undefined&&data.securityStepsVersion!==1)throw Error('Versão dos passos de segurança inválida.');
  for(const field of ['positions','legacyCompleted']){
    const values=data[field]??{};if(!values||typeof values!=='object'||Array.isArray(values))throw Error('Progresso dos passos inválido.');
    for(const [id,value] of Object.entries(values)){
      if(!allLessonIds.includes(id)||(field==='positions'?!activitiesFor(id).includes(value):typeof value!=='boolean'))throw Error('Passo ou conclusão antiga inválida.');
      out[field][id]=value;
    }
  }
  for(const [key,value] of Object.entries(data.drafts)){if(!keys.has(key)||typeof value!=='string'||value.length>300000)throw Error('Rascunho inválido ou demasiado grande.');out.drafts[key]=value;}
  for(const [key,value] of Object.entries(data.passed)){if(!keys.has(key)||typeof value!=='boolean')throw Error('Conclusão inválida.');out.passed[key]=value;}
  for(const [key,value] of Object.entries(data.quizzes)){if(!allLessonIds.includes(key)||typeof value!=='boolean')throw Error('Teste curto inválido.');out.quizzes[key]=value;}
  if(data.stepsVersion===undefined)for(const id of allLessonIds)if(out.passed[id+':guided']&&out.passed[id+':solo']&&out.quizzes[id])out.legacyCompleted[id]=true;
  // Estes dois contratos mantêm o significado da edição anterior. As aulas novas
  // não recebem aprovação e continuam a bloquear a passagem ao módulo seguinte.
  if(data.securityStepsVersion===undefined)for(const id of ['seg-permissoes','seg-redes'])if(out.passed[id+':guided']&&out.passed[id+':solo']&&out.quizzes[id])out.legacyCompleted[id]=true;
  out.attempts=data.attempts.slice(-100).map(a=>{if(!allLessonIds.includes(a.id)||!activitiesFor(a.id).includes(a.activity)||!['run','submit'].includes(a.mode)||!['passed','incorrect','syntax','runtime','timeout','infrastructure'].includes(a.status)||typeof a.at!=='string'||!Number.isInteger(a.passed)||!Number.isInteger(a.total)||(a.code!==undefined&&(typeof a.code!=='string'||a.code.length>300000))||(a.assessmentVersion!==undefined&&(!Number.isInteger(a.assessmentVersion)||a.assessmentVersion<1)))throw Error('Tentativa inválida.');return {id:a.id,activity:a.activity,mode:a.mode,status:a.status,at:a.at,passed:a.passed,total:a.total,...(a.code!==undefined?{code:a.code}:{}),...(a.assessmentVersion!==undefined?{assessmentVersion:a.assessmentVersion}:{})};});
  if(allLessonIds.includes(data.current))out.current=data.current;if(['dark','light'].includes(data.theme))out.theme=data.theme;return out;
}
