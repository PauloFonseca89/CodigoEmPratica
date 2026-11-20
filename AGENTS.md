# Continuidade do Código em Prática

Escola offline em pt-PT, com percursos independentes. Sem dependências npm.

## Como começar e terminar

- Confirma `git status --short` e lê o resumo curto em `docs/ESTADO.md`.
- Começa por nomes de ficheiros e símbolos específicos: `rg --files` e `rg -n`.
  Lê só os trechos relevantes. Amplia quando encontrares dependências ou dúvidas
  concretas; não releias toda a documentação por rotina.
- Currículo/progressão: secção relevante de `docs/CURRICULO.md` e
  `docs/PASSOS-JAVASCRIPT.md`. Arquitetura/execução: `docs/DECISOES.md` ou
  `docs/EXECUCAO-PERCURSOS.md`. Instalação: secção relevante do `README.md`.
- Preserva alterações existentes. No fim de cada tarefa, atualiza ESTADO com
  ficheiros envolvidos, testes observados, pendências e próxima ação. Substitui
  o resumo anterior; não acumules histórico duplicado. Mantém este mapa atualizado
  se mudares caminhos, comandos ou regras.

## Mapa do repositório

| Área | Ficheiros principais |
| --- | --- |
| Arranque e APIs | `server.mjs`, `package.json`, `Iniciar.cmd` |
| Interface | `public/app.js`, `public/styles.css`, `public/index.html` |
| Progresso e migração | `public/progress.js` |
| Catálogo/índice | `public/catalog.js`, `public/lesson-meta.js` (gerado) |
| JavaScript inicial | `public/content/javascript.js`, `javascript-foundations.js`, `javascript-steps.js` (passos do módulo 1) |
| Restante JavaScript | `public/content/all-javascript.js` agrega; `javascript-{tools,dom,async,node,quality,exam}.js` por tema |
| Outros percursos | `public/content/{sql,sql-advanced,sql-schema,java,security}.js` |
| Avaliação/isolamento | `public/evaluator.js`, `public/dom-evaluator.js`, `runtime/{grade,node,dom,container}.mjs`, `runtime/container/`, `sql-worker.mjs` |
| Projetos e distribuição | `projetos/`, `public/submissions.js`, `runtime/archive.mjs`, `scripts/build-projects.mjs` |
| Testes | `tests/{core,isolation,steps,courses}.test.mjs`, `tests/browser.mjs`, `tests/projects.mjs` |
| Evidência descartável | `.local/qa/` e `.local/project-checks/`; ignorados no Git |
| Detalhes/auditoria | `docs/PASSOS-JAVASCRIPT.md`, `docs/AUDITORIA-JAVASCRIPT.md`, `docs/DECISOES.md`, `docs/EXECUCAO-PERCURSOS.md` |

Os nomes abreviados/agrupados na tabela indicam ficheiros na mesma pasta.

## Comandos já usados e verificados (PowerShell)

| Objetivo | Comando |
| --- | --- |
| Arrancar | `npm.cmd start` ou `node server.mjs`; `http://127.0.0.1:4173` |
| Testes globais | `npm.cmd test` |
| Passos sem navegador | `node --test tests/steps.test.mjs` |
| Interface do módulo 1 | `npm.cmd run test:browser:steps` |
| Interface JavaScript inteira | `npm.cmd run test:browser -- --course=javascript` |
| Interface dos quatro percursos | `npm.cmd run test:browser`; consultar o âmbito/resultados em ESTADO |
| Projetos portáteis em cópias | `npm.cmd run test:projects` |
| Regenerar índice/ferramentas | `npm.cmd run prepare:content` |
| Integridade do diff | `git diff --check` |

Escolhe verificações adequadas: documentação → caminhos, comandos e diff;
conteúdo/progresso → testes correspondentes; execução/interface → também fluxo
real no navegador. Ao alterar metadados, regenera e verifica o índice. Testes
globais incluem contentores: Java/segurança exigem a imagem local preparada.
Chrome/Edge usam CDP nativo; na sandbox do agente podem precisar de execução
autorizada fora dela. Nunca uses o perfil habitual nem apagues progresso local.

## Regras essenciais

- Tudo funciona offline após preparação inicial. Código do aluno nunca corre na
  interface nem no HTTP: Worker opaco, Node com permissões, navegador DOM separado
  ou contentor limitado. Detalhes/limites em DECISOES e EXECUCAO-PERCURSOS.
- Não uses `node:vm` como fronteira nem concedas rede/processos filhos ao executor Node.
- Enunciados antes dos testes; aceitar soluções corretas diferentes. Exercícios
  têm referência, alternativa e erro comum. Aulas têm explicação, exemplo,
  guiado/autónomo, dicas, resolução, teste curto e progressão verificada.
- Só marca um módulo como convertido/concluído após rever aulas, avaliação,
  desafio e desbloqueio e verificar a interface. Marca o restante como planeado
  no estado próprio do catálogo. Aprovação automática não é revisão humana.
- Preserva IDs, rascunhos e aprovações de `codigo-em-pratica:v1`. Mudanças de
  significado exigem versão/migração explícita; competências novas não herdam
  aprovação. IDs de passos são declarados no índice leve.
- Geradores preservam ficheiros editáveis dos projetos. Testa referências em
  cópias; nunca preenches projetos do aluno com soluções de referência.
