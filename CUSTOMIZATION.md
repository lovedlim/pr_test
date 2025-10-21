# 🎨 커스터마이징 가이드

이 가이드는 포트폴리오 사이트를 여러분의 스타일에 맞게 커스터마이징하는 방법을 설명합니다.

## 📝 기본 정보 변경

### 1. 개인 정보 수정 (index.html)

#### Hero 섹션 (1-30줄)
```html
<!-- 이름 변경 -->
<span class="hero-name">개발자 <strong>김태헌</strong>입니다</span>

<!-- 직함 변경 -->
<p class="hero-subtitle">
    AI/ML 전문가 · 콘텐츠 크리에이터 · 저자
</p>

<!-- 자기소개 변경 -->
<p class="hero-description">
    기술로 세상을 바꾸고, 콘텐츠로 사람을 연결합니다
</p>
```

#### 경력 섹션 (50-120줄)
```html
<!-- 현재 직장 -->
<h3>SideOnAI</h3>
<h4>AI 개발자 & 창립 멤버</h4>
<div class="timeline-date">2023 - 현재</div>

<!-- 업무 내용 -->
<ul>
    <li>AI 기반 솔루션 설계 및 개발</li>
    <li>머신러닝 모델 최적화 및 프로덕션 배포</li>
    <!-- 추가 항목 -->
</ul>
```

#### 연락처 정보 (하단)
```html
<a href="mailto:taeheon@example.com">
<a href="https://www.youtube.com/@퇴근후딴짓">
<a href="https://github.com/taeheon">
<a href="https://www.linkedin.com/in/taeheon">
```

---

## 🎨 색상 테마 변경

### css/styles.css에서 색상 커스터마이징

```css
:root {
    /* 주 색상 (Primary) */
    --primary-color: #667eea;      /* 메인 브랜드 색상 */
    --primary-dark: #5568d3;       /* 호버 시 색상 */
    
    /* 보조 색상 (Secondary) */
    --secondary-color: #764ba2;    /* 보조 브랜드 색상 */
    --accent-color: #f093fb;       /* 강조 색상 */
    
    /* 텍스트 색상 */
    --text-dark: #2d3748;          /* 진한 텍스트 */
    --text-light: #718096;         /* 연한 텍스트 */
    
    /* 배경 색상 */
    --bg-light: #f7fafc;           /* 연한 배경 */
    --bg-white: #ffffff;           /* 흰색 배경 */
}
```

### 인기 있는 색상 테마

#### 1. 블루 테마 (현재)
```css
--primary-color: #667eea;
--secondary-color: #764ba2;
```

#### 2. 그린 테마
```css
--primary-color: #10b981;
--secondary-color: #059669;
```

#### 3. 핑크 테마
```css
--primary-color: #ec4899;
--secondary-color: #db2777;
```

#### 4. 오렌지 테마
```css
--primary-color: #f97316;
--secondary-color: #ea580c;
```

#### 5. 다크 테마
```css
--primary-color: #8b5cf6;
--secondary-color: #7c3aed;
--text-dark: #f3f4f6;
--bg-white: #1f2937;
--bg-light: #111827;
```

---

## 🔤 폰트 변경

### Google Fonts에서 원하는 폰트 선택

