# Auditoria pedagógica de JavaScript · 19 de novembro de 2026

## Âmbito e conclusão

Base lida: README, ESTADO, CURRICULO, DECISOES, catálogo, todos os ficheiros de
conteúdo JavaScript, avaliadores Worker/Node/DOM, progressão, testes de conteúdo,
isolamento, navegador e projetos. A existência de 42 aulas e testes verdes na
edição anterior demonstrava funcionamento dos materiais, mas não demonstrava
por si só a autonomia de um principiante. Esta revisão começa pelos módulos
completos 1 e 2; os módulos 3–9 continuam utilizáveis, com as lacunas abaixo
registadas para revisão. O percurso passa a 45 aulas e 90 exercícios.

Nos quadros, E é explicação, G é exercício guiado, A é autónomo e T é aplicação
posterior noutro problema. Os identificadores correspondem às aulas do catálogo;
os nomes entre parênteses identificam a função avaliada. Uma atividade de
caderno ou demonstração humana não é contada como avaliação automática.

## Mapa de competências do percurso completo

| Competência | E e G | A | T num problema posterior | Diagnóstico e ação |
| --- | --- | --- | --- | --- |
| Programa, sintaxe, consola, erros | js-ola, mensagem exata | js-ola, mensagem de arranque | js-valores, chamada e retorno numérico | Explicados comentários, caracteres, ordem e diferença entre correr e editar; corrigido nesta sessão. |
| Tipos, variáveis, expressões, parâmetros e retorno | js-valores (totalLinha) | js-valores (saldo) | js-desconto (totalFinal); js-objetos (totalCarrinho) | O molde de função aparecia antes de uma explicação completa. Acrescentados símbolos, execução e prioridade; corrigido. |
| Coerção e conversão explícita | js-conversoes (lerQuantidade), nova | js-conversoes (mesmoCodigo) avalia distinção de tipos; js-coercao (preferencia) retoma ausência | js-coercao (lerNumero), js-processos (lerPorta) | Antes só havia uma previsão e a prática ficava no módulo 4. Agora há conversão executável no módulo 1; ausência/false/?? ainda precisa de mais espaço no módulo 4. |
| Igualdade estrita e limites | js-conversoes (lerQuantidade); js-funcoes (maiorDeIdade) | js-conversoes (mesmoCodigo), js-funcoes (estadoStock) | js-desconto; filtro por estado em js-encomendas | Códigos com tipos/maiúsculas diferentes e fronteiras explícitas; corrigido no início. |
| Scope de bloco e de função | js-funcoes, js-ciclos; prática com parâmetros/acumulador | js-ciclos (contarPares) | js-closure e js-scope | Fundamentos explicitados; falta avaliação dedicada de shadowing e captura por iteração no módulo 4. |
| Decisões e validação | js-funcoes (maiorDeIdade) | js-funcoes (estadoStock) | js-desconto; js-validacao; APIs do exame | Rastreio de todos os ramos e retorno antecipado acrescentados; corrigido no início. |
| Testes escritos pelo aluno | js-testes-iniciais (verificar dobro), nova | js-testes-iniciais (verificar portes) | js-referencias (verificar limparContacto); js-testes; js-manutencao; exame B | Antes não eram avaliados até ao módulo 8. Agora duas suítes obrigatórias no módulo 1 e outra no 2; corrigido no início. |
| Reprodução, breakpoint, hipótese e regressão | js-testes-iniciais, exemplo executável local | js-testes-iniciais, testes de fronteira | js-desconto, projeto e revisão humana; js-ciclos, observação do acumulador; js-depuracao | Passos, valores esperados e retorno ao mesmo teste acrescentados. Uso real do depurador continua dependente de demonstração humana. |
| Ciclos, resto, contagem e acumulação | js-ciclos (somaAte) | js-ciclos (contarPares) | js-objetos (totalCarrinho); js-encomendas (resumoPagas) | % só aparecia no enunciado; agora é explicado antes, com rastreio e erros de return/limite. |
| Arrays, índices, callbacks, filter/map | js-arrays (naoNegativos) | js-arrays (etiquetas) | js-objetos (nomeCompleto), js-encomendas; lista DOM | =>, callback, for…of, push e métodos de texto surgiam demasiado depressa. Agora há equivalência com function e exemplo passo a passo. |
| Objetos, propriedades e composição de resultados | js-objetos (totalCarrinho) | js-objetos (nomeCompleto) | js-encomendas (resumoPagas), inventário | Explicados :, vírgula, acesso dinâmico, objeto de saída e abreviação de propriedades. |
| Referências, identidade, cópia e mutação | js-referencias (alterarLugares), nova | js-referencias (verificar limparContacto) | js-encomendas; js-scope (atualizarTema); exame B | Antes a proibição de mutar tinha pouca preparação. Agora alias defeituoso, cópia simples e regressão obrigatória. Cópia aninhada fica para módulo 4. |
| Coleções Set e Map | js-set (unicos), js-map (contarEtiquetas) | contarVisitantes, totaisCategoria | js-refatoracao (juntarClientes); exame B pode usar Map | Prática existente; falta desafio novo que exija combinar as duas coleções sem ditar a estrutura. Pendente módulo 3. |
| Closures e estado por instância | js-closure (criarContador) | js-closure (criarGerador) | js-this (criarCaixa), js-pesquisa (geração) | Há observação temporal e independência; falta reduzir a resolução imediata e praticar diagnóstico de estado global. Pendente módulo 3. |
| this, callback de método e bind | js-this (criarLeitor); js-scope | js-this (criarCaixa), que também aceita closure | js-scope (executarLeitor) | O desafio aceita closure e não prova uso de this. ExecutarLeitor pode ser resolvido devolvendo o argumento; o comportamento atual não prova bind. Pendente. |
| Protótipos, classes e composição | js-prototipos (criarSensor) | js-prototipos (herdarPerfil) | caixas e exame permitem várias soluções, sem exigir modelo de objetos | A aula observa identidade de protótipo e propriedades herdadas, mas não há transferência posterior independente que prove escolher entre herança/composição. Acrescentar cenário novo. Pendente módulo 4. |
| Módulos ES e contratos entre ficheiros | js-modulos (comIva) | js-modulos (etiquetar) | js-modulos-desafio (gerarRecibo), projetos Node | Importações reais verificadas; ampliar leitura de erros de ligação, escolha de fronteiras e testes próprios. Pendente módulo 4. |
| npm, dependências e instalação offline | js-npm (listarScripts) | js-npm (tipoDependencia) | projetos/modulos e restantes projetos, comandos locais | Parsers não provam reprodução de ambiente real. Manter tarefa local e exigir demonstração humana de arranque a partir do README. |
| Git, branches, staging e conflitos | js-ola e js-git (ficheirosNovos) | js-git (temConflitos) | commits/revisão dos projetos | Reconhecer texto de status/conflito não prova resolver um conflito. Criar situação local reproduzível para revisão humana. |
| HTML semântico e CSS responsivo | js-html-css, formulário nativo | grelha a 390/600/1000 px | js-tarefas, exame A | A sintaxe HTML/CSS e seletores precisam de aulas mais graduais antes da construção por JS. Pendente módulo 5. |
| DOM e texto literal | js-dom, título | js-dom, lista | tarefas e exame A | Boa observação de XSS literal/vazio; falta atualização incremental com preservação de foco como regra explícita. |
| Eventos e delegação | js-eventos, controlo por clique | js-eventos, elementos acrescentados | tarefas e exame A | Rever transferência de delegação: projetos podem usar listeners por elemento. É legítimo, mas não prova aquela competência específica. |
| Formulários, teclado e acessibilidade | js-formularios, submit/erro | painel com aria-expanded/hidden | tarefas e exame A | O enunciado pede preservar foco mas os casos do painel não o observam. Corrigir contrato de teste antes de afirmar cobertura. Pendente módulo 5. |
| Estado, JSON e persistência no cliente | js-estado, contador | js-estado, storage com JSON | tarefas, reabertura do projeto | Diferenciar renderização e armazenamento com mais etapas; testes atuais não cobrem toda a experiência por teclado. |
| Promises, sequência e paralelismo | js-promessas (emSequencia) | js-promessas (emParalelo) | js-event-loop (resolverTudo), pesquisa | Há observação de simultaneidade; introduzir criação/rejeição e tratamento com exemplos menores. Pendente módulo 6. |
| Event loop, microtarefas e timers | js-event-loop (registarOrdem) | resolverTudo avalia agregação, não ordem de filas | js-pesquisa usa concorrência mas não prova mecanismo de microtarefas | Contrato de ordem pode passar com array fixo. Falta outra avaliação observável de escalonamento e previsão. Pendente. |
| HTTP, fetch e falhas | js-http (obter) | js-http (carregar) | pesquisa local, inventário, exame A | Simulações offline úteis; acrescentar contrato de corpo inesperado e sequência de erro/recuperação. |
| Tentativas, prazo e cancelamento | js-resiliencia (tentar) | js-resiliencia (comPrazo) | js-pesquisa (criarPesquisa) | A aula pede limpar o timer mas os casos só observam o valor; AbortController é explicado, não exigido nem observado. Pendente módulo 6. |
| Concorrência e intenção mais recente | js-pesquisa, buscas sem erros | js-pesquisa, vazio e erros antigos/atuais | UI de pesquisa local; exame A não testa essas corridas | Boa cobertura de corridas; acrescentar transferência para outra interface/contrato. |
| Node, argumentos e configuração | js-processos (lerPorta) | js-processos (lerArgumentos) | servidores locais e projetos | Contratos executáveis; prática real de process/env e depuração requer demonstração local. |
| Ficheiros, JSON e persistência | js-ficheiros (lerLista) | js-ficheiros (guardarLista) | inventário e exame A, reinícios reais | Ficheiro ausente é regra de lerLista mas falta caso dedicado. Escrita atómica/concorrente não está garantida; declarar limite. Pendente módulo 7. |
| Streams e formatos | js-streams (somarLinhas) | js-streams (contarCSV) | inventário não usa streams; não há aplicação posterior obrigatória | A solução alternativa readFile é aceite porque o contrato só observa a saída. Não afirmar prova de memória limitada/streaming. Criar problema posterior e observação adequada. |
| API, Request/Response e validação | js-api e js-validacao | handlers autónomos destas aulas | js-inventario e exame A | API real com persistência; contratos extensos têm casos finitos. Rever método, corpo e falhas de armazenamento regra a regra no módulo 7. |
| Refatoração e manutenção | js-refatoracao (portes) | js-refatoracao (juntarClientes) | js-manutencao, exame B | Resolver funções de novo não demonstra sequência de refatoração segura. Exigir antes/depois preservando testes e pequena mudança de funcionalidade. |
| Construção autónoma a partir de requisitos | exame A, validarTitulo | projeto de assistência, cinco ficheiros | entrega e demonstração humana final | Há requisitos e produção executável, mas testes próprios do aluno ainda não são exigidos na entrega automática A. Preparar checklist de evidências e rever o exame após os módulos. |
| Manutenção em código desconhecido | exame B, regressão da última unidade | reservas e teste contra dois bugs | revisão da entrega e histórico | Existe projeto inicial desconhecido, mas são dois bugs e falta a funcionalidade nova pedida nesta revisão. Pendente módulo 9; não declarar satisfeito. |
| Explicar decisões e demonstrar autonomia | grelhas dos desafios e EXPLICACAO.md | revisão humana dos projetos | demonstração final por teclado, persistência e teste vermelho/verde | Faltam registo de evidências por competência e revisão humana final preenchida. Um ticket sorteado pode complementar depois; não está implementado. |

