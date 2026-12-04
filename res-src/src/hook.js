/* ---------- Memory hooks on question-bank answers --------------------------
   Two kinds, deliberately:
   1. The lecture's own mnemonic, trap or number card, matched to the question.
      These were written into the books, so nothing here is invented at
      answer time — it is the same hook the student will meet while reading.
   2. The student's own hook, typed once and shown every time the question
      comes back. Self-generated cues are remembered better than given ones,
      so this is the half that does the real work.                           */

const HK_STOP = new Set(('the a an of and or to in on is are for with that this which what why how when'
  + ' it its as at by from be been was were has have had not no does do did you your they them their'
  + ' following most all both each other more than then there here into over under about after before'
  + ' patient years old year man woman presents shows following correct true false best likely cause'
  + ' causes caused due during between within using used use also such only same').split(' '));

const hkStem = w => w.replace(/(ies|ied)$/, 'y').replace(/(sses|shes|ches|xes)$/, '$1'.slice(0, -2))
  .replace(/([^aeiou])ies$/, '$1y').replace(/(s|es)$/, '').replace(/(ing|ed)$/, '');

function hkWords(t){
  return new Set(String(t).replace(/<[^>]+>/g, ' ').replace(/&[a-z#0-9]+;/gi, ' ')
    .toLowerCase().replace(/[^a-z0-9\s]/g, ' ').split(/\s+/)
    .filter(w => w.length > 2 && !HK_STOP.has(w)).map(hkStem));
}
/* numbers carry a lot of the signal in this module (83/93/97, 6-8-10, T8/T10/T12) */
const hkNums = t => new Set((String(t).replace(/<[^>]+>/g, ' ').match(/\d+(?:\.\d+)?/g) || []));

function hookFor(q, n){
  const list = (typeof MNEM !== 'undefined' && MNEM[q.b]) || [];
  if (!list.length) return [];
  const text = q.q + ' ' + (q.o ? q.o[q.a] : '') + ' ' + (q.x || '');
  const qw = hkWords(text), qn = hkNums(text);
  const scored = list.map(c => {
    const cw = hkWords(c.t + ' ' + c.b), cn = hkNums(c.t + ' ' + c.b);
    let hit = 0; cw.forEach(w => { if (qw.has(w)) hit++; });
    /* Numbers are strong evidence only when they are distinctive. A bare 3 or
       4 collides constantly (C3-5 against "3-4 cm"), so single digits score
       almost nothing and cannot carry a match on their own. */
    let nhit = 0;
    cn.forEach(x => { if (qn.has(x)) nhit += (x.length >= 2 || x.indexOf('.') >= 0) ? 1 : 0.15; });
    const sc = (hit + nhit * 1.6) / Math.sqrt(Math.max(4, cw.size + cn.size));
    /* a card must share real vocabulary, not just digits */
    return {c, sc, hit, nhit};
  }).filter(x => x.hit >= 2 && x.hit + x.nhit >= 2.5 && x.sc >= 0.62).sort((a, b) => b.sc - a.sc);
  return scored.slice(0, n || 2).map(x => x.c);
}

/* Matching is keyword-based, so a card can be only loosely related. Labelling
   these as coming from the lecture's vault keeps a loose match useful instead
   of making it look like the one true hook for this answer. */
const HKL = {mnem: 'Mnemonic from this lecture', trap: 'Exam trap from this lecture',
             num: 'Number from this lecture'};

function hookHtml(q){
  const d = PX(), mine = (d.hk || {})[q.id] || '';
  const found = hookFor(q, 2);
  /* a hook written for this question, where its lecture's vault had nothing
     close enough to match */
  const made = (typeof QHOOK !== 'undefined' && QHOOK[q.id]) || '';
  if (!found.length && !made && !mine && !HKOPEN[q.id]) {
    return `<div class="hkbox"><button class="lnk hkadd" data-hkopen="${q.id}">+ Add your own memory hook</button></div>`;
  }
  return `<div class="hkbox">
    ${made ? `<div class="hk made"><small>Memory hook</small><span>${made}</span></div>` : ''}
    ${found.map(c => `<div class="hk ${c.k}"><small>${HKL[c.k]}</small><b>${c.t}</b><span>${c.b}</span></div>`).join('')}
    <div class="hk own"><small>Your hook</small>
      <textarea data-hk="${q.id}" rows="2" maxlength="300" placeholder="However you actually remember this &mdash; a word, a picture, something daft. One you make up yourself sticks better than one you are given.">${esc(mine)}</textarea>
      <em data-k="hksave"></em></div>
  </div>`;
}
const HKOPEN = {};

TBOX.addEventListener('click', e => {
  const o = e.target.closest('[data-hkopen]');
  if (o){ HKOPEN[o.dataset.hkopen] = 1; if (typeof exDraw === 'function' && Tools.view === 'exam') exDraw(); else drawTool(); }
});
let hkT = null;
TBOX.addEventListener('input', e => {
  const t = e.target; if (t.dataset.hk == null) return;
  const d = PX(); d.hk = d.hk || {};
  const v = t.value.trim();
  if (v) d.hk[t.dataset.hk] = v.slice(0, 300); else delete d.hk[t.dataset.hk];
  const tag = t.parentElement.querySelector('[data-k=hksave]');
  if (tag) tag.textContent = 'saved';
  clearTimeout(hkT); hkT = setTimeout(() => { Prog.save(); if (tag) tag.textContent = ''; }, 700);
});
