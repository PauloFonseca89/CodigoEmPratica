// Revisão pedagógica dos módulos 1 e 2. Os contratos antigos mantêm-se.
import {L,T,C} from './helpers.js';

const suite=(candidates,label,extra=false)=>C([],Object.fromEntries(candidates.map(c=>[c.label,true])),label,extra,{kind:'assertions',candidates});
const doubleCandidates=[
  {label:'correta',correct:true,source:'n=>n*2'},
  {label:'somaEmVezDeDobro',correct:false,source:'n=>n+2'},
  {label:'zeroIncorreto',correct:false,source:'n=>n===0?2:n*2'}
];
const shippingCandidates=[
  {label:'correta',correct:true,source:'n=>n>=50?0:5'},
  {label:'limiteExcluido',correct:false,source:'n=>n>50?0:5'},
  {label:'sempreGratis',correct:false,source:'n=>0'},
  {label:'semprePago',correct:false,source:'n=>5'}
];
const contactCandidates=[
  {label:'correta',correct:true,source:'p=>({nome:p.nome.trim(),apelido:p.apelido.trim()})'},
  {label:'alteraEntrada',correct:false,source:'p=>{p.nome=p.nome.trim();p.apelido=p.apelido.trim();return p;}'},
  {label:'naoLimpaApelido',correct:false,source:'p=>({nome:p.nome.trim(),apelido:p.apelido})'}
];

const conversions=L('js-conversoes','Converter e comparar com intenção','Distinguir texto de números e validar uma conversão antes de fazer contas.',[
  'Uma expressão produz um valor. Em 3 + 2, + soma números. Em "3" + 2, + converte o número em texto e junta as partes: "32". Esta conversão automática chama-se coerção. Não concluas que todos os operadores fazem o mesmo: "3" * 2 produz 6. Prefere converter explicitamente para tornar a intenção visível.',
  'Number(texto) tenta converter o texto completo em número: Number(" 2.5 ") dá 2.5, Number("2kg") dá NaN (um valor que significa número inválido). Number.isFinite(valor) devolve true só para números finitos: rejeita NaN, Infinity e texto. Não uses valor === NaN: NaN nem é igual a si próprio. String(12) faz a conversão inversa e produz "12".',
  'texto.trim() chama o método trim, que devolve texto sem espaços nas pontas; não altera a string. Number("") e Number("   ") dão 0. Se vazio significa falta de dados, verifica texto.trim() === "" antes de Number. O ponto acede ao método e () chama-o. Os argumentos dos exercícios são descritos pelo contrato: não tens de aceitar formatos que ele não permite.',
  '=== compara valor e tipo: 0 === "0" é false. !== significa diferente em valor ou tipo. == pode converter: 0 == "0" é true. typeof texto !== "string" verifica se o valor não é texto. if (condicao) { return null; } termina a função quando a condição é verdadeira; caso contrário, continua na linha seguinte. null será o sinal explícito de entrada inválida nestes exercícios.',
  '< significa menor e > maior; <= e >= incluem a igualdade. n < 0 identifica negativos; n >= 0 inclui zero. As comparações devolvem booleanos true ou false. Vais aprofundar os ramos na aula seguinte; aqui podes rejeitar uma entrada de cada vez com if e return, seguindo o exemplo.',
  'Prevê antes de executar: Number("0"), Number(" "), "5" + 1 e Number("5") + 1. As respostas são 0, 0, "51" e 6. Explica por que as duas primeiras têm o mesmo resultado apesar de representarem intenções diferentes. Erro frequente: fazer a conversão antes de decidir o que significa um campo vazio.'
],`function lerPeso(texto) {
  if (typeof texto !== "string") { return null; } // protege a chamada a trim
  if (texto.trim() === "") { return null; } // ausência não é zero
  const peso = Number(texto); // só agora converte
  if (Number.isFinite(peso) === false) { return null; }
  return peso;
}
console.log(lerPeso(" 0 ")); // 0, número válido
console.log(lerPeso(" ")); // null, não foi preenchido`,
T('lerQuantidade','Recebe qualquer valor. Aceita apenas strings não vazias depois de trim que Number converta num número finito >= 0. Devolve esse número; nos restantes casos devolve null. Aceita zero e frações; não aceites texto parcial como "2kg".',
  'function lerQuantidade(t){if(typeof t!=="string")return null;if(t.trim()==="")return null;const n=Number(t);if(Number.isFinite(n)===false)return null;if(n<0)return null;return n;}',
  'function lerQuantidade(t){if(typeof t==="string"){if(t.trim()!==""){const n=Number(t);if(Number.isFinite(n)){if(n>=0)return n;}}}return null;}',
  'function lerQuantidade(t){const n=Number(t);if(Number.isFinite(n)&&n>=0)return n;return null;}',
  [C([' 2.5 '],2.5,'Quantidade preenchida'),C(['0'],0,'Zero válido',true),C([' '],null,'Espaços não são quantidade',true),C([3],null,'Não converter tipos não autorizados',true),C(['2kg'],null,'Texto parcial',true),C(['-1'],null,'Sem negativos',true),C(['Infinity'],null,'Número não finito',true)],
  {starter:'function lerQuantidade(texto) {\n  if (typeof texto !== "string") { return null; }\n  // Distingue vazio de zero antes de converter.\n}',hints:['Há três decisões diferentes: tipo, preenchimento e número permitido.','Verifica trim vazio; depois usa Number e Number.isFinite; por fim rejeita negativos.'],notes:['A ordem impede chamar trim num número e aceitar vazio como zero.','A validação não rejeita o número zero por o confundir com false.']}),
T('mesmoCodigo','Recebe dois valores, cada um uma string ou um número finito. Devolve true apenas quando o valor E o tipo são iguais; caso contrário, false. Não normalizes espaços nem maiúsculas. Os códigos "7" e 7 são diferentes.',
  'function mesmoCodigo(a,b){return a===b;}',
  'function mesmoCodigo(a,b){if(typeof a!==typeof b)return false;if(a!==b)return false;return true;}',
  'function mesmoCodigo(a,b){return a==b;}',
  [C(['A','A'],true,'Mesmo código'),C(['7',7],false,'Mesmo aspeto, tipos diferentes',true),C([0,0],true,'Zero é um código',true),C(['A','a'],false,'Maiúsculas contam',true),C([' A','A'],false,'Espaços contam',true)],
  {starter:'function mesmoCodigo(primeiro, segundo) {\n\n}',hints:['A conversão automática apagaria informação do código.','Uma comparação estrita já produz o booleano pedido.'],notes:['=== compara os valores sem converter os tipos.','Não aplicar trim preserva a distinção exigida pelo contrato.']}),
['Qual é a validação que distingue um campo vazio de um zero escrito?', ['Converter com Number e aceitar se o resultado for 0.','Verificar o texto vazio depois de trim antes de converter.','Usar == para comparar tudo com zero.'],1,'Number converte ambos em zero; a verificação de preenchimento tem de acontecer antes.']);

