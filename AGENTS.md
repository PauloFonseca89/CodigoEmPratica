# Continuação da escola

Lê README.md, docs/ESTADO.md, docs/CURRICULO.md e docs/DECISOES.md antes de alterar
a arquitetura ou o estado dos módulos. O pedido é uma escola offline em pt-PT,
com JavaScript prioritário e percursos independentes de Java, SQL e segurança.

- Mantém tudo utilizável sem Internet após a instalação inicial.
- Não executes código do aluno no contexto da interface ou no processo HTTP.
- Enunciados e critérios vêm antes dos testes. Aceita implementações diferentes.
- Cada aula disponível tem explicação, exemplo comentado, dois exercícios,
  dicas, resolução, teste curto e progressão verificada.
- Cada exercício deve ter referência, alternativa e erro comum. Verifica todos
  em `npm test` e o fluxo real em `npm run test:browser` quando mudares a execução.
- Um módulo só fica completo depois de aulas, avaliação, desafio e desbloqueio
  passarem. Marca o restante como planeado no catálogo e na documentação.
- Não confundas aprovação automática com revisão humana de projetos.
- Não uses o perfil habitual do navegador nos testes nem apagues progresso local.
- Atualiza docs/ESTADO.md com resultados observados, limitações e próximo passo.

Não há dependências npm. Chrome/Edge são usados em QA pelo protocolo CDP nativo.
Os artefactos de teste em `.local/` são descartáveis e ignorados no Git.

JavaScript tem agora 42 aulas e nove módulos completos. A execução é por perfil:
Worker opaco para funções, Node >=26.1 com --permission para módulos/ficheiros,
e outro processo de navegador para DOM. Não reintroduzas eval do aluno na
interface nem node:vm como fronteira de segurança. O Node local preparado é
26.13.1, verificado por SHA-256; não abras --allow-net/child-process no executor.

Há sete projetos novos portáveis em ZIP, além de desconto. `build-projects.mjs`
preserva os ficheiros editáveis já existentes. `npm run test:projects` deve usar
cópias e nunca preencher os projetos do aluno com as soluções de referência.
Ao alterar metadados, executa `npm run prepare:content` e verifica o índice.
Mantém compatibilidade com o progresso codigo-em-pratica:v1.
