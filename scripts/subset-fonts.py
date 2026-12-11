"""사이트에 실제로 나오는 글자만 남긴 마루부리 파일(굵기별 1개)을 만듭니다.

왜: 이 사이트는 정적 사이트라 화면에 나오는 글자가 정해져 있습니다.
    전체 글꼴(굵기당 약 820KB)이나 100여 개 조각 대신, 쓰는 글자만 담은 파일 2개면
    요청 수와 용량이 함께 줄고, 미리 부르기(preload)도 2개로 끝납니다.
    파일 이름에 내용 해시를 붙여서, 글꼴이 바뀌면 이름도 바뀝니다(1년 캐시와 함께 쓰기 위해).

언제 실행: 페이지 글(한국어·영어)을 고치거나 새 글을 추가했을 때.
    npm run fonts      (= astro build → 이 스크립트 → astro build)
    빌드 끝에 scripts/check-font-chars.mjs 가 빠진 글자가 있는지 알려줍니다.

필요: pip install fonttools brotli / 원본: node_modules/@kfonts/maruburi/src (네이버 마루부리, SIL OFL 1.1)
"""
import glob, hashlib, html, io, json, os, re
from fontTools import subset
from fontTools.ttLib import TTFont

SRC = 'node_modules/@kfonts/maruburi/src'
WEIGHTS = {400: 'MaruBuri-Regular.ttf', 700: 'MaruBuri-Bold.ttf'}
OUT_DIR = 'public/fonts'

# 1) 빌드된 페이지(dist)에서 화면에 보이는 글자 모으기
chars = set()
for f in glob.glob('dist/**/*.html', recursive=True):
    s = open(f, encoding='utf-8').read()
    s = re.sub(r'<(script|style)[^>]*>.*?</\1>', ' ', s, flags=re.S)
    # 화면에 보일 수 있는 속성 글자(이미지 대체 글자 등)도 포함
    attrs = ' '.join(re.findall(r'(?:alt|aria-label|title|placeholder)="([^"]*)"', s))
    text = re.sub(r'<[^>]+>', ' ', s)
    chars |= set(html.unescape(text + ' ' + attrs))
# CSS content 속성에 쓴 기호 (→, ↗ 등)
for f in glob.glob('src/**/*.astro', recursive=True) + glob.glob('src/**/*.css', recursive=True):
    for m in re.findall(r"content:\s*'([^']*)'", open(f, encoding='utf-8').read()):
        chars |= set(m)
# 영문 전체와 자주 쓰는 문장 부호는 늘 포함 (글을 조금 고쳐도 깨지지 않도록)
chars |= {chr(c) for c in range(0x20, 0x7F)}
chars |= set('‘’“”·…–—〈〉《》「」『』()~©●○→↗※')
chars = {c for c in chars if c.isprintable() and ord(c) >= 0x20}

os.makedirs(OUT_DIR, exist_ok=True)
for old in glob.glob(f'{OUT_DIR}/maruburi-*.woff2'):
    os.remove(old)

css = ['/* 자동 생성 파일: scripts/subset-fonts.py. 직접 고치지 마세요. */']
files, sizes = [], {}
for weight, fname in WEIGHTS.items():
    font = TTFont(os.path.join(SRC, fname))
    cmap = font.getBestCmap()
    cps = sorted(ord(c) for c in chars if ord(c) in cmap)
    opts = subset.Options(); opts.flavor = 'woff2'; opts.layout_features = ['kern', 'liga', 'calt', 'ccmp', 'locl', 'mark', 'mkmk']
    opts.name_IDs = [0, 1, 2, 3, 4, 5, 6]; opts.notdef_outline = True; opts.hinting = False
    s = subset.Subsetter(opts); s.populate(unicodes=cps); s.subset(font)
    buf = io.BytesIO(); font.flavor = 'woff2'; font.save(buf); data = buf.getvalue()
    h = hashlib.sha256(data).hexdigest()[:8]
    name = f'maruburi-{weight}.{h}.woff2'
    open(f'{OUT_DIR}/{name}', 'wb').write(data)
    url = f'/fonts/{name}'
    files.append(url); sizes[name] = len(data)
    css.append("@font-face{font-family:'MaruBuri';font-style:normal;font-display:swap;"
               f"font-weight:{weight};src:url({url}) format('woff2');}}")

open('src/styles/fonts.css', 'w', encoding='utf-8').write('\n'.join(css) + '\n')
json.dump({'files': files}, open('src/data/font-files.json', 'w'), indent=2)
open('scripts/font-chars.txt', 'w', encoding='utf-8').write(''.join(sorted(chars)))
missing = sorted(c for c in chars if ord(c) not in TTFont(os.path.join(SRC, WEIGHTS[400])).getBestCmap())
print('글자 수:', len(chars), '/ 글꼴에 없는 글자(이모지 등):', ''.join(missing))
for n, b in sizes.items():
    print(f'{n}: {b/1024:.1f} KB')
