# Percursos executáveis e revisão · edição de novembro de 2026

Após a revisão JavaScript por passos, esta edição tem 92 aulas, 184 exercícios
de fecho e 24 módulos com desafio: JavaScript 53/9, Java 13/5, SQL 16/5 e
segurança informática 10/5 (aulas/módulos). Os 39 passos preparatórios do primeiro
módulo JavaScript são adicionais; ver PASSOS-JAVASCRIPT.md.
Cada aula inclui explicação, exemplo, guiado, autónomo, dicas, resolução e teste
curto. A conclusão funcional exige duas submissões e teste curto; os desafios
fecham os módulos. A revisão humana dos projetos continua separada.

## Java

| Módulo | Explicação e prática | Aplicação posterior / desafio |
| --- | --- | --- |
| JDK e métodos | java-primeiro: compilação, retorno e tipos; java-fluxo: limites e texto | java-portes-desafio: validação e expedição |
| Objetos e contratos | java-objetos: igualdade/cópia; java-contratos: dependências e composição | java-biblioteca: identidade e atualização do catálogo |
| Coleções e falhas | java-colecoes: ordem e unicidade; java-recursos: exceções e leitura real | java-importador: linhas, CRLF, validação e recusa sem subtotal |
| Construir com confiança | java-testes: testes do aluno contra implementações corretas e bugs | java-manutencao: normalização e fronteira de cupão; prova humana vermelho/verde |
| Spring Boot | java-spring: mapeamento, conversão de parâmetros e estados com MockMvc real | java-api-desafio: POST/GET, validação, JDBC/H2 e segunda instância |

O código é compilado com JDK 21. Maven, Spring Boot 3.5.7, JUnit e H2 estão
preparados na imagem. As APIs são avaliadas com Spring MVC/MockMvc real;
não é um simulador de anotações. H2 escreve ficheiros na pasta descartável.
A persistência é observada após criar outro controlador, não certificada contra
falha de energia. Não se afirmou ter ensaiado um serviço Java de produção.

O projeto inicial fica em `projetos/java-inventario`. O aluno acrescenta testes
JUnit próprios, explica decisões e demonstra manutenção com teste vermelho/verde
e uma funcionalidade nova especificada. Essa revisão é humana: a máquina não
observa commits nem demonstração do IDE. O exercício não exige reproduzir a
organização interna da referência.

Limites pedagógicos explícitos: encapsulamento, records, herança/igualdade de
domínio e estrutura de um serviço maior precisam de demonstrações de projeto
além dos métodos curtos avaliados. Os testes finitos desta edição não são uma
certificação de autonomia profissional, nem substituem uma grelha humana.

## SQL

| Módulo | Explicação e prática | Transferência / desafio |
| --- | --- | --- |
| Ler e resumir | SELECT, ordem, filtro, NULL, agregação, WHERE/HAVING | Fecho pago, incluindo gratuito e conjunto vazio |
| Relações | INNER/LEFT JOIN, cardinalidade, COUNT da chave, EXISTS, CTE | Relatório que distingue compra gratuita de nenhuma compra |
| Janelas | ROW_NUMBER/RANK, PARTITION BY, moldura ROWS, LAG | Última venda elegível, com filtro antes de numerar |
| Modelar/proteger | INSERT/UPDATE, constraints, transações, rollback/savepoint | Reservas repetidas e alteração condicionada |
| Desempenho/operação | Índices, ordem das colunas e leitura de EXPLAIN | Cópia lógica e recuperação por id |

Os contratos anteriores foram conservados. A prática adicional passa por uma
variante de dados no servidor; Submeter não é substituído pelo conjunto de treino.
O endpoint não aceita schemas, tabelas autorizadas ou instruções de observação
do cliente: seleciona todos esses metadados de autoria da escola.

O perfil original continua de leitura. Só os exercícios marcados para escrita
permitem alterar tabelas específicas na base em memória. ATTACH, PRAGMA,
extensões, funções de ficheiros e tabelas exteriores ao contrato são recusados.
Os dados são repostos por caso. A avaliação de escrita observa a base após o
código, não um SELECT que finge ter alterado os dados.

Limites: o exercício de transação observa efeitos finais; o processo de
diagnóstico e justificação é revisto por uma pessoa. Um índice observado não
prova desempenho com dados reais; a cópia lógica não é um backup físico.
Normalização completa, migração de esquema, concorrência entre escritores e
restauro de produção exigem projetos adicionais e revisão humana. Não são
capacidades afirmadas pelo simples estado verde desta edição.

