@echo off
cd /d "%~dp0"
if not exist "dist\index.html" (
  echo O album precisa ser compilado com npm run build.
  pause
  exit /b 1
)
node ".\node_modules\vite\bin\vite.js" preview --host 127.0.0.1 --port 4173 --open
if errorlevel 1 pause
