# Desafio · API de inventário persistente

Entregar rotas validadas com armazenamento real e testes de integração.

## Ticket e contexto

Ticket OF-007 — Uma pequena oficina precisa de listar e criar produtos, guardando-os depois de reiniciar. Usa o projeto projetos/inventario. O adaptador HTTP já está preparado; a tua entrega é o handler e o repositório. Os dados de teste ficam em data/stock.json e são repostos entre casos.

GET /produtos lista por id crescente. POST /produtos valida nome e quantidade, gera id=max+1 e só responde 201 depois de gravar. Nome vazio e quantidade não inteira ou negativa dão 422. JSON mal formado dá 400. Rotas desconhecidas dão 404 e métodos não suportados nessa rota dão 405. Erros internos dão uma mensagem genérica.

No projeto local, inicia npm start e experimenta criar, terminar o servidor e voltar a listar depois de o arrancar. Acrescenta testes de leitura/gravação e de HTTP. Na revisão, explica a fronteira de acesso ao ficheiro e o risco de duas gravações concorrentes: uma aplicação com vários escritores precisa de serialização ou de uma base transacional.

## Critérios de aceitação (antes dos testes)

Edita API e repositório. Implementa o contrato acima para GET/POST /produtos, com ficheiro data/stock.json. Corpo de erro: {erro:"JSON inválido."} em 400, {erro:"Produto inválido."} em 422, {erro:"Não encontrado."} em 404, {erro:"Método não permitido."} em 405, {erro:"Erro interno."} em 500. Produtos têm {id,nome,quantidade}.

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