const testing=L('js-testes-iniciais','Testar, observar e corrigir','Escrever testes que encontram uma fronteira errada e acompanhar a execução com um breakpoint.',[
  'Um teste é um pequeno programa que prepara uma entrada, chama a operação e compara o resultado com uma expectativa retirada do enunciado. A expectativa não deve repetir a fórmula que estás a testar: escolhe números pequenos e calcula o resultado à mão. Para uma regra "a partir de 50", prepara 49, 50 e 51.',
  'Podes passar uma função como argumento, tal como passaste números. function verificar(operacao) recebe uma função e operacao(3) chama-a. O avaliador fornece essa operação: não a implementes nem a substituas dentro de verificar. Escreve chamadas e verificações. A tua função de teste termina normalmente quando as expectativas se confirmam.',
  'throw new Error("mensagem") cria e lança um erro: a chamada termina com uma falha em vez de um resultado normal. Usa if (obtido !== esperado) { throw new Error("explicação"); }. Isto é uma asserção, uma verificação que denuncia uma diferença. Um teste que lança sempre rejeita também código correto e não é válido. Um teste que nunca verifica nada deixa passar os bugs.',
  'Guarda o exemplo num ficheiro testes.js no VS Code. Clica à esquerda do número da linha do if para colocar um breakpoint (ponto de paragem). Em Executar e Depurar, escolhe executar o ficheiro com Node.js. Observa n e obtido no painel Variáveis; usa F10 (passar à frente) para executar uma linha. Com n=3, a operação errada dá 5, e a condição esperada obtido !== 6 é verdadeira. Depois da correção dá 6 e deixa de lançar. Se ainda não tiveres VS Code, acompanha a mesma sequência numa tabela no caderno.',
  'A avaliação chama os teus testes com versões corretas e com bugs descritos no enunciado. Cada campo true no resultado significa que o teu teste aceitou uma correta ou rejeitou uma defeituosa. Se limiteExcluido aparecer false, falta um teste na fronteira. Isto verifica a utilidade dos testes; a utilização real do depurador e a clareza das mensagens exigem demonstração humana.',
  'Depois desta aula, aplica o mesmo ciclo ao ticket de desconto: escreve uma expectativa que falha antes da mudança, corrige e executa exatamente o mesmo teste. Guarda ambos os resultados e explica a diferença. Evita mudar a expectativa para a fazer coincidir com o bug.'
],`function verificar(dobro) {
  const obtido = dobro(3); // prepara 3, chama a função recebida
  if (obtido !== 6) { // breakpoint: compara a observação com o contrato
    throw new Error("O dobro de 3 deve ser 6.");
  }
}
function errado(n) { return n + 2; } // 3 dá 5: o teste falha
function correto(n) { return n * 2; } // 3 dá 6: passa
verificar(correto); // troca por errado para observar a falha`,
T('verificar','Escreve verificar(dobro). A operação recebida deve devolver n * 2 para qualquer número finito. O teu teste deve aceitar as versões corretas e lançar um erro numa versão que soma 2 em vez de multiplicar e noutra que devolve 2 para zero. Chama a operação com casos escolhidos por ti; não a redefinas.',
  'function verificar(f){if(f(3)!==6)throw new Error("Dobro de 3");if(f(0)!==0)throw new Error("Dobro de zero");}',
  'function verificar(operacao){const zero=operacao(0);if(zero!==0)throw new Error("Zero deve continuar zero");const negativo=operacao(-4);if(negativo!==-8)throw new Error("Dobro negativo");}',
  'function verificar(f){if(f(2)!==4)throw new Error("Dobro de 2");}',
  [suite(doubleCandidates,'Os teus testes distinguem as três versões'),suite([{...doubleCandidates[0],source:'function(n){return n+n;}'},...doubleCandidates.slice(1)],'Outra implementação correta',true)],
  {starter:'function verificar(dobro) {\n  const obtido = dobro(3);\n  if (obtido !== 6) { throw new Error("Dobro de 3"); }\n  // Acrescenta a fronteira que ainda falta.\n}',hints:['Com 2, somar 2 e multiplicar por 2 dão ambos 4. Escolhe outra entrada.','Zero encontra o segundo bug; uma entrada como 3 encontra o primeiro.'],notes:['O resultado esperado vem da regra e de uma conta manual.','As duas chamadas distinguem os bugs sem rejeitar uma implementação correta diferente.']}),
T('verificar','Escreve verificar(portes). A operação recebe total em euros, um número finito não negativo. Deve devolver 5 abaixo de 50 e 0 a partir de 50 inclusive. Os teus testes devem aceitar as versões corretas e rejeitar três bugs: usar > 50, cobrar sempre 0 e cobrar sempre 5. Lança um erro quando uma expectativa falhar.',
  'function verificar(f){if(f(49)!==5)throw new Error("Compra abaixo");if(f(50)!==0)throw new Error("Limite gratuito");}',
  'function verificar(portes){if(portes(0)!==5)throw new Error("Sem compra");if(portes(50)!==0)throw new Error("Cinquenta inclui portes gratuitos");if(portes(80)!==0)throw new Error("Acima");}',
  'function verificar(f){if(f(20)!==5)throw new Error("Compra pequena");if(f(80)!==0)throw new Error("Compra grande");}',
  [suite(shippingCandidates,'Regressão dos portes'),suite([{...shippingCandidates[0],source:'n=>{if(n<50)return 5;return 0;}'},...shippingCandidates.slice(1)],'Aceitar outra organização dos ramos',true)],
  {starter:'function verificar(portes) {\n  // Escolhe expectativas a partir do contrato.\n}',hints:['Escolhe um exemplo que distinga cada bug da regra correta.','A compra de exatamente 50 é essencial; uma compra menor protege o ramo pago.'],notes:['O caso 50 falha quando a igualdade foi excluída.','Uma compra abaixo do limiar rejeita portes sempre grátis. Um teste acima, sozinho, não encontra a regressão de fronteira.']}),
['Um teste passa antes e depois de corrigir um bug. O que falta provar?', ['Que tem muitas linhas.','Que o teste consegue reproduzir e detetar o bug concreto.','Que a expectativa copia a implementação.'],1,'Uma regressão útil falha no código defeituoso e passa quando a regra é cumprida.']);

