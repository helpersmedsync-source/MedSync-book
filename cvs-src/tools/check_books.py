"""Static checks for CVS books, before a browser ever opens them.

    python3 cvs-src/tools/check_books.py            # every book in cvs-src/src/books
    python3 cvs-src/tools/check_books.py phy-l1     # one book

Checks: page order (Part NN never goes back, section numbers N.M run in order),
every data-ix has a widget behind it, every JSON block parses and has the right
shape, quiz answers point at a real option, sort answers at a real group,
pages that are probably too long for their frame, and the meta/<id>.json file.
Exit code 1 if anything is an error; warnings do not fail.
"""
import json, pathlib, re, sys
HERE = pathlib.Path(__file__).resolve().parent.parent
REPO = HERE.parent
ENG = REPO / 'res-src' / 'src'
SRC = HERE / 'src'
IX = set()
for f in list(ENG.glob('widgets*.js')) + [ENG / n for n in ('chest3d.js', 'path3d.js', 'lung3d.js', 'flip.js')] + list(SRC.glob('widgets_*.js')):
    if f.exists(): IX |= set(re.findall(r'\bIX\.(\w+)\s*=', f.read_text()))
errs, warns = [], []
def E(b, m): errs.append(f'{b}: {m}')
def W(b, m): warns.append(f'{b}: {m}')
def text_of(html):
    t = re.sub(r'<script.*?</script>', '', html, flags=re.S); t = re.sub(r'<svg.*?</svg>', '', t, flags=re.S)
    t = re.sub(r'<[^>]+>', ' ', t); return re.sub(r'\s+', ' ', t).strip()
def check(b, f):
    s = f.read_text()
    if '</template' in s: E(b, 'contains </template')
    pages = re.findall(r'<section class="page"(.*?)>(.*?)</section>', s, re.S)
    if not pages: E(b, 'no pages'); return
    if len(pages) < 12: W(b, f'only {len(pages)} pages (RES books have 14-24)')
    lastpart, lastsec = 0, (0, 0)
    nix = nrv = 0
    for pi, (attrs, body) in enumerate(pages, 1):
        if 'data-t="' not in attrs: E(b, f'page {pi} has no data-t')
        m = re.search(r'data-p="Part (\d+)', attrs)
        if m:
            p = int(m.group(1))
            if p < lastpart: E(b, f'page {pi} goes back from Part {lastpart:02d} to Part {p:02d}')
            lastpart = max(lastpart, p)
        for sm in re.finditer(r'<h3><i>(\d+)\.(\d+)</i>', body):
            n = (int(sm.group(1)), int(sm.group(2)))
            ok = n == (lastsec[0], lastsec[1] + 1) or n == (lastsec[0] + 1, 1) or (lastsec == (0, 0) and n[1] == 1)
            if not ok: E(b, f'page {pi}: section {n[0]}.{n[1]} follows {lastsec[0]}.{lastsec[1]}')
            lastsec = n
        for ix in re.findall(r'data-ix="([\w-]+)"', body):
            nix += 1
            if ix not in IX: E(b, f'page {pi}: data-ix="{ix}" has no IX.{ix} widget')
        nrv += body.count('data-rv')
        for blk in re.finditer(r'<div class="ix" data-ix="(\w+)"(.*?)<script type="application/json">(.*?)</script>', body, re.S):
            kind, mid, js = blk.group(1), blk.group(2), blk.group(3)
            try: d = json.loads(js)
            except Exception as e: E(b, f'page {pi}: {kind} JSON does not parse: {e}'); continue
            if kind == 'quiz':
                for qi, q in enumerate(d):
                    if not (isinstance(q, list) and len(q) >= 3 and isinstance(q[1], list) and isinstance(q[2], int) and 0 <= q[2] < len(q[1])):
                        E(b, f'page {pi}: quiz item {qi} malformed or answer out of range')
            if kind == 'sort':
                nb = len(re.findall(r'data-b="\d+"', mid))
                for qi, q in enumerate(d):
                    if not (isinstance(q, list) and len(q) >= 3 and isinstance(q[1], int) and 0 <= q[1] < nb):
                        E(b, f'page {pi}: sort item {qi} malformed or group out of range ({nb} groups)')
        for js in re.findall(r'<script type="application/json">(.*?)</script>', body, re.S):
            try: json.loads(js)
            except Exception as e: E(b, f'page {pi}: a JSON block does not parse: {e}')
        n = len(text_of(body))
        if n > 1600: W(b, f'page {pi} "{re.search(r"data-t=.([^\"]*)", attrs).group(1)}" has {n} characters of text (RES p90 is ~1240): it may overflow, consider splitting')
    if not re.search(r'data-ix="quiz"', s): E(b, 'no quick quiz page')
    print(f'{b}: {len(pages)} pages, {nix} interactive figures, {nrv} reveal cards')
    mf = SRC / 'meta' / f'{b}.json'
    if not mf.exists(): E(b, 'meta json missing'); return
    try: meta = json.loads(mf.read_text())
    except Exception as e: E(b, f'meta json does not parse: {e}'); return
    for k in ('id', 'title', 'source'):
        if k not in meta: E(b, f'meta lacks "{k}"')
    for x in meta.get('mnem', []):
        if x.get('k') not in ('mnem', 'num', 'trap') or not x.get('t') or not x.get('b'): E(b, f'meta mnem item malformed: {str(x)[:80]}')
    for x in meta.get('written', []):
        if not x.get('q') or not x.get('m'): E(b, f'meta written item malformed: {str(x)[:80]}')
ids = sys.argv[1:] or sorted(p.stem for p in (SRC / 'books').glob('*.html'))
for b in ids:
    f = SRC / 'books' / f'{b}.html'
    if not f.exists(): E(b, 'book file missing'); continue
    check(b, f)
for w in warns: print('warn ', w)
for e in errs: print('ERROR', e)
print(f'{len(errs)} errors, {len(warns)} warnings')
sys.exit(1 if errs else 0)
