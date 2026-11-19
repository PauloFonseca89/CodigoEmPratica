# Estado da sessão · 19 de novembro de 2026

## Revisão pedagógica para autonomia · módulos 1 e 2

O pedido atual substitui a prioridade de avançar para SQL: aprofundar JavaScript
para principiantes e avaliar transferência e autonomia. A edição anterior estava
funcional até ao exame, mas essa validação não demonstrava, por si só, autonomia
júnior. A auditoria completa e o mapa de explicação/prática/avaliação estão em
[AUDITORIA-JAVASCRIPT.md](AUDITORIA-JAVASCRIPT.md).

Implementado nesta sessão:

- Módulo 1 completo com 6 aulas: novas conversão/igualdade e testes/depuração,
  antes do desafio de desconto. Módulo 2 completo com 5 aulas: nova aula de
  referências/cópias com regressão de mutação, antes do relatório de encomendas.
- Explicações dos símbolos, funções, ramos, ciclos, callbacks, métodos de texto,
  objetos e referências antes dos exercícios; exemplos comentados, rastreios,
  erros frequentes, dicas graduais e resoluções mais legíveis.
- Testes escritos pelo aluno já nos primeiros módulos: aceitam implementações
  corretas diferentes e rejeitam bugs específicos, incluindo só nas fronteiras.
- Prática adicional com outros dados ou implementações nos exercícios de funções
  iniciais, sem alterar o rascunho nem aprovar pela ação Executar. As mensagens
  literais da primeira aula conservam os contratos de texto fixo.
- Contratos antigos e progresso v1 conservados; novas aulas têm identificadores
  próprios. As tentativas novas registam versão de avaliação. Aulas já aprovadas
  podem ser reabertas; o avanço novo exige concluir também as novas aulas.
- Índice/ferramentas regenerados com prepare:content, preservando ficheiros
  editáveis dos projetos. Total atual: **45 aulas JavaScript, 90 exercícios,
  45 testes curtos e 9 módulos**; SQL mantém 4 aulas.

Validação desta revisão: `npm test` passou **115 testes**; o fluxo de navegador
passou **66 verificações**, incluindo importação real de caderno anterior,
reabertura de aula já aprovada com o rascunho conservado e bloqueio das novas
aulas enquanto faltam pré-requisitos. Os **7 projetos** passaram em cópias
independentes, incluindo HTTP e persistência após reinício. A execução dentro
da sandbox voltou a ter tempos limite CDP; a bateria completa passou fora dela,
com perfis descartáveis. Sintaxe e git diff --check sem erros.

Evidência atual: `.local/qa/report.json`, imagens desktop/390 px e
`.local/project-checks/report.json`, todos fora do Git. O catálogo marca a revisão
pedagógica dos módulos 1–2 como revista e a dos módulos 3–9 como planeada,
separadamente da disponibilidade das aulas existentes.

Limites: breakpoints, commits e explicações continuam a exigir demonstração e
revisão humana; não foram atribuídas aprovações humanas automáticas. Os módulos
3–9 continuam utilizáveis, mas ainda têm as lacunas específicas do mapa, incluindo
observação de this/bind, event loop, cancelamento, streams e cobertura de contratos.
O exame B ainda tem dois bugs e não a funcionalidade nova pedida; o exame A ainda
não recebe os testes próprios como parte obrigatória da entrega automática.

**Próxima tarefa concreta:** rever o módulo 3 inteiro, com diagnóstico de estado
global/por instância e transferência de coleções, closures e métodos num desafio
novo de reservas, sem reaproveitar a aprovação de um contrato com outro significado.
Depois, aprofundar o módulo 4. Não iniciar SQL antes desta revisão de JavaScript.

## Histórico · revalidação anterior do fecho funcional

O pedido desta sessão deu prioridade a terminar JavaScript. A leitura do
currículo e do catálogo confirmou que não há aulas JavaScript planeadas por
implementar nesta edição. Foi repetida a validação completa, sem alterar os
materiais, os projetos iniciais ou o progresso do aluno:

- `npm test`: 107 testes passaram, zero falhas, cancelamentos ou testes ignorados.
- `npm run test:browser`: 59 verificações passaram, incluindo as 42 aulas
  JavaScript, as duas partes do exame, as 4 aulas SQL existentes, desbloqueios,
  reabertura, exportação/importação e funcionamento sem Internet externa.
- `npm run test:projects`: os sete projetos passaram em cópias independentes;
  iniciais falham, referências passam, entregas coincidem e as APIs conservam
  dados depois de reiniciar. Os projetos originais foram preservados.

A primeira execução dentro da sandbox falhou por tempos limite CDP/DOM.
As três baterias passaram ao repetir fora da sandbox, com autorização e
perfis descartáveis. Não foi necessário alterar os limites dos executores.
O Node instalado observado nesta sessão é **26.13.0**, usado também pelo
executor restrito; `.local/runtime/node.exe` não está presente. As notas de
26.13.1/Node 24 abaixo descrevem a preparação da sessão anterior. Não foi
necessário descarregar um runtime para esta revalidação.

Evidência atual: `.local/qa/report.json` e
`.local/project-checks/report.json`. Mantêm-se as limitações de isolamento e
revisão humana descritas abaixo. JavaScript fica confirmado como concluído
na implementação e validação desta edição; o próximo trabalho curricular é
SQL — Relações sem surpresas, sem iniciar esse percurso nesta sessão dedicada
ao fecho de JavaScript.

## Histórico · JavaScript concluído na implementação anterior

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

## Plano anterior, substituído pela revisão pedagógica acima

JavaScript não tem capítulos planeados por implementar nesta edição.
SQL mantém 1 módulo disponível (4 aulas), faltando relações/JOIN/CTE, janelas,
modelação/transações e desempenho. Java e segurança informática têm currículo,
mas ainda não têm aulas executáveis/laboratórios. A escolha e implementação do
percurso seguinte ficam para o próximo pedido.

Antes de continuar, ler CURRICULO.md e DECISOES.md. Ao alterar material, manter
enunciados antes dos testes, soluções alternativas, casos de fronteira e revisão
humana separada. Regenerar o índice/ferramentas sem substituir trabalho do aluno.
