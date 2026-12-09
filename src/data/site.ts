// 사이트 전체에서 쓰는 정보. 링크나 문구를 바꿀 때는 이 파일만 고치면 됩니다.

export const SITE = {
  url: 'https://simeunchong.com',
  nameKo: '심은총',
  nameEn: 'Sim Eunchong',
  description:
    '심은총 작가의 웹사이트입니다. 작가 소개, 도서 《잘 왔수다》와 밀리로드 연재 글, 프로젝트, 채널, 연락처를 담았습니다.',
};

export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/about', label: 'About' },
  { href: '/writing', label: 'Writing' },
  { href: '/projects', label: 'Projects' },
  { href: '/channels', label: 'Channels' },
  { href: '/contact', label: 'Contact' },
];

export const LINKS = {
  bookJalwatsuda: 'https://www.millie.co.kr/v4/millieRoad/43104',
  millieRoadWritings: 'https://short.millie.co.kr/pu9vfs8',
  ch1: 'https://www.millie.co.kr/v4/millieRoad/43184/204087',
  ch2: 'https://www.millie.co.kr/v4/millieRoad/43184/204304',
  // 공유 추적용 꼬리표(?lqvp=…)를 뺀 주소 (사용자 승인, 2026-12-09)
  instagram: 'https://www.instagram.com/silverbullxt',
  // PC에서도 자연스럽게 열리는 주소 (모바일에서는 네이버가 자동으로 모바일 화면으로 보냄)
  blog: 'https://blog.naver.com/ghdaltbt12',
};

// 이메일은 스팸 수집 로봇이 읽지 못하도록 나눠서 저장하고, 화면에서만 합칩니다.
export const EMAIL_PARTS = { user: 'ghdaltbt12', domain: 'gmail.com' };
