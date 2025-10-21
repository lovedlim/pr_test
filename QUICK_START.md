# ⚡ 빠른 시작 가이드

5분 안에 포트폴리오 사이트를 실행하고 커스터마이징하세요!

## 🚀 1단계: 로컬에서 실행 (1분)

### Windows

```powershell
# 프로젝트 폴더로 이동
cd vibe_pr4

# Python 서버 실행
python -m http.server 8000

# 브라우저에서 열기
start http://localhost:8000
```

### Mac/Linux

```bash
cd vibe_pr4
python3 -m http.server 8000
open http://localhost:8000
```

### Node.js가 설치된 경우

```bash
npx http-server -p 8000
```

---

## ✏️ 2단계: 개인 정보 수정 (3분)

### 1. 이름과 자기소개 변경

**파일**: `index.html` (39-49줄)

```html
<!-- 여기를 수정하세요 -->
<span class="hero-name">개발자 <strong>당신의 이름</strong>입니다</span>
<p class="hero-subtitle">당신의 직함</p>
<p class="hero-description">당신의 한 줄 소개</p>
```

### 2. 이메일 주소 변경

**파일**: `index.html` (검색: `taeheon@example.com`)

모든 이메일 주소를 찾아서 변경:
- 연락처 섹션
- 푸터
- `js/main.js`의 커피챗 기능

**파일**: `js/main.js` (226줄)

```javascript
const mailtoLink = `mailto:your-email@example.com?subject=${subject}&body=${body}`;
```

### 3. 소셜 미디어 링크 변경

**파일**: `index.html` (검색: `youtube`, `github`, `linkedin`)

```html
<a href="https://www.youtube.com/@your-channel">
<a href="https://github.com/your-username">
<a href="https://www.linkedin.com/in/your-profile">
```

---

## 🎨 3단계: 색상 테마 변경 (선택, 1분)

**파일**: `css/styles.css` (8-11줄)

```css
:root {
    /* 이 두 색상만 바꿔도 전체 테마가 변경됩니다 */
    --primary-color: #667eea;      /* 원하는 색상으로 변경 */
    --secondary-color: #764ba2;    /* 원하는 색상으로 변경 */
}
```

### 추천 색상 조합

```css
/* 그린 테마 */
--primary-color: #10b981;
--secondary-color: #059669;

/* 핑크 테마 */
--primary-color: #ec4899;
--secondary-color: #db2777;

/* 오렌지 테마 */
--primary-color: #f97316;
--secondary-color: #ea580c;
```

---

## 📸 4단계: 이미지 추가 (선택)

### 프로필 사진

1. 이미지를 `assets/images/profile.jpg`로 저장
2. 권장 크기: 800x800px

### 저서 표지

1. 이미지를 `assets/images/book1.jpg`로 저장
2. 권장 크기: 600x900px

### 이력서 PDF

1. PDF를 `assets/resume/resume.pdf`로 저장
2. `js/main.js`에서 다운로드 링크 활성화 (319-323줄)

---

## 🚀 5단계: 배포 (5분)

### 가장 쉬운 방법: Netlify

1. [netlify.com](https://netlify.com) 가입
2. 'Sites' > 'Add new site' > 'Deploy manually'
3. 프로젝트 폴더를 드래그 앤 드롭
4. 완료! 🎉

### GitHub Pages

```bash
# GitHub 저장소 생성 후
git init
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/USERNAME/REPO.git
git push -u origin main

# GitHub 저장소 Settings > Pages에서 배포 활성화
```

---

## ✅ 체크리스트

완료된 항목에 체크하세요:

- [ ] 로컬에서 사이트가 정상 실행됨
- [ ] 이름과 자기소개 변경
- [ ] 이메일 주소 변경
- [ ] 소셜 미디어 링크 변경
- [ ] 경력 정보 업데이트
- [ ] 프로필 사진 추가 (선택)
- [ ] 이력서 PDF 추가 (선택)
- [ ] 색상 테마 변경 (선택)
- [ ] 배포 완료
- [ ] 모바일에서 테스트

---

## 🆘 문제 해결

### 사이트가 로드되지 않아요

```bash
# 포트가 사용 중일 수 있습니다. 다른 포트 시도:
python -m http.server 3000
```

### CSS가 적용되지 않아요

- 브라우저 캐시 삭제 (Ctrl+Shift+R 또는 Cmd+Shift+R)
- 개발자 도구(F12) > Console에서 에러 확인

### 이미지가 표시되지 않아요

- 파일 경로 확인: `assets/images/파일명.jpg`
- 파일명 대소문자 정확히 확인
- 이미지 파일 형식 확인 (jpg, png, webp)

---

## 📚 더 자세한 가이드

- **전체 기능**: `README.md`
- **배포**: `DEPLOYMENT.md`
- **커스터마이징**: `CUSTOMIZATION.md`
- **프로젝트 요약**: `PROJECT_SUMMARY.md`

---

## 💡 팁

1. **VS Code 사용자**: Live Server 확장 프로그램 설치하면 더 편합니다
2. **Git 사용자**: 작업 전 `git init`으로 버전 관리 시작
3. **색상 선택**: [Coolors.co](https://coolors.co)에서 색상 팔레트 찾기
4. **이미지 최적화**: [TinyPNG](https://tinypng.com)로 용량 줄이기

---

**이제 시작할 준비가 되었습니다! 🚀**

궁금한 점이 있다면 다른 문서를 참고하거나 이메일로 문의하세요.

**Happy Coding! 💻**

