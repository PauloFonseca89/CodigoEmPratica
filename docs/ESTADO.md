# Estado atual · 19 de novembro de 2026

## Trabalho atual

JavaScript por passos: **módulo 1 pronto**, com 14 aulas, 39 passos, 28 exercícios
de fecho e 14 testes curtos. Módulos 2–9 disponíveis no formato anterior;
conversão em passos planeada. A expansão de SQL/Java/segurança foi preservada.

## Concluído e ficheiros envolvidos

- Sequência curta antes de funções: `public/content/javascript-steps.js`, ligada
  por `javascript.js`; catálogo em `public/catalog.js`.
- Passo atual, voltar atrás, rascunhos próprios, resolução após tentativa e treino:
  `public/app.js`, `public/styles.css`.
- Migração v1 (stepsVersion, positions, legacyCompleted), atividades step-/retry-:
  `public/progress.js`; índice por `scripts/sync-lesson-meta.mjs`.
- Feedback de tipos: `public/evaluator.js`; ferramentas dos ZIP sincronizadas
  por prepare:content sem substituir ficheiros do aluno.
- Testes: `tests/steps.test.mjs`, `tests/core.test.mjs`, `tests/browser.mjs`;
  comandos em `package.json`. Auditoria: [PASSOS-JAVASCRIPT.md](PASSOS-JAVASCRIPT.md).

## Verificações observadas e pendências

- Execução global anterior: `npm.cmd test`, 271 passaram. Depois: conteúdo,
  isolamento e passos, 235 passaram; bateria final `tests/steps.test.mjs`, 82 passaram.
  São execuções sucessivas; os totais não devem ser somados.
- `npm.cmd run test:browser:steps`: 32 verificações. JavaScript inteiro
  (`npm.cmd run test:browser -- --course=javascript`): 73. Incluem retoma,
  migração real de caderno antigo, 390 px, reinício e Internet externa bloqueada.
- `npm.cmd run test:projects`: sete projetos passaram em cópias. Evidência local:
  `.local/qa/report-js-1.json`, `report-course-javascript.json` e
  `.local/project-checks/report.json`; relatórios confirmados nesta tarefa.
- Continuidade/documentação: caminhos, scripts npm, catálogo, ligações Markdown
  locais, HTTP local e `git diff --check` verificados nesta tarefa.
- Pendente: converter módulos 2–9. Ferramentas verificam respostas escritas, não
  observam terminal/IDE; projetos e autonomia exigem revisão humana. Isolamento
  e outros limites: [DECISOES.md](DECISOES.md), [EXECUCAO-PERCURSOS.md](EXECUCAO-PERCURSOS.md).
  Não há falha aberta nas baterias acima. Há alterações anteriores por consolidar
  no Git; confirmar o diff antes de editar.

## Próxima tarefa concreta

Converter **todo o módulo 2, Trabalhar com dados**: acumulador → ciclo/limites
→ arrays/índices → callbacks/filter/map → objetos/referências → encomendas.
Começar por `public/content/javascript.js` (js-ciclos…js-encomendas),
`javascript-foundations.js` e o formato de `javascript-steps.js`; ampliar para
progresso/interface apenas se surgir uma necessidade concreta. Preservar IDs e caderno.

No fim da próxima tarefa, substituir este resumo com alterações, testes,
pendências e próxima ação; manter o detalhe na documentação temática.
