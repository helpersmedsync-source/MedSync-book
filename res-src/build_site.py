"""Build one module of the interactive book.

    python3 build_site.py                 # RES, from res-src/src  -> res-src/site/
    python3 build_site.py ../cvs-src      # another module         -> cvs-src/site/

res-src/src holds the shared engine (shell, tools, widgets, styling) as well as
the RES content. Another module's folder holds only its own content:
module.json, books/, and whichever data files it has (qbank.js, mnem.js,
qhook.js, practical.js, lqip.js, library.js, learn_*.js, plan_data.js,
widgets_*.js). A data file the module lacks is left out, never borrowed from
RES. The RES build is byte-identical to what it was before modules existed.
"""
import sys, pathlib, json, re
root = pathlib.Path(__file__).parent; eng = root / 'src'
mroot = pathlib.Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else root.resolve()
src = mroot / 'src'
IS_RES = mroot == root.resolve()
MODULE = json.loads((src / 'module.json').read_text())
fb = mroot / 'firebase.json'
if not fb.exists(): fb = root / 'firebase.json'
FIREBASE = fb.read_text() if fb.exists() else 'null'
def data(name, stub=''):
    """a module's own data file; RES data is never borrowed by another module"""
    f = src / name
    return f.read_text() if f.exists() else stub
def engine(name):
    """shared engine file; for another module, the RES data blocks inside it are swapped out"""
    t = (eng / name).read_text()
    if IS_RES: return t
    if name == 'learn.js':
        i, j = t.index('const LEARN = {'), t.index('/* ----- engine ----- */')
        k = t.find('\nObject.assign(LEARN', j)          # RES rounds that follow the engine
        if k > 0:
            k = t.rfind('/* ----- ', j, k); rest = t[k:]
            assert not re.search(r'^(function|const|let|document)\b', rest, re.M), 'learn.js: engine code after the RES data'
            t = t[:k]
        t = t[:i] + 'const LEARN = {};\n\n' + t[j:]
    if name == 'plan.js':
        i, j = t.index('const PLAN = {'), t.index("const PBOX = ")
        t = t[:i] + data('plan_data.js', "const PLAN = {src: '', tail: '', note: '', weeks: []};\n") + '\n' + t[j:]
    if name == 'tools.js' and MODULE.get('searchHint'):
        t = t.replace('Try: surfactant, Ghon, emphysema, Haldane…', MODULE['searchHint'])
    if name == 'tools.js':
        # no pamphlets or deck yet: the Library opens on the written questions
        a = "let libTab = 'pam';"; assert a in t
        t = t.replace(a, "let libTab = hasPam && Object.keys(PAM).length ? 'pam' : 'wr';")
        a = 'The pamphlet for every lecture, the written questions, and the deck.'; assert a in t
        t = t.replace(a, MODULE.get('libraryLine', a))
    if name == 'shell.js' and MODULE.get('extras'):
        # extra shelves after the subjects, e.g. a sample lecture for the lecturers
        a = "  h += `<p class=\"foot\">${MODULE.note}</p>`;"; assert a in t
        t = t.replace(a, """  for (const x of MODULE.extras || []){
    h += `<section class="subj xtra"><h2><i style="background:${x.color}"></i>${x.title}</h2>${x.note ? `<p class="xnote">${x.note}</p>` : ''}<div class="shelf">`;
    for (const it of x.items) h += `<a class="bk" href="${it.href}"><div class="sp" style="background:${x.color}"></div><div class="bd"><small>${it.kick}</small><b>${it.title}</b><div class="tg">${(it.tags || []).map(g => `<i>${g}</i>`).join('')}</div><em>${it.text}</em></div></a>`;
    h += '</div></section>';
  }
""" + a)
    if name == 'shell.js' and MODULE.get('reader'):
        # each lecture opens its reading book (pamphlet text + pinned figure); the flip-book stays one tap away as practice
        a = "      h += `<button class=\"bk\" data-open=\"${b.id}\">"; assert a in t
        i = t.index(a); j = t.index("</button>`;", i) + len("</button>`;")
        t = t[:i] + """      h += `<div class="bkw"><a class="bk" href="${MODULE.reader}${b.id}.html"><div class="sp" style="background:${s.color}"></div><div class="bd"><small>${b.lec}</small><b>${b.title}</b><div class="tg"><i class="rd">reading book · 3D</i>${b.note ? `<i class="nr">${b.note}</i>` : ''}</div><em>Read the lecture with the figure beside it</em></div></a><button class="bkp" data-open="${b.id}">Practice: cards and quiz${d && d.q ? ' · ' + d.q[0] + '/' + d.q[1] : ''}</button></div>`;""" + t[j:]
    if name == 'vault.js':
        a = 'written into the 22 books, in one place. Tap'; assert a in t
        t = t.replace(a, 'written into the ${BOOKS.length} books, in one place. Tap')
    if name in ('team.js', 'vault.js'):
        t = t.replace("'helpers.res.", "'helpers.' + MODULE.id + '.")
    return t
