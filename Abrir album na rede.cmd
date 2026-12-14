@echo off
cd /d "%~dp0"
powershell.exe -NoProfile -File "%~dp0Abrir album na rede.ps1"
if errorlevel 1 pause
