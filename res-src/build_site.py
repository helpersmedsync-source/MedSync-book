import sys, pathlib, json, re
root = pathlib.Path(__file__).parent; src = root / 'src'
MODULE = json.loads((src / 'module.json').read_text())
fb = root / 'firebase.json'
FIREBASE = fb.read_text() if fb.exists() else 'null'
css = (src / 'style.css').read_text()
js = '\n'.join((src / f).read_text() for f in ['widgets.js', 'widgets2.js', 'widgets3.js', 'widgets4.js', 'widgets5.js', 'widgets6.js', 'widgets7.js', 'widgets8.js', 'widgets9.js', 'chest3d.js', 'path3d.js', 'lung3d.js', 'flip.js'] if (src / f).exists())
shell = (root / 'vendor/fsrs.min.js').read_text() + '\n'
shell += (src / 'shell.js').read_text().replace('/*MODULE*/null', json.dumps(MODULE, ensure_ascii=False)).replace('/*FIREBASE*/null', FIREBASE)
shell += '\n' + (src / 'qbank.js').read_text()
shell += '\n' + (src / 'practical.js').read_text()
shell += '\n' + (src / 'lqip.js').read_text()   # slide placeholders, from make_slides.py
shell += '\n' + (src / 'library.js').read_text()
shell += '\n' + (src / 'mnem.js').read_text()
shell += '\n' + (src / 'qhook.js').read_text()
shell += '\n' + (src / 'tools.js').read_text()
shell += '\n' + (src / 'hook.js').read_text()
shell += '\n' + (src / 'vault.js').read_text()
shell += '\n' + (src / 'mock.js').read_text()   # needs PRAC, PX, SUBC from tools.js
shell += '\n' + (src / 'team.js').read_text()
shell += '\n' + (src / 'learn.js').read_text()
for _f in sorted(src.glob('learn_*.js')): shell += '\n' + _f.read_text()
shell += '\n' + (src / 'plan.js').read_text()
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
out = root / 'site'; out.mkdir(exist_ok=True)
(out / 'index.html').write_text(html)
(out / 'three.min.js').write_bytes((root / 'vendor/three.min.js').read_bytes())
(out / 'three-loaders.min.js').write_bytes((root / 'vendor/three-loaders.min.js').read_bytes())
import shutil
mdst = out / 'models'; mdst.mkdir(exist_ok=True)
# lung.glb is 3.8MB and already tracked at res/models/, so don't keep a second
# copy in here: fall back to the published folder when res-src/models is absent.
msrc = root / 'models'
if not msrc.exists(): msrc = root.parent / 'res' / 'models'
for f in msrc.iterdir():
    shutil.copy2(f, mdst / f.name)
print('books', len(tpls), 'bytes', len(html))