css = engine('style.css') + ('' if IS_RES else data('style.css'))
js = '\n'.join(engine(f) for f in ['widgets.js', 'widgets2.js', 'widgets3.js', 'widgets4.js', 'widgets5.js', 'widgets6.js', 'widgets7.js', 'widgets8.js', 'widgets9.js', 'chest3d.js', 'path3d.js', 'lung3d.js', 'flip.js'] if (eng / f).exists())
if not IS_RES:
    for _f in sorted(src.glob('widgets_*.js')): js += '\n' + _f.read_text()
shell = (root / 'vendor/fsrs.min.js').read_text() + '\n'
shell += engine('shell.js').replace('/*MODULE*/null', json.dumps(MODULE, ensure_ascii=False)).replace('/*FIREBASE*/null', FIREBASE)
shell += '\n' + data('qbank.js')
shell += '\n' + data('practical.js')
shell += '\n' + data('lqip.js')   # slide placeholders, from make_slides.py
shell += '\n' + data('library.js')
shell += '\n' + data('mnem.js', 'const MNEM = {};\n')
shell += '\n' + data('qhook.js', 'const QHOOK = {};\n')
shell += '\n' + engine('tools.js')
shell += '\n' + engine('hook.js')
shell += '\n' + engine('vault.js')
shell += '\n' + engine('mock.js')   # needs PRAC, PX, SUBC from tools.js
shell += '\n' + engine('team.js')
shell += '\n' + engine('learn.js')
for _f in sorted(src.glob('learn_*.js')): shell += '\n' + _f.read_text()
shell += '\n' + engine('plan.js')
shell += '\nif (document.fonts && document.fonts.ready) Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1200))]).then(start); else start();\n'
tpls = []
for s in MODULE['subjects']:
    for l in s['lectures']:
        f = src / 'books' / (l['id'] + '.html')
        if not f.exists(): continue
        body = f.read_text()
        assert '</template' not in body
        tpls.append(f'<template data-book="{l["id"]}" data-subj="{s["name"]}" data-lec="{l["lec"]}" data-title="{l["title"]}" data-short="{s["short"]} {l["lec"]}">\n{body}\n</template>')
