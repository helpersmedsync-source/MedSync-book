"""Build the CVS reading books: cvs-src/src/read/<id>.html -> cvs/read/<id>.html

    python3 cvs-src/tools/build_reader.py            # every reading book
    python3 cvs-src/tools/build_reader.py pat-l2     # one

Each page is standalone: the shared widget code (res-src/src/widgets*.js), the CVS
figures (cvs-src/src/widgets_cvs_*.js) and the reader (cvs-src/reader/) are inlined.
The 3D heart model is written once as cvs/read/heart.bin (taken from cvs/demo/mitral-stenosis.html).
"""
import json, pathlib, re, sys
HERE = pathlib.Path(__file__).resolve().parent.parent; REPO = HERE.parent; ENG = REPO / 'res-src' / 'src'
MODULE = json.loads((HERE / 'src' / 'module.json').read_text())
lec = {l['id']: (s, l) for s in MODULE['subjects'] for l in s['lectures']}
css = (ENG / 'style.css').read_text() + '\n' + (HERE / 'reader' / 'reader.css').read_text()
js = '\n'.join((ENG / f).read_text() for f in ['widgets.js', 'widgets2.js', 'widgets3.js', 'widgets4.js', 'widgets5.js', 'widgets6.js', 'widgets7.js', 'widgets8.js', 'widgets9.js'] if (ENG / f).exists())
js += '\n' + '\n'.join(f.read_text() for f in sorted((HERE / 'src').glob('widgets_cvs_*.js')))
rjs = (HERE / 'reader' / 'live.js').read_text() + '\n' + (HERE / 'reader' / 'heart3d.js').read_text() + '\n' + (HERE / 'reader' / 'reader.js').read_text()
assert '</script' not in rjs.lower() and '</script' not in js.lower(), 'a script contains </script'
out = REPO / 'cvs' / 'read'; out.mkdir(parents=True, exist_ok=True)
# the 3D heart model (from the team's sample cvs/demo/mitral-stenosis.html, gzip), shared by every page
import base64, hashlib
demo = (REPO / 'cvs' / 'demo' / 'mitral-stenosis.html').read_text()
gz = base64.b64decode(re.search(r'<script type="text/plain" id="model">(.*?)</script>', demo, re.S).group(1).strip())
(out / 'heart.bin').write_bytes(gz)
ids = sys.argv[1:] or sorted(p.stem for p in (HERE / 'src' / 'read').glob('*.html'))
for i in ids:
    src = re.sub(r"<!--.*?-->", "", (HERE / "src" / "read" / f"{i}.html").read_text(), flags=re.S)
    figs = re.search(r'<div id="figs">(.*)</div>\s*<main[^>]*>', src, re.S).group(1)
    main = re.search(r'<main[^>]*>.*</main>', src, re.S).group(0)
    s, l = lec[i]
    html = f'''<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{l["title"]} · CVS · MedSync Interactive Book</title>
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Poppins:wght@500;600;700&family=Lato:ital,wght@0,400;0,700;1,400&display=swap">
<style>{css}</style>
<script src="../../gate.js"></script>
</head><body>
<div class="rbar"><a href="../">CVS library</a><span class="crumb">{s["name"]} · {l["lec"]}</span><span class="sp"></span><span>{s["name"]} {l["lec"]}</span><i class="pg"></i></div>
<aside id="stage">{figs}<div class="figcap"></div><div class="hint" hidden>Scroll the text: the figure follows it. Tap the figure's buttons to explore it yourself.</div></aside>
{main}
<script>
{js}
{rjs}
</script>
</body></html>
'''
    (out / f'{i}.html').write_text(html)
    print(i, len(html), 'bytes ·', main.count('data-fig='), 'figure links ·', figs.count('class="fig"'), 'figures')
