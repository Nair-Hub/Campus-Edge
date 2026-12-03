@echo off
echo ====================================================
echo   Help Kor!!! AI - Placement Prep Platform Launcher
echo ====================================================
echo.
echo Starting Backend API Server (port 5000)...
start "Backend API Server" cmd /k "node backend/server.js"
timeout /t 2 /nobreak >nul
echo Starting Frontend Web Server (port 3000)...
start "Frontend Web Server" cmd /k "cd frontend && npm run dev"
timeout /t 2 /nobreak >nul
echo.
echo Both servers are now running!
echo  - Backend API: http://localhost:5000
echo  - Frontend UI: http://localhost:3000
echo.
echo Opening browser...
start http://localhost:3000
pause