## Lacunas dos primeiros módulos e correções entregues

1. O módulo 1 saltava de aritmética com molde de função para decisões e um ticket.
   Agora inclui `js-conversoes` e `js-testes-iniciais`, antes do desafio. São
   seis aulas com explicação, exemplos comentados, dois exercícios, dicas,
   resoluções e teste curto. As novas suítes aceitam duas implementações
   corretas e têm de rejeitar bugs específicos, incluindo só na fronteira.
2. O módulo 2 apresentava arrays e objetos em três parágrafos e exigia callbacks,
   métodos de texto e ausência de mutação com pouca preparação. Agora explica
   cada notação utilizada, mostra a execução do acumulador, oferece solução
   por ciclos e introduz `js-referencias`. São cinco aulas até ao desafio.
3. Havia pouca variação de atividade. Agora alternam previsão comentada,
   completar função, investigar alias defeituoso, escrever código e escrever
   testes. Portes, bilhetes, stock, reservas, contactos e encomendas mantêm
   contextos diferentes. Uma previsão no caderno não é contada como aprovação.
4. As resoluções iniciais eram frequentemente uma linha comprimida. As principais
   resoluções foram reescritas com nomes e comentários; a alternativa continua
   a ser testada para não impor estilo ou algoritmo.
5. Só era possível repetir os mesmos dados públicos. Cada exercício de funções dos
   módulos 1–2 tem o botão **Experimentar outros dados**, que alterna a prática usada por
   Executar. Para suítes do aluno, varia a implementação correta recebida pelo
   teste, mantendo o contrato. Submeter mantém todos os casos obrigatórios.
   Mudar a prática conserva o código e Executar não desbloqueia a aula.
   As duas mensagens literais de js-ola mantêm o texto fixo dos seus contratos,
   sem apresentar uma repetição idêntica como se fosse um conjunto de dados novo.
