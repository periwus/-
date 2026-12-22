@echo off
cd /d "%~dp0"
echo Salimpick Studio is starting... (close this window to stop)
start "" cmd /c "timeout /t 4 >nul & start http://localhost:8765"
py -m uvicorn studio.server:app --port 8765
pause
