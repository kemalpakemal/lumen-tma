@echo off
setlocal
cd /d "%~dp0"
if not exist package.json (
  echo SayMint project files were not found next to this launcher.
  pause
  exit /b 1
)
if not exist node_modules (
  echo Installing SayMint dependencies...
  call npm install
  if errorlevel 1 (
    pause
    exit /b 1
  )
)
echo Starting SayMint. Keep this window open while you use the app.
call npm run dev -- --host 127.0.0.1
pause
