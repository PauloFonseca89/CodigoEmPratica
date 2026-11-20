# JavaScript por passos · 19 de novembro de 2026

## Resultado desta sessão

O formato novo está aplicado ao **módulo 1 inteiro: 14 aulas, 39 passos
preparatórios, 28 exercícios de fecho e 14 testes curtos**. O percurso JavaScript
tem agora 53 aulas. As 39 aulas dos módulos 2–9 conservam os conteúdos, projetos,
rascunhos e contratos anteriores, mas ainda não foram convertidas para passos.
Não são apresentadas como reestruturadas.

O texto longo deixou de ser a porta de entrada. Cada passo apresenta um objetivo,
duas a três frases ou pequenos parágrafos de explicação, um exemplo e uma ação.
Os detalhes antigos ficam em «Quero perceber melhor». Os contratos extensos e
versões ficam numa consulta separada, mantendo as regras essenciais no enunciado.

O aluno vê o passo atual, pode voltar atrás e retomar a posição. Cada passo e
cada treino têm rascunho próprio. Executar permite experimentar; só Submeter
aprova. O passo seguinte e os exercícios finais exigem os passos anteriores.
A resolução não aparece antes de uma tentativa; depois exige clique explícito
e oferece um problema equivalente com outro contexto ou dados.

## Referências consultadas

