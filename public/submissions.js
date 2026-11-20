export const packFiles=files=>JSON.stringify({format:'codigo-files-v1',files},null,2);
export function unpackFiles(code,task){
  if(typeof code!=='string'||code.length>300000)throw Error('A entrega excede o limite de 300 mil caracteres.');
  if(!task.files)return {[task.entryFile||'main.mjs']:code};
  const data=JSON.parse(code);
  if(data?.format!=='codigo-files-v1'||!data.files||Array.isArray(data.files))throw Error('Projeto inválido. Usa os ficheiros do editor ou importa um projeto exportado.');
  const names=Object.keys(task.files),given=Object.keys(data.files);
  if(given.length!==names.length||given.some(p=>!names.includes(p)))throw Error('O projeto deve manter os ficheiros indicados no enunciado.');
  for(const name of names)if(typeof data.files[name]!=='string'||data.files[name].length>100000)throw Error('Ficheiro inválido ou demasiado grande.');
  return {...data.files};
}
export const initialCode=task=>task.files?packFiles(task.files):task.starter;
// A seleção é comum à interface e ao servidor; nunca aceita fixtures do cliente.
export function taskForActivity(lesson,activity){
  if(!lesson||typeof activity!=='string')return undefined;
  if(activity==='guided'||activity==='solo')return lesson[activity];
  if(activity.startsWith('step-'))return lesson.steps?.find(s=>s.id===activity.slice(5))?.task;
  if(activity.startsWith('retry-'))return lesson.steps?.find(s=>s.id===activity.slice(6))?.retry;
}
