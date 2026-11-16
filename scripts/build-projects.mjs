import {mkdir,readFile,writeFile,access} from 'node:fs/promises';
import {lessons} from '../public/content/advanced.js';
const root=new URL('../',import.meta.url);
async function put(base,name,text,keep=false){const url=new URL(name,base);await mkdir(new URL('./',url),{recursive:true});if(keep){try{await access(url);return;}catch{}}await writeFile(url,text);}
const library={
 'node.mjs':'runtime/node.mjs','node-case.mjs':'runtime/node-case.mjs','dom.mjs':'runtime/dom.mjs',
 'dom-evaluator.js':'public/dom-evaluator.js','submissions.js':'public/submissions.js','evaluator.js':'public/evaluator.js',
 'check.mjs':'scripts/project-check.mjs','project-worker.mjs':'scripts/project-worker.mjs','export.mjs':'scripts/project-export.mjs','server.mjs':'scripts/project-server.mjs'
};
for(const lesson of lessons.filter(l=>l.project)){
 const base=new URL('projetos/'+lesson.project+'/',root),task=lesson.solo;
 const files=task.files||{'main.mjs':task.starter};
 for(const [name,text] of Object.entries(files))await put(base,name,text,true);
 for(const [name,text] of Object.entries(task.fixtures||{}))await put(base,name,text,true);
 const taskMetadata={entry:task.entry,entryFile:task.entryFile,runtime:task.runtime,files:task.files,fixtures:task.fixtures,cases:task.cases};
 await put(base,'task.json',JSON.stringify(taskMetadata,null,2));
 for(const [target,source] of Object.entries(library)){
  let content=await readFile(new URL(source,root),'utf8');
  content=content.replace("'../public/submissions.js'","'./submissions.js'").replace("'../public/dom-evaluator.js'","'./dom-evaluator.js'");
  if(target==='node.mjs')content=content.replace('const candidates=[process.env.CODIGO_NODE,','const candidates=[process.env.CODIGO_NODE,fileURLToPath(new URL("../../../.local/runtime/node.exe",import.meta.url)),');
  await put(base,'tools/'+target,content);
 }
 await put(base,'scripts/install-runtime.mjs',await readFile(new URL('scripts/install-runtime.mjs',root),'utf8'));
 await put(base,'package.json',JSON.stringify({name:'oficina-'+lesson.project,private:true,type:'module',scripts:{test:'node tools/check.mjs',start:'node tools/server.mjs',entregar:'node tools/export.mjs',preparar:'node scripts/install-runtime.mjs'},engines:{node:'>=24.14'}},null,2));
 const api=Boolean(task.files?.['src/api.mjs']),search=lesson.project==='pesquisa',ui=lesson.project==='tarefas'||lesson.project==='exame-construcao';
 await put(base,'project.json',JSON.stringify({api,search}));
 if(api){await put(base,lesson.project==='inventario'?'data/stock.json':'data/chamados.json','[]\n',true);}
 if(ui){
  const storage=lesson.project==='tarefas';
  await put(base,'public/index.html',`<!doctype html><html lang="pt-PT"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${lesson.title}</title><link rel="stylesheet" href="/estilo.css"></head><body><main id="app"></main><script type="module">import {montar} from '/ui.mjs';const root=document.querySelector('#app');root.innerHTML=await(await fetch('/vista.html')).text();await montar(root,${storage?'localStorage':'fetch'});</script></body></html>`);
 }
 if(search){
  await put(base,'public/index.html','<!doctype html><html lang="pt-PT"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Pesquisa da oficina</title></head><body><label for="q">Pesquisar nomes</label><input id="q"><output role="status"></output><script type="module">import {criarPesquisa} from "/src/pesquisa.mjs";const output=document.querySelector("output");const buscar=async q=>{const r=await fetch("/api/pesquisa?q="+encodeURIComponent(q));if(!r.ok)throw Error("HTTP "+r.status);return r.json();};const atualizar=criarPesquisa(buscar,dados=>output.textContent=Array.isArray(dados)?dados.join(", "):dados.erro);document.querySelector("input").oninput=e=>atualizar(e.target.value);</script></body></html>');
 }
 if(lesson.project==='exame-manutencao')await put(base,'src/servico.mjs','// Consumidor existente: não alteres a interface de reservar.\nimport {reservar} from "./reservas.mjs";\nexport function finalizar(stock,encomenda){return reservar(stock,encomenda.linhas);}\n',true);
 if(lesson.project==='modulos')await put(base,'src/demo.mjs','import {gerarRecibo} from "./recibo.mjs";\nconsole.log(gerarRecibo([{preco:500,quantidade:2}]));\n',true);
 const commands=(ui||search||api)?'\n`npm start` abre o servidor de demonstração em http://127.0.0.1:4180.\nMantém o terminal aberto; Ctrl+C termina.\n':'';
 const readme=`# ${lesson.title}\n\n${lesson.objective}\n\n## Ticket e contexto\n\n${lesson.paragraphs.join('\n\n')}\n\n## Critérios de aceitação (antes dos testes)\n\n${task.prompt}\n\n## Arranque no Windows\n\nAbre esta pasta no VS Code. Não há dependências npm nem é preciso npm install.\n\n\`\`\`powershell\nnpm test\n\`\`\`\n\nOs ficheiros iniciais têm trabalho por fazer e os testes devem falhar até o implementares.\nA avaliação usa processos separados, com permissões, e Chrome/Edge para DOM.\nNode 24.14 serve a escola; exercícios Node usam Node >=26.1. Se não o tens:\n\n\`\`\`powershell\nnpm run preparar\n\`\`\`\n\nA preparação descarrega uma vez um Node oficial e verifica SHA-256. Depois funciona offline.\nDentro do repositório pode reutilizar .local/runtime da escola. Para outro executável, define CODIGO_NODE.\n${commands}\n## Entrega e revisão\n\n1. Escreve um teste que reproduza o comportamento antes da correção, quando há ticket.\n2. Implementa por passos e executa npm test.\n3. Acrescenta testes teus em test/*.test.mjs e executa node --test test/*.test.mjs.\n4. Faz commits focados e preenche EXPLICACAO.md.\n5. Executa npm run entregar e importa .local/entrega.json no exercício autónomo da escola.\n\nAutomático: os critérios funcionais em task.json, incluindo limites e erros previstos.\nHumano (0–2 por critério): legibilidade; qualidade dos testes escritos por ti; explicação das decisões; commits.\nProcura pelo menos 1 ponto em cada critério. No exame, inclui ainda demonstração por teclado e\narranque da aplicação; não consideres a revisão humana substituída por resultados verdes.\n\nOs scripts e o servidor de demonstração são ferramentas locais de desenvolvimento: ao executar\nnpm start ou testes adicionais teus, estás a executar o teu código no teu ambiente normal.\nA correção da escola continua separada da interface e do progresso.\n`;
 await put(base,'README.md',readme,true);
 await put(base,'EXPLICACAO.md','# Explicação da entrega\n\n- Contrato implementado:\n- Reprodução e causa (se há ticket):\n- Alteração e decisões:\n- Teste que falhava antes e passa agora:\n- Comandos e resultados:\n- Limitações e revisão pedida:\n- Commits:\n',true);
 await put(base,'.gitignore','.local/\nnode_modules/\n');
 await put(base,'test/meus.test.mjs',"import test from 'node:test';\nimport assert from 'node:assert/strict';\n// Acrescenta aqui os teus testes; este TODO não conta como comportamento verificado.\ntest.todo('Acrescenta um caso normal, uma fronteira e um erro previsto');\n",true);
 console.log('Projeto preparado: '+lesson.project);
}
