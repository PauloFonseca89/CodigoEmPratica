# Currículo e critérios de domínio

JavaScript é um percurso independente: começa no primeiro programa e termina
com construção e manutenção de aplicações. O objetivo é conseguir interpretar
um ticket, decompor, construir, testar, depurar, explicar e manter código.
Progredir exige evidência de comportamento; a revisão dos projetos acrescenta
qualidade e capacidade de explicar decisões.

O catálogo em public/catalog.js define a sequência. lesson-meta.js contém só
títulos e ficheiros de conteúdo; é gerado e verificado contra as aulas reais.

## JavaScript · 53 aulas, 106 exercícios de fecho

**Formato por passos:** módulo 1 convertido em 14 aulas e 39 passos preparatórios.
Os módulos 2–9 continuam no formato anterior. A auditoria de conceitos,
pré-requisitos e ordem de conversão de todas as aulas está em
[PASSOS-JAVASCRIPT.md](PASSOS-JAVASCRIPT.md). A revisão anterior dos módulos 1–2
não equivale à conversão atual em passos.

Revisão de autonomia em curso: os módulos 1 e 2 foram aprofundados nesta sessão.
Os módulos 3–9 mantêm implementação funcional, mas têm lacunas pedagógicas e de
avaliação registadas no [mapa de competências](AUDITORIA-JAVASCRIPT.md). O mapa
identifica explicação, prática guiada/autónoma, transferência e pendências para
cada competência. Conclusão automática não equivale a autonomia júnior revista.

| Módulo | Aulas | Competências e entrega | Estado |
| --- | ---: | --- | --- |
| 1. Primeiras ferramentas | 14 | Mensagens, contas, tipos, variáveis e condições antes de definir/chamar funções, passar argumentos e devolver resultados. Ferramentas locais, conversão, testes e desconto. | Convertido em passos e verificado na interface |
| 2. Trabalhar com dados | 5 | Ciclos, acumuladores, callbacks, arrays, objetos, referências e testes de mutação. Relatório de encomendas. | Formato anterior; conversão em passos planeada |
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

Sequência inicial por passos: js-ola → js-contas → js-tipos → js-variaveis →
js-condicoes → js-definicao → js-parametros → js-retorno → js-ambiente →
js-valores → js-conversoes → js-funcoes → js-testes-iniciais → js-desconto;
depois js-ciclos → js-arrays → js-objetos →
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
| Relações sem surpresas | INNER/LEFT JOIN, cardinalidade, NULL, subconsultas, EXISTS, CTE. Clientes sem receita. | 4 aulas executáveis |
| Análise com janelas | PARTITION BY, ranking, LAG e acumulados. Última compra elegível. | 3 aulas executáveis |
| Modelar e proteger dados | Escrita limitada, constraints, transações e reservas idempotentes. Modelação completa e migrações exigem projeto adicional. | 3 aulas executáveis |
| Desempenho e operação | Índices, leitura de planos e recuperação lógica; backup físico e desempenho real são revisão humana. | 2 aulas executáveis |

O perfil original é de leitura. As aulas de escrita têm autorização própria
apenas para tabelas da base descartável, mantendo bloqueados ficheiros, extensões
e ATTACH. Ver EXECUCAO-PERCURSOS.md para a implementação e os limites observáveis.

## Java

| Módulo | Competências / desafio | Estado |
| --- | --- | --- |
| JDK e métodos | JDK, javac/java, tipos, fluxo, retorno e depuração. Calculadora de portes. | 3 aulas executáveis |
| Objetos e contratos | Identidade, cópia, interfaces e composição. Biblioteca; modelação de classes exige revisão de projeto. | 3 aulas executáveis |
| Coleções e falhas | List/Set/Map, generics, exceções, recursos, streams e ficheiros. Importador. | 3 aulas executáveis |
| Construir com confiança | Maven, JUnit, testes do aluno, limites e manutenção. | 2 aulas executáveis |
| Spring Boot | Controladores, DTO, validação e JDBC/H2. API de inventário; arquitetura e demonstração completa são humanas. | 2 aulas executáveis |

JDK e dependências estão preparados numa imagem local com limites e sem rede.
Não se usa SecurityManager nem o processo HTTP para executar o aluno. Os
materiais executáveis não representam revisão humana concluída nem conversão
para os passos pedagógicos agora pedidos em JavaScript.

## Segurança informática

| Módulo | Competências / laboratório | Estado |
| --- | --- | --- |
| Sistemas e redes | Permissões Linux reais, CIDR e diagnóstico HTTP local. | 2 aulas executáveis |
| Identidade e acesso | Sessão, expiração, autorização por objeto e política combinada. | 2 aulas executáveis |
| Vulnerabilidades web | SQLite real, parâmetros, encoding de texto HTML e prova anti-CSRF. | 2 aulas executáveis |
| Tráfego e engenharia reversa | Registos sintéticos e análise estática de formato binário, sem executar artefactos. | 2 aulas executáveis |
| Incidentes | Hash, evidência, linha temporal e contenção focada. Relatório revisto por uma pessoa. | 2 aulas executáveis |

Os laboratórios têm fixtures sintéticas e reposição em contentor sem rede, com
quatro entregas: reproduzir, explicar, corrigir e voltar a testar. Código é
verificado automaticamente; relatório e decisões têm revisão humana. Não foram
afirmadas captura viva de rede, análise de executáveis nativos ou resposta a
incidente de produção. Esses aprofundamentos exigem laboratórios adicionais;
não usar terceiros como alvos. Ver EXECUCAO-PERCURSOS.md.

## Regra de progressão

Uma aula exige as duas submissões e o teste curto. Um módulo exige todas as
suas aulas, incluindo o desafio. Aulas concluídas podem ser repetidas sem apagar
a aprovação. Bloqueios explicam a atividade anterior em falta. A revisão humana
dos projetos é identificada como tal e não é inventada pela interface.
Uma aula já concluída continua acessível mesmo quando forem introduzidas aulas
anteriores novas; avançar para trabalho ainda não aprovado exige a sequência
atual inteira. A próxima conversão para passos é o módulo 2 inteiro, Trabalhar
com dados. A revisão de autonomia dos módulos seguintes continua registada.
