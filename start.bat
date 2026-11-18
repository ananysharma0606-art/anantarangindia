@echo off
setlocal
echo ==========================================================
echo       ANANTRANG (अनंतरंग) - Artisan Direct Marketplace
echo       "From the city of weavers to your home"
echo ==========================================================
echo.

set PATH=C:\Users\anany\AppData\Local\Programs\node;%PATH%

echo [1/2] Checking environment...
node -v
npm -v
echo.

echo [2/2] Launching Anantrang on http://localhost:5173...
echo.
npm run dev -- --host
pause
