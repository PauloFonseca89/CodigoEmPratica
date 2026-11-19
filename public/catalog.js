export const catalog = [
  {id:'javascript', number:'01', name:'JavaScript', tag:'O TEU PRIMEIRO PERCURSO', description:'Da primeira linha de código a aplicações para a web. Aprende a pensar, construir e corrigir.', icon:'JS', modules:[
    {id:'js-1',title:'Primeiras ferramentas',description:'Valores, conversão, igualdade, funções, decisões e testes teus. Corrige o teu primeiro ticket.',lessons:['js-ola','js-valores','js-conversoes','js-funcoes','js-testes-iniciais','js-desconto']},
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
    {id:'java-1',title:'Do JDK aos métodos',planned:['Instalar JDK e executar javac/java','Tipos, expressões e controlo de fluxo','Métodos, retorno e depuração','Desafio: calculadora de portes']},
    {id:'java-2',title:'Objetos e contratos',planned:['Classes, encapsulamento e invariantes','Composição, interfaces e polimorfismo','Herança e equals/hashCode','Desafio: domínio de biblioteca']},
    {id:'java-3',title:'Coleções e falhas',planned:['List, Set, Map e generics','Exceções e recursos com try-with-resources','Streams e ficheiros','Desafio: importador de encomendas']},
    {id:'java-4',title:'Construir com confiança',planned:['Maven e estrutura do projeto','JUnit: limites, erros e testes parametrizados','Depuração e refatoração','Desafio: reparar um projeto existente']},
    {id:'java-5',title:'API com Spring Boot',planned:['Controladores, serviços e injeção de dependências','Validação, DTO e respostas de erro','Persistência, transações e testes de integração','Projeto final: API de reservas e revisão']}
  ]},
  {id:'sql',number:'03',name:'SQL',tag:'PERGUNTAS CERTAS, DADOS ÚTEIS',description:'Consulta dados reais, investiga resultados e aprende a desenhar bases de dados.',icon:'≡',modules:[
    {id:'sql-1',title:'Ler e resumir dados',description:'Uma pequena loja, perguntas concretas e uma base SQLite real.',lessons:['sql-select','sql-filtros','sql-grupos','sql-desafio']},
    {id:'sql-2',title:'Relações sem surpresas',planned:['INNER JOIN e LEFT JOIN','Cardinalidade, NULL e vendas duplicadas','Subconsultas e EXISTS','CTE e consultas legíveis','Desafio: investigar relatório de vendas duplicadas']},
    {id:'sql-3',title:'Análise com janelas',planned:['PARTITION BY, ROW_NUMBER e ranking','Acumulados, LAG e períodos','Desafio: retenção de clientes']},
    {id:'sql-4',title:'Modelar e proteger dados',planned:['Entidades, chaves e normalização','Constraints, integridade e migrações','Transações, rollback e concorrência','Desafio: sistema de reservas sem duplicações']},
    {id:'sql-5',title:'Desempenho e operação',planned:['Índices e custos de escrita','EXPLAIN QUERY PLAN','Backups, reposição e diagnóstico','Projeto final: otimizar uma base existente']}
  ]},
  {id:'seguranca',number:'04',name:'Segurança informática',tag:'COMPREENDER PARA PROTEGER',description:'Investiga sistemas e falhas em laboratórios locais. Reproduz, corrige e volta a testar.',icon:'⌁',modules:[
    {id:'seg-1',title:'Sistemas e redes',planned:['Linux: processos, permissões e registos','TCP/IP, DNS e portas','HTTP: pedidos, respostas e análise de tráfego','Laboratório: diagnosticar um serviço local']},
    {id:'seg-2',title:'Identidade e acesso',planned:['Sessões, cookies e autenticação','Autorização e separação de papéis','Palavras-passe e gestão de segredos','Laboratório: corrigir acesso indevido a objetos']},
    {id:'seg-3',title:'Vulnerabilidades web',planned:['Injeção SQL e queries parametrizadas','XSS, encoding e CSP','CSRF, validação e limites de confiança','Laboratório: reproduzir, corrigir e testar uma loja vulnerável']},
    {id:'seg-4',title:'Tráfego e engenharia reversa',planned:['Ler capturas HTTP locais','Formatos de ficheiro e análise estática introdutória','Observar comportamento num ambiente isolado','Laboratório: explicar um binário didático']},
    {id:'seg-5',title:'Investigar incidentes',planned:['Linha temporal e preservação de evidência','Correlacionar registos e formular hipóteses','Contenção, recuperação e reteste','Projeto final: relatório de incidente reproduzível']}
  ]}
];
// Estado da revisão pedagógica, separado da disponibilidade das aulas existentes.
for(const module of catalog[0].modules){
  module.autonomyReview=['js-1','js-2'].includes(module.id)?'revisto':'planeado';
}
export const allLessonIds = catalog.flatMap(c=>c.modules.flatMap(m=>m.lessons||[]));
export const findModule = id => catalog.flatMap(c=>c.modules).find(m=>m.id===id);
export const courseFor = lessonId => catalog.find(c=>c.modules.some(m=>m.lessons?.includes(lessonId)));
