@echo off
setlocal
cd /d "%~dp0"
if not exist package.json (
  echo Lumen project files were not found next to this launcher.
  pause
  exit /b 1
)
if not exist node_modules (
  echo Installing Lumen dependencies...
  call npm install
  if errorlevel 1 (
    pause
    exit /b 1
  )
)
echo Starting Lumen. Keep this window open while you use the app.
call npm run dev -- --host 127.0.0.1
pause
