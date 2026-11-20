# Código em Prática

Escola de programação local, em português de Portugal. Conteúdos originais,
aprendizagem por projetos e progressão por domínio. Sem contas, serviços de IA,
CDN, telemetria ou dependências npm. Depois da preparação inicial, funciona sem
Internet, incluindo os exercícios, os testes e o progresso.

**O percurso de JavaScript está implementado do início ao exame final:**

- 9 módulos, 53 aulas, 106 exercícios de fecho e 53 testes curtos.
- Módulo 1 convertido em 14 aulas com 39 passos curtos: rascunhos independentes,
  resolução após tentativa e prática equivalente. Os módulos 2–9 conservam o
  formato anterior e aguardam conversão. Ver [JavaScript por passos](docs/PASSOS-JAVASCRIPT.md).
- Valores, coerção, funções, coleções, scope, closures, this, protótipos e classes.
- Módulos ES reais, npm, Git, HTML/CSS, DOM nativo, eventos e acessibilidade.
- Promises, event loop, HTTP/fetch, limites, repetição e respostas fora de ordem.
- Node real, ficheiros, streams, APIs, validação, testes, depuração e manutenção.
- Exame A: construir uma aplicação com interface, API e persistência.
- Exame B: corrigir um projeto desconhecido e provar com teste de regressão.

Há sete novos projetos descarregáveis em ZIP, além do projeto de desconto:
faturação modular, gestor de tarefas, pesquisa, inventário, manutenção e as duas
entregas do exame. Cada um tem ficheiros iniciais, contrato, ferramentas de
verificação, comandos e grelha de revisão. A aprovação automática não substitui
a revisão humana de legibilidade, testes do aluno, commits e decisões.

SQL, Java e segurança informática têm materiais executáveis no catálogo atual;
ver [ambientes e limites](docs/EXECUCAO-PERCURSOS.md). Esta sessão reestrutura
JavaScript: só o módulo 1 está convertido e verificado no novo formato. O
[mapa de competências e lacunas](docs/AUDITORIA-JAVASCRIPT.md) conserva as
pendências da revisão de autonomia dos módulos seguintes.
Passar automaticamente não substitui revisão humana nem certifica autonomia.

## Arranque no Windows

É necessário Node.js **24.14+** para o servidor e Chrome ou Edge para a prática DOM.
Os exercícios de módulos/Node usam um executável separado com permissões de rede,
sem substituir o Node instalado no sistema.

Na primeira instalação, prepara esse executável:

```powershell
node .\scripts\install-runtime.mjs
```

Este comando descarrega Node **26.13.1** oficial para `.local/runtime/node.exe`
e verifica o SHA-256 publicado pelo Node. Só este passo precisa de Internet.
Já foi preparado neste computador. Se tiveres um Node >=26.1 com `--allow-net`
disponível, podes indicar o seu caminho em `CODIGO_NODE`.

Depois, arranca a escola:

```powershell
node .\server.mjs
```

Abre **http://127.0.0.1:4173** e mantém o terminal aberto. Também podes fazer duplo
clique em `Iniciar.cmd` ou usar `npm.cmd start`. Não é preciso `npm install`.
`Ctrl+C` no terminal termina o servidor. Usa o mesmo navegador, perfil, endereço
e porta quando voltares.

O servidor escuta apenas em 127.0.0.1, sem ficar disponível na rede doméstica.
Usa o endereço indicado; `localhost` é recusado para não criar outro caderno por
engano. Se a porta estiver ocupada:

```powershell
$env:PORT=4174
node .\server.mjs
```

Mudar de porta muda a origem de armazenamento: exporta o caderno no endereço
anterior e importa-o no novo.

## Aprender, executar e entregar

1. Abre a aula atual, lê a explicação e desmonta o exemplo.
2. Faz o exercício guiado e o autónomo. Têm rascunhos independentes.
3. **Executar** corre casos públicos; **Submeter** inclui os casos adicionais
   descritos pelo contrato. Há feedback de entrada, expectativa e resultado.
