@echo off
echo.
echo  ========================================
echo   Nitsan Cinematographer - Local Server
echo  ========================================
echo.
echo  Opening website at: http://localhost:8080
echo  Press Ctrl+C to stop the server
echo.
start http://localhost:8080
npx serve -l 8080 .
