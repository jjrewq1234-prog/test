@echo off
echo ====================================
echo VOGUE Fashion Website - Vercel 배포
echo ====================================
echo.

cd /d "%~dp0"

echo Vercel CLI 설치 확인 중...
where vercel >nul 2>&1
if %errorlevel% neq 0 (
    echo Vercel CLI가 설치되어 있지 않습니다.
    echo.
    echo Vercel CLI를 설치하시겠습니까? (Y/N)
    set /p install="> "
    if /i "%install%"=="Y" (
        echo Vercel CLI 설치 중...
        call npm install -g vercel
        if %errorlevel% neq 0 (
            echo [오류] Vercel CLI 설치에 실패했습니다.
            pause
            exit /b 1
        )
    ) else (
        echo.
        echo Vercel CLI 없이 배포하려면 npx를 사용합니다.
        echo npx vercel을 실행합니다...
        echo.
        call npx vercel
        pause
        exit /b 0
    )
)

echo.
echo ====================================
echo 배포를 시작합니다...
echo ====================================
echo.
echo 브라우저가 열리면 Vercel 계정으로 로그인하세요.
echo.

call vercel

if %errorlevel% neq 0 (
    echo.
    echo [오류] 배포에 실패했습니다.
    pause
    exit /b 1
)

echo.
echo ====================================
echo 배포가 완료되었습니다!
echo ====================================
echo.
echo 배포된 URL을 확인하세요.
echo.
pause

