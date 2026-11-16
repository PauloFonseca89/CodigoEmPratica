# Desafio · um gestor de tarefas acessível

Construir uma interface com criação, conclusão, remoção, filtro e persistência.

## Ticket e contexto

Constrói o projeto em projetos/tarefas. A especificação está no README e os testes iniciais estão preparados. A interface deve funcionar por teclado, rejeitar tarefas vazias e apresentar texto do utilizador como texto literal. Não precisas de uma biblioteca para gerir esta pequena aplicação.

No editor, os três ficheiros formam uma entrega: vista HTML, estilos e módulo de interface. Exporta montar(root,storage), usando o contrato de armazenamento da aula anterior. Uma tarefa tem id inteiro, texto e feita booleano. O próximo id é o máximo existente mais 1, começando em 1.

A avaliação automática cobre criar, persistir, concluir, filtrar, remover e proteger texto literal. A revisão humana verifica foco visível, utilização completa por teclado, qualidade dos testes que acrescentaste e explicação da estrutura do estado. Pede a outra pessoa que crie e apague uma tarefa sem usar rato.

## Critérios de aceitação (antes dos testes)

Edita os três ficheiros. Exporta montar(root,storage) no módulo. Usa a chave tarefas com JSON de [{id,texto,feita}]; ausência ou JSON inválido dá []. O formulário adiciona texto trim não vazio, id=max+1 e feita=false. Cada li tem checkbox[data-toggle=id] e button[data-remove=id]. #filtro escolhe todas/abertas/feitas. .empty mostra "Sem tarefas." sem resultados. Guarda cada alteração. Texto nunca é interpretado como HTML.

## Arranque no Windows

Abre esta pasta no VS Code. Não há dependências npm nem é preciso npm install.

```powershell
npm test
```

Os ficheiros iniciais têm trabalho por fazer e os testes devem falhar até o implementares.
A avaliação usa processos separados, com permissões, e Chrome/Edge para DOM.
Node 24.14 serve a escola; exercícios Node usam Node >=26.1. Se não o tens:

```powershell
npm run preparar
```

A preparação descarrega uma vez um Node oficial e verifica SHA-256. Depois funciona offline.
Dentro do repositório pode reutilizar .local/runtime da escola. Para outro executável, define CODIGO_NODE.

`npm start` abre o servidor de demonstração em http://127.0.0.1:4180.
Mantém o terminal aberto; Ctrl+C termina.

## Entrega e revisão

1. Escreve um teste que reproduza o comportamento antes da correção, quando há ticket.
2. Implementa por passos e executa npm test.
3. Acrescenta testes teus em test/*.test.mjs e executa node --test test/*.test.mjs.
4. Faz commits focados e preenche EXPLICACAO.md.
5. Executa npm run entregar e importa .local/entrega.json no exercício autónomo da escola.

Automático: os critérios funcionais em task.json, incluindo limites e erros previstos.
Humano (0–2 por critério): legibilidade; qualidade dos testes escritos por ti; explicação das decisões; commits.
Procura pelo menos 1 ponto em cada critério. No exame, inclui ainda demonstração por teclado e
arranque da aplicação; não consideres a revisão humana substituída por resultados verdes.

Os scripts e o servidor de demonstração são ferramentas locais de desenvolvimento: ao executar
npm start ou testes adicionais teus, estás a executar o teu código no teu ambiente normal.
A correção da escola continua separada da interface e do progresso.