6. O feedback já distinguia sintaxe, execução, timeout e resultado. Acrescentou-se
   orientação nas falhas iniciais e a explicação dos campos das suítes. As dicas
   começam pela leitura do contrato e só depois avançam para a implementação.

## Correspondência entre regras e casos nos módulos 1 e 2

| Aula | Regras observadas nos casos |
| --- | --- |
| js-ola | Uma linha, texto e pontuação exatos, sem saída adicional; as duas mensagens são contratos independentes. |
| js-valores | Produto numérico, quantidade/preço zero e frações; saldo com entrada/saída, negativo permitido, zero e frações. |
| js-conversoes | String completa, trim, vazio, não string, sufixo, negativo, Infinity e zero; igualdade estrita, tipo, espaço e maiúsculas. |
| js-funcoes | Idade abaixo/no/acima do limiar e extremos; stock negativo, zero, 1, 3, 5 e 6. |
| js-testes-iniciais | Aceitar duas formas corretas; rejeitar soma em vez de dobro e erro em zero; portes no limiar e ramos sempre pago/grátis. Testes vazios e que lançam sempre são recusados. |
| js-desconto | Compra abaixo/no/acima do limiar, negativo, zero e arredondamento; erro > só falha na submissão, como o contrato promete. |
| js-ciclos | Intervalo inclusivo, vazio, uma volta e limite 1000; pares com fim par/ímpar, 0 e 1; erros de return prematuro e exclusão do fim. |
| js-arrays | Ordem, repetidos, zero, tudo negativo e vazio; trim, maiúsculas, vazios e espaços interiores; recusa de mutação. |
| js-objetos | Subtotais por preço vezes quantidade, várias linhas, vazio e zeros; contacto completo e ausência de cada parte, sem espaço extra nem mutação. |
| js-referencias | Id preservado, novo número de lugares incluindo zero, ausência de mutação; teste do aluno verifica resultado limpo e preserva ambos os campos de entrada. |
| js-encomendas | Estado exatamente paga, mistura de estados, zero monetário, vazio/sem pagas, soma e ids pela ordem recebida sem ordenar nem mutar. |

