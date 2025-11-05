@echo off
echo ====================================
echo VOGUE Fashion Website - 설치 중...
echo ====================================
echo.

cd /d "%~dp0"

echo Node.js 버전 확인 중...
node --version
if %errorlevel% neq 0 (
    echo [오류] Node.js가 설치되어 있지 않습니다.
    echo Node.js 18 이상을 설치해주세요: https://nodejs.org/
    pause
    exit /b 1
)

echo.
echo npm을 사용하여 의존성 설치 중...
call npm install

if %errorlevel% neq 0 (
    echo.
    echo [오류] 의존성 설치에 실패했습니다.
    pause
    exit /b 1
)

echo.
echo ====================================
echo 설치가 완료되었습니다!
echo ====================================
echo.
echo 개발 서버를 시작하려면 start.bat을 실행하세요.
echo.
pause

