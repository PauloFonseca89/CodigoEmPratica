# Desafio · organizar uma faturação

Separar cálculo e apresentação num pequeno projeto com importações reais.

## Ticket e contexto

Ticket OF-004 — O mesmo cálculo de faturação aparece em vários ecrãs. Extrai-o para um módulo e faz a apresentação depender desse contrato. Os totais são cêntimos inteiros e cada linha tem preco e quantidade não negativos. Não alteres as linhas recebidas.

O projeto inicial em projetos/modulos contém package.json, dois ficheiros ES, testes e uma folha de entrega. Executa npm test antes de alterar. Trabalha num branch, acrescenta um caso vazio e um caso com quantidade zero, e faz commits que separem a extração do cálculo da mudança de apresentação.

No editor do exercício autónomo podes alternar entre os dois ficheiros. São guardados juntos como um projeto, sem perder o conteúdo ao mudar de ficheiro. A execução usa importações nativas. A avaliação verifica a saída de gerarRecibo; a organização dos módulos, os commits e a explicação recebem revisão humana.

## Critérios de aceitação (antes dos testes)

Edita src/precos.mjs e src/recibo.mjs. Exporta gerarRecibo(linhas) em recibo.mjs: devolve {centimos, etiqueta}, com a soma de preco*quantidade e etiqueta no formato "1234 cêntimos". Vazio dá {centimos:0, etiqueta:"0 cêntimos"}. Não alteres a entrada.

## Arranque no Windows

Abre esta pasta no VS Code. Não há dependências npm nem é preciso npm install.

```powershell
npm test
```

Os ficheiros iniciais têm trabalho por fazer e os testes devem falhar até o implementares.
A avaliação usa processos separados, com permissões, e Chrome/Edge para DOM.
Node 24.14 serve a escola; exercícios Node usam Node >=26.1. Se não o tens:

```powershell
npm run preparar
```

A preparação descarrega uma vez um Node oficial e verifica SHA-256. Depois funciona offline.
Dentro do repositório pode reutilizar .local/runtime da escola. Para outro executável, define CODIGO_NODE.

## Entrega e revisão

1. Escreve um teste que reproduza o comportamento antes da correção, quando há ticket.
2. Implementa por passos e executa npm test.
3. Acrescenta testes teus em test/*.test.mjs e executa node --test test/*.test.mjs.
4. Faz commits focados e preenche EXPLICACAO.md.
5. Executa npm run entregar e importa .local/entrega.json no exercício autónomo da escola.

Automático: os critérios funcionais em task.json, incluindo limites e erros previstos.
Humano (0–2 por critério): legibilidade; qualidade dos testes escritos por ti; explicação das decisões; commits.
Procura pelo menos 1 ponto em cada critério. No exame, inclui ainda demonstração por teclado e
arranque da aplicação; não consideres a revisão humana substituída por resultados verdes.

Os scripts e o servidor de demonstração são ferramentas locais de desenvolvimento: ao executar
npm start ou testes adicionais teus, estás a executar o teu código no teu ambiente normal.
A correção da escola continua separada da interface e do progresso.
