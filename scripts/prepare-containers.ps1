$ErrorActionPreference = 'Stop'
$repoPath = Split-Path -Parent $PSScriptRoot
$linuxRepo = (& wsl -d Ubuntu --exec wslpath -a $repoPath).Trim()
if ($LASTEXITCODE -ne 0) { throw 'É necessário Ubuntu no WSL 2.' }
& wsl -d Ubuntu --user root --exec /usr/sbin/service docker start
if ($LASTEXITCODE -ne 0) { throw 'Não foi possível iniciar Docker.' }
& wsl -d Ubuntu --user root --exec docker build -t codigo-escola:1 "$linuxRepo/runtime/container"
if ($LASTEXITCODE -ne 0) { throw 'A preparação da imagem falhou.' }
$imageId = (& wsl -d Ubuntu --user root --exec docker image inspect --format '{{.Id}}' codigo-escola:1).Trim()
if ($imageId -notmatch '^sha256:[a-f0-9]{64}$') { throw 'Imagem sem identificador válido.' }
New-Item -ItemType Directory -Force -Path "$repoPath/.local" | Out-Null
@{image=$imageId;prepared=(Get-Date).ToString('o')} | ConvertTo-Json | Set-Content -Encoding UTF8 "$repoPath/.local/container-image.json"
Write-Output "Imagem preparada para execução offline: $imageId"
