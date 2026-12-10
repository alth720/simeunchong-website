# 심은총 작가 웹사이트

심은총 작가의 소개, 출판물·글, 프로젝트, 채널, 연락처를 담은 반응형 웹사이트입니다.
대표 주소는 **https://simeunchong.com** (www 주소는 대표 주소로 이동)입니다.

- 기술: Astro 7 (정적 사이트) · Vercel 배포 · Vercel Web Analytics
- 진행 순서: 디자인 → 환경 설정 → 개발 → 검증 → 배포
- 변경 반영 방식: 사용자가 확인·허용한 변경만 Claude가 main에 바로 올림
- 모든 문구는 작가가 제공한 자료(작가 소개, 작품 소개, 요청 메시지)를 그대로 사용했습니다.

---

## 1. 디자인

### 색상 (2026-12-10 변경)
- **무엇을**: 처음 고른 라벤더·로즈 팔레트를 톤다운한 모브 계열로 바꿨습니다. 사용자가 제시한 3색 중 보라빛흰색 #DFD3E3(면·호버), 퍼플시슬 #D2B9D3(버튼·강조선), 라벤더피노키오 #EBDDE2(홈 버튼)를 모두 쓰되 역할을 나눴고, 선 #E6DDE7, 옅은 면 #F5EFF2, 링크·작은 제목 #7E5A7A, 하단 보랏빛 회색 #ECE8EC를 더했습니다. 바탕 아이보리 #FCFAF8와 글자 차콜 #3F3842는 유지했습니다.
- **왜**: 사용자 요청 "톤다운돼서 차분하되 칙칙하지 않게". 세 색은 명도가 비슷해 한 화면에서 섞여도 튀지 않고, 아이보리 바탕이 따뜻함을 지켜 칙칙해지지 않습니다. 이전 링크색(장미색)은 새 팔레트와 어긋나 같은 계열의 짙은 모브로 바꿨습니다.
- **결과**: 본문 10.9:1, 링크 5.6:1(바탕)·4.8:1(하단), 버튼 글자 6.3:1(퍼플시슬)·8.6:1(라벤더피노키오), 보조 글자 5.8:1(하단).
- **근거**: [WCAG 2.2 대비 기준 1.4.3](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)(본문 4.5:1 이상). 이전 팔레트(라벤더 #E6E6FA, 핑크데이지 #E799A3 등)는 git 기록에 남아 있습니다.

### 글꼴 (2026-12-10 변경)
- **무엇을**: 사이트 전체(제목·본문·메뉴)와 직접 만든 이미지(편지지, 공유 이미지, 파비콘)를 모두 마루부리로 바꿨습니다. 굵기는 Regular(400)와 Bold(700) 두 가지.
- **왜**: 사용자 요청. 처음 설계안에서도 비교했던 후보로, 화면에서 선명하고 부드러운 현대 명조입니다.
- **결과**: 원본은 굵기 하나에 약 820KB라, 한글을 93개 조각으로 나눈 woff2(`public/fonts/maruburi/`, 186개 파일)로 만들어 화면에 쓰인 글자 조각만 내려받게 했습니다. 첫 화면 전송량 약 270~560KB.
- **근거**: [네이버 마루부리](https://hangeul.naver.com/font), SIL Open Font License 1.1. 원본 파일은 npm 패키지 `@kfonts/maruburi`, 조각 생성은 `scripts/build-maruburi.py`(조각 경계 `scripts/unicode-ranges.json`).

### 화면 구조
- **무엇을**: 메뉴마다 페이지를 나눴습니다: `/`, `/about`, `/writing`, `/projects`, `/channels`, `/contact`, 영문 `/en`, 그리고 404.
- **왜**: 사용자 결정(2026-12-09). 페이지마다 검색 결과와 공유 미리보기를 따로 가질 수 있습니다.
- **결과**: PC는 좌우 2단(사진·글), 모바일(48rem 미만)은 위아래로 쌓입니다. 모바일 메뉴는 ≡ 버튼 안에 들어갑니다.

### 사용자 결정 사항 (2026-12-09)
| 항목 | 결정 |
| --- | --- |
| 홈 문장 | 특정 부분 강조 없이, 구절 단위 줄바꿈과 크기로 전체가 잘 보이게 |
| 프로젝트 설명 | 이메일 편지 '각자에게 필요한 고유한 글로 찾아갑니다', 연하장 '사연을 들려주시면 위로와 답장을 보내요.', 연도 모두 2026, 그 외 정보 없음 |
| 도서 부제 | '제주도에 존재를 찾으러 온 이들에게 건네는 작은 언어'를 《잘 왔수다》 제목 아래 부제로 |
| 작가 소개 | 맞춤법을 고치지 않고 원문 그대로 |
| 프로필 사진 | 풍경을 살려 원본 비율 그대로 |
| SNS 주소 | 인스타그램 추적 꼬리표(?lqvp=…) 제거, 블로그는 blog.naver.com 주소 사용 |
| 홈 바탕 (12-10 수정) | 화면 전체에 아주 연한 라벤더(#F3F3FC)→블러시(#FDF6F6) 그라데이션. 카드 안과 비교 후 사용자가 선택 |
| 홈 문장 (12-10 수정) | 따옴표(“ ”) 추가, 글자 크기 축소(PC 1.65rem·모바일 1.05rem), 굵게·더 진한 색(#2B262E, 대비 13.4:1) |
| 홈 버튼 (12-10 수정) | 색을 핑크데이지 → 연로즈 #FBCFCD로 연하게 (차콜 글자 대비 8.0:1). 모바일 크기 높이 56→40px, 글자 13.6px |
| Writing 도서 (12-10 수정) | 표지·소개를 감싸던 색 카드를 없애고 바탕에 그대로 놓음 |
| About 소개글 (12-10 교체) | 새 작가 소개(원문 그대로)로 교체. 첫 문장 '화려한 글보다 닿는 글을 쓰고 싶어요.'를 본문보다 살짝 크게(1.2rem)·굵게·모브색으로. 영문 페이지도 새 소개글 번역 초안으로 교체 |
| Channels·Contact 문구 (12-10 수정) | Channels 문장에 따옴표(“ ”) 추가, 두 화면 대표 문장을 굵고 진한 색(#2B262E)으로 |
| 하단 색 (12-10 수정) | 라벤더 → 연한 모브 회색 #EFEDF0 → (톤다운 팔레트에 맞춰) 보랏빛 회색 #ECE8EC |
| 추가 요소 | 영문 소개, 파비콘, 공유 이미지, 404, 저작권 표기, 이메일 수집 방지, 이메일 복사 버튼, 접근성 장치 모두 추가 |

---

## 2. 환경 설정

- **무엇을**: Windows PC의 `C:\simeunchong-website` 폴더 (Git 2.49.0, Node.js v24.20.0), GitHub 비공개 저장소 `simeunchong-website`, 기본 브랜치 `main`.
- **왜**: 승인된 변경만 main에 바로 반영하는 프로젝트 규칙. 비공개여도 Vercel 무료 요금제에서 배포할 수 있습니다.
- **결과**: 단계별 안내서 [환경 설정 안내서 (Windows)](https://claude.ai/artifact/2RCkurMtzwpHU2trvp4vwM)
- **근거**: Astro 7.4는 Node.js 22.23.4 이상 필요 (`npm view astro engines`, 2026-12-09 확인).

### 내 컴퓨터에서 실행하기
```powershell
npm install        # 처음 한 번, 필요한 도구 내려받기
npm run dev        # 미리보기 http://localhost:4321
npm run build      # 배포용 파일을 dist/에 생성
npm run preview    # 만든 배포용 파일을 미리보기
```

---

## 3. 개발

### 폴더 구조
```
src/
  data/site.ts          사이트 이름, 메뉴, 모든 외부 링크 (링크는 이 파일만 고치면 됨)
  layouts/Base.astro    공통 틀: SEO·Open Graph·파비콘, 상단 메뉴, 하단, 방문 통계
  components/Email.astro  이메일 링크 (스팸 수집 방지 + 복사 버튼)
  pages/                메뉴별 페이지 (index, about, writing, projects, channels, contact, en/index, 404)
  assets/               원본 사진 (빌드 때 WebP로 자동 변환)
  styles/global.css     색·글꼴·버튼·2단 레이아웃
  styles/fonts.css      마루부리 조각 목록 (scripts/build-maruburi.py로 생성)
public/fonts/maruburi/  마루부리 조각 woff2
public/                 파비콘, 공유 이미지(og.png), robots.txt
scripts/                편지지·공유 이미지·파비콘 생성, 글꼴 CSS 생성 스크립트
```

### 이미지 최적화
- **무엇을**: 모든 사진을 Astro `<Image>`로 화면 크기별 WebP(3가지 너비)로 변환하고, 화면 아래쪽 이미지는 지연 로딩합니다.
- **왜**: 원본은 최대 2.4MB(연하장 PNG). 휴대폰에서 첫 화면을 빠르게 띄우기 위해.
- **결과**: 연하장 2,360KB → 36~192KB, 프로필 653KB → 55~220KB, 표지 138KB → 11~38KB. 첫 화면 전송량 약 330~560KB(목표 600KB 이하).
- **근거**: [Astro 이미지 문서](https://docs.astro.build/en/guides/images/), `npm run build` 출력.

### 직접 만든 이미지
- **무엇을**: Contact 편지지(연한 라벤더, '함께 나누고 싶은 이야기를 기다립니다.'), 공유 미리보기 이미지(1200×630), 파비콘('은' 한 글자, 로고 아님).
- **왜**: 편지지는 사용자 요청. 공유 이미지는 카카오톡·인스타그램 링크 미리보기용. 파비콘은 브라우저 탭 아이콘.
- **결과**: `scripts/generate-images.py`로 생성 (마루부리 글꼴 사용). 다시 만들려면 `npm install` 후 `python3 scripts/generate-images.py <출력 폴더>`.

### SEO · Open Graph
- **무엇을**: 페이지별 제목·설명, canonical 주소, Open Graph·트위터 카드, sitemap.xml, robots.txt, 작가 구조화 데이터(schema.org Person), 한/영 hreflang.
- **왜**: 검색과 메신저 공유에서 작가 이름과 문장이 제대로 보이도록.
- **결과**: `dist/sitemap-0.xml`에 7개 페이지(404 제외).
- **근거**: [Open Graph 프로토콜](https://ogp.me/). 공유 이미지는 메신저·SNS에서 널리 쓰는 1200×630(1.91:1) 크기.

### 접근성
- **무엇을**: 본문 바로가기 링크, 키보드 포커스 표시, 모든 이미지 대체 텍스트, 새 창 링크에 '(새 창)' 안내, 모바일 메뉴 `aria-expanded`·Esc 닫기, 터치 영역 48px 이상, 움직임 줄이기 설정 존중.
- **왜**: 프로젝트 지침(웹 접근성 관리), [WCAG 2.2](https://www.w3.org/TR/WCAG22/).

### 이메일 수집 방지
- **무엇을**: HTML에 이메일 주소를 그대로 쓰지 않고, 화면에서만 합쳐 보여줍니다.
- **결과**: `dist/` 전체에서 `ghdaltbt12@gmail` 문자열 0건. 방문자에게는 똑같이 보이고 눌러집니다.

---

## 4. 검증 기록

| 날짜 | 항목 | 방법 | 결과 |
| --- | --- | --- | --- |
| 2026-12-10 | `src/layouts/Base.astro`, `README.md` | 실제 주소 점검(브라우저 fetch), `npm run build` | canonical·og:url의 `.html` 제거, 홈 메뉴 현재 표시 수정, 배포 섹션 작성 |
| 2026-12-09 | 빌드 | `npm run build` | 8페이지 생성, 오류 0 |
| 2026-12-09 | 반응형 | Chrome 375px(휴대폰)·1440px(PC) 전체 화면 캡처 | 8페이지 모두 가로 넘침 없음 |
| 2026-12-09 | 첫 화면 용량 | 페이지별 전송량 측정 (CSS는 gzip 기준) | 홈 357KB, About 564KB, Writing 520KB, Projects 511KB, Channels 332KB, Contact 355KB, EN 370KB |
| 2026-12-09 | 링크 | 페이지별 링크 주소와 새 창 여부 자동 확인 | 밀리로드 4개·SNS 2개 모두 새 창, 주소 일치 |
| 2026-12-09 | 접근성 기본 | 이미지 alt 누락, h1 개수, 메뉴 버튼 동작 | alt 누락 0, 페이지당 h1 1개, 메뉴 열림·aria 정상 |

---

## 5. 배포

- **무엇을**: GitHub `main`을 Vercel 프로젝트에 연결해 push할 때마다 자동 배포되게 했습니다. 도메인 `simeunchong.com`은 Vercel에서 직접 구매했습니다. 대표 주소는 www 없는 `simeunchong.com`(Production)이고, `www.simeunchong.com`은 308 영구 리디렉션으로 대표 주소로 보냅니다. 방문 통계는 Vercel Web Analytics를 켜고 재배포했습니다.
- **왜**: 프로젝트 지침(대표 도메인 www 없음, www는 리디렉션, 통계는 Vercel Web Analytics). 주소를 하나로 모으면 검색엔진이 같은 페이지를 두 번 세지 않습니다. 308은 "영구 이동"이라 검색 점수가 대표 주소로 옮겨갑니다.
- **결과 (2026-12-10 실제 주소 점검)**:

| 항목 | 결과 |
| --- | --- |
| `https://www.simeunchong.com/about` 접속 | `https://simeunchong.com/about`으로 이동 ✅ |
| 7개 페이지 (`/`, `/about`, `/writing`, `/projects`, `/channels`, `/contact`, `/en`) | 모두 200 ✅ |
| 없는 주소 (`/nope`) | 404 페이지 ✅ |
| `/about.html` | 확장자 없는 주소로 리디렉션 (`cleanUrls`) ✅ |
| `robots.txt`, `sitemap-index.xml`, `sitemap-0.xml` | 200, 사이트맵에 7개 주소 ✅ |
| `og.png`, `favicon.ico`, `site.webmanifest` | 200 ✅ |
| Web Analytics 스크립트 | 200 (켜짐) ✅ |
| 글꼴 | 마루부리 적용 ✅ |
| canonical 주소 | 처음엔 `/about.html`처럼 `.html`이 붙어 있었음 → `src/layouts/Base.astro`에서 수정 후 재배포 |

- **근거**: [Vercel 도메인 리디렉션](https://vercel.com/docs/projects/domains/deploying-and-redirecting), [Vercel Web Analytics](https://vercel.com/docs/analytics), [Google canonical 안내](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls).

---

## 작업 기록

| 날짜 | 변경 파일 | 실행 명령어 | 검증 |
| --- | --- | --- | --- |
| 2026-12-10 | `src/pages/channels.astro`, `README.md` | `npm run build`, Channels PC·모바일 캡처 | 색 카드 제거(배경 그라데이션 없앰), 가로 넘침 없음 |
| 2026-12-10 | `src/styles/global.css`, `src/styles/fonts.css`, `public/fonts/maruburi/*`, `src/pages/*.astro`, `src/layouts/Base.astro`, `scripts/build-maruburi.py`, `scripts/generate-images.py`, 이미지 4종, `package.json` | `npm i -D @kfonts/maruburi`, `npm uninstall @fontsource/gowun-*`, `python3 scripts/build-maruburi.py`, `python3 scripts/generate-images.py`, `npm run build`, 8페이지 PC·모바일 캡처 | 가로 넘침 0, 첫 화면 270~560KB |
| 2026-12-10 | `src/pages/channels.astro`, `src/pages/contact.astro`, `README.md` | `npm run build`, 두 화면 PC·모바일 캡처 | 따옴표·굵기 반영, 가로 넘침 없음 |
| 2026-12-10 | `src/pages/index.astro`, `README.md` | `npm run build`, 홈 PC·모바일 캡처, 버튼 크기 측정 | 전체 그라데이션 적용, 버튼 40px·연로즈 확인 |
| 2026-12-10 | `src/pages/index.astro`, `src/layouts/Base.astro`, `README.md` | `npm run build`, 홈 PC·모바일 캡처, 버튼 크기 측정 | 홈 두 안(A 전체 그라데이션, B 카드) 캡처 비교 후 B 적용 |
| 2026-12-09 | 프로젝트 전체 초기 구성 (위 폴더 구조) | `npm install`, `node scripts/build-fonts-css.mjs`, `npm run build` | 위 검증 기록 |
