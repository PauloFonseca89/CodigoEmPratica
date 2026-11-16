# Desafio · respostas fora de ordem

Impedir que uma resposta antiga substitua uma pesquisa mais recente.

## Ticket e contexto

Ticket OF-006 — Uma pesquisa por "a" demora mais do que a pesquisa seguinte por "ab". Quando a resposta antiga chega, apaga o resultado novo. Ordenar pelo momento de chegada está errado: a interface deve representar a intenção mais recente do utilizador.

criarPesquisa recebe buscar e mostrar e devolve uma função async atualizar(query). Cada chamada ganha uma geração crescente. Só a geração atual pode chamar mostrar, tanto em sucesso como em erro. Uma query vazia invalida pesquisas pendentes e mostra [] imediatamente. Uma falha da pesquisa mais recente mostra {erro:"Não foi possível pesquisar."}.

O projeto inicial em projetos/pesquisa tem uma API local com atrasos intencionais e um cliente com o bug. Acrescenta um teste que controle a ordem de resolução, em vez de esperar um número mágico de segundos. Explica também como AbortController evita trabalho desnecessário, mesmo mantendo a proteção por geração.

## Critérios de aceitação (antes dos testes)

Acrescenta ao contrato anterior: query vazia mostra [] e invalida buscas pendentes sem chamar buscar. Uma falha da chamada mais recente mostra {erro:"Não foi possível pesquisar."}; falhas antigas não mostram nada. Só a intenção mais recente pode atualizar a vista.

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

`npm start` abre o servidor de demonstração em http://127.0.0.1:4180.
Mantém o terminal aberto; Ctrl+C termina.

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