const references=L('js-referencias','Referências, cópias e refatoração','Atualizar uma reserva sem alterar a entrada e escrever uma regressão de mutação.',[
  'Uma variável que contém um objeto guarda uma referência a esse objeto. const b = a não copia os dados: ambos os nomes permitem chegar ao mesmo objeto. Se fizeres b.lugares = 0, a.lugares também passa a 0. Esta alteração observável chama-se mutação. const impede atribuir outro objeto a b; não congela as propriedades do objeto.',
  'Para uma reserva simples, {id: reserva.id, lugares: novoValor} constrói um objeto novo. A sintaxe {...reserva, lugares: novoValor} também cria um objeto: ... copia as propriedades e a propriedade escrita depois substitui lugares na cópia. Esta cópia é superficial. Se houvesse um objeto dentro de reserva, esse objeto continuaria partilhado; vais praticar cópias aninhadas em js-scope.',
  'Para comparar dados em testes, dois objetos separados não são ===, mesmo com o mesmo conteúdo. Compara as propriedades relevantes: obtido.nome === "Ana". Para provar que não houve mutação, verifica também pessoa.nome depois da chamada. Guardar const antes = pessoa não guarda uma fotografia: guarda outra referência ao mesmo objeto. Neste exercício, os campos são strings; guardar cada valor ou escrever a expectativa literal permite detetar a alteração.',
  'Refatorar é reorganizar código preservando o comportamento. Primeiro protege a saída e os efeitos com um teste; depois substitui a escrita nas propriedades recebidas pela construção do resultado acordado. Quando a ausência de mutação já faz parte do contrato, corrigir uma mutação é uma correção de bug. Separar essa correção de uma refatoração posterior torna a revisão mais clara.',
  'No exemplo, prevê original.lugares depois de cada chamada antes de ler os comentários. No VS Code, coloca um breakpoint no return, observa original e resultado e confirma que são objetos separados. Os exercícios avaliam saída e preservação dos dados; explicar por que uma cópia superficial chega neste domínio faz parte da revisão humana.'
],`const original = { id: 7, lugares: 2 };
const alias = original; // segundo nome, mesmo objeto
alias.lugares = 3; // original.lugares também passa a 3
function comLugares(reserva, lugares) {
  return { id: reserva.id, lugares: lugares }; // cria outro objeto
}
const resultado = comLugares(original, 4);
console.log(original.lugares); // 3: a função não o alterou
console.log(resultado.lugares); // 4
console.log(resultado === original); // false: identidades diferentes`,
T('alterarLugares','Completa alterarLugares(reserva, lugares). reserva tem exatamente {id, lugares}, ambos inteiros não negativos; lugares também é um inteiro não negativo. Devolve um novo objeto com o mesmo id e o novo número de lugares, incluindo zero, sem alterar a reserva original.',
  'function alterarLugares(r,n){return {id:r.id,lugares:n};}',
  'function alterarLugares(reserva,lugares){return {...reserva,lugares:lugares};}',
  'function alterarLugares(r,n){const copia=r;copia.lugares=n;return copia;}',
  [C([{id:7,lugares:2},4],{id:7,lugares:4},'Mudar quantidade sem efeito no original'),C([{id:0,lugares:3},0],{id:0,lugares:0},'Identificador e quantidade zero',true)],
  {starter:'function alterarLugares(reserva, lugares) {\n  const copia = reserva; // bug: ainda é o mesmo objeto\n  copia.lugares = lugares;\n  return copia;\n}',hints:['O segundo nome não cria uma cópia. Constrói um objeto no return.','Podes escrever as duas propriedades explicitamente ou usar spread e substituir lugares.'],notes:['A construção do objeto evita escrever nas propriedades recebidas.','Zero é um valor de quantidade válido e mantém-se sem fallback.']}),
T('verificar','Escreve verificar(limparContacto). A operação recebe {nome, apelido}, duas strings, e devolve um novo objeto com ambas as strings sem espaços nas pontas, sem alterar a entrada. Aceita as corretas e rejeita uma versão que altera o objeto recebido e outra que não limpa o apelido. Confirma os dois campos do resultado E os dois campos originais depois da chamada. Não uses === entre objetos para comparar o conteúdo.',
  'function verificar(f){const p={nome:" Ana ",apelido:" Sousa "};const r=f(p);if(r.nome!=="Ana")throw new Error("Nome");if(r.apelido!=="Sousa")throw new Error("Apelido");if(p.nome!==" Ana ")throw new Error("Nome original alterado");if(p.apelido!==" Sousa ")throw new Error("Apelido original alterado");}',
  'function verificar(limpar){const entrada={nome:" Rui ",apelido:" Lima "};const nome=entrada.nome;const apelido=entrada.apelido;const saida=limpar(entrada);if(saida.nome!=="Rui")throw new Error("Nome");if(saida.apelido!=="Lima")throw new Error("Apelido");if(entrada.nome!==nome)throw new Error("Mutação do nome");if(entrada.apelido!==apelido)throw new Error("Mutação do apelido");}',
  'function verificar(f){const p={nome:" Ana ",apelido:" Sousa "};const r=f(p);if(r.nome!=="Ana")throw new Error("Nome");if(r.apelido!=="Sousa")throw new Error("Apelido");}',
  [suite(contactCandidates,'Saída correta e entrada preservada'),suite([{...contactCandidates[0],source:'p=>{const r={...p};r.nome=r.nome.trim();r.apelido=r.apelido.trim();return r;}'},...contactCandidates.slice(1)],'Refatoração correta continua a passar',true)],
  {starter:'function verificar(limparContacto) {\n\n}',hints:['Um resultado limpo não prova que a entrada foi preservada.','Usa espaços nos dois campos e verifica também os valores originais depois da chamada.'],notes:['Os espaços nos dois campos tornam observáveis os dois bugs.','Comparar os campos originais depois da operação protege o efeito, além da saída.']}),
['Porque não basta guardar const antes = pessoa para verificar mutação?', ['Porque const apaga as propriedades.','Porque antes e pessoa apontam para o mesmo objeto.','Porque só arrays podem ser alterados.'],1,'Uma referência adicional acompanha as alterações do mesmo objeto; guarda os valores que precisas de comparar.']);

