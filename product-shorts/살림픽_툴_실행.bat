@echo off
cd /d "%~dp0"
echo Salimpick shorts tool is starting... (close this window to stop)
py -m streamlit run app.py --browser.gatherUsageStats false
pause