ico = lambda d: f'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">{d}</svg>'
LOGO = '<div class="logo"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v8M12 11c-1 0-3 1-4 3-1.5 3-2 6-1 7 2 0 4-1 5-2M12 11c1 0 3 1 4 3 1.5 3 2 6 1 7-2 0-4-1-5-2"/></svg></div>'
ACCT_ICO = ico('<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>')
ACCT = '<button class="ib" id="acct" data-act="acct" aria-label="Account">' + ACCT_ICO + '<span class="lb">Sign in</span></button>'
html = f'''<!DOCTYPE html>
<html lang="en"><head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{MODULE["title"]} · MedSync Interactive Book</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700&family=Lato:ital,wght@0,400;0,700;1,400&family=Caveat:wght@600;700&display=swap">
<style>{css}</style>
<script src="../gate.js"></script>
</head><body>
<div class="desk"></div>
<div id="lib"><div class="lbar">{LOGO}<span class="ttl">{MODULE["title"]}</span><span class="sp"></span><a class="ib" href="../" style="color:#fff;text-decoration:none">Home</a><a class="ib" href="../sem3/" style="color:#fff;text-decoration:none">Semester 3</a><a class="ib" href="../board/" style="color:#fff;text-decoration:none">Leaderboard</a>{ACCT}</div><div id="libin"></div></div>
<div class="app" id="app" hidden>
  <header class="bar">
    <button class="ib" data-act="home" aria-label="Library">{ico('<path d="M15 5l-7 7 7 7"/>')}<span class="lb">Library</span></button>
    <span class="sub" id="bsub"></span>
    <span class="sp"></span><span class="ind" id="ind"></span><span class="prog"><i id="prog"></i></span>
    <button class="ib" id="lrnb" data-act="learn" aria-label="Learn mode" hidden>{ico('<path d="M3 7l9-4 9 4-9 4-9-4z"/><path d="M7 10v5c0 1.5 2.2 3 5 3s5-1.5 5-3v-5"/>')}<span class="lb">Learn</span></button>
    <button class="ib" data-tool="search" aria-label="Search">{ico('<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>')}<span class="lb">Search</span></button>
    <button class="ib" data-act="toc" aria-label="Contents">{ico('<path d="M4 6h16M4 12h16M4 18h10"/>')}<span class="lb">Contents</span></button>
    <button class="ib" data-act="sound" aria-label="Sound">{ico('<path d="M4 9v6h4l5 4V5L8 9zM16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12"/>')}<span class="lb">Sound</span></button>
  </header>
  <main class="stage" id="stage">
    <div class="bookwrap" id="bookwrap"></div>
    <button class="turn prev" data-act="prev" aria-label="Previous page">{ico('<path d="M15 5l-7 7 7 7"/>')}</button>
    <button class="turn next" data-act="next" aria-label="Next page">{ico('<path d="M9 5l7 7-7 7"/>')}</button>
  </main>
  <nav class="mnav">
    <button data-act="prev" aria-label="Previous page">{ico('<path d="M15 5l-7 7 7 7"/>')}</button>
    <span class="mid" id="mmid"></span>
    <button data-act="next" aria-label="Next page">{ico('<path d="M9 5l7 7-7 7"/>')}</button>
  </nav>
</div>
<div class="ov" id="ov" hidden><div class="box"><h2>Contents</h2><ul class="toc" id="ovl"></ul><div style="text-align:right;margin-top:8px"><button class="btn gh" data-act="close">Close</button></div></div></div>
<div class="ov" id="ovacct" hidden><div class="box"><h2>Your progress</h2><div id="acctbox"></div><div style="text-align:right;margin-top:8px"><button class="btn gh" data-act="close">Close</button></div></div></div>
{chr(10).join(tpls)}
<script src="../fb.js"></script>
<script>
{js}
{shell}
</script>
</body></html>
'''
out = mroot / 'site'; out.mkdir(exist_ok=True)
(out / 'index.html').write_text(html)
(out / 'three.min.js').write_bytes((root / 'vendor/three.min.js').read_bytes())
(out / 'three-loaders.min.js').write_bytes((root / 'vendor/three-loaders.min.js').read_bytes())
import shutil
mdst = out / 'models'; mdst.mkdir(exist_ok=True)
# lung.glb is 3.8MB and already tracked at res/models/, so don't keep a second
# copy in here: fall back to the published folder when res-src/models is absent.
msrc = mroot / 'models'
if not msrc.exists() and IS_RES: msrc = root.parent / 'res' / 'models'
if msrc.exists():
    for f in msrc.iterdir():
        shutil.copy2(f, mdst / f.name)
print('books', len(tpls), 'bytes', len(html))
