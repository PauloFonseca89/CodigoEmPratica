// Função autocontida: a mesma implementação é usada no Worker isolado e nos testes.
export async function executeCase(code, entry, test) {
  const logs=[],logTypes=[];
  const safeConsole={log:(...values)=>{if(logs.length>=50)throw Error('Limite de 50 mensagens de consola excedido.');logTypes.push(values.map(x=>typeof x));logs.push(values.map(x=>typeof x==='string'?x:x===undefined?'undefined':JSON.stringify(x)).join(' '));}};
  let fn;
  try {
    fn=new Function('console', '"use strict";\n'+code+'\n;return '+(entry?`typeof ${entry} === "function" ? ${entry} : undefined`:'undefined')+';');
  } catch(error) { return {status:'syntax',message:String(error.message).slice(0,600)}; }
  try {
    const callable=fn(safeConsole);
    if(!entry)return {status:'ok',actual:logs.join('\n'),logs,logTypes};
    if(typeof callable!=='function')throw Error('Define a função '+entry+' com o nome pedido no enunciado.');
    const args=structuredClone(test.input);
    const before=JSON.stringify(args);
    let actual;
    if(test.kind==='assertions'){
      actual={};
      for(const candidate of test.candidates){
        // Fixtures da escola; esta função só corre no Worker isolado ou em QA.
        const operation=new Function('"use strict";return ('+candidate.source+');')();
        let threw=false;
        try{await callable(operation);}catch{threw=true;}
        actual[candidate.label]=candidate.correct?!threw:threw;
      }
    }else if(test.kind==='closure'){
      const counter=callable(args[0]);actual=[];for(const step of args[1])actual.push(await counter(step));
    }else if(test.kind==='independent'){
      const a=callable(args[0]),b=callable(args[0]);actual=[];for(const step of args[1]){actual.push(await a(step));actual.push(await b(step));}
    }else if(test.kind==='reader'){
      const obj=callable(args[0]);actual=[obj.ler()];obj.valor=args[1];actual.push(obj.ler());
    }else if(test.kind==='cash'){
      const a=callable(args[0]),b=callable(args[0]);actual=args[1].map(v=>a.depositar(v));actual.push(a.saldo(),b.saldo());
    }else if(test.kind==='jobs'){
      let active=0,maximum=0;
      const jobs=args[0].map(job=>async()=>{active++;maximum=Math.max(maximum,active);try{await new Promise(r=>setTimeout(r,job.delay||1));if(job.error)throw Error(job.error);return job.value;}finally{active--;}});
      actual={valores:await callable(jobs),maxAtivas:maximum};
    }else if(test.kind==='fetch'){
      const fetcher=async()=>{if(test.response.fail)throw Error('Ligação recusada');return new Response(test.response.raw??JSON.stringify(test.response.body),{status:test.response.status||200,headers:{'Content-Type':'application/json'}});};
      actual=await callable(...args,fetcher);
    }else if(test.kind==='retry'){
      let calls=0;const operation=async()=>{calls++;if(calls<=args[0])throw Error('transitório');return args[2];};
      actual={valor:await callable(operation,args[1]),chamadas:calls};
    }else if(test.kind==='deadline'){
      const operation=()=>new Promise(r=>setTimeout(()=>r(args[2]),args[0]));actual=await callable(operation,args[1]);
    }else if(test.kind==='search'){
      const shown=[],scenarios=args[0];
      const search=async q=>{const item=scenarios.find(x=>x.q===q);await new Promise(r=>setTimeout(r,item.delay));if(item.error)throw Error(item.error);return item.result;};
      const update=callable(search,value=>shown.push(structuredClone(value)));
      await Promise.all(scenarios.map(item=>update(item.q)));
      actual=shown;
    }else actual=await callable(...args);
    if(JSON.stringify(args)!==before)return {status:'incorrect',actual,message:'A função alterou os dados de entrada. O contrato pede que sejam preservados.',logs};
    // Só atravessam a fronteira dados serializáveis, nunca funções nem referências.
    return {status:'ok',actual:structuredClone(actual),logs};
  }catch(error){return {status:'runtime',message:String(error?.message||error).slice(0,600),logs};}
}
export function equal(a,b){
  if(a===b)return true;
  if(typeof a!==typeof b||a===null||b===null)return false;
  if(Array.isArray(a)||Array.isArray(b))return Array.isArray(a)&&Array.isArray(b)&&a.length===b.length&&a.every((v,i)=>equal(v,b[i]));
  if(typeof a==='object'){const ak=Object.keys(a).sort(),bk=Object.keys(b).sort();return equal(ak,bk)&&ak.every(k=>equal(a[k],b[k]));}
  return false;
}
export function summarize(cases,outputs){
  const results=cases.map((test,i)=>{
    const output=outputs[i]||{status:'runtime',message:'O ambiente não devolveu um resultado.'};
    const columnsMatch=!test.columns||equal(test.columns,output.columns);
    const typesMatch=!test.logTypes||equal(test.logTypes,output.logTypes);
    let matches;
    if(test.ordered===false&&Array.isArray(output.actual)&&Array.isArray(test.expected)){
      const sort=(a,b)=>JSON.stringify(a).localeCompare(JSON.stringify(b));
      matches=equal([...output.actual].sort(sort),[...test.expected].sort(sort));
    }else matches=test.acceptedValues?test.acceptedValues.some(v=>equal(output.actual,v)):equal(output.actual,test.expected);
    const expectedFailure=test.expectedError&&output.status==='runtime'&&output.message===test.expectedError;
    const passed=Boolean(expectedFailure)||(output.status==='ok'&&columnsMatch&&typesMatch&&matches&&!test.expectedError);
    const message=output.status==='ok'&&!typesMatch?'O valor tem o tipo errado. Esperávamos '+(test.logTypes[0][0]==='number'?'um número':'um '+test.logTypes[0][0])+'. O programa escreveu '+(output.logTypes?.[0]?.[0]==='string'?'texto. Revê as aspas.':'outro tipo de valor.') : output.status==='ok'&&!columnsMatch?`Colunas esperadas: ${test.columns.join(', ')}. Colunas obtidas: ${(output.columns||[]).join(', ')}.`:output.message||(!passed?test.failureHint:undefined);
    let displayActual=output.actual;
    if(test.logTypes&&output.logTypes?.length===1&&output.logTypes[0][0]==='undefined')displayActual=undefined;
    if(test.logTypes&&output.logTypes?.length===1&&output.logTypes[0].length===1&&['number','boolean','object'].includes(output.logTypes[0][0])){try{displayActual=JSON.parse(output.actual);}catch{}}
    return {label:test.label,input:test.input,expected:Object.hasOwn(test,'displayExpected')?test.displayExpected:test.expected,...output,actual:displayActual,...(message?{message}:{}),status:passed?'passed':output.status==='ok'?'incorrect':output.status};
  });
  const failed=results.find(r=>r.status!=='passed');
  return {status:failed?.status||'passed',passed:results.filter(r=>r.status==='passed').length,total:cases.length,results};
}
