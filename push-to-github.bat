@echo off
set "PATH=C:\Users\anany\AppData\Local\Programs\Git\cmd;C:\Users\anany\AppData\Local\Programs\node;%PATH%"
cd /d "C:\Users\anany\.gemini\antigravity\scratch\anantrang"

echo ===================================================================
echo Pushing Anantrang to https://github.com/ananysharma0606-art/Anantarang
echo ===================================================================
echo.
git push -u origin main
echo.
if %ERRORLEVEL% equ 0 (
    echo SUCCESS! Code successfully pushed to GitHub.
) else (
    echo.
    echo If authentication failed, ensure:
    echo 1. The repository exists at https://github.com/ananysharma0606-art/Anantarang
    echo 2. You sign in with your GitHub account when prompted.
)
echo.
pause