Os casos de prática também são verificados em `npm test` com a referência e
a alternativa. Erros comuns adicionais incluem tipo errado, arredondamento
por defeito, retorno prematuro, exclusão de zero, remoção de vazios, ordenação
indevida e mutação. Os testes verificam comportamento, não o texto do código.
Os casos não constituem uma prova exaustiva sobre todas as entradas possíveis.

## Progressão, versões e conservação do trabalho

Mantêm-se os identificadores e contratos dos exercícios anteriores e a chave
`codigo-em-pratica:v1`. Aulas novas têm identificadores novos, sem reaproveitar
uma aprovação com outro significado. Os exercícios iniciais indicam avaliação
v1 e as novas tentativas guardam `assessmentVersion`; tentativas antigas sem
esse campo continuam válidas e não recebem uma versão inventada.

Esta sessão acrescenta cobertura dentro das regras existentes; não muda os
resultados corretos dos contratos antigos. Uma alteração futura do significado
de uma avaliação deve incrementar a sua versão e documentar a correspondência.
Os booleanos de aprovação antigos são conservados. Quem já tinha concluído um
módulo mantém essas marcas e os rascunhos e pode reabrir as aulas já concluídas.
Para avançar para trabalho ainda não aprovado, deve concluir as aulas novas que
faltam na sequência. Há teste de importação/reabertura de
um caderno anterior e teste de bloqueio sem as novas atividades.

