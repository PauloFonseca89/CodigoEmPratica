# Exame A · construir a partir da especificação

Entregar uma aplicação de assistência com interface, API, persistência e testes.

## Ticket e contexto

Esta é a primeira parte do exame: não é outro algoritmo isolado. Constrói a aplicação de assistência técnica descrita em projetos/exame-construcao/README.md. A especificação define o que tem de acontecer, os contratos HTTP e os elementos observáveis; a implementação pode seguir a organização que conseguires justificar dentro das interfaces de entrega.

Um chamado tem id, titulo e estado. A aplicação lista chamados, cria um título válido, conclui um chamado e filtra por estado. Os dados ficam em JSON local e sobrevivem a reinícios. A interface trata espera, erro e ausência de resultados, usa controlos nativos, texto literal e foco visível. A API rejeita pedidos inválidos sem escrever dados.

O editor reúne os ficheiros de produção. A avaliação usa Node real para API e persistência e DOM real para interações do cliente. Descarrega o projeto para executar a aplicação completa e acrescentar testes teus. Faz commits compreensíveis e preenche EXPLICACAO.md. A aprovação automática confirma os critérios funcionais cobertos; revisão humana continua obrigatória para qualidade, autonomia, testes e decisões.

## Critérios de aceitação (antes dos testes)

Implementa o projeto completo nos cinco ficheiros. API: GET /chamados lista por id; POST cria título trim de 1–120 caracteres com estado aberto e id=max+1; PATCH /chamados/:id conclui. Respostas de erro: 400 {erro:"JSON inválido."}, 422 {erro:"Título inválido."}, 404 {erro:"Não encontrado."}, 500 {erro:"Erro interno."}. Persiste em data/chamados.json. UI: exporta montar(root,fetcher), lista títulos em [data-titulo], cria pelo form, conclui por button[data-concluir=id], filtra em [name=estado]. Mostra erros em .erro e "Sem chamados." em .vazio. Usa texto literal.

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
