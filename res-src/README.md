# res-src — source for the RES interactive book

`/res/index.html` on the live site is **built output**. Do not edit it by hand:
it is one ~2.4 MB file, and the next build overwrites it. Edit the files in
here instead, then rebuild.

## Rebuild

```bash
cd res-src
python3 build_site.py          # writes res-src/site/
cp site/index.html ../res/index.html
cp site/three*.js ../res/
```

`build_site.py` prints the book count and the byte size, e.g. `books 22 bytes 2412035`.
If the book count is lower than 22, a book file failed to load.

## Layout

| Path | What it is |
|---|---|
| `src/books/*.html` | the 22 lecture books — pages, figures, recall tables |
| `src/shell.js` | app shell, routing, lazy loading of three.js |
| `src/qbank.js` | question bank |
| `src/qhook.js` | hand-written memory hooks, keyed by question id |
| `src/mnem.js` | mnemonics harvested from the books, for the Mnemonics tool |
| `src/tools.js` | FSRS scheduling, flashcards, exam mode, sync |
| `src/hook.js` | hook matcher and the own-hook box |
| `src/vault.js` | the Mnemonics browser |
| `src/team.js` | hosted team quiz |
| `src/learn*.js` | Learn mode content |
| `src/widgets*.js`, `chest3d.js`, `path3d.js`, `lung3d.js`, `flip.js` | interactive figures |
| `src/style.css` | all styling |
| `vendor/` | third-party builds (three.js, its loaders, ts-fsrs, page-flip) |

`models/lung.glb` is **not** duplicated here — it stays at `res/models/`, and
`build_site.py` reads it from there. See `res/models/ATTRIBUTION.md` for its
licence (HuBMAP HRA lung, CC BY 4.0).

## Rules that have bitten before

- **Never delete an interactive figure.** Book edits are additive. Count the
  `data-ix=` attributes before and after any book edit; the number must not drop.
- A page that overflows its frame needs splitting, not shrinking.
- `src/books/*.html` pages must stay in `Part NN` order, and page numbers
  within a part must be sequential — out-of-order pages have slipped in before.

## Verifying a build

The build is deterministic: the same sources produce a byte-identical
`index.html`. To check a rebuild changed only what you intended, compare
against the current live file before copying over it:

```bash
md5sum site/index.html ../res/index.html
```
