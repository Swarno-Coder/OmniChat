@echo off
set PORT=8000
echo.
echo ==========================================
echo    OmniChat - Stopping Server
echo ==========================================
echo.

:: Kill ALL processes listening on the port
set FOUND=0
for /f "tokens=5" %%a in ('netstat -aon ^| findstr :%PORT% ^| findstr LISTENING 2^>nul') do (
    if not "%%a"=="0" (
        echo [+] Stopping process %%a on port %PORT%...
        taskkill /F /PID %%a >nul 2>&1
        set FOUND=1
    )
)

if "%FOUND%"=="0" (
    echo [!] No server found running on port %PORT%.
) else (
    echo [SUCCESS] OmniChat server stopped.
)

echo.
pause
