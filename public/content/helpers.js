import {packFiles} from '../submissions.js';
export const C=(input,expected,label,extra=false,options={})=>({input,expected,label,extra,...options});
const hints={
 lerArgumentos:['Percorre os argumentos e separa opções de caminhos.','Aceita só --verificar; outra opção com -- deve lançar antes de devolver.'],
 somarLinhas:['Um iterador de linhas trata CRLF sem confundir chunks com linhas.','Ignora trim vazio e soma Number(linha), começando em zero.'],
 contarCSV:['A primeira linha é cabeçalho e não é uma venda.','Uma quantidade zero continua a contar como linha; ignora apenas linhas vazias.'],
 validarProduto:['Verifica o objeto e os tipos antes de aceder aos dados normalizados.','Number.isInteger e >=0 aceitam zero mas rejeitam texto e frações.'],
 proximoId:['O número de elementos não é o maior identificador.','Calcula o máximo dos ids existentes e soma 1; começa o máximo em zero.'],
 encontrarVenda:['Não uses if(id) para decidir se há identificador.','find com igualdade estrita, seguido de ?? null, preserva id zero.'],
 portes:['As ilhas têm uma regra independente do total.','Trata zonas desconhecidas e só depois aplica o limiar inclusivo do continente.'],
 responder:['Separa caminho/método, leitura do pedido, validação e efeito persistente.','Responde com o estado e corpo exatos do contrato; aguarda as operações que determinam o sucesso.'],
 montar:['Identifica primeiro os elementos e o estado que cada ação deve alterar.','Monta listeners uma vez e atualiza a vista a partir do estado; usa texto literal para dados recebidos.']
};
export function T(entry,prompt,reference,alternative,mutant,cases,options={}){
  const runtime=options.runtime;
  return {entry,title:options.title||entry,prompt,reference,alternative,mutant,cases,
    starter:options.starter||(runtime==='node'?`export function ${entry}() {\n  // Implementa o contrato do enunciado.\n}\n`:`function ${entry}() {\n  // Implementa o contrato do enunciado.\n}\n`),
    hints:options.hints||hints[entry]||['Separa entradas, transformação e resultado antes de escrever a implementação.','Segue o exemplo explicado e verifica um caso normal e a fronteira descrita no contrato.'],
    solutionNotes:options.notes||options.hints||hints[entry]||['A solução mantém a interface pedida e verifica o comportamento para cada entrada.','Segue a execução com a entrada pública e confirma também o caso adicional de fronteira.'],...options};
}
export function L(id,title,objective,paragraphs,example,guided,solo,quiz,options={}){
  return {id,title,objective,paragraphs,example,guided,solo,minutes:options.challenge?60:40,quiz:{question:quiz[0],options:quiz[1],answer:quiz[2],explanation:quiz[3]},...options};
}
export const B=packFiles;
