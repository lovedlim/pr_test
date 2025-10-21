# 🚀 배포 가이드

이 문서는 김태헌 포트폴리오 웹사이트를 다양한 플랫폼에 배포하는 방법을 설명합니다.

## 📋 배포 전 체크리스트

- [ ] 모든 개인 정보 업데이트 완료
- [ ] 이미지 파일 추가 및 최적화
- [ ] 이력서 PDF 파일 업로드
- [ ] 유튜브 영상 링크 업데이트
- [ ] 소셜 미디어 링크 확인
- [ ] 이메일 주소 변경
- [ ] 모든 브라우저에서 테스트
- [ ] 모바일 반응형 확인
- [ ] Lighthouse 성능 점수 확인

## 🌐 배포 옵션

### 1. GitHub Pages (무료, 추천)

가장 간단하고 무료로 사용할 수 있는 호스팅 서비스입니다.

#### 배포 단계

```bash
# 1. GitHub 저장소 생성
# GitHub에서 새 저장소 생성 (예: taeheon-portfolio)

# 2. Git 초기화 및 커밋
git init
git add .
git commit -m "Initial commit: Portfolio website"

# 3. 원격 저장소 연결
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git

# 4. 푸시
git branch -M main
git push -u origin main

# 5. GitHub Pages 설정
# 저장소 Settings > Pages > Source에서 'main' 브랜치 선택
```

#### 커스텀 도메인 설정 (선택사항)

1. 저장소 루트에 `CNAME` 파일 생성:
   ```
   yourdomain.com
   ```

2. DNS 설정에서 CNAME 레코드 추가:
   ```
   CNAME  www  YOUR_USERNAME.github.io
   ```

**배포 URL**: `https://YOUR_USERNAME.github.io/YOUR_REPO/`

---

### 2. Netlify (무료, 빠른 배포)

드래그 앤 드롭으로 간단히 배포할 수 있습니다.

#### 배포 단계

