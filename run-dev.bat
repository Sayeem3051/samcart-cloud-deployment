@echo off
setlocal

set "ROOT_DIR=%~dp0"
set "BACKEND_DIR=%ROOT_DIR%backend"
set "FRONTEND_DIR=%ROOT_DIR%"
set "BACKEND_PYTHON=%BACKEND_DIR%\.venv\Scripts\python.exe"
set "BACKEND_ACTIVATE=%BACKEND_DIR%\.venv\Scripts\activate.bat"
set "BACKEND_ENV=%BACKEND_DIR%\.env"
set "FRONTEND_NODE_MODULES=%FRONTEND_DIR%node_modules"

if not exist "%BACKEND_PYTHON%" (
  echo [SamCart] Backend virtual environment not found.
  echo Create it first:
  echo   cd backend
  echo   python -m venv .venv
  echo   .\.venv\Scripts\activate
  echo   python -m pip install -r requirements.txt
  echo.
  pause
  exit /b 1
)

if not exist "%BACKEND_ENV%" (
  echo [SamCart] backend\.env not found.
  echo Copy backend\.env.example to backend\.env and update DATABASE_URL.
  echo.
  pause
  exit /b 1
)

if not exist "%FRONTEND_NODE_MODULES%" (
  echo [SamCart] Frontend dependencies are missing.
  echo Run: npm install
  echo.
  pause
  exit /b 1
)

echo Starting SamCart backend and frontend...

start "SamCart Backend" cmd /k "cd /d "%BACKEND_DIR%" && call "%BACKEND_ACTIVATE%" && python -m flask --app app.py run"
start "SamCart Frontend" cmd /k "cd /d "%FRONTEND_DIR%" && npm run dev"

exit /b 0