// Funções iniciais oferecem outros dados; suítes recebem outra implementação correta.
const practice={
  totalLinha:[C([3.5,2],7,'Duas entradas de museu'),C([0,9],0,'Entrada gratuita')],
  saldo:[C([5,2,10],-3,'Caixa com saída superior'),C([7,0,0],7,'Caixa sem movimentos')],
  maiorDeIdade:[C([18],true,'Fronteira de acesso'),C([16],false,'Participante menor')],
  estadoStock:[C([5],'baixo','Armazém no limite'),C([6],'disponível','Armazém reabastecido'),C([-2],'inválido','Contagem inválida')],
  temDesconto:[C([10000],true,'Ticket repetido no limite'),C([9999],false,'Um cêntimo abaixo')],
  totalFinal:[C([11005],9905,'Outra compra com arredondamento'),C([9999],9999,'Compra abaixo do limiar'),C([-3],null,'Outra entrada negativa')],
  somaAte:[C([7],28,'Sete dias de acumulação'),C([0],0,'Nenhum dia')],
  contarPares:[C([9],4,'Nove posições'),C([2],1,'Primeiro par')],
  naoNegativos:[C([[0,-8,4,4]],[0,4,4],'Novas leituras, mesma regra')],
  etiquetas:[C([['  porto ','','LISBOA  ']],['PORTO','','LISBOA'],'Etiquetas de destinos')],
  totalCarrinho:[C([[{preco:75,quantidade:4},{preco:500,quantidade:0}]],300,'Carrinho de papelaria')],
  nomeCompleto:[C([{nome:' ',apelido:' Reis '}],'Reis','Outro contacto incompleto')],
  totalPago:[C([[{id:8,estado:'pendente',total:300},{id:2,estado:'paga',total:40}]],40,'Outro fecho de caixa')],
  resumoPagas:[C([[{id:8,estado:'paga',total:0},{id:2,estado:'cancelada',total:300},{id:4,estado:'paga',total:90}]],{total:90,ids:[8,4]},'Outro dia, ordem não crescente')],
  lerQuantidade:[C([' 0 '],0,'Campo zero'),C(['3px'],null,'Outro sufixo inválido')],
  mesmoCodigo:[C([0,'0'],false,'Código de reserva com tipos diferentes'),C(['R','r'],false,'Código distingue maiúsculas')],
  alterarLugares:[C([{id:9,lugares:8},1],{id:9,lugares:1},'Outra reserva')]
};

