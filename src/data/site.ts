// 사이트 전체에서 쓰는 정보. 링크나 문구를 바꿀 때는 이 파일만 고치면 됩니다.
// 한국어(ko)와 영어(en)가 같은 구조를 갖도록 모든 문구를 한 곳에 짝지어 둡니다.

export type Lang = 'ko' | 'en';

export const SITE = {
  url: 'https://simeunchong.com',
  nameKo: '심은총',
  nameEn: 'Sim Eunchong',
  // 공유 카드(카카오톡 등)와 검색 결과에 쓰는 기본 설명 (사용자 지정, 2026-12-12)
  description: {
    ko: '화려한 글보다 닿는 글을 쓰고 싶어요.',
    en: 'I want to write words that reach people, not words that dazzle.',
  },
  // 푸터 한 줄 소개 (사용자 지정, 2026-12-12)
  tagline: {
    ko: '출판사 총아(寵兒) 대표',
    en: 'Head of Chonga (寵兒) Publishing',
  },
  githubUser: 'alth720',
};

// 메뉴 4개 (2026-12-12: Projects는 Writing으로, Channels는 Contact로 합침). 두 언어 순서 동일.
export const NAV = [
  { path: '/', label: { ko: 'Home', en: 'Home' } },
  { path: '/about', label: { ko: 'About', en: 'About' } },
  { path: '/writing', label: { ko: 'Writing', en: 'Writing' } },
  { path: '/contact', label: { ko: 'Contact', en: 'Contact' } },
] as const;

export const LINKS = {
  bookJalwatsuda: 'https://www.millie.co.kr/v4/millieRoad/43104',
  millieRoadWritings: 'https://short.millie.co.kr/pu9vfs8',
  // 공유 추적용 꼬리표(?lqvp=…)를 뺀 주소 (사용자 승인, 2026-12-09)
  instagram: 'https://www.instagram.com/silverbullxt',
  blog: 'https://blog.naver.com/ghdaltbt12',
  github: 'https://github.com/alth720',
};

// 이메일: 자바스크립트 없이도 글자로 보이고 바로 메일 앱이 열리도록 그대로 씁니다 (사용자 결정, 2026-12-12)
export const EMAIL = 'ghdaltbt12@gmail.com';

/** 같은 페이지의 다른 언어 주소. /writing ↔ /en/writing, / ↔ /en */
export function localePath(path: string, lang: Lang): string {
  const bare = path.replace(/^\/en(?=\/|$)/, '') || '/';
  if (lang === 'ko') return bare;
  return bare === '/' ? '/en' : `/en${bare}`;
}

/** 화면에 보이는 짧은 문구 */
export const UI = {
  skip: { ko: '본문 바로가기', en: 'Skip to content' },
  menuOpen: { ko: '메뉴 열기', en: 'Open menu' },
  menuClose: { ko: '메뉴 닫기', en: 'Close menu' },
  mainNav: { ko: '주 메뉴', en: 'Main menu' },
  newWindow: { ko: ' (새 창)', en: ' (opens in a new window)' },
  home: { ko: '홈으로', en: 'home' },
  switchLabel: { ko: '🌐 English', en: '🌐 한국어' },
  switchName: { ko: 'English', en: '한국어' },
  copyright: { ko: '심은총', en: 'Sim Eunchong' },
  madeBy: { ko: 'Made by', en: 'Made by' },
};