1. [Netlify](https://www.netlify.com/) 가입
2. 'New site from Git' 클릭
3. GitHub 저장소 연결
4. 빌드 설정:
   - Build command: (비워두기)
   - Publish directory: `/`
5. 'Deploy site' 클릭

#### 또는 드래그 앤 드롭

1. Netlify 대시보드에서 사이트 드래그 앤 드롭 영역 사용
2. 프로젝트 폴더 전체를 드래그

**장점**:
- 자동 HTTPS
- 무료 커스텀 도메인
- 지속적 배포 (CD)
- 빠른 CDN

---

### 3. Vercel (무료, Next.js 최적화)

Vercel은 빠른 배포와 우수한 성능을 제공합니다.

#### 배포 단계

```bash
# 1. Vercel CLI 설치
npm install -g vercel

# 2. 배포
vercel

# 3. 프로덕션 배포
vercel --prod
```

또는 웹 인터페이스:
1. [Vercel](https://vercel.com/) 가입
2. 'Import Project' 클릭
3. GitHub 저장소 선택
4. 자동 배포

---

### 4. Cloudflare Pages (무료)

빠른 글로벌 CDN과 함께 제공됩니다.

#### 배포 단계

1. [Cloudflare Pages](https://pages.cloudflare.com/) 접속
2. 'Create a project' 클릭
3. GitHub 저장소 연결
4. 빌드 설정:
   - Framework preset: None
   - Build command: (비워두기)
   - Build output directory: `/`

---

### 5. Firebase Hosting (무료 티어)

Google의 Firebase를 사용한 호스팅입니다.

#### 배포 단계

```bash
# 1. Firebase CLI 설치
npm install -g firebase-tools

# 2. Firebase 로그인
firebase login

# 3. 프로젝트 초기화
firebase init hosting

# 설정:
# - Public directory: .
# - Single-page app: No
# - Overwrite index.html: No

# 4. 배포
firebase deploy
```

---

## 🔧 성능 최적화 (배포 전)

### 1. HTML 최적화

```bash
# HTML 압축 (선택사항)
npm install -g html-minifier
html-minifier --collapse-whitespace --remove-comments index.html -o index.min.html
```

### 2. CSS 최적화

```bash
# CSS 압축
npm install -g clean-css-cli
cleancss -o css/styles.min.css css/styles.css
```

### 3. JavaScript 최적화

```bash
# JS 압축
npm install -g terser
terser js/main.js -o js/main.min.js --compress --mangle
```

### 4. 이미지 최적화

- [TinyPNG](https://tinypng.com/) 사용
- WebP 형식으로 변환
- Lazy loading 적용

### 5. 캐싱 설정

Netlify의 경우 `netlify.toml` 파일 생성:

```toml
[[headers]]
  for = "/*"
  [headers.values]
    Cache-Control = "public, max-age=31536000"

[[headers]]
  for = "*.html"
  [headers.values]
    Cache-Control = "public, max-age=0, must-revalidate"
```

---

## 📊 성능 모니터링

### Google Lighthouse

```bash
# 설치
npm install -g lighthouse

# 실행
lighthouse https://your-site-url.com --view
```

### 목표 점수
- Performance: 90+
- Accessibility: 90+
- Best Practices: 90+
- SEO: 90+

### Google Analytics 추가 (선택사항)

`index.html`의 `</head>` 태그 전에 추가:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=YOUR_GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'YOUR_GA_ID');
</script>
```

---

## 🔒 보안 설정

### HTTPS 강제 적용

대부분의 호스팅 서비스는 자동으로 HTTPS를 제공합니다.

### 보안 헤더 추가

Netlify `netlify.toml`:

```toml
[[headers]]
  for = "/*"
  [headers.values]
    X-Frame-Options = "DENY"
    X-Content-Type-Options = "nosniff"
    X-XSS-Protection = "1; mode=block"
    Referrer-Policy = "strict-origin-when-cross-origin"
```

---

## 🌍 SEO 최적화

### robots.txt 생성

```txt
User-agent: *
Allow: /

Sitemap: https://yourdomain.com/sitemap.xml
```

### sitemap.xml 생성

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://yourdomain.com/</loc>
    <lastmod>2024-01-01</lastmod>
    <changefreq>monthly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
```

### Google Search Console 등록

1. [Google Search Console](https://search.google.com/search-console) 접속
2. 사이트 추가 및 소유권 확인
3. Sitemap 제출

---

## 📱 모바일 최적화 확인

### 테스트 도구
- [Google Mobile-Friendly Test](https://search.google.com/test/mobile-friendly)
- 실제 기기에서 테스트
- Chrome DevTools의 Device Mode

---

## 🔄 지속적 배포 (CI/CD)

### GitHub Actions 예시

`.github/workflows/deploy.yml` 생성:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./
```

---

## 🆘 문제 해결

### 이미지가 로드되지 않는 경우
- 파일 경로 확인
- 대소문자 구분 확인
- 이미지 파일 존재 확인

### CSS/JS가 적용되지 않는 경우
- 파일 경로 확인
- 브라우저 캐시 삭제
- 개발자 도구 Console 확인

### 404 오류
- index.html 파일명 확인
- 호스팅 설정의 root directory 확인

---

## ✅ 배포 완료 체크리스트

- [ ] 사이트가 정상적으로 로드됨
- [ ] 모든 링크가 작동함
- [ ] 이미지가 모두 표시됨
- [ ] 모바일에서 정상 작동
- [ ] 커피챗 모달이 작동함
- [ ] 이력서 다운로드 작동
- [ ] Lighthouse 점수 확인
- [ ] Google Search Console 등록
- [ ] 소셜 미디어에서 미리보기 확인

---

**축하합니다! 🎉 포트폴리오 사이트가 성공적으로 배포되었습니다!**

