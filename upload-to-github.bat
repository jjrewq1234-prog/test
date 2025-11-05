@echo off
echo ====================================
echo GitHub에 프로젝트 업로드하기
echo ====================================
echo.
echo 저장소: https://github.com/jjrewq1234-prog/test
echo.

cd /d "%~dp0"

echo Git 설치 확인 중...
where git >nul 2>&1
if %errorlevel% neq 0 (
    echo [오류] Git이 설치되어 있지 않습니다.
    echo.
    echo Git을 설치해주세요:
    echo 1. https://git-scm.com/download/win 접속
    echo 2. 다운로드 및 설치
    echo 3. 컴퓨터 재시작
    echo 4. 이 스크립트를 다시 실행
    echo.
    pause
    exit /b 1
)

echo Git 버전 확인:
git --version
echo.

echo 현재 폴더: %CD%
echo.

echo Git 초기화 확인 중...
if not exist ".git" (
    echo Git 저장소 초기화 중...
    call git init
    if %errorlevel% neq 0 (
        echo [오류] Git 초기화 실패
        pause
        exit /b 1
    )
) else (
    echo Git 저장소가 이미 초기화되어 있습니다.
)
echo.

echo Git 사용자 정보 확인 중...
git config user.name >nul 2>&1
if %errorlevel% neq 0 (
    echo Git 사용자 정보가 설정되지 않았습니다.
    echo.
    set /p gitname="GitHub 사용자명을 입력하세요: "
    set /p gitemail="GitHub 이메일을 입력하세요: "
    call git config --global user.name "%gitname%"
    call git config --global user.email "%gitemail%"
    echo Git 사용자 정보가 설정되었습니다.
    echo.
)

echo 파일 추가 중...
call git add .
if %errorlevel% neq 0 (
    echo [오류] 파일 추가 실패
    pause
    exit /b 1
)
echo.

echo 변경사항 확인:
git status
echo.

echo 커밋을 생성하시겠습니까? (Y/N)
set /p commit="> "
if /i "%commit%"=="Y" (
    set /p commitmsg="커밋 메시지를 입력하세요 (기본: Initial commit): "
    if "%commitmsg%"=="" set commitmsg=Initial commit: VOGUE Fashion Website
    call git commit -m "%commitmsg%"
    if %errorlevel% neq 0 (
        echo [오류] 커밋 실패
        pause
        exit /b 1
    )
    echo 커밋이 완료되었습니다.
    echo.
) else (
    echo 커밋을 건너뜁니다.
    echo.
)

echo GitHub 저장소 연결 확인 중...
git remote get-url origin >nul 2>&1
if %errorlevel% neq 0 (
    echo GitHub 저장소 연결 중...
    call git remote add origin https://github.com/jjrewq1234-prog/test.git
    if %errorlevel% neq 0 (
        echo [오류] 저장소 연결 실패
        pause
        exit /b 1
    )
    echo 저장소가 연결되었습니다.
) else (
    echo 저장소가 이미 연결되어 있습니다.
    echo.
    echo 저장소를 다시 연결하시겠습니까? (Y/N)
    set /p reconnect="> "
    if /i "%reconnect%"=="Y" (
        call git remote remove origin
        call git remote add origin https://github.com/jjrewq1234-prog/test.git
        echo 저장소가 다시 연결되었습니다.
    )
)
echo.

echo 브랜치 이름 설정 중...
call git branch -M main
echo.

echo ====================================
echo GitHub에 업로드 준비 완료!
echo ====================================
echo.
echo 다음 명령어를 실행하여 업로드하세요:
echo.
echo   git push -u origin main
echo.
echo 또는 이 스크립트에서 자동으로 업로드하시겠습니까? (Y/N)
set /p push="> "
if /i "%push%"=="Y" (
    echo.
    echo GitHub에 업로드 중...
    echo.
    echo [주의] 첫 번째 업로드 시 GitHub 인증이 필요합니다:
    echo - Username: jjrewq1234-prog
    echo - Password: Personal Access Token (비밀번호 아님!)
    echo.
    echo Personal Access Token 생성:
    echo https://github.com/settings/tokens
    echo.
    call git push -u origin main
    if %errorlevel% equ 0 (
        echo.
        echo ====================================
        echo 업로드 완료! 🎉
        echo ====================================
        echo.
        echo GitHub에서 확인: https://github.com/jjrewq1234-prog/test
        echo.
    ) else (
        echo.
        echo [오류] 업로드 실패
        echo.
        echo 인증 오류인 경우:
        echo 1. Personal Access Token을 생성하세요
        echo 2. 비밀번호 대신 토큰을 사용하세요
        echo.
    )
) else (
    echo.
    echo 수동으로 업로드하려면 다음 명령어를 실행하세요:
    echo   git push -u origin main
    echo.
)

pause

