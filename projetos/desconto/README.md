# OF-001 · Desconto no limite

Abre esta pasta no VS Code. Não são necessárias dependências.

```powershell
npm test
```

O código inicial contém um erro propositado. Os dois testes existentes passam,
mas não cobrem o ticket: acrescenta um teste que falhe antes da correção.

Critérios de aceitação, definidos antes dos testes adicionais:

- `totalFinal(centimos)` recebe um inteiro, em cêntimos.
- Para negativos, devolve `null`.
- Abaixo de 10000, devolve o total original, incluindo zero.
- A partir de 10000 inclusive, aplica 10% de desconto, arredondando com `Math.round`.
- Mantém o nome e a assinatura da função.
- Acrescenta testes para a fronteira, arredondamento e entrada negativa.
- Escreve a explicação em EXPLICACAO.md e cria um commit focado.

Verificação automática na escola: comportamento da função.
Revisão humana (0–2 por critério): nomes e fluxo claros; testes que protegem o
bug; explicação da causa e da alteração; commit focado. Procura pelo menos
1 ponto em cada critério. Os testes deste projeto são teus: a escola não lê
ficheiros do teu computador nem afirma ter revisto a tua entrega local.
