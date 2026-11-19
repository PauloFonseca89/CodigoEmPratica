# Currículo e critérios de domínio

JavaScript é um percurso independente: começa no primeiro programa e termina
com construção e manutenção de aplicações. O objetivo é conseguir interpretar
um ticket, decompor, construir, testar, depurar, explicar e manter código.
Progredir exige evidência de comportamento; a revisão dos projetos acrescenta
qualidade e capacidade de explicar decisões.

O catálogo em public/catalog.js define a sequência. lesson-meta.js contém só
títulos e ficheiros de conteúdo; é gerado e verificado contra as aulas reais.

## JavaScript · 45 aulas, 90 exercícios

Revisão de autonomia em curso: os módulos 1 e 2 foram aprofundados nesta sessão.
Os módulos 3–9 mantêm implementação funcional, mas têm lacunas pedagógicas e de
avaliação registadas no [mapa de competências](AUDITORIA-JAVASCRIPT.md). O mapa
identifica explicação, prática guiada/autónoma, transferência e pendências para
cada competência. Conclusão automática não equivale a autonomia júnior revista.

| Módulo | Aulas | Competências e entrega | Estado |
| --- | ---: | --- | --- |
| 1. Primeiras ferramentas | 6 | Primeiro programa, erros, valores, conversão e igualdade, funções/condições, testes do aluno e breakpoint. Ticket de desconto no limite. | Implementado e aprofundado para principiantes |
| 2. Trabalhar com dados | 5 | Ciclos, acumuladores, callbacks, arrays, objetos, referências e testes de mutação. Relatório de encomendas. | Implementado e aprofundado para principiantes |
| 3. Funções e estruturas | 4 | Set, Map, chaves arbitrárias, closures, this e estado por instância. Caixas independentes. | Implementado |
| 4. Módulos e ferramentas | 7 | Coerção, ausência/false/zero, scope, cópias, callbacks, protótipos/classes, import/export nativos, npm e Git. Faturação modular. | Implementado |
| 5. Interfaces que funcionam | 6 | HTML semântico, CSS responsivo, DOM, texto literal, eventos/delegação, formulários, acessibilidade, estado e persistência. Gestor de tarefas. | Implementado |
| 6. Assincronismo e a web | 5 | Promises, sequência/paralelismo, event loop, microtarefas, HTTP/fetch, falhas, tentativas, prazo e intenção mais recente. Pesquisa fora de ordem. | Implementado |
| 7. Node.js e APIs | 6 | Processos/configuração, ficheiros JSON, streams/CSV, Request/Response, validação, erros e persistência. API de inventário. | Implementado |
| 8. Qualidade e manutenção | 4 | Testes que detetam bugs, depuração, refatoração e manutenção. Ticket com código e regressão separados. | Implementado |
| 9. Exame de autonomia | 2 | Parte A: aplicação a partir de especificação. Parte B: projeto desconhecido com dois bugs e prova de regressão. | Implementado |

Cada aula tem objetivo observável, texto original, exemplo comentado, exercício
guiado, exercício autónomo, dicas, resolução comentada e teste curto. Conceitos
reaparecem com menos ajuda em desafios posteriores. Todos os módulos terminam
num desafio; os dois exames são entregas maiores.

Sequência inicial revista: js-ola → js-valores → js-conversoes → js-funcoes →
js-testes-iniciais → js-desconto; depois js-ciclos → js-arrays → js-objetos →
js-referencias → js-encomendas. As novas aulas têm identificadores próprios;
os contratos e identificadores anteriores foram mantidos. Os exercícios iniciais
indicam avaliação v1; novas tentativas registam a versão, sem invalidar histórico
antigo. Existe prática adicional com outros dados/implementações e dicas graduais.

A execução é escolhida pela competência: funções/assíncrono em Worker isolado;
módulos e ficheiros em Node real com permissões; interfaces em DOM/CSS nativos
num navegador separado. Não se substituiu o DOM por uma simulação nem Node por
um objeto que imita fs.

### Projetos e exame

| Pasta | Entrega | Prova automática principal |
| --- | --- | --- |
| projetos/desconto | Corrigir o limite de um desconto; criar teste de regressão | Função, arredondamento, negativos e limiar |
| projetos/modulos | Extrair cálculo e compor um recibo | Importações ES reais, saída e ausência de mutação |
| projetos/tarefas | Criar, concluir, remover, filtrar e guardar tarefas | DOM real, eventos, armazenamento e texto literal |
| projetos/pesquisa | Corrigir resultados fora de ordem | Corridas, limpar pesquisa e falhas antigas/atuais |
| projetos/inventario | API validada e persistente | HTTP em memória, ficheiros reais e erros previstos |
| projetos/manutencao | Corrigir cupão e provar regressão | Código + teste que recusa as versões defeituosas |
| projetos/exame-construcao | Aplicação de assistência técnica | API, JSON persistido, criação/conclusão/filtro no DOM |
| projetos/exame-manutencao | Investigar reservas com SKU repetido e última unidade | Preservação do stock e testes que detetam ambos os bugs |