1. [Google Fonts](https://fonts.google.com/) 방문
2. 원하는 폰트 선택 (예: Roboto, Open Sans)
3. `index.html`의 `<head>` 섹션에 추가:

```html
<link href="https://fonts.googleapis.com/css2?family=Roboto:wght@300;400;500;700&display=swap" rel="stylesheet">
```

4. `css/styles.css`에서 폰트 패밀리 변경:

```css
:root {
    --font-primary: 'Roboto', sans-serif;
}
```

### 추천 폰트 조합

#### 1. 클래식
```css
--font-primary: 'Noto Sans KR', sans-serif;
--font-secondary: 'Roboto', sans-serif;
```

#### 2. 모던
```css
--font-primary: 'Pretendard', sans-serif;
--font-secondary: 'Inter', sans-serif;
```

#### 3. 엘레강트
```css
--font-primary: 'Noto Serif KR', serif;
--font-secondary: 'Playfair Display', serif;
```

---

## 📸 이미지 추가

### 1. 프로필 사진 추가

```html
<!-- Hero 섹션에 프로필 사진 추가 -->
<div class="hero-content">
    <div class="hero-image">
        <img src="assets/images/profile.jpg" alt="김태헌 프로필">
    </div>
    <!-- 기존 내용 -->
</div>
```

```css
/* CSS 추가 */
.hero-image {
    width: 200px;
    height: 200px;
    margin: 0 auto var(--spacing-xl);
    border-radius: 50%;
    overflow: hidden;
    box-shadow: var(--shadow-xl);
    border: 5px solid var(--bg-white);
}

.hero-image img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}
```

### 2. 저서 표지 이미지

```html
<!-- 기존 placeholder 대신 실제 이미지 -->
<div class="book-cover">
    <img src="assets/images/book1.jpg" alt="AI/ML 실무 가이드">
</div>
```

---

## 🎬 애니메이션 커스터마이징

### 애니메이션 속도 조절

```css
:root {
    /* 애니메이션 속도 */
    --transition-fast: 0.2s ease;    /* 빠른 전환 */
    --transition-normal: 0.3s ease;  /* 보통 전환 */
    --transition-slow: 0.5s ease;    /* 느린 전환 */
}
```

### 스크롤 애니메이션 비활성화

```css
/* 모든 애니메이션 제거 */
[data-aos] {
    opacity: 1 !important;
    transform: none !important;
}
```

---

## 📱 섹션 추가/제거

### 새로운 섹션 추가

```html
<!-- 프로젝트 섹션 예시 -->
<section id="projects" class="section projects-section">
    <div class="container">
        <h2 class="section-title">프로젝트</h2>
        <p class="section-subtitle">제가 진행한 주요 프로젝트입니다</p>
        
        <div class="projects-grid">
            <!-- 프로젝트 카드들 -->
        </div>
    </div>
</section>
```

### 네비게이션에 추가

```html
<ul class="nav-menu">
    <!-- 기존 메뉴 -->
    <li><a href="#projects" class="nav-link">프로젝트</a></li>
</ul>
```

---

## 🛠 기능 커스터마이징

### 1. 이력서 다운로드 기능

`js/main.js`에서 수정:

```javascript
class ResumeDownload {
    init() {
        this.resumeBtn?.addEventListener('click', (e) => {
            e.preventDefault();
            
            // 실제 다운로드 구현
            const link = document.createElement('a');
            link.href = 'assets/resume/김태헌_이력서.pdf';
            link.download = '김태헌_이력서.pdf';
            link.click();
        });
    }
}
```

### 2. 커피챗 이메일 주소 변경

`js/main.js`에서 수정:

```javascript
const mailtoLink = `mailto:your-email@example.com?subject=${subject}&body=${body}`;
```

### 3. 유튜브 채널 실제 연동

YouTube Data API를 사용하여 실제 영상 불러오기:

```javascript
class YouTubeAPI {
    constructor(apiKey, channelId) {
        this.apiKey = apiKey;
        this.channelId = channelId;
    }
    
    async fetchVideos() {
        const url = `https://www.googleapis.com/youtube/v3/search?key=${this.apiKey}&channelId=${this.channelId}&part=snippet&order=date&maxResults=6`;
        const response = await fetch(url);
        const data = await response.json();
        return data.items;
    }
}

// 사용법
const youtubeAPI = new YouTubeAPI('YOUR_API_KEY', 'YOUR_CHANNEL_ID');
youtubeAPI.fetchVideos().then(videos => {
    // 영상 표시 로직
});
```

---

## 📊 분석 도구 추가

### Google Analytics

`index.html`의 `</head>` 전에 추가:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-XXXXXXXXXX');
</script>
```

### Hotjar (사용자 행동 분석)

```html
<!-- Hotjar Tracking Code -->
<script>
    (function(h,o,t,j,a,r){
        h.hj=h.hj||function(){(h.hj.q=h.hj.q||[]).push(arguments)};
        h._hjSettings={hjid:YOUR_SITE_ID,hjsv:6};
        a=o.getElementsByTagName('head')[0];
        r=o.createElement('script');r.async=1;
        r.src=t+h._hjSettings.hjid+j+h._hjSettings.hjsv;
        a.appendChild(r);
    })(window,document,'https://static.hotjar.com/c/hotjar-','.js?sv=');
</script>
```

---

## 🌐 다국어 지원 추가

### 간단한 언어 전환 구현

```html
<!-- 네비게이션에 언어 선택 추가 -->
<div class="language-switcher">
    <button data-lang="ko" class="active">한국어</button>
    <button data-lang="en">English</button>
</div>
```

```javascript
// js/main.js에 추가
class LanguageSwitcher {
    constructor() {
        this.currentLang = 'ko';
        this.translations = {
            ko: {
                greeting: '안녕하세요,',
                name: '개발자 김태헌입니다'
            },
            en: {
                greeting: 'Hello,',
                name: 'I am Developer Taeheon Kim'
            }
        };
    }
    
    switchLanguage(lang) {
        this.currentLang = lang;
        this.updateContent();
    }
    
    updateContent() {
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            el.textContent = this.translations[this.currentLang][key];
        });
    }
}
```

---

## 💡 추가 커스터마이징 아이디어

### 1. 다크 모드 토글
### 2. 프로그레스 바 (스크롤 진행도)
### 3. 방문자 카운터
### 4. 최근 블로그 글 피드
### 5. GitHub 잔디밭 임베드
### 6. 테크 스택 아이콘 애니메이션
### 7. 추천사/후기 슬라이더
### 8. 타이핑 효과
### 9. 파티클 배경 효과
### 10. 3D 요소 (Three.js)

---

## 🆘 도움이 필요하신가요?

질문이나 문제가 있다면:
- GitHub Issues에 올려주세요
- 이메일로 문의주세요
- 커피챗을 신청해주세요!

**Happy Customizing! 🎨**

