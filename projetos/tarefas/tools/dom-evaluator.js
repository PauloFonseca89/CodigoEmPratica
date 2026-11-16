// Executada apenas no processo de navegador descartável, nunca na interface.
export async function executeDOMCase(source,entry,test,files={}){
  let callable;
  const logs=[];
  try{
    document.body.innerHTML='<main id="app"></main>';
    const root=document.querySelector('#app');
    root.innerHTML=test.htmlFile?files[test.htmlFile]:(test.html||'');
    if(test.cssFile){const style=document.createElement('style');style.textContent=files[test.cssFile];document.head.append(style);}
    if(test.module){
      const url=URL.createObjectURL(new Blob([source],{type:'text/javascript'}));
      try{callable=(await import(url))[entry];}finally{URL.revokeObjectURL(url);}
    }else callable=new Function(source+'\n;return '+entry+';')();
    if(typeof callable!=='function')throw Error('Define '+entry+' como função.');
    let tickets=structuredClone(test.initialTickets||[]);
    const api=async(path,options={})=>{
      const method=options.method||'GET';
      if(test.service==='chamados'){
        const json=(body,status=200)=>Response.json(body,{status});
        if(test.failAPI)return json({erro:'Indisponível'},503);
        if(path==='/chamados'&&method==='GET')return json(tickets);
        if(path==='/chamados'&&method==='POST'){const body=JSON.parse(options.body);if(typeof body.titulo!=='string'||!body.titulo.trim())return json({erro:'Título inválido.'},422);const item={id:Math.max(0,...tickets.map(t=>t.id))+1,titulo:body.titulo.trim(),estado:'aberto'};tickets.push(item);return json(item,201);}
        const match=path.match(/^\/chamados\/(\d+)$/);
        if(match&&method==='PATCH'){const item=tickets.find(t=>t.id===Number(match[1]));if(!item)return json({erro:'Não encontrado.'},404);item.estado='concluido';return json(item);}
        return json({erro:'Não encontrado.'},404);
      }
      const response=(test.api||[]).find(r=>r.path===path&&(!r.method||r.method===method));
      if(!response)throw Error('Pedido não previsto no contrato: '+method+' '+path);
      if(response.delay)await new Promise(resolve=>setTimeout(resolve,response.delay));
      return new Response(JSON.stringify(response.body),{status:response.status||200,headers:{'Content-Type':'application/json'}});
    };
    const memory=new Map(Object.entries(test.storage||{}));
    const storage={getItem:key=>memory.get(key)??null,setItem:(key,value)=>memory.set(key,String(value)),removeItem:key=>memory.delete(key)};
    await callable(root,...(test.input||[]),test.inject==='storage'?storage:api);
    let prevented=false;
    for(const action of test.actions||[]){
      const element=root.querySelector(action.selector);
      if(!element)throw Error('Elemento em falta para a ação: '+action.selector);
      if(action.appendHtml!==undefined){element.insertAdjacentHTML('beforeend',action.appendHtml);continue;}
      if(action.value!==undefined)element.value=action.value;
      if(action.event==='click')element.click();
      else {const event=action.key?new KeyboardEvent(action.event,{key:action.key,bubbles:true,cancelable:true}):new Event(action.event,{bubbles:true,cancelable:true});element.dispatchEvent(event);prevented=event.defaultPrevented;}
      await new Promise(resolve=>setTimeout(resolve,action.wait??0));
    }
    if(test.wait)await new Promise(resolve=>setTimeout(resolve,test.wait));
    const actual={};
    for(const [key,read] of Object.entries(test.observe)){
      const elements=root.matches(read.selector)?[root]:root.querySelectorAll(read.selector),element=elements[0];
      if(read.read==='prevented')actual[key]=prevented;
      else if(read.read==='storage')actual[key]=memory.get(read.key)??null;
      else if(read.read==='labelled')actual[key]=Boolean(element?.labels?.length||element?.getAttribute('aria-label'));
      else if(read.read==='columns')actual[key]=element?getComputedStyle(element).gridTemplateColumns.trim().split(/\s+/).length:null;
      else if(read.read==='count')actual[key]=elements.length;
      else if(read.read==='texts')actual[key]=[...elements].map(el=>el.textContent.trim());
      else if(read.read==='text')actual[key]=element?.textContent.trim()??null;
      else if(read.read==='attr')actual[key]=element?.getAttribute(read.attr)??null;
      else if(read.read==='style')actual[key]=element?getComputedStyle(element)[read.property]:null;
      else if(read.read==='focus')actual[key]=document.activeElement===element;
      else actual[key]=element?.[read.read]??null;
    }
    return {status:'ok',actual,logs};
  }catch(error){return {status:error.name==='SyntaxError'?'syntax':'runtime',message:String(error.message).slice(0,1000),logs};}
}
