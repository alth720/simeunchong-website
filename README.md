# 심은총 작가 웹사이트

심은총 작가의 소개, 작품·프로젝트, 연락처를 담은 반응형 웹사이트입니다. 한국어와 영어가 같은 구조로 4페이지씩 있습니다.
대표 주소는 **https://simeunchong.com** (www 주소는 대표 주소로 이동)입니다.

- 기술: Astro 7 (정적 사이트) · Vercel 배포 · Vercel Web Analytics
- 진행 순서: 디자인 → 환경 설정 → 개발 → 검증 → 배포
- 변경 반영 방식: Claude가 작업 브랜치에 올리고 결과를 보여주면, 사용자가 확인한 뒤 직접 main에 합침 (2026-12-12부터)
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
- **결과**: 처음엔 한글 93개 조각(186개 파일)으로 나눴으나, 페이지를 옮길 때마다 기본 명조 → 마루부리로 바뀌는 깜빡임이 있었습니다(2026-12-12 사용자 제보). 그래서 아래 3가지를 했습니다.
  1. **1년 캐시**: `vercel.json`에서 `/fonts/(.*)`에 `Cache-Control: public, max-age=31536000, immutable`. 파일 이름에 내용 해시를 붙여(`maruburi-400.1f5d0762.woff2`) 글꼴이 바뀌면 이름도 바뀝니다.
  2. **서브셋**: 정적 사이트라 쓰는 글자가 정해져 있어, 사이트에 나오는 글자(393자)만 남긴 파일 2개로 줄였습니다. 보통 37KB, 굵게 39KB (조각 방식은 페이지당 14~22개 요청, 60~244KB).
  3. **미리 부르기**: 그 2개만 `<link rel="preload" as="font" type="font/woff2" crossorigin>`.
  - 결과: 두 번째 페이지부터 글꼴 재확인 요청 0개(캐시에서 바로), 글꼴이 첫 화면 그리기 전에 준비됨 → 깜빡임 없음. 검증 기록 참고.
  - 주의: 마루부리에는 한자 '寵兒'가 없어 이 두 글자는 기기의 기본 명조로 보입니다.
