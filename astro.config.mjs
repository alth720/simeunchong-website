// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// https://docs.astro.build/en/reference/configuration-reference/
export default defineConfig({
  // 대표 주소(www 없음). sitemap, canonical, Open Graph 절대 주소에 쓰입니다.
  site: 'https://simeunchong.com',
  trailingSlash: 'never',
  build: { format: 'file' }, // /about.html 형태로 생성 → /about 주소로 접근
  integrations: [
    sitemap({
      filter: (page) => !page.includes('/404'),
      // 한국어·영어 짝 페이지를 사이트맵에 함께 표시 (/about ↔ /en/about)
      i18n: { defaultLocale: 'ko', locales: { ko: 'ko-KR', en: 'en-US' } },
    }),
  ],
  image: {
    // 원본 사진은 저장소에만 두고, 화면에는 크기별 WebP로 변환된 파일만 보냅니다.
    layout: 'constrained',
    responsiveStyles: true,
  },
});