Os sete projetos novos têm ZIP, README, ferramentas autónomas e comando de
entrega JSON. O aluno pode trabalhar no VS Code, executar testes e importar os
ficheiros no editor da escola. O projeto de desconto conserva o formato inicial.

No exame A, a especificação pede interface acessível com estados de erro e
ausência, API, validação e persistência. No exame B, o aluno lê consumidores
existentes, reproduz o ticket, escreve o teste vermelho, corrige e mostra verde.
Não há substituição da segunda parte por repetir o projeto de construção.

### Revisão humana e trabalho de desenvolvimento

Terminal, branches, staging, conflitos, debugger do VS Code e commits têm
atividades e comandos para executar localmente. A escola não afirma ter
observado os comandos do terminal nem a navegação real do aluno no debugger.
Isso entra na revisão e demonstração dos projetos.

Grelha de 0 a 2 em cada critério, procurando pelo menos 1 em todos:

- Legibilidade: nomes, fluxo e fronteiras de responsabilidade.
- Testes do aluno: caso normal, fronteira, falha e regressão justificados.
- Explicação: causa, decisão, alternativa considerada e limite conhecido.
- Git: commits focados e mensagens compreensíveis.

No exame, acrescentar demonstração de arranque, persistência e utilização por
teclado. Asserções automáticas não representam uma revisão humana concluída nem
garantem, por si só, autonomia profissional.

## SQL

| Módulo | Competências / desafio | Estado |
| --- | --- | --- |
| Ler e resumir dados | SELECT, ordenação, WHERE, NULL, GROUP BY/HAVING. Fecho diário da loja. | 4 aulas disponíveis |
| Relações sem surpresas | INNER/LEFT JOIN, cardinalidade, NULL, subconsultas, EXISTS, CTE. Vendas duplicadas. | Planeado |
| Análise com janelas | PARTITION BY, ranking, LAG e acumulados. Retenção de clientes. | Planeado |
| Modelar e proteger dados | Chaves, normalização, constraints, migrações e transações. Reservas sem duplicação. | Planeado |
| Desempenho e operação | Índices, EXPLAIN QUERY PLAN, backups e recuperação. Otimizar uma base existente. | Planeado |

O perfil SQL atual é de leitura. Os módulos de escrita exigem outro perfil
limitado à base descartável, mantendo bloqueados ficheiros, extensões e ATTACH.

## Java

| Módulo | Competências / desafio | Estado |
| --- | --- | --- |
| JDK e métodos | JDK, javac/java, tipos, fluxo, retorno e depuração. Calculadora de portes. | Planeado |
| Objetos e contratos | Classes, encapsulamento, composição, interfaces, polimorfismo e equals/hashCode. Biblioteca. | Planeado |
| Coleções e falhas | List/Set/Map, generics, exceções, recursos, streams e ficheiros. Importador. | Planeado |
| Construir com confiança | Maven, JUnit, limites, integração e refatoração. Reparar projeto existente. | Planeado |
| Spring Boot | Controladores, serviços, DTO, validação, persistência e transações. API de reservas. | Planeado |

Preparar JDK, dependências de teste/framework em cache e uma fronteira de
execução adequada antes de publicar aulas como disponíveis. Não usar o antigo
SecurityManager nem o processo HTTP da escola como executor do aluno.

## Segurança informática

| Módulo | Competências / laboratório | Estado |
| --- | --- | --- |
| Sistemas e redes | Linux, permissões, processos, registos, TCP/IP, DNS, HTTP e tráfego. Diagnosticar serviço. | Planeado |
| Identidade e acesso | Sessões, cookies, autenticação, autorização e segredos. Acesso indevido a objetos. | Planeado |
| Vulnerabilidades web | Injeção SQL, XSS, CSP, CSRF, encoding e validação. Loja vulnerável local. | Planeado |
| Tráfego e engenharia reversa | Capturas, formatos, análise estática e observação de comportamento. Binário didático. | Planeado |
| Incidentes | Evidência, hipóteses, linha temporal, contenção, recuperação e reteste. Relatório reproduzível. | Planeado |

Cada laboratório deverá ter alvo local sintético, reposição e quatro entregas:
reproduzir, explicar, corrigir e voltar a testar. Não usar terceiros como alvos.

## Regra de progressão

Uma aula exige as duas submissões e o teste curto. Um módulo exige todas as
suas aulas, incluindo o desafio. Aulas concluídas podem ser repetidas sem apagar
a aprovação. Bloqueios explicam a atividade anterior em falta. A revisão humana
dos projetos é identificada como tal e não é inventada pela interface.
Uma aula já concluída continua acessível mesmo quando forem introduzidas aulas
anteriores novas; avançar para trabalho ainda não aprovado exige a sequência
atual inteira. O próximo módulo a rever para autonomia é Funções e estruturas.
