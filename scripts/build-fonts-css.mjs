// Fontsource CSS에서 필요한 부분만 골라 src/styles/fonts.css를 만듭니다.
// - woff2만 사용 (모든 최신 브라우저 지원, woff보다 작음)
// - 베트남어·라틴 확장 조각 제외 (사이트에 쓰이지 않음)
// 실행: node scripts/build-fonts-css.mjs  (글꼴 패키지를 업데이트했을 때만)
import { readFileSync, writeFileSync } from 'node:fs';

const sources = [
  ['gowun-batang', '400'],
  ['gowun-batang', '700'],
  ['gowun-dodum', '400'],
];
let out = '/* 자동 생성 파일: scripts/build-fonts-css.mjs. 직접 고치지 마세요. */\n';
for (const [pkg, weight] of sources) {
  const css = readFileSync(`node_modules/@fontsource/${pkg}/${weight}.css`, 'utf8');
  const blocks = css.split('/* ').slice(1);
  for (const b of blocks) {
    if (/vietnamese|latin-ext/.test(b.split('*/')[0])) continue;
    const face = b
      .slice(b.indexOf('@font-face'))
      .replace(/, url\([^)]*\.woff\) format\('woff'\)/, '')
      .replace(/url\(\.\/files\//, `url(../../node_modules/@fontsource/${pkg}/files/`);
    out += face.trim() + '\n';
  }
}
writeFileSync('src/styles/fonts.css', out);
console.log('src/styles/fonts.css', out.length, 'bytes');