const extraCases={
  totalLinha:[C([0,5],0,'Preço zero',true)],
  saldo:[C([1.5,2.5,1],3,'Movimentos fracionários',true)],
  maiorDeIdade:[C([130],true,'Idade máxima do contrato',true)],
  estadoStock:[C([1],'baixo','Primeiro valor do intervalo baixo',true)],
  naoNegativos:[C([[-4,-2]],[],'Todas as leituras rejeitadas',true)],
  etiquetas:[C([['   ',' a a ']],['','A A'],'Espaços interiores preservados',true)],
  totalCarrinho:[C([[{preco:0,quantidade:4},{preco:90,quantidade:0}]],0,'Preço e quantidade zero',true)],
  totalPago:[C([[{id:1,estado:'PAGA',total:80},{id:2,estado:'paga',total:0}]],0,'Estado exato e total zero',true)],
  resumoPagas:[C([[{id:9,estado:'paga',total:20},{id:2,estado:'paga',total:5}]],{total:25,ids:[9,2]},'Não ordenar identificadores',true),C([[{id:3,estado:'pendente',total:50}]],{total:0,ids:[]},'Sem pagas num dia não vazio',true)]
};
const mutants={
  totalLinha:['function totalLinha(p,q){return String(p*q);}'],
  saldo:['function saldo(i,e,s){return i+e+s;}'],
  totalFinal:['function totalFinal(c){if(c<0)return null;return c>=10000?Math.floor(c*.9):c;}'],
  somaAte:['function somaAte(n){let s=0;for(let i=1;i<=n;i++){s+=i;return s;}return 0;}'],
  contarPares:['function contarPares(n){let t=0;for(let i=1;i<n;i++)if(i%2===0)t++;return t;}'],
  naoNegativos:['function naoNegativos(a){for(let i=a.length-1;i>=0;i--)if(a[i]<0)a.splice(i,1);return a;}'],
  etiquetas:['function etiquetas(a){return a.map(n=>n.trim().toUpperCase()).filter(n=>n!=="");}'],
  nomeCompleto:['function nomeCompleto(p){p.nome=p.nome.trim();p.apelido=p.apelido.trim();return [p.nome,p.apelido].filter(n=>n!=="").join(" ");}'],
  resumoPagas:['function resumoPagas(a){const p=a.filter(e=>e.estado==="paga");return {total:p.reduce((s,e)=>s+e.total,0),ids:p.map(e=>e.id).sort((x,y)=>x-y)};}'],
  lerQuantidade:['function lerQuantidade(t){if(typeof t!=="string")return null;if(t.trim()==="")return null;const n=Number(t);if(!Number.isFinite(n)||n<=0)return null;return n;}']
};
const readable={
  totalLinha:`function totalLinha(preco, quantidade) {
  return preco * quantidade; // usa os argumentos de cada chamada
}`,
  saldo:`function saldo(inicial, entrada, saida) {
  const depoisDaEntrada = inicial + entrada;
  return depoisDaEntrada - saida; // um saldo negativo também é válido
}`,
  maiorDeIdade:`function maiorDeIdade(idade) {
  return idade >= 18; // a comparação já devolve um booleano
}`,
  estadoStock:`function estadoStock(quantidade) {
  if (quantidade < 0) { return "inválido"; }
  if (quantidade === 0) { return "esgotado"; }
  if (quantidade <= 5) { return "baixo"; } // inclui 5
  return "disponível"; // os ramos anteriores já terminaram
}`,
  totalFinal:`function totalFinal(centimos) {
  if (centimos < 0) { return null; } // erro previsto pelo contrato
  if (centimos >= 10000) {
    return Math.round(centimos * 0.9); // conserva 90% e arredonda
  }
  return centimos; // não há desconto neste ramo
}`,
  contarPares:`function contarPares(n) {
  let quantidade = 0;
  for (let i = 1; i <= n; i++) {
    if (i % 2 === 0) { quantidade = quantidade + 1; }
  }
  return quantidade; // devolve só depois do ciclo
}`,
  naoNegativos:`function naoNegativos(valores) {
  return valores.filter(valor => valor >= 0); // inclui zero
}`,
  etiquetas:`function etiquetas(nomes) {
  return nomes.map(nome => nome.trim().toUpperCase()); // não elimina posições
}`,
  totalCarrinho:`function totalCarrinho(linhas) {
  let total = 0;
  for (const linha of linhas) {
    const subtotal = linha.preco * linha.quantidade;
    total = total + subtotal;
  }
  return total; // no vazio, mantém o zero inicial
}`,
  nomeCompleto:`function nomeCompleto(pessoa) {
  const nome = pessoa.nome.trim();
  const apelido = pessoa.apelido.trim();
  if (nome === "") { return apelido; }
  if (apelido === "") { return nome; }
  return nome + " " + apelido; // separador apenas entre partes preenchidas
}`,
  totalPago:`function totalPago(encomendas) {
  let total = 0;
  for (const encomenda of encomendas) {
    if (encomenda.estado === "paga") {
      total = total + encomenda.total;
    }
  }
  return total;
}`,
  resumoPagas:`function resumoPagas(encomendas) {
  let total = 0;
  const ids = []; // array novo, criado por esta chamada
  for (const encomenda of encomendas) {
    if (encomenda.estado === "paga") {
      total = total + encomenda.total;
      ids.push(encomenda.id); // inclui as gratuitas, mantém a ordem
    }
  }
  return {total: total, ids: ids};
}`
};