As suítes iniciais correm no mesmo Worker opaco que as funções. A interface só
envia o código e apresenta dados; não chama as funções do aluno. Node e DOM
mantêm os seus executores separados. Não foram acrescentadas dependências ou
pedidos à Internet. `prepare:content` sincroniza também as ferramentas dos ZIP,
incluindo a espera por carregamento DOM já existente no executor principal;
preserva ficheiros editáveis dos projetos.

## Critérios de conclusão e trabalho seguinte

Verificação observada: `npm test` com 115 testes aprovados, fluxo completo
`npm run test:browser` com 66 verificações e `npm run test:projects` com sete
projetos aprovados em cópias. O QA inclui novas aulas, dicas, outros dados,
testes do aluno, recusa de mutação, importação de caderno anterior, reabertura,
progressão, 390 px e Internet externa bloqueada. As verificações dirigidas
foram repetidas após os ajustes de compatibilidade e de dados de prática.
O QA de navegador e as partes DOM da bateria precisaram de execução fora da
sandbox do agente; não foram usados perfis habituais. Evidência em
`.local/qa/report.json` e `.local/project-checks/report.json`.

Automático nesta edição: duas submissões e teste curto por aula, desafios no fim
de cada módulo, referências/alternativas/erros comuns, efeitos observados e
suítes de regressão quando previstas. Estes critérios estão implementados.

Revisão humana: legibilidade, explicação de decisões/alternativas, qualidade
dos testes próprios, commits, uso real do depurador, demonstração por teclado
e evidência de teste vermelho no código antigo e verde no corrigido. Os ficheiros
e grelhas existem; não há revisão humana preenchida automaticamente.

**A conclusão automática atual ainda não certifica autonomia júnior.** Para fechar
essa revisão curricular, faltam as transferências assinaladas no mapa, a
funcionalidade nova do exame B, os testes do aluno na construção final e uma
verificação final das evidências de todas as competências essenciais. Nenhuma
destas pendências foi escondida pelo estado funcional do percurso.

Próxima tarefa concreta: rever o módulo 3 inteiro. Separar estado global de
estado por instância com um exercício de diagnóstico; acrescentar um desafio
novo de reservas que combine coleção, closure e métodos; garantir preparação
de cada notação e avaliação de transferência antes de aprofundar o módulo 4.
Manter os desafios existentes e os seus rascunhos, criando identificadores e
versões próprios quando o significado da avaliação mudar.
