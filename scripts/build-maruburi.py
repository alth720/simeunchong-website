"""마루부리 글꼴을 한글 조각(unicode-range) 단위로 나눈 woff2 파일과 fonts.css를 만듭니다.

왜: 마루부리 원본 woff2는 굵기 하나에 약 820KB라 그대로 쓰면 첫 화면이 무거워집니다.
    조각으로 나누면 브라우저가 화면에 실제로 쓰인 글자가 든 조각만 내려받습니다.
조각 경계: scripts/unicode-ranges.json (Google Fonts 한국어 분할 기준과 동일)
원본: node_modules/@kfonts/maruburi/src/*.ttf (네이버 마루부리, SIL OFL 1.1)

실행 (글꼴을 바꾸거나 굵기를 추가할 때만):
    pip install fonttools brotli
    python3 scripts/build-maruburi.py
"""
import json, os, re
from fontTools import subset
from fontTools.ttLib import TTFont

SRC = 'node_modules/@kfonts/maruburi/src'
OUT = 'public/fonts/maruburi'
WEIGHTS = {400: 'MaruBuri-Regular.ttf', 700: 'MaruBuri-Bold.ttf'}
ranges = json.load(open('scripts/unicode-ranges.json', encoding='utf-8'))
os.makedirs(OUT, exist_ok=True)

def parse(r):
    cps = []
    for part in r.split(','):
        part = part.strip().replace('U+', '').replace('u+', '')
        if '-' in part:
            a, b = part.split('-'); cps.extend(range(int(a, 16), int(b, 16) + 1))
        elif '?' in part:
            a = int(part.replace('?', '0'), 16); b = int(part.replace('?', 'f'), 16); cps.extend(range(a, b + 1))
        else:
            cps.append(int(part, 16))
    return cps

css = ['/* 자동 생성 파일: scripts/build-maruburi.py. 직접 고치지 마세요. */']
total = 0
for weight, fname in WEIGHTS.items():
    base = TTFont(os.path.join(SRC, fname))
    cmap = set(base.getBestCmap().keys())
    for r in ranges:
        cps = [c for c in parse(r['range']) if c in cmap]
        if not cps:
            continue
        opts = subset.Options(); opts.flavor = 'woff2'; opts.layout_features = ['*']
        opts.name_IDs = ['*']; opts.notdef_outline = True
        font = TTFont(os.path.join(SRC, fname))
        s = subset.Subsetter(opts); s.populate(unicodes=cps); s.subset(font)
        out = f'{OUT}/maruburi-{weight}-{r["id"]}.woff2'
        font.flavor = 'woff2'; font.save(out); total += os.path.getsize(out)
        css.append('@font-face{font-family:\'MaruBuri\';font-style:normal;font-display:swap;'
                   f'font-weight:{weight};src:url(/fonts/maruburi/maruburi-{weight}-{r["id"]}.woff2) format(\'woff2\');'
                   f'unicode-range:{r["range"]};}}')
open('src/styles/fonts.css', 'w', encoding='utf-8').write('\n'.join(css) + '\n')
print('files:', len(os.listdir(OUT)), 'total KB:', total // 1024)
