import {L,T,C,B} from './helpers.js';
const node={runtime:'node'};
export const examView='<h1>Assistência da oficina</h1><form><label for="titulo">Novo chamado</label><input id="titulo" name="titulo" maxlength="120"><button>Criar chamado</button></form><label for="estado">Mostrar</label><select id="estado" name="estado"><option value="todos">Todos</option><option value="aberto">Abertos</option><option value="concluido">Concluídos</option></select><p class="erro" role="alert"></p><ul></ul><p class="vazio" role="status"></p>';
export const examRepository=`import {readFile,writeFile} from 'node:fs/promises';
export async function ler(){return JSON.parse(await readFile('data/chamados.json','utf8'));}
export async function gravar(chamados){await writeFile('data/chamados.json',JSON.stringify(chamados));}
`;
export const examAPI=`import {ler,gravar} from './repositorio.mjs';
const json=(body,status=200)=>Response.json(body,{status});
export async function responder(req){
 try{
  const path=new URL(req.url).pathname;
  if(path==='/chamados'&&req.method==='GET')return json((await ler()).sort((a,b)=>a.id-b.id));
  if(path==='/chamados'&&req.method==='POST'){
   let body;try{body=await req.json();}catch{return json({erro:'JSON inválido.'},400);}
   if(typeof body?.titulo!=='string'||!body.titulo.trim()||body.titulo.trim().length>120)return json({erro:'Título inválido.'},422);
   const chamados=await ler();const item={id:Math.max(0,...chamados.map(c=>c.id))+1,titulo:body.titulo.trim(),estado:'aberto'};
   chamados.push(item);await gravar(chamados);return json(item,201);
  }
  const match=path.match(new RegExp('^/chamados/([0-9]+)$'));
  if(match&&req.method==='PATCH'){
   const chamados=await ler(),item=chamados.find(c=>c.id===Number(match[1]));
   if(!item)return json({erro:'Não encontrado.'},404);
   item.estado='concluido';await gravar(chamados);return json(item);
  }
  return json({erro:'Não encontrado.'},404);
 }catch{return json({erro:'Erro interno.'},500);}
}`;
export const examUI=`export async function montar(root,fetcher){
 const lista=root.querySelector('ul'),filtro=root.querySelector('[name=estado]'),erro=root.querySelector('.erro'),campo=root.querySelector('[name=titulo]');
 let chamados=[];
 root.setAttribute('aria-busy','true');root.querySelector('.vazio').textContent='A carregar…';
 function render(){
  lista.replaceChildren();const visiveis=chamados.filter(c=>filtro.value==='todos'||c.estado===filtro.value);
  for(const item of visiveis){const li=document.createElement('li'),titulo=document.createElement('span'),b=document.createElement('button');titulo.dataset.titulo='';titulo.textContent=item.titulo;b.dataset.concluir=item.id;b.textContent='Concluir';b.disabled=item.estado==='concluido';b.onclick=async()=>{try{const r=await fetcher('/chamados/'+item.id,{method:'PATCH'});if(!r.ok)throw Error();const novo=await r.json();chamados=chamados.map(c=>c.id===novo.id?novo:c);render();}catch{erro.textContent='Não foi possível guardar.';}};li.append(titulo,b);lista.append(li);}
  root.querySelector('.vazio').textContent=visiveis.length?'':'Sem chamados.';
 }
 root.querySelector('form').onsubmit=async e=>{e.preventDefault();const titulo=campo.value.trim();if(!titulo||titulo.length>120){erro.textContent='Título inválido.';return;}erro.textContent='';try{const r=await fetcher('/chamados',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({titulo})});if(!r.ok)throw Error();chamados.push(await r.json());campo.value='';render();}catch{erro.textContent='Não foi possível guardar.';}};
 filtro.onchange=render;
 try{const r=await fetcher('/chamados');if(!r.ok)throw Error();chamados=await r.json();render();}catch{erro.textContent='Não foi possível carregar.';render();}finally{root.setAttribute('aria-busy','false');}
}`;
const examFiles={'src/api.mjs':examAPI,'src/repositorio.mjs':examRepository,'public/vista.html':examView,'public/estilo.css':'body{font:1rem system-ui;max-width:60rem;margin:auto;padding:1rem}li{display:flex;gap:1rem}button:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid #234bd6}','public/ui.mjs':examUI};
const examStarter={'src/api.mjs':'import {ler,gravar} from "./repositorio.mjs";\nexport async function responder(req){return Response.json({erro:"Por implementar"},{status:501});}','src/repositorio.mjs':'import {readFile,writeFile} from "node:fs/promises";\nexport async function ler(){return [];}\nexport async function gravar(chamados){\n}','public/vista.html':examView,'public/estilo.css':'/* Constrói uma interface responsiva com foco visível. */','public/ui.mjs':'export async function montar(root,fetcher){\n  // Usa o contrato HTTP da especificação.\n}'};
const domCase=(actions,observe,expected,label,extra=false,options={})=>C([],expected,label,extra,{engine:'dom',entry:'montar',entryFile:'public/ui.mjs',module:true,htmlFile:'public/vista.html',cssFile:'public/estilo.css',service:'chamados',actions,observe,...options});
const read=(selector,mode='text',extra={})=>({selector,read:mode,...extra});
export const reserveCorrect=`(stock,pedidos)=>{const novo={...stock};for(const p of pedidos){if(!Object.hasOwn(novo,p.sku)||!Number.isInteger(p.quantidade)||p.quantidade<1||novo[p.sku]<p.quantidade)return {ok:false,stock:{...stock}};novo[p.sku]-=p.quantidade;}return {ok:true,stock:novo};}`;
export const reserveBug=`(stock,pedidos)=>{const novo={...stock};for(const p of pedidos){if(!Object.hasOwn(stock,p.sku)||!Number.isInteger(p.quantidade)||p.quantidade<1||stock[p.sku]<=p.quantidade)return {ok:false,stock:{...stock}};novo[p.sku]=stock[p.sku]-p.quantidade;}return {ok:true,stock:novo};}`;
export const reserveTests=`import assert from 'node:assert/strict';
export function verificar(reservar){
 const stock={A:5,B:0};
 assert.deepEqual(reservar(stock,[{sku:'A',quantidade:5}]),{ok:true,stock:{A:0,B:0}});
 assert.deepEqual(reservar(stock,[{sku:'A',quantidade:2},{sku:'A',quantidade:2}]),{ok:true,stock:{A:1,B:0}});
 assert.deepEqual(reservar(stock,[{sku:'A',quantidade:3},{sku:'A',quantidade:3}]),{ok:false,stock:{A:5,B:0}});
 assert.deepEqual(stock,{A:5,B:0});
}`;
const candidates=[{label:'correta',correct:true,source:reserveCorrect},{label:'limite',correct:false,source:reserveCorrect.replace('novo[p.sku]<p.quantidade','novo[p.sku]<=p.quantidade')},{label:'duplicados',correct:false,source:reserveBug.replace('stock[p.sku]<=p.quantidade','stock[p.sku]<p.quantidade')}];
export const lessons=[
L('js-exame-construcao','Exame A · construir a partir da especificação','Entregar uma aplicação de assistência com interface, API, persistência e testes.',[
'Esta é a primeira parte do exame: não é outro algoritmo isolado. Constrói a aplicação de assistência técnica descrita em projetos/exame-construcao/README.md. A especificação define o que tem de acontecer, os contratos HTTP e os elementos observáveis; a implementação pode seguir a organização que conseguires justificar dentro das interfaces de entrega.',
'Um chamado tem id, titulo e estado. A aplicação lista chamados, cria um título válido, conclui um chamado e filtra por estado. Os dados ficam em JSON local e sobrevivem a reinícios. A interface trata espera, erro e ausência de resultados, usa controlos nativos, texto literal e foco visível. A API rejeita pedidos inválidos sem escrever dados.',
'O editor reúne os ficheiros de produção. A avaliação usa Node real para API e persistência e DOM real para interações do cliente. Descarrega o projeto para executar a aplicação completa e acrescentar testes teus. Faz commits compreensíveis e preenche EXPLICACAO.md. A aprovação automática confirma os critérios funcionais cobertos; revisão humana continua obrigatória para qualidade, autonomia, testes e decisões.'
],`// Contrato de criação:\n// POST /chamados com {titulo:'Impressora'}\n// → 201 {id:1,titulo:'Impressora',estado:'aberto'}\n// POST com título vazio → 422, sem gravar.\n// PATCH /chamados/1 conclui; GET /chamados permite verificar persistência.`,
T('validarTitulo','Recebe qualquer valor JSON. Se for uma string cujo trim tem entre 1 e 120 caracteres inclusive, devolve esse trim. Caso contrário devolve null. Esta função protege a regra partilhada entre interface e API.',
'export function validarTitulo(t){if(typeof t!=="string")return null;const n=t.trim();return n.length>=1&&n.length<=120?n:null;}',
'export const validarTitulo=t=>typeof t==="string"&&t.trim().length>0&&t.trim().length<121?t.trim():null;',
'export const validarTitulo=t=>typeof t==="string"&&t.trim()?t.trim():null;',[C([' Testar '],'Testar','Normalizar'),C([''],null,'Vazio',true),C(['x'.repeat(121)],null,'Comprimento máximo',true),C(['x'.repeat(120)],'x'.repeat(120),'Limite incluído',true)],node),
T('responder','Implementa o projeto completo nos cinco ficheiros. API: GET /chamados lista por id; POST cria título trim de 1–120 caracteres com estado aberto e id=max+1; PATCH /chamados/:id conclui. Respostas de erro: 400 {erro:"JSON inválido."}, 422 {erro:"Título inválido."}, 404 {erro:"Não encontrado."}, 500 {erro:"Erro interno."}. Persiste em data/chamados.json. UI: exporta montar(root,fetcher), lista títulos em [data-titulo], cria pelo form, conclui por button[data-concluir=id], filtra em [name=estado]. Mostra erros em .erro e "Sem chamados." em .vazio. Usa texto literal.',
B(examFiles),
B({...examFiles,'src/repositorio.mjs':examRepository.replace('JSON.stringify(chamados)','JSON.stringify(chamados,null,2)'),'public/ui.mjs':examUI.replace('chamados.push(await r.json());','chamados=chamados.concat(await r.json());')}),
B({...examFiles,'src/api.mjs':examAPI.replace('body.titulo.trim().length>120','body.titulo.trim().length>1000')}),
[C([{path:'/chamados',method:'POST',body:{titulo:' Arranjar '}},{path:'/chamados'}],{resultado:[{status:201,body:{id:1,titulo:'Arranjar',estado:'aberto'}},{status:200,body:[{id:1,titulo:'Arranjar',estado:'aberto'}]}],ficheiros:{dados:[{id:1,titulo:'Arranjar',estado:'aberto'}]}},'API e gravação',false,{engine:'node',kind:'api',files:{'data/chamados.json':'[]'},inspectFiles:{dados:{path:'data/chamados.json',json:true}}}),C([{path:'/chamados',method:'POST',body:{titulo:'x'.repeat(121)}},{path:'/chamados/9',method:'PATCH'}],[{status:422,body:{erro:'Título inválido.'}},{status:404,body:{erro:'Não encontrado.'}}],'Limites e ausência',true,{engine:'node',kind:'api',files:{'data/chamados.json':'[]'}}),C([{path:'/chamados/1',method:'PATCH'},{path:'/chamados'}],[{status:200,body:{id:1,titulo:'A',estado:'concluido'}},{status:200,body:[{id:1,titulo:'A',estado:'concluido'}]}],'Concluir e reler',true,{engine:'node',kind:'api',files:{'data/chamados.json':'[{"id":1,"titulo":"A","estado":"aberto"}]'}}),domCase([{selector:'input[name=titulo]',value:'<b>Teste</b>',event:'input'},{selector:'form',event:'submit',wait:20}],{titulos:read('[data-titulo]','texts'),html:read('li b','count')},{titulos:['<b>Teste</b>'],html:0},'UI cria texto literal'),domCase([{selector:'button[data-concluir="1"]',event:'click',wait:20},{selector:'[name=estado]',value:'aberto',event:'change'}],{total:read('li','count'),vazio:read('.vazio')},{total:0,vazio:'Sem chamados.'},'UI conclui e filtra',true,{initialTickets:[{id:1,titulo:'A',estado:'aberto'}]}),domCase([],{erro:read('.erro')},{erro:'Não foi possível carregar.'},'UI trata falha',true,{failAPI:true})],{runtime:'project',entryFile:'src/api.mjs',files:examStarter,hints:['Divide o trabalho: contrato de dados, repositório, handler e interface. Executa a parte pública antes de acrescentar comportamentos.','Uma aprovação exige tanto a API/persistência como as interações DOM. Não substituas o repositório por dados só em memória.']}),
['O que deves entregar além do código que passa nos casos automáticos?', ['Testes teus, commits e uma explicação que permita rever decisões e autonomia.','Apenas uma captura do resultado verde.','Um ficheiro com a resposta de referência.'],0,'O exame tem revisão funcional e humana; passar casos finitos não demonstra sozinho autonomia.'],{challenge:true,project:'exame-construcao',exam:true}),
L('js-exame-manutencao','Exame B · trabalhar num projeto desconhecido','Investigar e corrigir um bug de reservas, provando a correção com uma regressão.',[
'Abre projetos/exame-manutencao sem começar por reescrever. Lê README, o ticket INC-204 e as chamadas existentes em src/servico.mjs. O cliente relata dois sintomas: não consegue reservar a última unidade e pedidos repetidos do mesmo SKU deixam o stock errado. Reproduz os dois antes de alterar.',
'reservar(stock,pedidos) deve tratar a encomenda como uma operação única. Cada quantidade é um inteiro positivo, todos os SKUs têm de existir e o total pedido por SKU não pode exceder o stock. Em sucesso devolve {ok:true,stock:novo}; se qualquer linha falhar devolve {ok:false,stock:cópiaOriginal}. A entrada nunca é alterada. Um pedido vazio é válido.',
'Entrega src/reservas.mjs e test/regressao.mjs. O teste exporta verificar(reservar): tem de passar na versão correta e falhar no bug de fronteira e no de repetição de SKU. Demonstra o teste vermelho na versão inicial, a correção e a suíte verde. Explica a causa e a escolha de uma cópia de trabalho para impedir efeitos parciais em pedidos recusados.'
],`// Stock inicial: {A:5}\n// Reservar 5 de A → sucesso com A:0 (não há stock negativo).\n// Reservar 2 de A e mais 2 de A → sucesso com A:1.\n// Reservar 3 de A e mais 3 de A → falha com A:5.\n// Nenhum destes pedidos altera o objeto recebido.`,
T('verificar','Escreve asserções para reservar(stock,pedidos) que aceitem a implementação correta e detetem a exclusão da última unidade. Inclui stock {A:5} e pedido de 5; compara o resultado e confirma que a entrada continua A:5.',
'import assert from "node:assert/strict";export function verificar(f){const s={A:5};assert.deepEqual(f(s,[{sku:"A",quantidade:5}]),{ok:true,stock:{A:0}});assert.deepEqual(s,{A:5});}',
'import {deepEqual} from "node:assert/strict";export const verificar=f=>{const original={A:1};deepEqual(f(original,[{sku:"A",quantidade:1}]),{stock:{A:0},ok:true});deepEqual(original,{A:1});};',
'import assert from "node:assert/strict";export function verificar(f){assert.deepEqual(f({A:5},[{sku:"A",quantidade:1}]),{ok:true,stock:{A:4}});}',[C([],{correta:true,limite:true},'Regressão no limite',false,{kind:'test-suite',candidates:candidates.slice(0,2)}),C([],{correta:true,limite:true},'Implementação não depende do nome',true,{kind:'test-suite',candidates:candidates.slice(0,2)})],node),
T('reservar','Corrige reservas e escreve verificar(reservar) com asserções nos dois ficheiros. O contrato é o descrito acima: quantidade positiva inteira, SKU existente, somar pedidos repetidos, permitir a última unidade, não alterar entrada e recusar tudo se alguma linha falhar. A regressão deve detetar os dois bugs iniciais.',
B({'src/reservas.mjs':'export const reservar='+reserveCorrect+';','test/regressao.mjs':reserveTests}),
B({'src/reservas.mjs':'export function reservar(stock,pedidos){const totais=new Map();for(const p of pedidos){if(!Object.hasOwn(stock,p.sku)||!Number.isInteger(p.quantidade)||p.quantidade<=0)return {ok:false,stock:{...stock}};totais.set(p.sku,(totais.get(p.sku)||0)+p.quantidade);}for(const [sku,q] of totais)if(q>stock[sku])return {ok:false,stock:{...stock}};return {ok:true,stock:Object.fromEntries(Object.entries(stock).map(([k,v])=>[k,v-(totais.get(k)||0)]))};}','test/regressao.mjs':reserveTests.replace('const stock={A:5,B:0};','const stock=Object.assign({},{A:5,B:0});')}),
B({'src/reservas.mjs':'export const reservar='+reserveCorrect+';','test/regressao.mjs':'import assert from "node:assert/strict";export function verificar(f){assert.equal(f({A:5},[{sku:"A",quantidade:1}]).ok,true);}'}),
[C([{A:5},[{sku:'A',quantidade:5}]],{ok:true,stock:{A:0}},'Última unidade'),C([{A:5},[{sku:'A',quantidade:2},{sku:'A',quantidade:2}]],{ok:true,stock:{A:1}},'Acumular SKU',true),C([{A:5},[{sku:'A',quantidade:3},{sku:'A',quantidade:3}]],{ok:false,stock:{A:5}},'Recusar sem alteração parcial',true),C([{A:5},[{sku:'X',quantidade:1}]],{ok:false,stock:{A:5}},'SKU inexistente',true),C([{A:0},[]],{ok:true,stock:{A:0}},'Pedido vazio',true),C([],{correta:true,limite:true,duplicados:true},'O teu teste deteta as duas regressões',true,{kind:'test-suite',entry:'verificar',entryFile:'test/regressao.mjs',candidates})],{...node,entryFile:'src/reservas.mjs',files:{'src/reservas.mjs':'// INC-204: a última unidade e SKUs repetidos falham.\nexport const reservar='+reserveBug+';','test/regressao.mjs':'import assert from "node:assert/strict";\nexport function verificar(reservar){\n  // Reproduz os dois sintomas antes da correção.\n}'},hints:['Usa uma cópia de trabalho e compara cada linha com o stock que resta nessa cópia.','O teste precisa de pedido exatamente igual ao stock e de duas linhas do mesmo SKU.']}),
['Porque não escrever diretamente no stock recebido enquanto validas?', ['Uma falha posterior poderia deixar uma reserva parcial e alterar dados do chamador.','Porque objetos nunca podem mudar.','Porque impede usar JSON.'],0,'Uma cópia de trabalho permite recusar o pedido inteiro e preservar o contrato sem efeitos parciais.'],{challenge:true,project:'exame-manutencao',exam:true})
];
