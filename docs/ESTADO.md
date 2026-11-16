# Estado da sessão · 16 de novembro de 2026

## JavaScript concluído na implementação

O percurso JavaScript tem **9 módulos, 42 aulas, 84 exercícios obrigatórios,
42 testes curtos e exame final em duas partes**. Cada módulo tem desafio,
correção e progressão verificados. Os outros percursos mantêm o estado anterior.

| Módulo JavaScript | Aulas | Estado |
| --- | ---: | --- |
| Primeiras ferramentas | 4 | Implementado e verificado |
| Trabalhar com dados | 4 | Implementado e verificado |
| Funções e estruturas | 4 | Implementado e verificado |
| Módulos e ferramentas | 7 | Implementado e verificado |
| Interfaces que funcionam | 6 | Implementado e verificado |
| Assincronismo e a web | 5 | Implementado e verificado |
| Node.js e APIs | 6 | Implementado e verificado |
| Qualidade e manutenção | 4 | Implementado e verificado |
| Exame de autonomia | 2 | Implementado e verificado |

Além do projeto inicial de desconto, existem sete projetos independentes com
ZIP, ficheiros iniciais, critérios, ferramentas locais de teste, exportação de
entrega e grelha de revisão. O editor suporta vários ficheiros sem perder
rascunhos e aceita a entrega JSON produzida no VS Code.

O exame A pede uma aplicação de assistência técnica com interface, API,
validação e persistência. O exame B fornece um projeto de reservas desconhecido
com bugs de última unidade e SKU repetido; exige código corrigido e teste que
falha nas versões defeituosas. Não foi omitida a segunda parte.

## Arranque

Neste computador, o runtime Node 26.13.1 já foi preparado e verificado por SHA-256.
O Node instalado 24.14.0 continua a servir a escola. Chrome 157.0.8103.51 foi o
navegador usado na validação, em Windows.

```powershell
node .\server.mjs
```

Abrir http://127.0.0.1:4173 e manter o terminal aberto. Também há Iniciar.cmd.
Não é necessário npm install. Noutro computador, executar uma vez
`node scripts/install-runtime.mjs`, com Internet, antes dos módulos Node.
Depois dessa preparação os conteúdos, correção e progresso funcionam offline.

## Validação observada

- **npm test: 107 testes passaram**, zero falhas. Inclui as 84 atividades de
  JavaScript, 8 de SQL e os testes transversais de domínio, execução e isolamento.
- **npm run test:browser: percurso completo aprovado**, com as 42 aulas JavaScript
  e as 4 SQL atravessadas pela interface. O relatório integral regista 58 verificações; a verificação direcionada de
  reabertura, importação e atalho de acessibilidade regista mais 5.
- **npm run test:projects: sete projetos passaram** a validação em cópias,
  preservando os originais: inicial falha, referência passa e entrega JSON coincide.
- ZIP do exame aberto com System.IO.Compression do Windows: 25 ficheiros e README
  legível. Slugs desconhecidos, perfis, .git e links simbólicos não são incluídos.
- Verificações de sintaxe e git diff --check sem erros.

Nos exercícios, foram verificadas duas soluções corretas diferentes e uma
implementação errada por atividade. Os casos JavaScript somam 248 entradas ou
cenários; incluem coleções, mutação, protótipos, sequências assíncronas, HTTP,
ficheiros, DOM real e regressões escritas pelo aluno.

O fluxo de interface verificou:

- Executar só os casos públicos sem desbloquear; Submeter com casos adicionais.
- Desconto no limite exato, sintaxe, execução, NaN, ciclos infinitos e escrita
  no editor enquanto o exercício está a correr.
- Desbloqueio de todas as aulas/módulos, desafios e ambas as partes do exame.
- Ficheiros de um projeto editados e submetidos em conjunto.
- Desktop 1440 × 1000 e 390 × 844 sem transbordo horizontal; ações visíveis no
  projeto com cinco ficheiros; tema claro, índice e redimensionamento por teclado.
- Reinício de servidor e navegador com o mesmo perfil/origem, conservando o caderno.
- Exportação e importação reais, confirmação e rejeição de ficheiro inválido.
- Internet externa bloqueada durante todo o percurso e ausência de exceções não tratadas.

O teste de isolamento confirmou recusa de rede, escuta em portas, processos
filhos, workers e ficheiros exteriores em Node; dados repostos por caso; ciclo
infinito terminado. O DOM nativo recusou rede e localStorage, repôs documento e
globais entre casos e terminou um ciclo infinito sem bloquear a interface.

Os projetos de inventário e exame A foram também servidos por HTTP real, fora
do handler em memória: criar, terminar, arrancar e listar conservou os dados.
Os servidores de tarefas e pesquisa serviram os ficheiros locais corretamente.

Evidência: .local/qa/report.json, imagens de início/aula/projeto em desktop e
ecrã estreito; .local/qa/reopen-report.json para verificações direcionadas;
.local/project-checks/report.json para os sete projetos. Estes artefactos ficam
fora do Git para não guardar perfis nem progresso de teste.

## Fronteiras que continuam explícitas

O código do aluno não corre na interface nem no processo HTTP. Funções usam
Worker opaco; módulos/ficheiros usam Node com permissões; DOM usa um navegador
separado. Ver DECISOES.md para capacidades, limites e o modelo de uso local.
Não há quota rígida de memória nativa/disco nem garantia contra falhas do runtime.

Terminal, Git, debugger, commits, legibilidade e explicação têm atividades e
grelhas, mas a escola não finge observar trabalho que aconteceu fora dela.
A revisão humana das entregas do aluno continua a ser humana. Os testes verdes
dos materiais não são uma certificação automática de autonomia profissional.

Não há realce de sintaxe/autocomplete nem auditoria completa com leitor de ecrã
ou matriz de todos os navegadores. São limites de ferramenta/QA, não módulos
JavaScript em falta. Não foi publicado um site ou criado um serviço externo.

## Próximo percurso

JavaScript não tem capítulos planeados por implementar nesta edição.
SQL mantém 1 módulo disponível (4 aulas), faltando relações/JOIN/CTE, janelas,
modelação/transações e desempenho. Java e segurança informática têm currículo,
mas ainda não têm aulas executáveis/laboratórios. A escolha e implementação do
percurso seguinte ficam para o próximo pedido.

Antes de continuar, ler CURRICULO.md e DECISOES.md. Ao alterar material, manter
enunciados antes dos testes, soluções alternativas, casos de fronteira e revisão
humana separada. Regenerar o índice/ferramentas sem substituir trabalho do aluno.
