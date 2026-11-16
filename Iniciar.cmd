@echo off
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Instala o Node.js 24.14 ou superior antes de arrancar.
  echo Consulta o README.md nesta pasta.
  pause
  exit /b 1
)
node server.mjs
pause
