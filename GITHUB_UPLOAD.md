# GitHub에 프로젝트 업로드하기 📤

이 문서는 VOGUE 패션 웹사이트를 GitHub 저장소 `https://github.com/jjrewq1234-prog/test`에 업로드하는 방법을 단계별로 설명합니다.

## 📋 사전 준비사항

### 1. Git 설치 확인

먼저 Git이 설치되어 있는지 확인하세요.

**Windows PowerShell에서 확인:**
```powershell
git --version
```

**Git이 설치되어 있지 않다면:**

1. [Git 다운로드 페이지](https://git-scm.com/download/win) 접속
2. "Download for Windows" 클릭
3. 다운로드된 설치 파일 실행
4. 설치 과정에서 기본 설정 사용 (Next 클릭)
5. 설치 완료 후 **컴퓨터 재시작** (중요!)
6. 재시작 후 Git이 설치되었는지 확인:
   ```powershell
   git --version
   ```

### 2. GitHub 계정 확인

- [GitHub.com](https://github.com) 계정이 있어야 합니다
- 저장소: `https://github.com/jjrewq1234-prog/test` (이미 생성되어 있음)

---

## 🚀 업로드 방법

### 방법 1: 명령어로 업로드 (가장 확실함)

#### 1단계: 프로젝트 폴더로 이동

**PowerShell 또는 Cursor 터미널에서:**

```powershell
cd C:\Users\user\OneDrive\Desktop\etc\cursorstudy\T9\code
```

또는:

```powershell
cd T9/code
```

#### 2단계: Git 초기화 (처음 한 번만)

```powershell
git init
```

#### 3단계: .gitignore 파일 확인

`.gitignore` 파일이 이미 있으므로 확인만 하세요:

```powershell
cat .gitignore
```

또는 파일 탐색기에서 `T9/code/.gitignore` 파일을 열어 확인

#### 4단계: 모든 파일 추가

```powershell
git add .
```

#### 5단계: 첫 번째 커밋 (저장)

```powershell
git commit -m "Initial commit: VOGUE Fashion Website"
```

**최초 커밋 시 Git 사용자 정보 설정이 필요할 수 있습니다:**

```powershell
git config --global user.name "jjrewq1234-prog"
git config --global user.email "your-email@example.com"
```

(이메일은 GitHub 계정 이메일로 변경하세요)

#### 6단계: GitHub 저장소 연결

```powershell
git remote add origin https://github.com/jjrewq1234-prog/test.git
```

#### 7단계: 메인 브랜치 이름 설정

```powershell
git branch -M main
```

#### 8단계: GitHub에 업로드

```powershell
git push -u origin main
```

**GitHub 인증:**

첫 번째 업로드 시 GitHub 인증이 필요합니다:
- **Personal Access Token** 사용 (추천)
- 또는 **GitHub Desktop** 사용

---

## 🔐 GitHub 인증 방법

### 방법 1: Personal Access Token 사용 (추천)

#### 1단계: Personal Access Token 생성

1. [GitHub.com](https://github.com) 로그인
2. 우측 상단 프로필 클릭 → **Settings**
3. 좌측 메뉴에서 **Developer settings** 클릭
4. **Personal access tokens** → **Tokens (classic)** 클릭
5. **Generate new token** → **Generate new token (classic)** 클릭
6. **Note**: 토큰 이름 입력 (예: "VOGUE Project")
7. **Expiration**: 만료 기간 선택 (90 days 또는 No expiration)
8. **Select scopes**: 아래 항목 체크
   - ✅ `repo` (전체 체크)
9. **Generate token** 클릭
10. **토큰 복사** (한 번만 표시되므로 중요!)

#### 2단계: 토큰 사용

`git push` 실행 시:
- **Username**: `jjrewq1234-prog` (GitHub 사용자명)
- **Password**: 방금 생성한 **Personal Access Token** 붙여넣기

### 방법 2: GitHub Desktop 사용 (가장 쉬움)

#### 1단계: GitHub Desktop 설치

1. [GitHub Desktop 다운로드](https://desktop.github.com/)
2. 설치 및 실행
3. GitHub 계정으로 로그인

#### 2단계: 저장소 추가

1. GitHub Desktop에서 **File** → **Add Local Repository**
2. **Choose** 클릭
3. `C:\Users\user\OneDrive\Desktop\etc\cursorstudy\T9\code` 폴더 선택
4. **Add Repository** 클릭

#### 3단계: 커밋 및 푸시

1. 좌측 패널에서 변경사항 확인
2. 하단 **Summary**에 "Initial commit" 입력
3. **Commit to main** 클릭
4. 상단 **Publish branch** 클릭
5. GitHub 저장소 선택 또는 새로 생성
6. **Publish repository** 클릭

---

## 📝 단계별 체크리스트

### 1단계: Git 설치 확인
- [ ] Git 설치 확인: `git --version`
- [ ] Git이 설치되어 있지 않으면 다운로드 및 설치

### 2단계: 프로젝트 준비
- [ ] `T9/code` 폴더로 이동
- [ ] `.gitignore` 파일 확인
- [ ] `vercel.json` 파일 확인 (이미 있음)

### 3단계: Git 초기화
- [ ] `git init` 실행
- [ ] `git add .` 실행
- [ ] `git commit -m "Initial commit"` 실행

### 4단계: GitHub 연결
- [ ] `git remote add origin https://github.com/jjrewq1234-prog/test.git` 실행
- [ ] `git branch -M main` 실행

### 5단계: 업로드
- [ ] Personal Access Token 생성 (또는 GitHub Desktop 설치)
- [ ] `git push -u origin main` 실행
- [ ] GitHub에서 업로드 확인

---

## 🛠️ 업로드 후 확인사항

### 1. GitHub 저장소 확인

1. [https://github.com/jjrewq1234-prog/test](https://github.com/jjrewq1234-prog/test) 접속
2. 다음 파일들이 보이는지 확인:
   - ✅ `package.json`
   - ✅ `app/` 폴더
   - ✅ `components/` 폴더
   - ✅ `README.md`
   - ✅ `DEPLOY.md`

### 2. Vercel 자동 배포 설정

GitHub에 업로드한 후 Vercel에서 자동 배포 설정:

1. [Vercel.com](https://vercel.com) 로그인
2. **Add New Project** 클릭
3. **Import Git Repository** 클릭
4. `jjrewq1234-prog/test` 저장소 선택
5. **Import** 클릭
6. 설정 확인 후 **Deploy** 클릭

이제 `git push` 할 때마다 자동으로 배포됩니다!

---

## 🔄 이후 업데이트 방법

코드를 수정한 후 다시 업로드하려면:

```powershell
# 1. 변경사항 확인
git status

# 2. 변경된 파일 추가
git add .

# 3. 커밋 (저장)
git commit -m "변경 내용 설명"

# 4. GitHub에 업로드
git push
```

---

## ❓ 문제 해결

### Git이 설치되지 않았다고 나올 때

1. Git 설치 파일 다운로드: [https://git-scm.com/download/win](https://git-scm.com/download/win)
2. 설치 후 **컴퓨터 재시작**
3. PowerShell 재시작
4. 다시 `git --version` 확인

### "fatal: not a git repository" 오류

```powershell
git init
```
을 먼저 실행하세요.

### "remote origin already exists" 오류

```powershell
git remote remove origin
git remote add origin https://github.com/jjrewq1234-prog/test.git
```

### 인증 오류

Personal Access Token을 사용하세요:
1. [GitHub Settings → Developer settings → Personal access tokens](https://github.com/settings/tokens)
2. 새 토큰 생성
3. `git push` 시 비밀번호 대신 토큰 사용

### 파일이 너무 커서 업로드 안 될 때

`.gitignore` 파일에 다음이 포함되어 있는지 확인:
```
node_modules
.next
```

---

## 📚 추가 도움말

- [Git 공식 문서](https://git-scm.com/doc)
- [GitHub 가이드](https://guides.github.com/)
- [GitHub Desktop 가이드](https://docs.github.com/en/desktop)

---

## 🎯 빠른 참조: 핵심 명령어

```powershell
# 1. Git 초기화
git init

# 2. 파일 추가
git add .

# 3. 커밋
git commit -m "Initial commit"

# 4. GitHub 연결
git remote add origin https://github.com/jjrewq1234-prog/test.git

# 5. 브랜치 이름 설정
git branch -M main

# 6. 업로드
git push -u origin main
```

이후 업데이트:
```powershell
git add .
git commit -m "변경 내용"
git push
```

---

## ✅ 완료!

이제 GitHub에 코드가 업로드되었습니다! 🎉

Vercel에서 GitHub 저장소를 연결하면 자동 배포가 가능합니다.

