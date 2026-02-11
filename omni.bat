@echo off
set PORT=8000
set APP_DIR=%~dp0
echo.
echo ==========================================
echo    OmniChat - Starting Server
echo ==========================================
echo.

:: Check if port is already in use
netstat -ano | findstr :%PORT% | findstr LISTENING > nul
if %errorlevel% == 0 (
    echo [!] Port %PORT% is already in use. 
    echo [!] If the app is already running, try opening http://localhost:%PORT%
    echo [!] Otherwise, run 'omni-stop.bat' first.
    pause
    exit /b
)

echo [+] Starting Python web server on port %PORT%...
:: Change directory to where the script is located
pushd %APP_DIR%
start /b python -m http.server %PORT% > nul 2>&1
popd

echo [+] Opening OmniChat in your browser...
timeout /t 2 > nul
start http://localhost:%PORT%

echo.
echo [SUCCESS] OmniChat is running!
echo [TIP] Keep this window open or run 'omni-stop.bat' to stop the server.
echo.
pause
