# Vercel 배포 가이드 🚀

이 문서는 VOGUE 패션 웹사이트를 Vercel에 배포하는 방법을 단계별로 설명합니다.

## 📋 배포 전 체크리스트

- [x] Next.js 프로젝트 설정 완료
- [x] `package.json`에 빌드 스크립트 존재
- [x] `next.config.mjs` 설정 완료
- [ ] Git 저장소 준비 (선택사항이지만 권장)

---

## 방법 1: Vercel 웹사이트에서 배포 (가장 쉬움! 👍)

이 방법이 가장 간단하고 초보자에게 추천합니다.

### 1단계: Vercel 계정 만들기

1. 브라우저에서 [https://vercel.com](https://vercel.com) 접속
2. 우측 상단의 **"Sign Up"** 클릭
3. 다음 중 하나로 가입:
   - **GitHub** (추천): GitHub 계정으로 가입하면 자동 배포 설정 가능
   - **GitLab**
   - **Bitbucket**
   - **이메일**: 이메일 주소로 직접 가입

### 2단계: 새 프로젝트 만들기

1. Vercel 대시보드에서 **"Add New..."** → **"Project"** 클릭
2. 프로젝트를 선택:
   - **GitHub 연동 시**: 저장소 목록에서 선택
   - **수동 업로드**: "Browse" 클릭하여 `T9/code` 폴더 선택

### 3단계: 프로젝트 설정

Vercel이 자동으로 Next.js 프로젝트를 감지합니다. 다음 설정을 확인:

- **Framework Preset**: Next.js (자동 감지)
- **Root Directory**: `./` (또는 프로젝트 루트)
- **Build Command**: `npm run build` (자동 설정)
- **Output Directory**: `.next` (자동 설정)
- **Install Command**: `npm install` (자동 설정)

### 4단계: 환경 변수 설정 (필요시)

현재 프로젝트는 환경 변수가 필요 없지만, 나중에 필요하면:
1. **"Environment Variables"** 섹션에서 추가
2. 예: `NEXT_PUBLIC_API_URL` 등

### 5단계: 배포 시작!

1. **"Deploy"** 버튼 클릭
2. 배포가 진행됩니다 (약 2-3분 소요)
3. 완료되면 **"Visit"** 버튼을 클릭하여 사이트 확인!

### 6단계: 배포 완료 확인

- ✅ 배포 URL: `https://your-project-name.vercel.app`
- ✅ 자동으로 HTTPS 적용됨
- ✅ 전 세계 CDN으로 빠른 속도 보장

---

## 방법 2: Vercel CLI로 배포 (터미널 사용)

터미널을 사용하는 방법입니다.

### 1단계: Vercel CLI 설치

터미널(Cursor 터미널 또는 PowerShell)에서 실행:

```bash
npm install -g vercel
```

또는 한 번만 사용하려면:

```bash
npx vercel
```

### 2단계: Vercel 로그인

```bash
vercel login
```

브라우저가 열리면 Vercel 계정으로 로그인합니다.

### 3단계: 프로젝트 폴더로 이동

```bash
cd T9/code
```

### 4단계: 배포 실행

```bash
vercel
```

또는 프로덕션 배포:

```bash
vercel --prod
```

### 5단계: 질문에 답하기

CLI가 몇 가지 질문을 합니다:

```
? Set up and deploy "~/T9/code"? [Y/n] y
? Which scope do you want to deploy to? [계정 이름]
? Link to existing project? [y/N] n
? What's your project's name? vogue-fashion (원하는 이름)
? In which directory is your code located? ./
```

Enter를 눌러 기본값을 사용하거나 원하는 값 입력

### 6단계: 배포 완료!

배포가 완료되면 URL이 표시됩니다:
```
✅ Production: https://vogue-fashion.vercel.app
```

---

## 방법 3: Git 연동 자동 배포 (추천! ⭐)

GitHub/GitLab에 코드를 푸시하면 자동으로 배포됩니다.

### 1단계: Git 저장소 준비

프로젝트가 Git 저장소가 아니라면:

```bash
cd T9/code
git init
git add .
git commit -m "Initial commit"
```

### 2단계: GitHub에 저장소 생성

1. [GitHub.com](https://github.com) 접속
2. **"New repository"** 클릭
3. 저장소 이름 입력 (예: `vogue-fashion`)
4. **"Create repository"** 클릭

### 3단계: GitHub에 코드 푸시

GitHub에서 제공하는 명령어 실행:

```bash
git remote add origin https://github.com/[사용자명]/[저장소명].git
git branch -M main
git push -u origin main
```

### 4단계: Vercel에 GitHub 연동

1. Vercel 대시보드 → **"Add New..."** → **"Project"**
2. **"Import Git Repository"** 클릭
3. GitHub 저장소 선택
4. **"Import"** 클릭

### 5단계: 프로젝트 설정 및 배포

1. 프로젝트 설정 확인 (자동으로 감지됨)
2. **"Deploy"** 클릭
3. 완료!

### 6단계: 자동 배포 설정

이제부터:
- ✅ `git push` 할 때마다 자동 배포
- ✅ Pull Request 생성 시 프리뷰 배포
- ✅ 브랜치별 배포 URL 생성

---

## 🔧 배포 후 확인사항

### 1. 사이트 접속 확인

배포된 URL로 접속하여 다음을 확인:
- [ ] 메인 페이지가 정상적으로 표시되는가?
- [ ] `/press` 페이지가 작동하는가?
- [ ] 이미지가 정상적으로 표시되는가?
- [ ] 모바일에서도 잘 보이는가?

### 2. 성능 확인

- Vercel 대시보드에서 성능 메트릭 확인
- Lighthouse 점수 확인 (Chrome DevTools)

### 3. 도메인 설정 (선택사항)

1. Vercel 프로젝트 설정 → **"Domains"**
2. 원하는 도메인 입력 (예: `www.vogue-fashion.com`)
3. DNS 설정 안내에 따라 도메인 제공업체에서 설정

---

## 🐛 문제 해결

### 빌드 오류 발생 시

1. **로컬에서 빌드 테스트**:
   ```bash
   cd T9/code
   npm run build
   ```
   
2. 오류가 발생하면 오류 메시지 확인
3. `next.config.mjs` 설정 확인
4. 의존성 재설치:
   ```bash
   rm -rf node_modules package-lock.json
   npm install --legacy-peer-deps
   ```

### 이미지가 표시되지 않을 때

- `next.config.mjs`에서 `images.unoptimized: true` 설정 확인
- 이미지 경로가 `/public` 폴더 기준인지 확인

### TypeScript 오류

- `next.config.mjs`에 `typescript.ignoreBuildErrors: true` 설정되어 있음
- 프로덕션에서는 TypeScript 오류를 수정하는 것이 좋습니다

---

## 📚 추가 정보

### Vercel 무료 플랜 제한

- ✅ 무제한 프로젝트
- ✅ 무제한 대역폭
- ✅ 자동 HTTPS
- ✅ 전 세계 CDN
- ⚠️ 월 100GB 대역폭 (대부분의 경우 충분함)

### 유용한 명령어

```bash
# 배포 상태 확인
vercel ls

# 배포 로그 확인
vercel logs

# 프로젝트 삭제
vercel remove

# 환경 변수 설정
vercel env add
```

---

## 🎉 배포 완료!

축하합니다! 이제 전 세계 어디서나 VOGUE 패션 웹사이트에 접속할 수 있습니다.

추가 도움이 필요하면:
- [Vercel 공식 문서](https://vercel.com/docs)
- [Next.js 배포 가이드](https://nextjs.org/docs/deployment)

---

## 📝 빠른 참조: 배포 단계 요약

**가장 쉬운 방법 (웹 UI):**
1. [vercel.com](https://vercel.com) 가입
2. "Add New Project" 클릭
3. 프로젝트 폴더 업로드 또는 GitHub 연결
4. "Deploy" 클릭
5. 완료! 🎉

**CLI 방법:**
```bash
cd T9/code
npx vercel
```

**Git 연동 (자동 배포):**
1. GitHub에 코드 푸시
2. Vercel에서 GitHub 저장소 연결
3. 자동 배포 완료!

