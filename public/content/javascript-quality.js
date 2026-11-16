import {L,T,C,B} from './helpers.js';
const node={runtime:'node'};
const suite=(candidates,label,extra=false,options={})=>C([],Object.fromEntries(candidates.map(c=>[c.label,true])),label,extra,{kind:'test-suite',candidates,...options});
const discountCandidates=[
  {label:'correta',correct:true,source:'c=>c<0?null:c>=10000?Math.round(c*.9):c'},
  {label:'limite',correct:false,source:'c=>c<0?null:c>10000?Math.round(c*.9):c'},
  {label:'negativos',correct:false,source:'c=>c>=10000?Math.round(c*.9):c'}
];
const sortCandidates=[
  {label:'correta',correct:true,source:'a=>[...a].sort((x,y)=>x-y)'},
  {label:'mutacao',correct:false,source:'a=>a.sort((x,y)=>x-y)'},
  {label:'ordem',correct:false,source:'a=>[...a].sort()'},
  {label:'duplicados',correct:false,source:'a=>[...new Set(a)].sort((x,y)=>x-y)'}
];
const coupon='(total,codigo)=>typeof codigo==="string"&&codigo.trim().toUpperCase()==="OFICINA10"&&total>=5000?Math.round(total*.9):total';
export const couponTests=`import assert from 'node:assert/strict';
export function verificar(aplicar){
  assert.equal(aplicar(5000,'OFICINA10'),4500); // valor exato do limite
  assert.equal(aplicar(4999,'OFICINA10'),4999); // abaixo do limite
  assert.equal(aplicar(10000,' oficina10 '),9000); // normalização
  assert.equal(aplicar(10000,'OUTRO'),10000); // cupão não conhecido
}`;
export const lessons=[
L('js-testes','Escrever testes que encontram bugs','Demonstrar que um teste aceita código correto e deteta regressões concretas.',[
'Um teste tem preparação, ação e verificação. Usa uma asserção para comparar o resultado observado com o esperado. Se o próprio teste calcula a expectativa copiando a implementação, ambos podem repetir o mesmo erro. Escolhe expectativas pequenas que consegues justificar a partir do enunciado.',
'node:test descobre e executa testes locais; node:assert/strict fornece equal, deepEqual e throws. Uma falha deve apontar para o comportamento em falta. Para um bug, escreve primeiro um teste que falha no código antigo, faz a menor correção e confirma que o mesmo teste passa.',
'Nesta aula, a tua entrega é uma função de teste que recebe uma implementação. O avaliador chama-a com uma versão correta e versões defeituosas. A correta deve passar sem lançar; as defeituosas devem fazer uma asserção falhar. Isto verifica a utilidade do teste, além da existência de um ficheiro com esse nome.'
],`import assert from 'node:assert/strict';\nexport function verificar(totalFinal){\n  assert.equal(totalFinal(10000),9000); // prova o limite do ticket\n  assert.equal(totalFinal(9999),9999); // protege o ramo sem desconto\n  assert.equal(totalFinal(-1),null); // erro previsto no contrato\n}`, 
T('verificar','Escreve um teste para totalFinal(c): negativos dão null; a partir de 10000 inclusive aplica 10% e Math.round; abaixo mantém o valor. Usa asserções que aceitem a função correta e recusem uma versão que exclui 10000 e outra que não trata negativos.',
'import assert from "node:assert/strict";export function verificar(f){assert.equal(f(10000),9000);assert.equal(f(-1),null);assert.equal(f(9999),9999);}',
'import {deepEqual} from "node:assert/strict";export function verificar(f){deepEqual([f(-1),f(9999),f(10000)],[null,9999,9000]);}',
'import assert from "node:assert/strict";export function verificar(f){assert.equal(f(20000),18000);}',[suite(discountCandidates.slice(0,2),'Proteger limite'),suite(discountCandidates,'Proteger também erros previstos',true)],{...node,hints:['Um teste só com 20000 não distingue > de >=.','Acrescenta 10000 e -1, com expectativas explícitas.']}),
T('verificar','Testa ordenar(numeros): devolve números por ordem crescente, preservando repetições e sem alterar a entrada. O teu teste deve detetar ordenação textual, remoção de duplicados e mutação. Deve aceitar a versão correta.',
'import assert from "node:assert/strict";export function verificar(f){const a=[10,2,2],antes=[...a];assert.deepEqual(f(a),[2,2,10]);assert.deepEqual(a,antes);assert.deepEqual(f([]),[]);}',
'import {deepEqual} from "node:assert/strict";export function verificar(f){const x=[3,20,3,1];deepEqual(f(x),[1,3,3,20]);deepEqual(x,[3,20,3,1]);}',
'import assert from "node:assert/strict";export function verificar(f){assert.deepEqual(f([2,1]),[1,2]);}',[suite(sortCandidates,'Testes de comportamento'),suite(sortCandidates,'A mesma suíte não depende de nomes internos',true)],{...node,hints:['10 e 2 distinguem ordem numérica de ordem textual.','Guarda uma cópia da entrada e verifica-a depois da chamada.']}),
['Um teste que só passa na função correta é suficiente se nunca falha no bug conhecido?', ['Não: deve demonstrar que deteta a regressão.','Sim, basta existir.','Só precisa de ter muitos asserts.'],0,'A prova de regressão exige falhar antes e passar depois da correção.']),
L('js-depuracao','Depurar com uma hipótese','Reproduzir uma falha mínima e confirmar a causa antes de corrigir.',[
'Começa pelo sintoma e por uma entrada pequena que o reproduza. Lê a stack trace desde o primeiro ponto do teu código. Formula uma hipótese concreta, como "a comparação exclui o fim do intervalo", em vez de alterar várias linhas ao acaso. Um exemplo mínimo reduz o número de explicações possíveis.',
'No VS Code, abre o projeto, coloca um breakpoint e escolhe executar com o depurador Node. Inspeciona argumentos e variáveis antes da linha que decide o resultado. Step over executa a linha; step into entra numa chamada; a stack mostra quem chamou quem. Também podes iniciar node --inspect-brk src/demo.mjs e ligar um depurador local.',
'Depois de identificar a causa, transforma a reprodução num teste de regressão. Remove logs temporários que contenham dados desnecessários. A correção deve explicar o porquê, não apenas dizer que uma linha mudou. Os exercícios abaixo são tickets com fronteiras inclusivas e tipos definidos.'
],`// Ticket: um registo do último dia não aparece.\nconst registo={data:'2026-04-30'};\nconst fim='2026-04-30';\nconsole.log(registo.data < fim); // false: a igualdade ficou excluída\nconsole.log(registo.data <= fim); // true: o contrato inclui esse dia`,
T('noPeriodo','Recebe registos {id,data}, inicio e fim em YYYY-MM-DD válidos, com inicio<=fim. Devolve os registos cuja data está entre inicio e fim inclusive, na ordem original, sem mutação.',
'export const noPeriodo=(a,i,f)=>a.filter(r=>r.data>=i&&r.data<=f);',
'export function noPeriodo(a,inicio,fim){const r=[];for(const x of a)if(!(x.data<inicio||x.data>fim))r.push(x);return r;}',
'export const noPeriodo=(a,i,f)=>a.filter(r=>r.data>i&&r.data<f);',[C([[{id:1,data:'2026-04-15'}],'2026-04-01','2026-04-30'],[{id:1,data:'2026-04-15'}],'Meio do período'),C([[{id:1,data:'2026-04-01'},{id:2,data:'2026-04-30'}],'2026-04-01','2026-04-30'],[{id:1,data:'2026-04-01'},{id:2,data:'2026-04-30'}],'As duas fronteiras',true)],{...node,starter:'export function noPeriodo(registos,inicio,fim) {\n  return registos.filter(r=>r.data>inicio && r.data<fim); // ticket: faltam dias\n}',hints:['Com datas ISO completas, a comparação textual preserva esta ordem.','O enunciado inclui ambos os extremos.']}),
T('encontrarVenda','Recebe vendas [{id,total}] com ids inteiros únicos e um id numérico. Devolve a venda correspondente ou null. Não confundas o id 0 com ausência e não devolvas um erro se não existir.',
'export const encontrarVenda=(a,id)=>a.find(v=>v.id===id)??null;',
'export function encontrarVenda(vendas,id){for(const venda of vendas)if(venda.id===id)return venda;return null;}',
'export const encontrarVenda=(a,id)=>id?(a.find(v=>v.id===id)??null):null;',[C([[{id:2,total:50}],2],{id:2,total:50},'Encontrada'),C([[{id:0,total:0}],0],{id:0,total:0},'Zero é identificador',true),C([[],9],null,'Ausente',true)],node),
['Qual é uma boa primeira hipótese para um bug que só ocorre no último dia?', ['A comparação pode excluir a igualdade no fim do período.','É necessário reescrever toda a aplicação.','O Git está a alterar as datas.'],0,'Uma hipótese pequena e verificável orienta o breakpoint e o teste de regressão.']),
L('js-refatoracao','Refatorar sem alterar o contrato','Melhorar a organização enquanto preservas casos normais, limites e efeitos.',[
'Refatorar altera a estrutura interna sem mudar o comportamento acordado. Antes de extrair funções ou mudar uma coleção, protege os ramos existentes com testes. Uma melhoria de nomes não deve apagar um caso de erro ou alterar a ordem que um consumidor espera.',
'Uma função pequena pode revelar uma regra de domínio: calcular portes é diferente de formatar uma etiqueta. Evita extrair uma abstração só porque duas linhas se parecem; procura um significado comum e uma razão de mudança. Nomes devem explicar o papel, não repetir o tipo.',
'Mantém alterações pequenas e verifica a suíte entre passos. Quando encontrares um comportamento errado durante a refatoração, regista-o e separa a correção num teste e commit próprios. Misturar reorganização e mudança de regras dificulta rever e localizar uma regressão.'
],`function portes(total,zona){\n  if(zona==='ilhas')return 1500; // regra diferente da entrega continental\n  if(zona!=='continente')return null; // entrada prevista como inválida\n  return total>=5000?0:500; // limite inclusivo\n}`, 
T('portes','Recebe total em cêntimos não negativo e zona. Ilhas custa sempre 1500. Continente custa 500 abaixo de 5000 e 0 a partir de 5000. Outra zona devolve null.',
'export function portes(t,z){if(z==="ilhas")return 1500;if(z!=="continente")return null;return t>=5000?0:500;}',
'export const portes=(t,z)=>z==="ilhas"?1500:z==="continente"?(t<5000?500:0):null;',
'export const portes=(t,z)=>t>=5000?0:z==="ilhas"?1500:500;',[C([2000,'continente'],500,'Portes normais'),C([5000,'continente'],0,'Limite gratuito',true),C([9000,'ilhas'],1500,'Não aplicar regra continental',true),C([20,'outra'],null,'Zona desconhecida',true)],node),
T('juntarClientes','Recebe um array de {id,nome}, com id inteiro. Para cada id, mantém a última versão do nome, mas conserva a ordem da primeira ocorrência do id. Devolve array de objetos sem alterar entradas.',
'export function juntarClientes(a){const m=new Map();for(const p of a)m.set(p.id,{id:p.id,nome:p.nome});return [...m.values()];}',
'export function juntarClientes(a){const ids=[];for(const p of a)if(!ids.includes(p.id))ids.push(p.id);return ids.map(id=>({...a.findLast(p=>p.id===id)}));}',
'export function juntarClientes(a){return a.filter((p,i)=>a.findIndex(x=>x.id===p.id)===i);}',[C([[{id:2,nome:'A'},{id:1,nome:'B'},{id:2,nome:'Novo'}]],[{id:2,nome:'Novo'},{id:1,nome:'B'}],'Atualizar sem mover'),C([[]],[],'Sem clientes',true)],{...node,hints:['Map conserva a ordem de primeira inserção da chave.','set substitui o valor sem mover a posição.']}),
['Como reduzir o risco numa refatoração?', ['Proteger comportamento e fazer passos pequenos verificáveis.','Mudar regras e nomes ao mesmo tempo sem testes.','Apagar todos os casos de erro.'],0,'Testes e passos pequenos tornam a preservação do contrato verificável.']),
L('js-manutencao','Desafio · entregar um ticket com regressão','Corrigir código existente e incluir um teste que prova o bug anterior.',[
'Ticket OF-008 — O cupão OFICINA10 deve retirar 10% em compras de pelo menos 5000 cêntimos, incluindo o limite. O código existente usa > e não aceita o cupão com espaços e minúsculas. Corrige sem mudar a assinatura aplicar(total,codigo). Outros cupões mantêm o total.',
'A entrega inclui src/cupao.mjs e test/regressao.mjs. Neste último, exporta verificar(aplicar) e escreve asserções reais. O avaliador executa o teu código de produção e chama o teu teste contra versões corretas e defeituosas. Não basta um teste que só passa depois; tem de falhar quando o bug é reintroduzido.',
'Abre projetos/manutencao para a versão com ficheiros, histórico explicado e comandos. Cria um commit com o teste que reproduz, outro com a correção, e uma explicação breve. A revisão deve conseguir ligar o ticket, a causa, o teste e a mudança sem precisar de reconstruir a conversa.'
],`// test/regressao.mjs\nimport assert from 'node:assert/strict';\nexport function verificar(aplicar){\n  assert.equal(aplicar(5000,'OFICINA10'),4500); // antes falhava\n  assert.equal(aplicar(4999,'OFICINA10'),4999); // evita alargar o desconto\n}`, 
T('aplicar','Recebe total inteiro não negativo e codigo string. Se codigo.trim().toUpperCase() for OFICINA10 e total>=5000, devolve Math.round(total*.9). Caso contrário mantém o total.',
'export const aplicar='+coupon+';',
'export function aplicar(t,c){if(t<5000||c.trim().toUpperCase()!=="OFICINA10")return t;return Math.round(t*0.9);}',
'export const aplicar=(t,c)=>c==="OFICINA10"&&t>5000?Math.round(t*.9):t;',[C([10000,'OFICINA10'],9000,'Desconto'),C([5000,' oficina10 '],4500,'Limite e normalização',true),C([4999,'OFICINA10'],4999,'Abaixo',true)],node),
T('aplicar','Entrega a correção e a regressão nos dois ficheiros. aplicar segue o contrato guiado. verificar(aplicar) deve aceitar a versão correta e rejeitar o bug de limite e o de normalização, usando asserções.',
B({'src/cupao.mjs':'export const aplicar='+coupon+';','test/regressao.mjs':couponTests}),
B({'src/cupao.mjs':'export function aplicar(t,c){return t<5000||c.trim().toUpperCase()!=="OFICINA10"?t:Math.round(.9*t);}','test/regressao.mjs':'import {deepEqual} from "node:assert/strict";export function verificar(f){deepEqual([f(5000,"OFICINA10"),f(10000," oficina10 "),f(4999,"OFICINA10")],[4500,9000,4999]);}'}),
B({'src/cupao.mjs':'export const aplicar='+coupon+';','test/regressao.mjs':'import assert from "node:assert/strict";export function verificar(f){assert.equal(f(10000,"OFICINA10"),9000);}'}),
[C([5000,'oficina10'],4500,'Código corrigido'),suite([{label:'correta',correct:true,source:coupon},{label:'limite',correct:false,source:'(t,c)=>c.trim().toUpperCase()==="OFICINA10"&&t>5000?Math.round(t*.9):t'},{label:'normalizacao',correct:false,source:'(t,c)=>c==="OFICINA10"&&t>=5000?Math.round(t*.9):t'}],'O teste prova a regressão',true,{entry:'verificar',entryFile:'test/regressao.mjs'})],{...node,entryFile:'src/cupao.mjs',files:{'src/cupao.mjs':'export const aplicar=(total,codigo)=>codigo==="OFICINA10"&&total>5000?Math.round(total*.9):total;','test/regressao.mjs':'import assert from "node:assert/strict";\nexport function verificar(aplicar) {\n  // Escreve primeiro o teste que falha no bug.\n}'},hints:['A correção e o teste são entregas distintas, ambas verificadas.','Cobre 5000 e uma forma normalizada do cupão; uma compra de 10000 com cupão exato não encontra estes bugs.']}),
['Que evidência torna uma regressão convincente?', ['O mesmo teste falha no código antigo e passa no corrigido.','A mensagem do commit diz corrigido.','O ficheiro tem muitas linhas.'],0,'A execução nas duas versões liga a mudança à falha concreta.'],{challenge:true,project:'manutencao'})
];
