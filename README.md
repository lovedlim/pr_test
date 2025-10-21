# 김태헌 - 개인 브랜딩 포트폴리오 웹사이트

## 🎯 프로젝트 개요

현직 개발자이자 콘텐츠 크리에이터 김태헌 님의 전문성과 친근한 바이브를 동시에 전달하는 반응형 개인 포트폴리오 웹사이트입니다.

## ✨ 주요 특징

- **모던하고 세련된 디자인**: 직관적이고 전문적인 UI/UX
- **완전 반응형**: 모바일, 태블릿, 데스크톱 모든 기기에서 최적화
- **부드러운 애니메이션**: 스크롤 애니메이션 및 인터랙션
- **SEO 최적화**: 검색 엔진 최적화 및 메타 태그 설정
- **빠른 로딩 속도**: 최적화된 코드와 lazy loading

## 🛠 기술 스택

- **HTML5**: 시맨틱 마크업
- **CSS3**: CSS Variables, Flexbox, Grid, Animations
- **JavaScript (ES6+)**: 순수 JavaScript, 모듈화된 코드
- **Font Awesome**: 아이콘
- **Google Fonts**: Noto Sans KR, Poppins

## 📁 프로젝트 구조

```
vibe_pr4/
├── index.html          # 메인 HTML 파일
├── css/
│   └── styles.css      # 스타일시트
├── js/
│   └── main.js         # JavaScript 기능
├── assets/             # 이미지, 폰트 등 리소스 (생성 필요)
│   ├── images/
│   └── resume/
└── README.md          # 프로젝트 문서
```

## 🚀 시작하기

### 1. 로컬 개발 환경 설정

```bash
# 프로젝트 클론
cd vibe_pr4

# 로컬 서버 실행 (Python 사용 예시)
python -m http.server 8000

# 또는 Node.js 사용
npx http-server -p 8000
```

### 2. 브라우저에서 확인

```
http://localhost:8000
```

## 📝 커스터마이징 가이드

### 개인 정보 수정

1. **index.html** 파일에서 다음 정보를 수정하세요:
   - 이름, 직함, 자기소개
   - 경력 정보
   - 저서 정보
   - 연락처 및 소셜 미디어 링크

2. **css/styles.css**에서 색상 커스터마이징:
   ```css
   :root {
       --primary-color: #667eea;  /* 원하는 색상으로 변경 */
       --secondary-color: #764ba2;
       /* ... */
   }
   ```

3. **이력서 파일 추가**:
   - `assets/resume/` 폴더에 PDF 파일 추가
   - `js/main.js`에서 다운로드 링크 수정

### 이미지 추가

1. 프로필 사진, 저서 표지 등을 `assets/images/` 폴더에 추가
2. HTML에서 이미지 경로 업데이트

## 🎨 섹션 설명

### 1. 홈 (Hero Section)
- 강렬한 첫인상
- CTA 버튼 (이력서 다운로드, 커피챗 신청)

### 2. 경력 (Career)
- 타임라인 형식의 경력 사항
- 주요 성과 및 역할

### 3. 스토리 (Story)
- 개발자가 된 이유
- 비전과 가치관

### 4. 기술 스택 (Skills)
- 인증 및 자격증
- 기술 역량 시각화

### 5. 콘텐츠 (Content)
- 저서 소개
- 유튜브 영상 (필터링 기능)

### 6. 비전 (Vision)
- 미래 계획
- 장기 목표

### 7. 연락 (Contact)
- 연락 방법
- 커피챗 신청 모달

## 🔧 주요 기능

### 네비게이션
- 고정 네비게이션 바
- 스크롤 시 활성 링크 하이라이트
- 모바일 반응형 메뉴

### 스크롤 애니메이션
- AOS(Animate On Scroll) 스타일 애니메이션
- 부드러운 페이드인/슬라이드 효과

### 커피챗 모달
- 간편한 신청 폼
- 이메일 클라이언트 연동

### 유튜브 필터
- 카테고리별 영상 필터링
- 부드러운 전환 효과

## 📱 반응형 디자인

- **Desktop**: 1200px 이상
- **Tablet**: 768px ~ 1024px
- **Mobile**: 480px ~ 768px
- **Small Mobile**: 480px 이하

## ⚡ 성능 최적화

- CSS/JS 파일 압축 (배포 시)
- 이미지 최적화 및 lazy loading
- 불필요한 외부 라이브러리 제거
- 효율적인 CSS 선택자 사용

## 🎯 SEO 최적화

- 시맨틱 HTML 태그 사용
- 메타 태그 최적화
- Open Graph 태그 설정
- 구조화된 데이터 (추가 가능)
- 빠른 로딩 속도

## 🔄 업데이트 계획

- [ ] 다크 모드 지원
- [ ] 다국어 지원 (영어)
- [ ] 블로그 섹션 추가
- [ ] 프로젝트 포트폴리오 갤러리
- [ ] 방문자 통계 연동
- [ ] PWA (Progressive Web App) 기능

## 📄 라이선스

이 프로젝트는 개인 포트폴리오 목적으로 제작되었습니다.

## 👤 연락처

- **이메일**: taeheon@example.com
- **유튜브**: [퇴근후딴짓](https://www.youtube.com/@퇴근후딴짓)
- **GitHub**: [github.com/taeheon](https://github.com/taeheon)
- **LinkedIn**: [linkedin.com/in/taeheon](https://www.linkedin.com/in/taeheon)

## 🙏 감사의 말

Vibe Coding 방식으로 AI를 활용하여 빠르고 효율적으로 제작된 포트폴리오입니다.

---

**Built with ❤️ using Vibe Coding**

