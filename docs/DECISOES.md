# Decisões técnicas e fronteiras de execução

## Aplicação local

O servidor continua em Node 24.14+, com HTML/CSS e módulos nativos, sem build e
sem pacotes npm. Só escuta em 127.0.0.1. Valida Host/Origin, não permite CORS, aceita
JSON nas APIs e só serve tipos e caminhos previstos de public/. Progresso, .git,
ficheiros pessoais e código dos projetos não são expostos como diretórios

Todos os textos e ferramentas ficam no repositório. O único download de
preparação é um Node oficial 26.13.1, colocado em .local/runtime, com SHA-256
verificado. É usado apenas quando o Node instalado não fornece as permissões
necessárias. Chrome/Edge deve estar instalado. Não há dependência de IA, CDN,
fontes remotas, APIs externas ou instalação de pacotes ao estudar.

## Três perfis JavaScript

1. **Funções e assincronismo:** iframe de origem opaca, sandbox allow-scripts e
   Worker Blob novo por caso. CSP connect-src none. Limite externo de 1200 ms por
   caso e 15 s para falhas de comunicação. O editor fica noutro contexto.
2. **Módulos e Node:** processo separado com Node 26.13.1 e --permission. Leitura
   apenas do executor e da pasta descartável do caso; escrita apenas em data/.
   Não são concedidas permissões de rede, filhos, workers, addons, WASI ou
   inspector. Ambiente do processo reduzido. Heap JS de 64 MB, saída até 1 MB e
   2500 ms por caso. Import/export e node:fs são reais.
3. **DOM:** outro processo Chrome/Edge, headless, com perfil novo e documento
   descartável por caso. Origem opaca, CSP sem rede/frames/workers/form-action e
   interceptação CDP que recusa navegações/pedidos além da página de avaliação.
   Usa DOM, CSS, eventos e módulos Blob nativos. Limite de avaliação de 1500 ms,
   com controlador fora do renderer e encerramento do navegador.

