# Exame B · trabalhar num projeto desconhecido

Investigar e corrigir um bug de reservas, provando a correção com uma regressão.

## Ticket e contexto

Abre projetos/exame-manutencao sem começar por reescrever. Lê README, o ticket INC-204 e as chamadas existentes em src/servico.mjs. O cliente relata dois sintomas: não consegue reservar a última unidade e pedidos repetidos do mesmo SKU deixam o stock errado. Reproduz os dois antes de alterar.

reservar(stock,pedidos) deve tratar a encomenda como uma operação única. Cada quantidade é um inteiro positivo, todos os SKUs têm de existir e o total pedido por SKU não pode exceder o stock. Em sucesso devolve {ok:true,stock:novo}; se qualquer linha falhar devolve {ok:false,stock:cópiaOriginal}. A entrada nunca é alterada. Um pedido vazio é válido.

Entrega src/reservas.mjs e test/regressao.mjs. O teste exporta verificar(reservar): tem de passar na versão correta e falhar no bug de fronteira e no de repetição de SKU. Demonstra o teste vermelho na versão inicial, a correção e a suíte verde. Explica a causa e a escolha de uma cópia de trabalho para impedir efeitos parciais em pedidos recusados.

## Critérios de aceitação (antes dos testes)

Corrige reservas e escreve verificar(reservar) com asserções nos dois ficheiros. O contrato é o descrito acima: quantidade positiva inteira, SKU existente, somar pedidos repetidos, permitir a última unidade, não alterar entrada e recusar tudo se alguma linha falhar. A regressão deve detetar os dois bugs iniciais.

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
