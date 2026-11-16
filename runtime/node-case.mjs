import {readFileSync,writeSync} from 'node:fs';
import {pathToFileURL} from 'node:url';
const payload=JSON.parse(readFileSync(0,'utf8'));
const logs=[];
const log=(...values)=>{if(logs.length>=50)throw Error('Limite de mensagens excedido.');logs.push(values.map(v=>typeof v==='string'?v:JSON.stringify(v)).join(' ').slice(0,4000));};
globalThis.console={log,info:log,warn:log,error:log,debug:log};
let result;
try{
  const module=await import(pathToFileURL(payload.entryFile));
  const fn=module[payload.entry];
  if(typeof fn!=='function')throw Error('Exporta a função '+payload.entry+' no ficheiro indicado.');
  const test=payload.test,args=structuredClone(test.input||[]);
  const before=JSON.stringify(args);
  let actual;
  if(test.kind==='prototype'){
    const a=fn(args[0],args[1]),b=fn(args[2],args[3]);
    const valores=[a.ler(),b.ler()];b.valor=args[4];valores.push(a.ler(),b.ler());
    actual={nomes:[a.nome,b.nome],valores,prototipoPartilhado:Object.getPrototypeOf(a)===Object.getPrototypeOf(b),metodoProprio:Object.hasOwn(a,'ler')};
  }else if(test.kind==='inherit'){
    const base=args[0],obj=fn(base,args[1]);
    actual={nome:obj.nome,prototipo:Object.getPrototypeOf(obj)===base,nomeProprio:Object.hasOwn(obj,'nome'),permissoesProprias:Object.hasOwn(obj,'permissoes'),baseNome:base.nome};
  }else if(test.kind==='api'){
    actual=[];
    for(const input of args){
      const options={method:input.method||'GET',headers:{'Content-Type':'application/json'}};
      if(input.body!==undefined)options.body=typeof input.body==='string'?input.body:JSON.stringify(input.body);
      const response=await fn(new Request('http://oficina.local'+input.path,options));
      if(!(response instanceof Response))throw Error('O handler deve devolver uma Response.');
      actual.push({status:response.status,body:await response.json(),...(test.readHeaders?{headers:Object.fromEntries(test.readHeaders.map(name=>[name,response.headers.get(name)]))}:{})});
    }
  }else if(test.kind==='search'){
    const shown=[],scenarios=args[0];
    const buscar=async q=>{const item=scenarios.find(x=>x.q===q);await new Promise(r=>setTimeout(r,item.delay));if(item.error)throw Error(item.error);return item.result;};
    const atualizar=fn(buscar,value=>shown.push(structuredClone(value)));
    await Promise.all(scenarios.map(item=>atualizar(item.q)));actual=shown;
  }else if(test.kind==='test-suite'){
    actual={};
    for(const candidate of test.candidates){
      // Implementações de teste são fixtures de autoria da escola, nunca input HTTP.
      const operation=(await import('data:text/javascript,'+encodeURIComponent('export default '+candidate.source))).default;
      let threw=false;try{await fn(operation);}catch{threw=true;}
      actual[candidate.label]=candidate.correct?!threw:threw;
    }
  }else actual=await fn(...args);
  if(!test.kind&&JSON.stringify(args)!==before)throw Error('A função alterou os dados de entrada. Cria uma cópia antes de modificar.');
  if(test.inspectFiles){const ficheiros={};for(const [name,spec] of Object.entries(test.inspectFiles)){const text=readFileSync(spec.path,'utf8');ficheiros[name]=spec.json?JSON.parse(text):text;}actual={resultado:actual,ficheiros};}
  const encoded=JSON.stringify(actual,(_key,value)=>typeof value==='bigint'?{$number:String(value)}:typeof value==='number'&&!Number.isFinite(value)?{$number:String(value)}:value);
  result={status:'ok',...(encoded===undefined?{}:{actual:JSON.parse(encoded)}),logs};
}catch(error){result={status:error?.name==='SyntaxError'?'syntax':'runtime',message:String(error.message).slice(0,1000),logs};}
writeSync(1,'\nCODIGO_RESULTADO:'+JSON.stringify(result)+'\n');
