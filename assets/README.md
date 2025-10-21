# Assets 폴더

이 폴더에는 웹사이트에 사용되는 모든 리소스 파일이 포함됩니다.

## 📁 폴더 구조

```
assets/
├── images/          # 이미지 파일
│   ├── profile.jpg  # 프로필 사진
│   ├── book1.jpg    # 저서 표지 1
│   ├── book2.jpg    # 저서 표지 2
│   └── ...
├── resume/          # 이력서 파일
│   └── resume.pdf   # 다운로드용 이력서
└── README.md        # 이 파일
```

## 🖼 이미지 가이드라인

### 프로필 사진
- **파일명**: `profile.jpg`
- **권장 크기**: 800x800px (정사각형)
- **형식**: JPG 또는 PNG
- **용량**: 500KB 이하

### 저서 표지
- **파일명**: `book1.jpg`, `book2.jpg` 등
- **권장 크기**: 600x900px (2:3 비율)
- **형식**: JPG 또는 PNG
- **용량**: 각 300KB 이하

### 기타 이미지
- 웹 최적화된 이미지 사용
- WebP 형식 사용 권장 (용량 절감)
- 적절한 압축 적용

## 📄 이력서

### PDF 파일
- **파일명**: `resume.pdf` 또는 `김태헌_이력서.pdf`
- **용량**: 5MB 이하
- **버전**: 항상 최신 버전 유지

## 🔧 이미지 최적화 도구

- [TinyPNG](https://tinypng.com/) - PNG/JPG 압축
- [Squoosh](https://squoosh.app/) - 다양한 형식 변환 및 압축
- [ImageOptim](https://imageoptim.com/) - Mac용 이미지 최적화

## 📝 사용 예시

### HTML에서 이미지 사용

```html
<!-- 프로필 사진 -->
<img src="assets/images/profile.jpg" alt="김태헌 프로필 사진">

<!-- 저서 표지 -->
<img src="assets/images/book1.jpg" alt="AI/ML 실무 가이드 표지">

<!-- Lazy loading 적용 -->
<img data-src="assets/images/profile.jpg" alt="김태헌" class="lazy">
```

### CSS에서 배경 이미지 사용

```css
.hero-background {
    background-image: url('../assets/images/hero-bg.jpg');
}
```

## 🎨 이미지 처리 팁

1. **Retina 디스플레이 대응**: 2배 크기 이미지 준비 후 CSS로 크기 조정
2. **반응형 이미지**: `srcset` 속성 활용
3. **Alt 텍스트**: 접근성을 위해 항상 명확한 설명 작성
4. **파일명**: 영문 소문자, 하이픈(-) 사용 권장

## 📋 체크리스트

- [ ] 프로필 사진 추가
- [ ] 저서 표지 이미지 추가
- [ ] 이력서 PDF 파일 추가
- [ ] 모든 이미지 최적화 완료
- [ ] Alt 텍스트 작성 완료

