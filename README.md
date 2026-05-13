# Frontend - Donggwang Church International Ministry

React + Vite 기반의 원페이지 웹사이트

## 🚀 시작하기

### 설치
```bash
# 프로젝트 디렉토리로 이동
cd frontend

# 의존성 설치
npm install
```

### 개발 서버 실행
```bash
npm run dev
```
- http://localhost:3000 자동 오픈
- 파일 저장시 자동 새로고침 (HMR)

### 프로덕션 빌드
```bash
npm run build
```
- `dist/` 폴더에 최적화된 파일 생성
- 정적 호스팅 준비 완료

### 빌드 결과물 미리보기
```bash
npm run preview
```

## 📦 프로젝트 구조

```
src/
├── components/
│   ├── HeroSection.jsx          # 상단 타이틀 & 환영 섹션
│   ├── CommunitySection.jsx     # 커뮤니티 소개
│   ├── ActivitySection.jsx      # 활동 안내
│   └── InfoSection.jsx          # 정보 (주소, 시간, 연락처)
├── styles/
│   ├── HeroSection.css
│   ├── CommunitySection.css
│   ├── ActivitySection.css
│   ├── InfoSection.css
│   └── App.css                  # 전역 스타일
├── App.jsx                      # 메인 앱 컴포넌트
└── main.jsx                     # 진입점
public/
└── images/
    ├── community.jpg            # 학생들 함께하는 모습
    └── worship.jpg              # 예배 중인 모습
```

## 🎨 컴포넌트 설명

### HeroSection
**역할**: 웹사이트 상단 소개 섹션  
**콘텐츠**:
- 교회명: "Light of the World / DONGGWANG CHURCH / International Ministry"
- 성경 구절: Matthew 11:28
- 환영 메시지

**스타일**:
- 그라데이션 배경 (#e8d5c4 → #cbbaa8)
- 중앙 정렬, 600px 최소 높이

### CommunitySection
**역할**: 커뮤니티 소개  
**레이아웃**: 좌측 텍스트 + 우측 이미지 (2열 그리드)  
**콘텐츠**:
- 제목: "WELCOME TO OUR COMMUNITY"
- 설명문: 국제 학생 환영 메시지
- 이미지: community.jpg

**반응형**: 
- 데스크탑: 2열 (gap 60px)
- 태블릿/모바일: 1열 (gap 40px)

### ActivitySection
**역할**: 교회 활동 안내  
**레이아웃**: 좌측 이미지 + 우측 텍스트 (역순 2열)  
**콘텐츠**:
- 제목: "WHAT WE DO"
- 활동 목록:
  - Worship & Community
  - Cooking Fellowship
  - Care & Support
  - Life Counseling
- 이미지: worship.jpg

**반응형**: 
- 데스크탑: 2열
- 태블릿/모바일: 1열

### InfoSection
**역할**: 예배 정보 제공  
**레이아웃**: 3열 카드 + 연락처 섹션  
**콘텐츠**:
- ADDRESS: 130, Gyeonginyet-ro, Sosa-gu, Bucheon-si, Gyeonggi-do
- LOCATION: Vision Hall, 1st Floor
- TIME: Every Sunday 11:30 a.m.
- CONTACT: Pastor John 010-5197-5505

**반응형**: 
- 데스크탑: 3열 카드
- 태블릿: 1열
- 모바일: 1열 (더 작은 패딩)

## 🎨 스타일 시스템

### 색상 팔레트
```css
/* 메인 그라데이션 */
#e8d5c4 - 크림색
#d9c8b8 - 중간 톤
#cbbaa8 - 따뜻한 베이지

/* 텍스트 색상 */
#2c2416 - 짙은 갈색 (본문)
#8b6f47 - 세피아 톤 (악센트)
#555    - 그레이 (보조)
```

### 타이포그래피
```css
/* 제목 */
Hero Title: 56px (bold)
Section Header: 36px (bold)
Small Title: 20px

/* 본문 */
Normal: 15-16px
Small: 14px
Tiny: 13px

/* 폰트 */
Font-family: System fonts (Apple, Segoe UI, Roboto, ...)
```

### 반응형 미디어쿼리
```css
/* 데스크탑 */
> 768px : 풀 레이아웃

/* 태블릿 */
480px ~ 768px : 중간 크기 조정

/* 모바일 */
< 480px : 1열 레이아웃, 작은 글씨
```

## 🔧 개발 가이드

### 새 컴포넌트 추가
1. `src/components/` 폴더에 `NewComponent.jsx` 생성
2. `src/styles/` 폴더에 `NewComponent.css` 생성
3. `App.jsx`에서 import 및 렌더링

### 이미지 추가
1. `public/images/` 폴더에 파일 배치
2. 컴포넌트에서 `/images/filename.jpg`로 참조

### 색상 변경
- 각 CSS 파일에서 hex 코드 직접 수정
- 또는 `App.css`에서 CSS 변수로 정의 가능

### 콘텐츠 수정
- 각 컴포넌트의 JSX에서 직접 수정
- 향후 외부 콘텐츠 소스 연동 가능

## 📱 반응형 체크리스트

- [ ] 데스크탑 (1920px+)
- [ ] 태블릿 (768px ~ 1200px)
- [ ] 모바일 (< 480px)
- [ ] 이미지 로딩 확인
- [ ] 텍스트 가독성 확인

## 🚀 배포 방법

### Netlify
```bash
# 빌드
npm run build

# dist/ 폴더를 Netlify에 드래그앤드롭
# 또는 CLI 사용
npm install -g netlify-cli
netlify deploy --prod --dir=dist
```

### Vercel
```bash
npm install -g vercel
vercel
```

### GitHub Pages
1. 저장소 Settings > Pages 설정
2. GitHub Actions로 배포 자동화

## 📊 성능 최적화

### 이미지 최적화
- JPG 포맷 유지
- 로컬 최적화 도구 (ImageOptim, TinyPNG)
- 추천 최대 크기: 각 500KB 이하

### 빌드 최적화
```bash
# 빌드 크기 확인
npm run build

# dist/stats.html에서 분석 가능
```

## 🐛 트러블슈팅

### 포트 3000 이미 사용 중
```bash
# 다른 포트 사용
npx vite --port 3001
```

### 이미지가 안 보임
- 경로 확인: `/images/filename.jpg`
- public 폴더에 파일 있는지 확인
- 브라우저 캐시 비우기

### CSS가 적용 안 됨
- 파일명 및 경로 확인
- 브라우저 DevTools에서 소스맵 확인
- 개발 서버 재시작

## 📚 참고자료

- [React 공식 문서](https://react.dev)
- [Vite 공식 문서](https://vitejs.dev)
- [MDN CSS 가이드](https://developer.mozilla.org/en-US/docs/Web/CSS)

---

**최종 수정**: 2026-05-11  
**상태**: Phase 3 완료, 배포 준비 가능  
**문의**: Pastor John (010-5197-5505)