export function reviseFoundations(lessons){
  const byId=id=>lessons.find(l=>l.id===id);
  const append=(id,paragraphs,example)=>{const l=byId(id);l.paragraphs.push(...paragraphs);if(example)l.example=example;};
  append('js-ola',[
    '// inicia um comentário até ao fim da linha: explica o programa e não é executado. Uma linha vazia ajuda a ler e também não escreve nada. O texto entre aspas é uma string; usa aspas direitas simples ou duplas, não aspas curvas de um processador de texto. Dentro da string, o espaço é um carácter e conta para a mensagem.',
    'Segue a execução: console.log("A"); console.log("B"); escreve primeiro A e depois B, cada um numa linha. Prevê a saída antes de carregar em Executar. Uma mensagem extra de diagnóstico também conta como saída nestes dois exercícios. O resultado esperado aparece nos casos; um resultado incorreto significa que o programa correu mas não cumpriu o contrato.',
    'Primeiro faz os exercícios da escola. A preparação de terminal e Git acima pode ser feita depois, com ajuda; não é condição para escrever a primeira mensagem. Executar deixa-te experimentar; Submeter verifica o contrato completo. As dicas aparecem por ordem e a resolução está disponível depois de tentares.'
  ]);
  append('js-valores',[
    'No molde function totalLinha(preco, quantidade) { return 0; }, function declara a operação, a vírgula separa os dois parâmetros e as chavetas contêm as instruções. Em totalLinha(4, 3), os argumentos 4 e 3 passam a chamar-se preco e quantidade durante essa chamada. Substitui o 0 pela expressão; não mudes o nome da função. O molde não corre sozinho: a escola chama-o com cada entrada.',
    'Lê inicial + entrada - saida da esquerda para a direita: com 20, 10 e 4, primeiro 20 + 10 dá 30, depois 30 - 4 dá 26. * tem prioridade sobre +: 2 + 3 * 4 dá 14, enquanto (2 + 3) * 4 dá 20. Os parênteses agrupam uma conta. Os decimais no código usam ponto, como 2.5; uma vírgula separa argumentos.',
    'Erro frequente: devolver "36" com aspas ou escrever console.log(36) sem return. O contrato exige devolver um número calculado a partir dos argumentos. Zero é uma quantidade válida. No saldo, uma saída maior pode produzir um número negativo: não imponhas uma regra que o enunciado não pediu.'
  ],`function custoBilhetes(preco, pessoas) {
  const custo = preco * pessoas; // avalia a conta antes de guardar o valor
  return custo; // devolve um número, sem aspas
}
const pago = custoBilhetes(4, 3); // preco=4, pessoas=3 → 12
console.log(pago); // a consola mostra o valor devolvido
console.log(custoBilhetes(4, 0)); // outra chamada, resultado 0`);
  append('js-funcoes',[
    '< significa menor; <= significa menor ou igual. > significa maior e >= maior ou igual. Uma comparação produz true ou false, sem aspas. == faz conversões e não é necessário nestes contratos. if (quantidade < 0) devolve o erro antes de avaliar os restantes intervalos; os if seguintes só recebem valores que ainda não terminaram a chamada.',
    'Uma variável declarada com let ou const dentro de { } só existe nesse bloco: este é o seu scope. Um parâmetro existe dentro da função. Cada chamada recebe os seus próprios parâmetros. Não dependas de uma variável global para guardar a idade ou a quantidade: uma chamada anterior não deve mudar a seguinte.',
    'Acompanha estadoStock para -1, 0, 5 e 6 numa tabela com as condições pela ordem do código. Para 5, a condição do ramo baixo tem de incluir a igualdade. Quando um return é executado, os ramos seguintes não correm. Um erro comum é testar quantidade < 5 e deixar o limite cair no ramo disponível.'
  ]);
  append('js-desconto',[
    'Math é um objeto de ferramentas matemáticas. Math.round(numero) chama a ferramenta que arredonda ao inteiro mais próximo: 4.4 dá 4 e 4.5 dá 5. 10% são 10 em cada 100; retirar 10% equivale a conservar 90%, por isso multiplicamos por 0.9. null é um valor explícito de ausência de resultado, diferente do número zero.',
    'Não comeces por copiar o exemplo de arredondamento. No caderno, escreve entrada, resultado esperado e regra que o justifica. No projeto local, acrescenta o teste de 10000 antes de corrigir; observa a falha e mantém o mesmo teste após a correção. Coloca um breakpoint na comparação e explica por que o caminho mudou. A aula anterior já avaliou testes teus num problema de portes; aqui aplicas esse método a outro ticket.'
  ]);
  append('js-ciclos',[
    'Dentro do for, os pontos e vírgulas separam inicialização, condição e avanço. i++ aumenta i em 1; soma += i é uma abreviação de soma = soma + i. Não são comparações. O operador % calcula o resto: 5 % 2 dá 1 e 6 % 2 dá 0. Um inteiro é par quando i % 2 === 0. O if dentro do ciclo decide se aumentas o contador nessa volta.',
    'while (condicao) { instrucoes } é outra forma de ciclo: verifica a condição antes de cada volta, mas não tem uma parte de avanço automática. Em let i = 0; while (i < 3) { i++; }, i passa por 1, 2 e 3 e o ciclo termina. Se esqueceres i++, a condição fica sempre verdadeira. O teste curto pede que reconheças esse erro; podes resolver os exercícios com for.',
    'Traça somaAte(3): antes do ciclo soma=0; com i=1 fica 1; com i=2 fica 3; com i=3 fica 6; i passa a 4 e a condição falha. Só então return devolve 6. Colocar return dentro do ciclo terminaria na primeira volta. Reiniciar soma dentro do ciclo perderia o acumulado.',
    'No depurador, coloca um breakpoint na atualização do acumulador e usa F10. Prevê o valor da volta seguinte antes de avançar. Para contar pares, regista i, resto e contador. O acumulador vive fora do bloco do ciclo para continuar acessível no return; o índice let i fica dentro do for.'
  ]);
  append('js-arrays',[
    'Os parênteses retos escrevem um array: [3, 5, 8]. As vírgulas separam elementos. A primeira posição é 0: valores[0] lê 3; valores.length é 3. [] é um array vazio. for (const valor of valores) visita cada elemento pela ordem, sem precisar de um índice. const aqui cria o nome de cada volta. resultado.push(valor) acrescenta ao fim de um array que tu criaste.',
    'Uma função pode ser um valor: function manter(n) { return n >= 0; } pode ser passada a valores.filter(manter). Não escrevas manter() aí, pois isso chamaria a função antes de filter. O método chama manter com um elemento de cada vez. Esta função recebida chama-se callback.',
    'n => n >= 0 é uma arrow function: à esquerda de => está o parâmetro; à direita, a expressão devolvida. Equivale aqui a function(n) { return n >= 0; }. Se usares chavetas, escreve return explicitamente. filter decide inclusão e conserva os próprios valores; map usa o resultado do callback como novo elemento. Ambos criam um array novo, mas não copiam profundamente os objetos que possa conter.',
    'Uma string também tem métodos. " Ana ".trim() dá "Ana"; "Ana".toUpperCase() dá "ANA". Encadear trim().toUpperCase() aplica o segundo método ao resultado do primeiro. A string vazia "" é um elemento válido; não a elimines num exercício que só pede transformação.',
    'Erro frequente: filter(v => v) elimina também 0, pois uma condição converte zero em false. Outros valores falsy são false, "", null, undefined e NaN. Usa a comparação da regra. Prevê as chamadas a filter em [-2, 0, 5]: false, true, true; o resultado conserva [0, 5]. Em map, cada chamada produz exatamente uma posição.'
  ],`const leituras = [-2, 0, 5];
function manter(valor) { return valor >= 0; } // callback explicado por extenso
const aceites = leituras.filter(manter); // visita -2, 0 e 5 → [0, 5]
const duplicadas = aceites.map(valor => valor * 2); // [0, 10]
const novas = [];
for (const valor of aceites) { novas.push(valor); } // outra forma de construir
console.log(leituras); // [-2, 0, 5]: nenhuma escrita no array recebido`);
  append('js-objetos',[
    'Num objeto, : separa o nome da propriedade do seu valor; a vírgula separa propriedades. Em {nome: "Ana"}, nome é a chave e "Ana" é o valor. return {total: total} cria um objeto de saída; {total} abrevia essa escrita quando o nome da variável é também o da propriedade. A mesma chaveta pode delimitar um bloco ou criar um objeto: observa o contexto.',
    'Em for (const linha of linhas), linha recebe cada objeto do carrinho. Com [{preco:200,quantidade:3},{preco:50,quantidade:2}], os subtotais são 600 e 100; o acumulador termina em 700. Uma quantidade zero contribui com zero. Escrever linha.preco = subtotal alteraria a entrada; só atualiza o teu acumulador.',
    'Para nomeCompleto, podes limpar as duas strings com trim e decidir os casos com if. Outra solução cria [nome, apelido], filtra com parte => parte !== "" e usa join(" "). join devolve uma string com o separador apenas entre elementos: ["Ana"].join(" ") dá "Ana" e [].join(" ") dá "". Não há obrigação de usar um método específico.',
    'As resoluções alternativas podem usar reduce: array.reduce((total, linha) => total + linha.preco * linha.quantidade, 0) recebe um callback e um valor inicial. Cada resultado passa a ser o total da próxima chamada; no vazio conserva o 0 inicial. O ciclo já aprendido resolve o mesmo contrato. Não precisas de reduce para entregar estes exercícios.'
  ]);
  append('js-encomendas',[
    'O objeto de resposta tem duas propriedades: total e ids. {total, ids} abrevia {total: total, ids: ids}. Cria ids = [] antes do ciclo e usa ids.push(encomenda.id) só no ramo incluído. Não uses sort: ordem original significa ordem de visita, mesmo que os ids sejam 8, 2 e 4.',
    'Depois do primeiro rascunho, testa outro dia: uma cancelada de 900, uma paga de 0 e uma paga de 75. O total é 75 e ambos os ids pagos entram pela ordem original. Escreve tu uma verificação dos campos devolvidos e confirma que os estados e totais originais não mudaram. Explica qual dos teus testes falharia se o filtro usasse o total como condição. Esta demonstração complementa a aprovação automática.'
  ]);
  lessons.splice(lessons.indexOf(byId('js-funcoes')),0,conversions);
  lessons.splice(lessons.indexOf(byId('js-desconto')),0,testing);
  lessons.splice(lessons.indexOf(byId('js-encomendas')),0,references);
  for(const lesson of lessons.slice(0,lessons.indexOf(byId('js-encomendas'))+1)){
    lesson.minutes=lesson.challenge?70:50;
    for(const activity of ['guided','solo']){
      const task=lesson[activity];
      if(readable[task.entry])task.reference=readable[task.entry];
      if(extraCases[task.entry])task.cases.push(...extraCases[task.entry]);
      if(mutants[task.entry])task.mutants=mutants[task.entry];
      task.assessmentVersion=1; // mesmos contratos; novas aulas têm identificadores próprios
      if(practice[task.entry])task.practiceCases=practice[task.entry];
      else if(task.cases[0].kind==='assertions')task.practiceCases=task.cases.filter(c=>c.extra).map(c=>({...c,extra:false,label:'Outra abordagem · '+c.label}));
      task.hints.unshift('Antes de alterar código, prevê a saída de uma entrada normal e de uma fronteira; compara a regra com o resultado observado.');
      for(const c of [...task.cases,...(task.practiceCases||[])])c.failureHint=c.kind==='assertions'?'Um campo false indica uma versão que os teus testes ainda não distinguem. Revê a expectativa e acrescenta uma chamada que exponha esse bug.':'Segue os valores desta entrada linha a linha. Confirma o tipo devolvido e a regra indicada no nome do caso; pede uma dica se precisares de dividir o problema.';
    }
  }
}
