// 빌드 후 검사: 페이지에 나오는 글자 중 마루부리 서브셋 파일에 없는 글자가 있으면 알려줍니다.
// 있으면 `npm run fonts`로 글꼴 파일을 다시 만드세요. (없는 글자는 기본 명조로 보입니다)
import fs from 'node:fs';
import path from 'node:path';

const have = new Set(fs.readFileSync('scripts/font-chars.txt', 'utf8'));
const walk = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(d, e.name)) : e.name.endsWith('.html') ? [path.join(d, e.name)] : []));
const missing = new Set();
for (const f of walk('dist')) {
  const s = fs.readFileSync(f, 'utf8').replace(/<(script|style)[^>]*>[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ');
  for (const c of s) if (!have.has(c) && c.codePointAt(0) >= 0x20 && !/\s/.test(c) && !/\p{Extended_Pictographic}/u.test(c)) missing.add(c);
}
if (missing.size) {
  console.warn(`\n[글꼴 검사] 서브셋에 없는 글자 ${missing.size}개: ${[...missing].join('')}\n→ npm run fonts 로 글꼴 파일을 다시 만드세요.\n`);
} else {
  console.log('[글꼴 검사] 모든 글자가 마루부리 서브셋에 들어 있습니다.');
}