- **글을 고칠 때**: `npm run fonts`를 실행하면 새 글자까지 담아 글꼴 파일을 다시 만듭니다. `npm run build` 끝에 빠진 글자가 있으면 알려줍니다(`scripts/check-font-chars.mjs`).
- **근거**: [네이버 마루부리](https://hangeul.naver.com/font), SIL Open Font License 1.1. 원본은 npm 패키지 `@kfonts/maruburi`, 서브셋 생성은 `scripts/subset-fonts.py`. [web.dev: 웹 글꼴 최적화](https://web.dev/articles/font-best-practices), [MDN: preload](https://developer.mozilla.org/docs/Web/HTML/Attributes/rel/preload).

### 화면 구조
- **무엇을 (2026-12-12 변경)**: 메뉴를 Home · About · Writing · Contact 4개로 줄였습니다. Projects 내용은 Writing으로, Channels의 인스타그램·블로그는 Contact로 옮겼습니다. 영어판도 같은 4페이지(`/en`, `/en/about`, `/en/writing`, `/en/contact`)와 같은 순서입니다.
- **왜**: 사용자 요청. 작가가 한 일을 한곳에서 보고, 연락 수단도 한곳에 모으기 위해.
- **결과**:
  - 옛 주소 `/projects` → `/writing`, `/channels` → `/contact`로 308 영구 이동 (`vercel.json`). 이미 공유된 링크와 검색 결과가 끊기지 않습니다.
  - 상단 `🌐 English` / `🌐 한국어`는 메뉴 밖에 늘 보이고, 보던 페이지의 다른 언어판으로 갑니다(`/writing` ↔ `/en/writing`). 주소 변환은 `src/data/site.ts`의 `localePath`.
  - 두 언어의 화면은 `src/components/views/*View.astro` 하나에 한국어·영어 문구를 짝지어 두어 구조가 어긋나지 않습니다.

| 화면 | 모바일 390px | PC 1280px |
| --- | --- | --- |
| 홈 | 가운데에 작가의 문장과 '작가 소개 보러 가기 →' 버튼만 | 같음 (사진·이름·한 줄 소개는 넣지 않음, 사용자 결정) |
| Writing | 최신순 카드 한 목록, 카드 왼쪽 연혁 선, 날짜는 카드 첫 줄 왼쪽, 이미지 84×112, 작품 소개는 카드 폭 전체 | 왼쪽 여백에 날짜 열과 연혁 선, 오른쪽 카드, 이미지 120×160, 작품 소개는 글 칸 안, 폭 860px |
| Contact | 글 → 세 줄 목록 → 편지 그림 | 왼쪽 글과 연락처 세 줄(380px), 오른쪽 편지 그림 |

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

### 사용자 결정 사항 (2026-12-12)
| 항목 | 결정 |
| --- | --- |
| 메뉴 | Home · About · Writing · Contact. Projects·Channels 페이지 삭제 |
| 언어 전환 | `🌐 English` / `🌐 한국어`, 메뉴 밖 헤더에 늘 표시, 같은 페이지의 다른 언어판으로 이동. 모든 페이지 영어판 |
| 홈 버튼 | '작가 소개 보러 가기' → About. 흰 바탕 + 모브 테두리(#7E5A7A)로 누르는 버튼처럼 |
| 홈 화면 | 문장과 버튼만 (사진·이름·한 줄 소개를 더했던 안은 되돌림) |
| 홈 하단 | 홈 화면에서만 하단 바탕을 위 메뉴와 같은 아이보리 #FCFAF8로, 위쪽에 퍼플시슬 #D2B9D3 선으로 구분. 다른 페이지는 보랏빛 회색 그대로 |
| 〈엉터리 일기예보〉 | 사용자가 보낸 표지 사용, 링크 short.millie.co.kr/pu9vfs8 확인 |
| Writing | 종류 구분 없이 최신순 한 목록(연하장 프로젝트 → 〈엉터리 일기예보〉 → 《잘 왔수다》 → 이메일 편지 서비스). 구분은 상태(● 연재 중)와 제목 괄호로. 누르는 것은 모두 오른쪽, '작품 소개 더 보기'는 '밀리로드에서 읽기' 바로 위. 회차 목록·보라 알약 버튼 삭제. 날짜·〈엉터리 일기예보〉 소개는 사용자가 보낸 참고 화면 기준 |
| Contact | '전자우편 이메일:' 글자와 '복사' 버튼 삭제. 이메일·블로그·인스타그램을 더 크고 진한 색 아이콘과 함께. 이메일은 mailto, 나머지는 새 창 |
| 이메일 | 자바스크립트 없이도 주소가 글자로 보이고 바로 메일 앱이 열리게 (이전의 수집 방지 방식 해제) |
| 하단 | ① 이름(살짝 크고 굵게) ② 출판사 총아(寵兒) 대표 ③ © 2026 심은총. All rights reserved. ④ GitHub 아이콘 + Made by alth720. 색은 그대로 |
| 공유 카드 | 왼쪽 이름, 오른쪽 작가 사진, 사이트 색. 제목 '심은총 Sim Eunchong', 설명 '화려한 글보다 닿는 글을 쓰고 싶어요.' |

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
  data/site.ts          사이트 이름, 메뉴, 링크, 이메일, 한/영 짧은 문구, 언어별 주소 변환
  data/works.ts         Writing 목록 (새 작품은 맨 위에 추가)
  data/font-files.json  미리 부를 글꼴 파일 이름 (자동 생성)
  layouts/Base.astro    공통 틀: SEO·Open Graph·hreflang·글꼴 미리 부르기, 상단 메뉴·언어 전환, 하단, 방문 통계
  components/views/     화면별 내용 (Home·About·Writing·Contact). 한국어·영어 문구를 한 파일에 짝지어 둠
  pages/                한국어 페이지(index, about, writing, contact, 404), pages/en/ 영어 페이지
  assets/               원본 사진 (빌드 때 WebP로 자동 변환)
  styles/global.css     색·글꼴·버튼·2단 레이아웃
  styles/fonts.css      마루부리 서브셋 글꼴 목록 (자동 생성)
public/fonts/           마루부리 서브셋 woff2 2개 (이름에 내용 해시)
public/                 파비콘, 공유 카드(og-card.jpg), robots.txt
scripts/                글꼴 서브셋 생성·검사, 편지지·공유 카드·파비콘 생성
```

### 이미지 최적화
- **무엇을**: 모든 사진을 Astro `<Image>`로 화면 크기별 WebP로 변환합니다. 첫 화면에서 가장 큰 요소(LCP)가 되는 이미지(홈·About 사진, Contact 편지, Writing 첫 카드)는 `loading="lazy"`를 빼고 `fetchpriority="high"`를 붙였습니다(2026-12-12). Writing 카드 이미지는 작아서(84~120px) 모두 바로 불러옵니다.
- **왜**: 원본은 최대 2.4MB(연하장 PNG). 휴대폰에서 첫 화면을 빠르게 띄우기 위해.
- **결과**: 연하장 2,360KB → 36~192KB, 프로필 653KB → 55~220KB, 표지 138KB → 11~38KB. 첫 화면 전송량 약 330~560KB(목표 600KB 이하).
- **근거**: [Astro 이미지 문서](https://docs.astro.build/en/guides/images/), `npm run build` 출력.

### 직접 만든 이미지
- **무엇을**: Contact 편지지(연한 라벤더, '함께 나누고 싶은 이야기를 기다립니다.'), 공유 카드 `og-card.jpg`(1200×630, 왼쪽 이름·오른쪽 작가 사진, 2026-12-12), 파비콘('은' 한 글자, 로고 아님).
- **왜**: 편지지는 사용자 요청. 공유 이미지는 카카오톡·인스타그램 링크 미리보기용. 파비콘은 브라우저 탭 아이콘.
- **결과**: `scripts/generate-images.py`로 생성 (마루부리 글꼴 사용). 다시 만들려면 `npm install` 후 `python3 scripts/generate-images.py <출력 폴더>`.

### SEO · Open Graph
- **무엇을**: 페이지별 제목·설명, canonical 주소, Open Graph·트위터 카드, sitemap.xml, robots.txt, 작가 구조화 데이터(schema.org Person), 한/영 hreflang.
- **왜**: 검색과 메신저 공유에서 작가 이름과 문장이 제대로 보이도록.
- **결과**: `dist/sitemap-0.xml`에 8개 페이지(한 4 + 영 4, 404 제외). 각 주소에 다른 언어판이 `xhtml:link hreflang`으로 연결되고, 페이지 `<head>`에도 ko·en·x-default를 표시합니다. 홈 제목은 '심은총 Sim Eunchong', 기본 설명은 '화려한 글보다 닿는 글을 쓰고 싶어요.'
- **근거**: [Open Graph 프로토콜](https://ogp.me/). 공유 이미지는 메신저·SNS에서 널리 쓰는 1200×630(1.91:1) 크기.

### 접근성
- **무엇을**: 본문 바로가기 링크, 키보드 포커스 표시, 모든 이미지 대체 텍스트, 새 창 링크에 '(새 창)' 안내, 모바일 메뉴 `aria-expanded`·Esc 닫기, 터치 영역 40~48px, 움직임 줄이기 설정 존중. **자바스크립트가 꺼지거나 불러오기에 실패해도** 모바일 메뉴가 펼쳐진 채로 보이고(자바스크립트가 켜졌을 때만 ☰로 접음), '작품 소개 더 보기'는 HTML 기본 기능(`<details>`)이라 자바스크립트 없이 작동합니다(2026-12-12).
- **왜**: 프로젝트 지침(웹 접근성 관리), [WCAG 2.2](https://www.w3.org/TR/WCAG22/).

### 이메일
- **무엇을 (2026-12-12 변경)**: 이메일 주소를 HTML에 그대로 쓰고 `mailto:` 링크로 둡니다.
- **왜**: 이전 방식(주소를 나눠 두고 자바스크립트로 합침)은 자바스크립트가 돌기 전에는 `href="#"`라 눌러도 아무 일이 없었습니다. 사용자 결정으로 수집 방지보다 '언제나 읽히고 눌리는 것'을 택했습니다.
- **결과**: 자바스크립트를 끈 390px 화면에서도 Contact에 주소가 보이고 `mailto:ghdaltbt12@gmail.com`으로 열립니다.

---

## 4. 검증 기록

| 날짜 | 항목 | 방법 | 결과 |
| --- | --- | --- | --- |
| 2026-12-12 | 빌드 | `npm run build` | 9페이지(한 4·영 4·404) 생성, 오류 0, 글꼴 검사 통과 |
| 2026-12-12 | 자바스크립트 끔 | Chrome 390px, JS 끔, 한·영 홈에서 메뉴 4개씩 눌러 이동 | 8개 모두 보이고 이동 성공, ☰ 숨김, Contact 이메일 글자·`mailto:` 확인 |
| 2026-12-12 | 글꼴 캐시 | Vercel 설정을 흉내 낸 로컬 서버, 홈 → About → Writing 이동하며 글꼴 요청 기록 | 이전: 두 번째 페이지 글꼴 20~22개 중 13~16개 재확인(304). 이후: 2개 모두 캐시에서, 재확인 0개 |
| 2026-12-12 | 글꼴 깜빡임 | 느린 4G 흉내(지연 150ms, 1.6Mbps), 글꼴 준비 시각 vs 첫 화면 그리기(FCP) | 이전: 세 페이지 모두 FCP 뒤에 글꼴 도착(깜빡임). 이후: 두 번째 페이지부터 FCP 전에 준비(About 171ms < 200ms, Writing 164ms < 384ms) → 깜빡임 없음. 첫 방문 홈은 여전히 약 0.25초 늦음 |
| 2026-12-12 | LCP (Lighthouse 13.8, 모바일, 3회 평균) | 같은 로컬 서버·같은 조건으로 바꾸기 전/후 | Writing 2,884ms → 1,052ms, Contact 2,403ms → 1,127ms. 성능 점수 95~98 → 100. (Writing은 화면 구조도 바뀌어 LCP 요소가 표지 → 첫 화면 글로 바뀜) |
| 2026-12-12 | 반응형 | 390px·1280px 9페이지 전체 캡처 | 가로 넘침 0 |
| 2026-12-12 | 옛 주소 | `/projects`, `/channels` 요청 | 308 → `/writing`, `/contact` |
| 2026-12-12 | 접근성 기본 | 9페이지 alt 누락, h1 개수, 새 창 링크 noopener, ☰ 열기·Esc 닫기 | alt 누락 0, 페이지당 h1 1개, 모두 정상 |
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
| 2026-12-12 | `src/components/views/HomeView.astro`, `src/layouts/Base.astro`, `src/data/works.ts`, `src/assets/book-forecast.jpg`, `src/styles/fonts.css`, `public/fonts/*`, `README.md` | `npm run fonts`, 390/1280px 9페이지 캡처 | 홈은 문장·버튼만, 홈 하단 아이보리+퍼플시슬 선, 〈엉터리 일기예보〉 표지 적용, 가로 넘침 0 |
| 2026-12-12 | `src/data/site.ts`, `src/data/works.ts`, `src/layouts/Base.astro`, `src/components/views/*`, `src/pages/**`, `vercel.json`, `astro.config.mjs`, `package.json`, `scripts/subset-fonts.py`, `scripts/check-font-chars.mjs`, `scripts/generate-images.py`, `public/fonts/*`, `public/og-card.jpg` (삭제: projects·channels 페이지, Email.astro, 글꼴 조각 186개, og.png) | `python3 scripts/subset-fonts.py`, `python3 scripts/generate-images.py`, `npm run build`, Lighthouse 3회×2페이지×전후, JS 끔 검사, 글꼴 캐시·깜빡임 측정, 390/1280px 캡처 | 위 검증 기록 2026-12-12 |
| 2026-12-10 | `src/layouts/Base.astro`, `README.md` | 실제 주소 점검(브라우저 fetch), `npm run build` | canonical·og:url의 `.html` 제거, 홈 메뉴 현재 표시 수정, 배포 섹션 작성 |
| 2026-12-10 | `src/pages/channels.astro`, `README.md` | `npm run build`, Channels PC·모바일 캡처 | 색 카드 제거(배경 그라데이션 없앰), 가로 넘침 없음 |
| 2026-12-10 | `src/styles/global.css`, `src/styles/fonts.css`, `public/fonts/maruburi/*`, `src/pages/*.astro`, `src/layouts/Base.astro`, `scripts/build-maruburi.py`, `scripts/generate-images.py`, 이미지 4종, `package.json` | `npm i -D @kfonts/maruburi`, `npm uninstall @fontsource/gowun-*`, `python3 scripts/build-maruburi.py`, `python3 scripts/generate-images.py`, `npm run build`, 8페이지 PC·모바일 캡처 | 가로 넘침 0, 첫 화면 270~560KB |
| 2026-12-10 | `src/pages/channels.astro`, `src/pages/contact.astro`, `README.md` | `npm run build`, 두 화면 PC·모바일 캡처 | 따옴표·굵기 반영, 가로 넘침 없음 |
| 2026-12-10 | `src/pages/index.astro`, `README.md` | `npm run build`, 홈 PC·모바일 캡처, 버튼 크기 측정 | 전체 그라데이션 적용, 버튼 40px·연로즈 확인 |
| 2026-12-10 | `src/pages/index.astro`, `src/layouts/Base.astro`, `README.md` | `npm run build`, 홈 PC·모바일 캡처, 버튼 크기 측정 | 홈 두 안(A 전체 그라데이션, B 카드) 캡처 비교 후 B 적용 |
| 2026-12-09 | 프로젝트 전체 초기 구성 (위 폴더 구조) | `npm install`, `node scripts/build-fonts-css.mjs`, `npm run build` | 위 검증 기록 |
