@echo off
title Anantrang Marketplace Local Server
echo =========================================================
echo   Anantrang - From the city of weavers to your home
echo   Starting local prototype server on port 5173...
echo =========================================================
cd /d "%~dp0"
python start.py
if %ERRORLEVEL% NEQ 0 (
    echo Python command not found, launching default browser directly...
    start "" "%~dp0index.html"
)
pause