## Segurança informática

| Módulo | Prática local | Transferência / desafio |
| --- | --- | --- |
| Sistemas/redes | chmod real em ficheiros sintéticos; cálculo CIDR e diagnóstico HTTP | Correção de sucesso HTTP sem confundir 404 e falha de ligação |
| Identidade/acesso | Dono do objeto e expiração de sessão | Política combinada de papel, propriedade e validade |
| Vulnerabilidades web | sqlite3 real e parâmetros, nomes legítimos com apóstrofo | Texto HTML literal e prova anti-CSRF |
| Tráfego/reversa | Registos sintéticos, redação de tokens e parser de bytes | Assinatura e tamanho de formato binário, sem executar artefactos |
| Incidentes | SHA-256 e linha temporal estável | Contenção focada conservando contas e dados originais |

Os laboratórios usam shell/Python em contentor sem rede, nunca alvos de terceiros.
As bases de dados, tokens, contas, ficheiros e registos são sintéticos. Não foi
afirmado que uma função de política equivale a auditar uma aplicação completa.
O código é verificado em utilizações legítimas e adversas; recusar tudo não passa.

Cada desafio pede quatro entregas: reprodução, causa, correção e reteste. O código
é automático; o relatório, cadeia de custódia, hipóteses, risco, decisões e prova
vermelho/verde são humanos. Há folha de entrega em `projetos/seguranca-incidente`.
Captura de tráfego vivo, engenharia reversa de executáveis nativos e operação de
um incidente real não foram simuladas por dar esses nomes a respostas de texto.

## Preparação e isolamento

Java e segurança requerem Ubuntu no WSL 2 e Docker. Esta sessão instalou Docker
no Ubuntu existente; o JDK e as bibliotecas ficam dentro da imagem da escola.
Noutra máquina, preparar uma vez, com Internet:

```powershell
# Se não existir WSL/Ubuntu, instalar e concluir primeiro essa preparação.
wsl --install -d Ubuntu
# No Ubuntu preparado, instalar o motor de contentores:
wsl -d Ubuntu --user root --exec sh -lc "apt-get update && apt-get install -y docker.io"
powershell -NoProfile -ExecutionPolicy Bypass -File scripts/prepare-containers.ps1
```

O script constrói a imagem e regista o identificador SHA-256 em
`.local/container-image.json`. O executor usa esse identificador, `--pull=never`,
`--network=none`, utilizador 10001 sem capacidades, raiz só de leitura, política
seccomp predefinida e `no-new-privileges`. Só monta a pasta de fixtures do caso,
só de leitura; não monta repositório, socket Docker, perfis ou ficheiros pessoais.
O controlador do contentor é separado do código do aluno e do processo HTTP.

Limites: 512 MB de memória, 1 CPU, 128 processos, raiz de trabalho tmpfs de 64 MB,
ficheiro até 16 MB, saída até 1 MB e limite externo de 45 segundos. Há limites
internos para compilação, Maven e execução. O controlador termina o contentor
com nome aleatório próprio; não enumera nem remove contentores do utilizador.
Contentores partilham o kernel Linux; não são uma garantia contra falhas no kernel
ou no runtime. A aplicação continua destinada a estudo local.

Depois de preparado, o servidor usa `node server.mjs`; estudar e avaliar não
precisa de rede. JavaScript e SQL não precisam do Docker. Sem a imagem local,
o avaliador comunica ambiente indisponível, sem aprovar a atividade.

## Projetos e verificações

Os sete ZIP JavaScript continuam portáteis. As três pastas novas de entrega
(`java-inventario`, `sql-relatorio`, `seguranca-incidente`) usam o runtime comum
da instalação e não são apresentadas como ZIP autónomos. `npm test` nessas pastas
executa o contrato; os iniciais têm trabalho por fazer. Não foram preenchidos
com referências. Todos os conteúdos e tentativas preservam o progresso v1.

`npm test` inclui conteúdo, referências/alternativas/erros comuns, isolamento,
SQL e os novos contentores; `npm run test:browser` atravessa os quatro percursos;
`npm run test:projects` preserva os sete projetos portáteis anteriores. Resultados
observados e limitações atuais são registados em ESTADO.md, sem inventar revisão
humana concluída. A auditoria pedagógica JavaScript continua válida e pendente
nos módulos 3–9; esta expansão funcional não a transforma em aprovação humana.
