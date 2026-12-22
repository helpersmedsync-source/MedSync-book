"""Rebuild the CVS data files from their sources, then rebuild the site.

    python3 cvs-src/tools/make_data.py

  src/qbank_items.json  (past-paper MCQs and written questions)  ┐
  src/meta/<id>.json    (each book's mnemonics and written Qs)    ┘ -> src/qbank.js, src/mnem.js
Written questions from the meta files are tagged "New" (book-written), like RES.
"""
import json, collections, pathlib, subprocess
SRC = pathlib.Path(__file__).resolve().parent.parent / 'src'
m = json.loads((SRC / 'module.json').read_text()); ids = [l['id'] for s in m['subjects'] for l in s['lectures']]
order = {b: i for i, b in enumerate(ids)}
Q = json.loads((SRC / 'qbank_items.json').read_text())
mcq = sorted((q for q in Q['mcq'] if q['b'] in order), key=lambda q: (order[q['b']], q['id']))
wr = [q for q in Q['written'] if q['b'] in order]
mx = collections.Counter()
for q in Q['mcq'] + Q['written']:
    mx[q['b']] = max(mx[q['b']], int(q['id'].rsplit('-', 1)[1]))
mnem = {}
for b in ids:
    f = SRC / 'meta' / f'{b}.json'
    if not f.exists(): continue
    meta = json.loads(f.read_text()); mnem[b] = meta.get('mnem', [])
    for w in meta.get('written', []):
        mx[b] += 1
        wr.append({'b': b, 'id': f'{b.upper()}-{mx[b]:03d}', 'sc': ['end', 'final'], 'p': ['New'], 'r': w.get('r', ''), 'q': w['q'], 'm': w['m']})
# GD, SGD and practical questions (src/gd_items.json), tagged by their source
G = json.loads((SRC / 'gd_items.json').read_text()) if (SRC / 'gd_items.json').exists() else {'mcq': [], 'written': []}
gn = collections.Counter()
for kind, dest in (('written', wr), ('mcq', mcq)):
    for q in G[kind]:
        if q['b'] not in order: continue
        gn[q['b']] += 1
        dest.append(dict(q, id=f"{q['b'].upper()}-G{gn[q['b']]:02d}"))
mcq.sort(key=lambda q: (order[q['b']], q['id']))
wr.sort(key=lambda q: (order[q['b']], q['id']))
js = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':'))
(SRC / 'qbank.js').write_text('/* ---------- the CVS question bank: past-paper questions (CVS QB, booklets and mock books), by lecture ---------- */\nconst QBX = ' + js(mcq) + ';\nconst QWR = ' + js(wr) + ';\n')
(SRC / 'mnem.js').write_text('const MNEM = ' + js(mnem) + ';\n')
print('mcq', len(mcq), 'written', len(wr), 'mnemonics', sum(map(len, mnem.values())))