As permissões de rede usadas pelo processo Node são descritas na
[documentação oficial do Node](https://nodejs.org/api/permissions.html). O Node
24 instalado inicialmente não tinha essa capacidade; não se adotou uma falsa
restrição por substituir apenas fetch ou por usar node:vm como sandbox.

A interface nunca importa ou avalia diretamente o código do aluno. Recebe
apenas os resultados observados, compara-os fora do contexto do aluno e mantém
o caderno noutro armazenamento. Cada caso Node/DOM começa com ficheiros ou
documento repostos. Um ciclo infinito num executor não ocupa a thread do editor.

Para APIs, o aluno escreve handlers Request → Response nativos. A correção não
abre uma porta dentro do processo restrito: constrói pedidos em memória e
verifica respostas e ficheiros. Os projetos fornecem um adaptador node:http
independente, para executar a aplicação real e testar HTTP local. Os testes de
materiais verificam criação e leitura depois de reiniciar esse servidor.

No exercício fetch, um adaptador é injetado com Responses nativas e falhas
determinísticas. Isso permite avaliar rede recusada, HTTP não ok, JSON inválido,
cancelamento lógico e respostas fora de ordem sem acesso à Internet. O projeto
de pesquisa inclui uma API HTTP local com atrasos reais.

### Limites reais

Esta é uma aplicação de estudo local. O modelo de permissões do Node não é uma
garantia contra código hostil que explore o próprio runtime; as fronteiras do
navegador também dependem do navegador. Não há quotas rígidas de memória nativa
ou espaço em disco. Os limites de tempo, entrada/saída e as recusas de capacidades
foram testados. Hospedar submissões arbitrárias para terceiros exigiria outro
modelo, com contentorização, quotas e isolamento ao nível do sistema operativo.

Os ficheiros de avaliação não incluem o progresso nem ficheiros pessoais. Os
dados de progresso pertencem ao aluno e são editáveis; não existe uma promessa
antifraude ou de certificação. Os casos adicionais seguem contratos publicados,
não constituem segredos de segurança.

## SQL preservado

O SQLite de node:sqlite corre num processo descartável. Cada caso tem uma base
nova em memória. query_only, trusted_schema desativado, extensões desativadas e
um authorizer limitam as operações a leitura e funções autorizadas. ATTACH,
PRAGMA do aluno, escrita e acesso a ficheiros são recusados.

Há 1500 ms por pedido, até dois pedidos de avaliação simultâneos, 500 linhas por
caso, 1 MB de saída e limites HTTP. Terminar apenas uma thread não parava uma
consulta nativa longa, por isso o pai termina o processo inteiro. O heap JS de
48 MB não constitui um limite da memória nativa SQLite.

O comparador verifica nomes/ordem das colunas e valores. Respeita a ordem de
linhas quando pedida e suporta comparação por multiconjunto sem perder duplicados
quando a ordem não faz parte do contrato. Não compara texto da consulta.

## Correção por comportamento

As aulas iniciais de testes usam `kind: assertions` no Worker opaco. A função
verificar entregue pelo aluno recebe fixtures de funções corretas/defeituosas
da escola; deve aceitar as corretas e lançar nas defeituosas. A compilação e
as chamadas ficam dentro do Worker, com os mesmos limites e recusas; a interface
só apresenta os campos de resultado. O treino adicional altera apenas os casos
de Executar; não substitui os casos de Submeter nem concede aprovação.

Cada exercício tem contrato, referência, alternativa e erro comum. Casos normais,
fronteiras e erros previstos são testados. Uma exceção prevista pelo contrato
pode ser a resposta correta; uma exceção não tratada é apresentada como erro de
execução. Sintaxe, execução, resposta incorreta, tempo limite e indisponibilidade
do ambiente têm estados diferentes.

Os exercícios de testes recebem implementações corretas e defeituosas. A suíte
do aluno precisa de aceitar a correta e fazer falhar as regressões concretas.
Nos projetos de manutenção e no exame B, avaliam-se código de produção e teste
de regressão, em ficheiros separados. Não se dá aprovação pela mera existência
de um ficheiro com nome test.

## Projetos portáveis

As entregas usam o formato JSON codigo-files-v1: nomes fixados pelo contrato,
conteúdos string e limite total de 300 mil caracteres. Nomes arbitrários,
caminhos exteriores e formatos incompatíveis são recusados antes de escrever.
Ficheiros do módulo e fixtures são copiados para um caso novo; apenas data/
recebe alterações durante a avaliação Node.

Os ZIP usam armazenamento sem compressão, CRC-32, diretório central e nomes UTF-8,
sem dependências. Só sete slugs conhecidos são aceites. O empacotador ignora
.local, .git, node_modules e links simbólicos. Inclui README, código inicial,
metadados, ferramentas e instalador; nunca inclui perfis ou progresso de QA.

build-projects.mjs gera ferramentas portáveis e preserva os ficheiros editáveis
existentes. Os testes usam cópias para experimentar referências e arranques,
sem preencher os projetos iniciais do aluno com soluções.

## Persistência e interface

O formato por passos conserva a chave v1. `stepsVersion:1` identifica a migração;
`positions` guarda a etapa de cada aula. Passos e treinos usam atividades estáveis
`step-id` e `retry-id` nas mesmas estruturas limitadas de rascunhos e tentativas.
O índice leve declara os IDs válidos, sem carregar todo o currículo na interface.
Uma submissão de treino não aprova o passo de origem; Executar também não aprova.

Importações antigas sem stepsVersion conservam as aulas já aprovadas em
legacyCompleted, sem inventar tentativas. As aulas novas têm IDs novos e não
herdam aprovação. A conclusão nova exige os passos e os dois exercícios/teste.
A resolução só é inserida após tentativa e ação explícita; tem prática equivalente
com rascunho separado. O reconhecimento de comandos de ferramentas é comparação
de texto, nunca execução de shell nem alegação de observação do terminal externo.

A consola dos passos inclui tipos por argumento. O comparador distingue número
de texto, embora ambos tenham o mesmo aspeto na consola, e apresenta essa diferença
em português. O código continua a correr no Worker opaco. Não foi acrescentado
eval do aluno à interface ou ao processo HTTP.

O formato codigo-em-pratica:v1 mantém compatibilidade com o caderno anterior.
Novas tentativas incluem assessmentVersion (inteiro positivo); as anteriores
sem esse campo continuam válidas. Não foram alterados os contratos antigos
nesta revisão. Aulas novas têm identificadores novos. Aprovações e rascunhos
anteriores são conservados; uma aula aprovada pode ser reaberta mesmo que haja
novas aulas em falta antes dela. Trabalho ainda não aprovado exige a sequência
atual completa. Ver AUDITORIA-JAVASCRIPT.md para a política e pendências.
Rascunhos são separados por aula/atividade; projetos conservam todos os ficheiros.
Guardam-se até 100 tentativas recentes, com código, data, modo e resumo. O limite
do histórico não apaga conclusões nem rascunhos.

Uma importação valida os dados antes de pedir confirmação. Execuções antigas
são canceladas e não podem escrever no caderno importado. Falhas de importação
preservam o estado. Se o rascunho mudar durante uma execução, o resultado refere
a versão executada e o texto novo é preservado.

Papel #F4F0E8, tinta #20242B e cobalto #234BD6. Instrument Sans e IBM Plex Mono são
preferidas quando locais; Segoe UI/Arial e Consolas são alternativas. O índice
leve carrega apenas títulos; cada módulo textual é importado ao abrir uma aula.

O editor é um textarea nativo, sem realce/autocomplete pesados. Há painéis
redimensionáveis no desktop, separadores em ecrã estreito, ficheiros com botões
nativos, temas claro/escuro, foco visível e mensagens com ícones e texto. A barra
de ações ocupa espaço próprio. Em mobile, o editor usa o espaço restante para
manter as ações visíveis mesmo nos projetos com cinco ficheiros.

Os testes cobrem Chrome/Windows a 1440 × 1000 e 390 × 844. Ainda não foi feita uma
auditoria com leitor de ecrã nem uma matriz completa de navegadores.

## Domínio e revisão

Uma aula exige submissão dos exercícios guiado e autónomo e aprovação no teste
curto. Cada módulo inclui o desafio final. O exame tem duas entregas distintas.
Critérios funcionais automáticos são separados de revisão humana: legibilidade,
testes escritos pelo aluno, explicação e commits. A escola fornece a grelha e
os ficheiros de entrega; não inventa uma revisão humana automática.

Java e os laboratórios de segurança continuam planeados. Os seus executores só
devem ser disponibilizados depois de preparar fronteiras e instalações offline
adequadas às capacidades de cada linguagem e laboratório.
