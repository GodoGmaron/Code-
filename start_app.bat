@echo off
echo Starting Code Management System...

:: Start Server in a new window
echo Starting Server...
start "Code Brain Server" cmd /k "npm run server"

:: Start Frontend in a new window
echo Starting Frontend...
start "Code Brain Frontend" cmd /k "npm run dev"

:: Wait a moment for things to initialize (optional but helpful)
timeout /t 3 /nobreak >nul

:: Open Browser
echo Opening Browser...
start http://localhost:5173

echo.
echo Application started! 
echo Please keep the other two command windows open.
echo You can close this window now.
pause
