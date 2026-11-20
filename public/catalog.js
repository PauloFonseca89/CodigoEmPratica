export const catalog = [
  {id:'javascript', number:'01', name:'JavaScript', tag:'O TEU PRIMEIRO PERCURSO', description:'Da primeira linha de código a aplicações para a web. Aprende a pensar, construir e corrigir.', icon:'JS', modules:[
    {id:'js-1',title:'Primeiras ferramentas',description:'Passos curtos: mensagens, contas, tipos, variáveis, decisões, funções e ferramentas locais.',lessons:['js-ola','js-contas','js-tipos','js-variaveis','js-condicoes','js-definicao','js-parametros','js-retorno','js-ambiente','js-valores','js-conversoes','js-funcoes','js-testes-iniciais','js-desconto']},
    {id:'js-2',title:'Trabalhar com dados',description:'Ciclos, callbacks, arrays, objetos e cópias. Protege os dados com testes e entrega um relatório.',lessons:['js-ciclos','js-arrays','js-objetos','js-referencias','js-encomendas']},
    {id:'js-3',title:'Funções e estruturas',description:'Map, Set, closures e objetos com comportamento.',lessons:['js-set','js-map','js-closure','js-this']},
    {id:'js-4',title:'Módulos e ferramentas',description:'Coerção, referências, protótipos, módulos ES reais, npm e Git. Organiza uma faturação.',lessons:['js-coercao','js-scope','js-prototipos','js-modulos','js-npm','js-git','js-modulos-desafio']},
    {id:'js-5',title:'Interfaces que funcionam',description:'HTML/CSS, DOM nativo, eventos, formulários e estado. Constrói um gestor de tarefas.',lessons:['js-html-css','js-dom','js-eventos','js-formularios','js-estado','js-tarefas']},
    {id:'js-6',title:'Assincronismo e a web',description:'Promises, event loop, HTTP, limites e concorrência. Corrige a pesquisa fora de ordem.',lessons:['js-promessas','js-event-loop','js-http','js-resiliencia','js-pesquisa']},
    {id:'js-7',title:'Node.js e APIs',description:'Processos, ficheiros, streams, HTTP e validação. Entrega uma API persistente.',lessons:['js-processos','js-ficheiros','js-streams','js-api','js-validacao','js-inventario']},
    {id:'js-8',title:'Qualidade e manutenção',description:'Escreve testes úteis, depura, refatora e corrige um ticket com prova de regressão.',lessons:['js-testes','js-depuracao','js-refatoracao','js-manutencao']},
    {id:'js-9',title:'Exame de autonomia',description:'Constrói uma aplicação e depois corrige um projeto desconhecido com teste. Inclui revisão humana.',lessons:['js-exame-construcao','js-exame-manutencao']}
  ]},
  {id:'java',number:'02',name:'Java',tag:'ESTRUTURA E ROBUSTEZ',description:'Modela problemas com tipos, objetos e testes. Constrói uma API com Spring Boot.',icon:'{ }',modules:[
    {id:'java-1',title:'Do JDK aos métodos',description:'Compilação real, tipos, métodos, decisões e expedição.',lessons:['java-primeiro','java-fluxo','java-portes-desafio']},
    {id:'java-2',title:'Objetos e contratos',description:'Identidade, referências, interfaces e catálogo de biblioteca.',lessons:['java-objetos','java-contratos','java-biblioteca']},
    {id:'java-3',title:'Coleções e falhas',description:'Coleções, exceções, ficheiros e importador validado.',lessons:['java-colecoes','java-recursos','java-importador']},
    {id:'java-4',title:'Construir com confiança',description:'Testes do aluno, depuração e manutenção com regressões.',lessons:['java-testes','java-manutencao']},
    {id:'java-5',title:'API com Spring Boot',description:'Spring MVC real, JUnit, JDBC/H2 e inventário persistente.',lessons:['java-spring','java-api-desafio']}
  ]},
  {id:'sql',number:'03',name:'SQL',tag:'PERGUNTAS CERTAS, DADOS ÚTEIS',description:'Consulta dados reais, investiga resultados e aprende a desenhar bases de dados.',icon:'≡',modules:[
    {id:'sql-1',title:'Ler e resumir dados',description:'Uma pequena loja, perguntas concretas e uma base SQLite real.',lessons:['sql-select','sql-filtros','sql-grupos','sql-desafio']},
    {id:'sql-2',title:'Relações sem surpresas',description:'Cardinalidade, INNER/LEFT JOIN, EXISTS e CTE; distingue compra gratuita de ausência.',lessons:['sql-join','sql-left','sql-exists','sql-relacoes-desafio']},
    {id:'sql-3',title:'Análise com janelas',description:'Ranking, acumulados e LAG; encontra a última compra elegível.',lessons:['sql-janelas','sql-acumulados','sql-janelas-desafio']},
    {id:'sql-4',title:'Modelar e proteger dados',description:'Escrita descartável, integridade, transações e reservas idempotentes.',lessons:['sql-escrever','sql-transacoes','sql-modelacao-desafio']},
    {id:'sql-5',title:'Desempenho e operação',description:'Índices, interpretação de planos e recuperação lógica; limites de operação real.',lessons:['sql-indices','sql-operacao-desafio']}
  ]},
  {id:'seguranca',number:'04',name:'Segurança informática',tag:'COMPREENDER PARA PROTEGER',description:'Investiga sistemas e falhas em laboratórios locais. Reproduz, corrige e volta a testar.',icon:'⌁',modules:[
    {id:'seg-1',title:'Sistemas e redes',description:'Passos curtos no terminal: observar, interpretar, corrigir e verificar permissões; diagnóstico local de IP/HTTP.',lessons:['seg-terminal','seg-bits','seg-destinatarios','seg-numeros','seg-pastas','seg-chmod','seg-permissoes','seg-redes','seg-permissoes-desafio']},
    {id:'seg-2',title:'Identidade e acesso',description:'Sessão, expiração, autorização por objeto e correção de políticas.',lessons:['seg-identidade','seg-acesso-desafio']},
    {id:'seg-3',title:'Vulnerabilidades web',description:'SQLite real, parâmetros, encoding HTML e prova anti-CSRF.',lessons:['seg-injecao','seg-web-desafio']},
    {id:'seg-4',title:'Tráfego e engenharia reversa',description:'Registos sintéticos e análise estática de um formato binário.',lessons:['seg-trafego','seg-formatos']},
    {id:'seg-5',title:'Investigar incidentes',description:'Hash, linha temporal, evidência e contenção focada.',lessons:['seg-evidencia','seg-incidente-desafio']}
  ]}
];
// Estado da revisão pedagógica, separado da disponibilidade das aulas existentes.
for(const module of catalog[0].modules){
  module.autonomyReview=['js-1','js-2'].includes(module.id)?'revisto':'planeado';
  module.stepReview=['js-1','seg-1'].includes(module.id)?'revisto':'planeado';
}
export const allLessonIds = catalog.flatMap(c=>c.modules.flatMap(m=>m.lessons||[]));
export const findModule = id => catalog.flatMap(c=>c.modules).find(m=>m.id===id);
export const courseFor = lessonId => catalog.find(c=>c.modules.some(m=>m.lessons?.includes(lessonId)));
