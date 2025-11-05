@echo off
echo ====================================
echo VOGUE Fashion Website - 개발 서버 시작
echo ====================================
echo.

cd /d "%~dp0"

if not exist "node_modules" (
    echo [알림] node_modules 폴더가 없습니다. 설치를 먼저 실행합니다...
    call install.bat
    if %errorlevel% neq 0 (
        pause
        exit /b 1
    )
)

echo 개발 서버를 시작합니다...
echo 브라우저에서 http://localhost:3000 을 열어 확인하세요.
echo.
echo 서버를 중지하려면 Ctrl+C를 누르세요.
echo.

call npm run dev

pause