- [freeCodeCamp: organização da certificação JavaScript](https://www.freecodecamp.org/news/freecodecamps-new-javascript-certification-is-now-live): separação entre lição, workshop por etapas e laboratório independente.
- [MDN Learn web development](https://developer.mozilla.org/en-US/docs/Learn_web_development): competências individuais e desafios integradores.
- [MDN Test your skills: JavaScript](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Scripting/Test_your_skills): organização das verificações por tema.

Os textos, exemplos, contextos e exercícios desta escola são originais. As páginas
são referências de autoria, não dependências de funcionamento: a escola não as
carrega ao estudar nem inclui recursos remotos no fluxo.

## Auditoria de sequência: módulo 1 revisto

| Aula estável | Introduz e pratica antes do fecho | Pré-requisitos já praticados | Transferência |
| --- | --- | --- | --- |
| js-ola | console.log, aspas, mensagem e alteração de texto | Nenhum | Contas na consola e mensagens em funções |
| js-contas (nova) | Números e multiplicação, observar e alterar quantidade | console.log | Bilhetes, caixas e cadeiras; totalLinha mais tarde |
| js-tipos (nova) | Soma, concatenação, coerção observada e typeof | Mensagens, números | Etiquetas e conversão explícita posterior |
| js-variaveis (nova) | const, =, let e atualização | Contas e valores | Preço por quantidade, saldo e condições |
| js-condicoes (nova) | Booleanos, comparações, if/else, === e !== | Variáveis e valores | Acesso por idade, stock e descontos |
| js-definicao (nova) | Definição e chamada sem parâmetros nem retorno | Blocos e mensagens | Abertura/fecho; funções com dados depois |
| js-parametros (nova) | Parâmetro, argumento, ordem dos argumentos | Definição e chamada | Nome recebido e produto de duas entradas |
| js-retorno (nova) | return, resultado recebido e usado noutra conta | Parâmetros e contas | Triplo, custo e embalagem; totalLinha depois |
| js-ambiente (nova) | VS Code, guardar, pasta do terminal, Node e Git | Já sabe escrever e chamar um programa | Ficheiro com outro nome e comandos de observação |
| js-valores (ID conservado) | Revisão de retorno e contas parametrizadas | Todos os elementos da função já praticados | totalLinha e saldo com entradas variadas |
| js-conversoes (ID conservado) | Number, método trim, NaN/isFinite, null e ausência | Tipos, condições, funções e igualdade | Quantidade válida e códigos de tipos distintos |
| js-funcoes (ID conservado) | Retorno antecipado e revisão de limites | if/else, parâmetros e return | Idade e classificação de stock |
| js-testes-iniciais (ID conservado) | Função como valor, throw/Error e asserção | Chamada, retorno e comparação | Testes do aluno para dobro e portes, com mutantes |
| js-desconto (ID conservado) | Math.round, decimais e percentagem | Decisões, funções e testes | Ticket de desconto com fronteira e arredondamento |

Os conceitos e dependências de cada passo estão também declarados em
`javascript-steps.js`. `tests/steps.test.mjs` verifica que cada dependência
declarada apareceu num passo anterior, que os exemplos têm explicação curta e
que referência, alternativa e erro produzem o comportamento esperado. Esse grafo
é uma declaração pedagógica revista, não um parser que prove a compreensão.
Os testes finais com funções variam os argumentos para verificar transferência;
prever uma saída fixa num passo introdutório não demonstra sozinho generalização.

As atividades de ferramentas verificam uma resposta escrita. Não executam shell
no computador nem afirmam ter visto o VS Code, os ficheiros ou os commits do aluno.
A demonstração local continua identificada como humana. Não se substituiu uma
atividade de ferramenta por uma alegação automática de trabalho observado.

## Auditoria do restante percurso e ordem de conversão

Todas as aulas existentes foram mapeadas abaixo. Cada linha descreve o tema novo,
o pré-requisito de entrada e as duas práticas atuais. O estado de **todas** estas
linhas é «conversão em passos pendente»; a cobertura funcional é conservada.
O mapa de lacunas de transferência continua em AUDITORIA-JAVASCRIPT.md.

| Aula | Introduz / aprofunda | Depende de | Guiado → autónomo / ação de revisão |
| --- | --- | --- | --- |
| js-ciclos | Ciclos e acumuladores | Variáveis, condições e retorno | Soma → pares; separar avanço, limite e resto em práticas |
| js-arrays | Arrays, callbacks, filter/map | Ciclos e função como valor | Seleção → etiquetas; praticar índices e callbacks antes de encadear |
| js-objetos | Propriedades e arrays de objetos | Arrays e transformação | Carrinho → contacto; separar propriedade, acesso e construção |
| js-referencias | Alias, identidade e cópia | Objetos, teste e mutação | Reserva → teste de contacto; tornar o efeito observável passo a passo |
| js-encomendas | Filtro e resumo combinados | Ciclos, objetos, arrays | Receita → ids e total; conservar desafio novo |
| js-set | Unicidade | Arrays e igualdade | Valores únicos → visitantes; ensinar new, add e size separadamente |
| js-map | Chave/valor e contagem | Objetos, ciclos, agregação | Etiquetas → categorias; praticar get/set/has antes de ?? e spread |
| js-closure | Estado conservado | Scope e função devolvida | Contador → tickets; decompor chamada criadora e chamadas internas |
| js-this | Método, this e instâncias | Objetos, funções, estado | Leitor → caixas; distinguir método e closure antes do desafio |
| js-coercao | Ausência, false, || e ?? | Conversão, tipos e igualdade | Número → preferência; separar conversão de valor por omissão |
| js-scope | Scope de bloco, cópia aninhada e bind | Referências, callbacks e this | Tema → callback de método; três temas exigem momentos distintos |
| js-prototipos | Protótipo, class, herança e composição | Objetos, this e identidade | Sensor → perfil; dar prática própria a cada ligação |
| js-modulos | import/export reais | Funções e contratos | IVA → normalização importada; começar com dois ficheiros mínimos |
| js-npm | Manifesto, scripts e dependências | Módulos e terminal | Scripts → tipo de dependência; ferramentas com demonstração própria |
| js-git | Branch, staging, conflito e revisão | Ficheiros e comandos básicos | Status → marcadores; parser não prova resolver conflito real |
| js-modulos-desafio | Projeto com dois módulos | Módulos, testes e Git | Cálculo → recibo; preservar entrega e liberdade de organização |
| js-html-css | HTML semântico e CSS Grid | Estrutura de documentos a preparar | Formulário → grelha; preparar tags, atributos e seletores antes do JS |
| js-dom | Nós, seleção e texto literal | HTML, objetos e arrays | Título → lista; criar, preencher e inserir em passos separados |
| js-eventos | Evento, propagação e delegação | DOM e callbacks | Contador → elementos futuros; distinguir target/currentTarget |
| js-formularios | Submit, erro e acessibilidade | Eventos, texto e validação | Formulário → painel; separar valor, validação, mensagem e foco |
| js-estado | Estado, render e storage | DOM, eventos e JSON a preparar | Contador → persistência; praticar parse/stringify e falhas primeiro |
| js-tarefas | Projeto de interface | Estado, eventos e persistência | Operações básicas → gestor; preservar projeto integrador |
| js-promessas | Promise e async/await | Funções e callbacks | Sequência → paralelo; criar/resolver/rejeitar antes de combinar |
| js-event-loop | Microtarefas, timers e fila | Promise e execução síncrona | Ordem → resultados parciais; acrescentar previsão observável |
| js-http | HTTP, fetch e interpretação | Promise, await e erros | Obter → carregar; separar rede, HTTP e JSON |
| js-resiliencia | Tentativas, prazo e limpeza | Rejeições, timers e finally | Repetição → prazo; introduzir um mecanismo de cada vez |
| js-pesquisa | Geração e intenção recente | Closure, concorrência e UI | Corrida simples → vazio/falhas; conservar desafio de pesquisa |
| js-processos | argv/env e validação | Node, arrays e conversão | Porta → argumentos; atividades reais de terminal com feedback honesto |
| js-ficheiros | fs, caminhos e JSON | Node, Promise e erros | Ler → gravar; verificar o efeito no disco descartável |
| js-streams | Streams, linhas e for await | Ficheiros e iteração assíncrona | Soma → CSV limitado; chunk e linha têm de ser praticados antes |
| js-api | Request/Response e rotas | HTTP, Node e validação | Saúde → query; começar por um handler mínimo |
| js-validacao | Parse, domínio e erro interno | JSON, HTTP e exceções | Produto → pessoa; variar tipo e falha sem divulgar detalhes |
| js-inventario | API persistente | Ficheiros, validação e handler | Ids → API; preservar integração e teste de reinício |
| js-testes | Asserções e mutantes | Testes iniciais, Node e módulos | Desconto → ordenação; não confundir teste existente com teste útil |
| js-depuracao | Hipótese e breakpoint | Erros e teste de regressão | Período → venda; demonstração externa não pode ser inventada |
| js-refatoracao | Preservação de contrato | Testes, coleções e efeitos | Portes → clientes; separar correção e reorganização |
| js-manutencao | Código e teste separados | Diagnóstico, módulos e teste | Cupão → entrega completa; manter prova vermelho/verde |
| js-exame-construcao | Construção a partir de requisitos | Todo o percurso | Validação → aplicação; preservar especificação e revisão humana |
| js-exame-manutencao | Código desconhecido e regressão | Leitura, teste e preservação de estado | Fronteira → reservas; conservar projeto e ampliar funcionalidade na revisão final |

## Progresso e migração explícita

- Mantêm-se `codigo-em-pratica:v1`, todos os IDs e rascunhos anteriores.
- Aulas novas têm IDs novos. Passos usam `aula:step-id`; treino independente usa
  `aula:retry-id`. Ambos têm código e tentativas próprios; só step conta como
  pré-requisito, e só uma submissão aprovada o conclui.
- `stepsVersion:1` identifica o formato. `positions` guarda a etapa por aula.
- Ao importar um caderno anterior sem stepsVersion, as aulas que já tinham as
  duas aprovações e teste curto ficam em `legacyCompleted`. Não se inventam
  tentativas de passos, e a aprovação histórica continua acessível.
- As novas aulas não herdam aprovações de antigas: exigem estudo próprio. Uma
  aula anteriormente concluída pode ser revista mesmo que haja novos requisitos
  antes dela. Trabalho novo segue a sequência atual.
- A validação recusa IDs de passos desconhecidos. Os limites de histórico e de
  tamanho continuam ativos; fonte do aluno não é executada pela interface.

## Verificação e próximo módulo

O primeiro módulo foi atravessado pela interface em perfil descartável, incluindo
solução bloqueada antes de tentar, treino independente, voltar atrás, recarregar
a meio de um passo, separação dos códigos, tipo número/texto, 390 px, reinício de
servidor/navegador, exportação/importação e Internet externa bloqueada. A imagem
de leitura está em `.local/qa/passos-leitura.png`; relatório do módulo em
`.local/qa/report-js-1.json` (32 verificações). A regressão do percurso JavaScript
inteiro passou 73 verificações, registadas em
`.local/qa/report-course-javascript.json`.

Próxima tarefa concreta: converter **todo o módulo 2**. Começar pelo acumulador,
depois ciclo/avanço/limite/resto, arrays/índices, função callback, filter/map,
objetos e referências. Só depois desbloquear o desafio de encomendas. Conservar
os IDs existentes e criar aulas próprias para novas competências ainda não
avaliadas. Não marcar os módulos 2–9 como atualizados só por funcionarem no editor.
