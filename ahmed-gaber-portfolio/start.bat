@echo off
chcp 65001 >nul
echo ==============================================
echo   Ahmed Gaber Photography Portfolio Launcher
echo ==============================================
echo.

REM Check if Node.js is installed
where node >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERROR] Node.js is not installed or not in PATH.
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

REM Check if in correct directory
if not exist "package.json" (
    echo [ERROR] package.json not found. Make sure you're in the project root.
    pause
    exit /b 1
)

REM Install dependencies if node_modules doesn't exist
if not exist "node_modules\" (
    echo [INFO] Installing dependencies...
    call npm install
    if %errorlevel% neq 0 (
        echo [ERROR] Failed to install dependencies.
        pause
        exit /b 1
    )
)

REM Start development server
echo [INFO] Starting development server...
echo [INFO] Open http://localhost:3000 in your browser.
echo.
call npm run dev
