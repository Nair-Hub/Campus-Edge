@echo off
echo ====================================================
echo   CampusEdge - Placement Prep Platform Launcher
echo ====================================================
echo.
echo Starting Backend API Server (port 5000)...
start "CampusEdge Backend" cmd /k "node backend/server.js"
timeout /t 2 /nobreak >nul
echo Starting Frontend Web Server (port 3000)...
start "CampusEdge Frontend" cmd /k "cd frontend && npm run dev"
timeout /t 2 /nobreak >nul
echo.
echo Both servers are now running!
echo  - Backend API: http://localhost:5000
echo  - Frontend UI: http://localhost:3000
echo.
echo Opening browser...
start http://localhost:3000
pause