4. A aula seguinte abre depois das duas submissões aprovadas e do teste curto.
   O módulo seguinte exige também o desafio anterior. Podes repetir tudo.
   No primeiro módulo, conclui antes os passos preparatórios com Submeter. O
   seletor permite voltar atrás e retomar cada código. Uma aprovação antiga é
   conservada; as aulas novas exigem conclusão própria. A resolução exige uma
   tentativa e um clique explícito, seguido de outro caso para praticar.
   Nos módulos 1 e 2, **Experimentar outros dados** alterna a prática de Executar
   sem apagar o código. Submeter mantém a avaliação completa. As aulas novas
   exigem conclusão própria; as aprovações e os rascunhos antigos são preservados
   e as aulas já concluídas continuam acessíveis para revisão.
5. Nos projetos, alterna os ficheiros no editor ou descarrega o ZIP para VS Code.
   Na pasta do projeto, `npm test` verifica a entrega. Os ficheiros iniciais têm
   trabalho por fazer e é esperado que falhem até serem implementados.
6. `npm run entregar` no projeto cria `.local/entrega.json`. Importa-o no
   exercício autónomo para levar os ficheiros do VS Code para a escola.

Os projetos com interface ou API também têm `npm start`: abrem um servidor local
na porta 4180. Para APIs, experimenta `/produtos` ou `/chamados`; o inventário é
uma API e não tem página inicial. Cada README explica o contrato. Em cópias fora
do repositório, usa `npm run preparar` ou `CODIGO_NODE` se faltar o runtime restrito.

## Guardar o caderno

**O meu caderno → Exportar progresso** guarda um JSON com rascunhos, código das
tentativas, resultados resumidos, testes curtos e conclusões. A importação valida
identificadores, tipos, limites e versão, e pede confirmação antes de substituir.
Uma importação inválida conserva o caderno atual.

O progresso usa `localStorage`; não é gravado no Git. Fechar a aplicação conserva
o trabalho. Limpar dados do navegador ou usar uma janela privada pode apagá-lo:
exporta cópias. Guardam-se até 100 tentativas recentes, limitadas a cerca de
750 mil caracteres no conjunto; rascunhos e conclusões são conservados à parte.

Um exercício simples aceita até 50 mil caracteres. Uma entrega com vários
ficheiros aceita até 300 mil no total, com validação dos nomes e do tamanho de
cada ficheiro. Se o navegador ficar sem espaço, a interface pede uma exportação.
Aprovações anteriores não desaparecem se repetires uma aula e falhares.

## Verificação

```powershell
npm.cmd test
npm.cmd run test:browser
npm.cmd run test:projects
```

- `test`: duas soluções e um erro comum por exercício, contratos, erros previstos,
  progressão, persistência, limites de execução, permissões, ZIP e metadados.
- `test:browser`: percurso completo pela interface, projetos com vários ficheiros,
  desktop/390 px, reinício, exportação/importação e Internet externa bloqueada.
- `test:projects`: cópias independentes dos sete projetos; confirma que os iniciais
  falham e as referências passam, verifica a entrega JSON e testa HTTP e
  persistência depois de reiniciar os projetos de API.

O Chrome/Edge é lançado headless com perfis de teste próprios, sem tocar no teu
perfil habitual. Pode ser necessário permitir processos fora da sandbox de um
agente. Os testes completos demoram alguns minutos. Para outro navegador:

```powershell
$env:BROWSER_EXE='C:\caminho\para\chrome.exe'
npm.cmd run test:browser
```

Relatórios e imagens ficam em `.local/qa/` e `.local/project-checks/`, ignorados
pelo Git. Os projetos iniciais do aluno nunca são substituídos pelas referências.
`npm.cmd run prepare:content` atualiza o índice e as ferramentas distribuídas,
preservando ficheiros editáveis que já existam nos projetos.

## Organização

```text
public/                 interface e índice leve, sem build
  content/              aulas, contratos, exemplos, dicas e correção
  evaluator.js          funções e cenários assíncronos no Worker
  dom-evaluator.js      observação de comportamento DOM nativo
  submissions.js        formato dos projetos com vários ficheiros
  progress.js           domínio e formato versionado do caderno
runtime/                processos Node restritos, navegador descartável e ZIP
server.mjs              HTTP local, correção e download de projetos
scripts/                preparação e ferramentas portáveis dos projetos
projetos/               oito projetos iniciais, incluindo o desconto
tests/                  conteúdo, isolamento, interface e projetos
docs/                   currículo, decisões, estado e continuação
```

Ver [estado e validação](docs/ESTADO.md), [currículo](docs/CURRICULO.md) e
[decisões e limites de isolamento](docs/DECISOES.md).
