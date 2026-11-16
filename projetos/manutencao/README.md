# Desafio · entregar um ticket com regressão

Corrigir código existente e incluir um teste que prova o bug anterior.

## Ticket e contexto

Ticket OF-008 — O cupão OFICINA10 deve retirar 10% em compras de pelo menos 5000 cêntimos, incluindo o limite. O código existente usa > e não aceita o cupão com espaços e minúsculas. Corrige sem mudar a assinatura aplicar(total,codigo). Outros cupões mantêm o total.

A entrega inclui src/cupao.mjs e test/regressao.mjs. Neste último, exporta verificar(aplicar) e escreve asserções reais. O avaliador executa o teu código de produção e chama o teu teste contra versões corretas e defeituosas. Não basta um teste que só passa depois; tem de falhar quando o bug é reintroduzido.

Abre projetos/manutencao para a versão com ficheiros, histórico explicado e comandos. Cria um commit com o teste que reproduz, outro com a correção, e uma explicação breve. A revisão deve conseguir ligar o ticket, a causa, o teste e a mudança sem precisar de reconstruir a conversa.

## Critérios de aceitação (antes dos testes)

Entrega a correção e a regressão nos dois ficheiros. aplicar segue o contrato guiado. verificar(aplicar) deve aceitar a versão correta e rejeitar o bug de limite e o de normalização, usando asserções.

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
