# VOGUE Fashion Website

A0.app에서 생성된 Next.js 기반의 패션 웹사이트 프로젝트입니다.

## 기술 스택

- **Next.js 16.0.0** - React 프레임워크
- **React 19.2.0** - UI 라이브러리
- **TypeScript** - 타입 안전성
- **Tailwind CSS 4.1.9** - 스타일링
- **Radix UI** - UI 컴포넌트
- **Lucide React** - 아이콘

## 프로젝트 구조

```
T9/code/
├── app/              # Next.js App Router 페이지
│   ├── layout.tsx    # 루트 레이아웃
│   ├── page.tsx      # 메인 페이지
│   └── globals.css   # 전역 스타일
├── components/       # React 컴포넌트
│   ├── ui/          # UI 컴포넌트 라이브러리
│   └── theme-provider.tsx
├── lib/             # 유틸리티 함수
├── hooks/           # 커스텀 훅
├── public/          # 정적 파일
└── styles/          # 스타일 파일
```

## 설치 방법

### 방법 1: npm 사용 (권장)

```bash
cd T9/code
npm install
```

### 방법 2: pnpm 사용

```bash
cd T9/code
pnpm install
```

## 실행 방법

### 개발 서버 실행

```bash
npm run dev
# 또는
pnpm dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 확인하세요.

### 프로덕션 빌드

```bash
npm run build
npm start
# 또는
pnpm build
pnpm start
```

## Windows에서 빠른 실행

`install.bat` 파일을 실행하여 의존성을 설치하고, `start.bat` 파일을 실행하여 개발 서버를 시작할 수 있습니다.

## 주요 기능

- 반응형 디자인
- 다크 모드 지원
- 모바일 메뉴
- 패션 컬렉션 섹션
- 뉴스레터 구독
- 소셜 미디어 링크

## 커서에서 작업하기

이 프로젝트는 Cursor IDE에서 바로 작업할 수 있습니다:

1. Cursor에서 `T9/code` 폴더를 엽니다
2. 터미널에서 `npm install` 실행
3. `npm run dev` 실행
4. 코드 수정 및 자동 리로드 확인

## 문제 해결

### 의존성 설치 오류

Node.js 버전이 18 이상인지 확인하세요:
```bash
node --version
```

### 포트가 이미 사용 중인 경우

다른 포트로 실행:
```bash
npm run dev -- -p 3001
```

### TypeScript 오류

빌드 시 TypeScript 오류는 `next.config.mjs`에서 무시되도록 설정되어 있습니다. 개발 시에는 IDE에서 확인할 수 있습니다.

## GitHub에 업로드하기

프로젝트를 GitHub 저장소 `https://github.com/jjrewq1234-prog/test`에 업로드하는 방법은 [GITHUB_UPLOAD.md](./GITHUB_UPLOAD.md) 파일을 참고하세요.

### 빠른 업로드 (Windows)

1. `upload-to-github.bat` 파일 실행
2. 안내에 따라 진행
3. 완료!

### 수동 업로드

```bash
cd T9/code
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/jjrewq1234-prog/test.git
git branch -M main
git push -u origin main
```

## 배포하기

이 프로젝트를 Vercel에 배포하는 방법은 [DEPLOY.md](./DEPLOY.md) 파일을 참고하세요.

### 빠른 배포 (Vercel 웹 UI)

1. [vercel.com](https://vercel.com) 가입
2. "Add New Project" 클릭
3. `T9/code` 폴더 업로드 또는 GitHub 저장소 연결
4. "Deploy" 클릭
5. 완료! 🎉

### CLI로 배포

```bash
cd T9/code
npx vercel
```

자세한 배포 가이드는 [DEPLOY.md](./DEPLOY.md)를 확인하세요.

