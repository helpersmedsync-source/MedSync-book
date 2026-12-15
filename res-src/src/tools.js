/* ---------- study tools: question bank and exams, mistakes, flashcards, search, performance, XP ---------- */
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const LET = 'ABCDEFGH';
const subjOf = id => MODULE.subjects.find(s => s.lectures.some(l => l.id === id)) || {name: '', color: '#8c92a2', short: ''};
const dayKey = (t = Date.now()) => { const n = new Date(t); return n.getFullYear() + '-' + String(n.getMonth() + 1).padStart(2, '0') + '-' + String(n.getDate()).padStart(2, '0'); };
const dayNo = (t = Date.now()) => Math.floor((t - new Date(t).getTimezoneOffset() * 6e4) / 864e5);
const mmss = s => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60, x = s % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(x).padStart(2, '0'); };
const strip = h => { const d = document.createElement('div'); d.innerHTML = h; return d.textContent; };
const ICO = {
  list: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>',
  flag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M5 21V4M5 4h11l-2 4 2 4H5"/></svg>',
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  q: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/></svg>',
  cards: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><rect x="3" y="7" width="14" height="13" rx="2"/><path d="M7 4h12a2 2 0 0 1 2 2v11"/></svg>',
  x: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/></svg>',
  find: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/></svg>',
  chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
  learn: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7l9-4 9 4-9 4-9-4z"/><path d="M7 10v5c0 1.5 2.2 3 5 3s5-1.5 5-3v-5"/></svg>',
  cup: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 4h10v5a5 5 0 0 1-10 0zM7 6H4a3 3 0 0 0 3 4M17 6h3a3 3 0 0 1-3 4M12 14v4M8 21h8"/></svg>'
};

/* ----- the bank: every lecture quiz, one place ----- */
const QB = [], QM = {};
BOOKS.forEach(b => {
  const js = b.tpl.content.querySelector('[data-ix="quiz"] script[type="application/json"]'); if (!js) return;
  let arr; try { arr = JSON.parse(js.textContent); } catch (e){ return; }
  arr.forEach((r, i) => { const q = {id: b.id + ':' + i, b: b.id, i, s: b.subj, q: r[0], o: r[1], a: r[2], x: r[3] || '', src: 'book'}; QB.push(q); QM[q.id] = q; });
});
/* the real question bank: staff questions and past papers, keyed to the same lectures */
if (typeof QBX !== 'undefined') QBX.forEach((r, i) => {
  const b = byId(r.b); if (!b) return;
  const q = {id: r.id || (r.b + ':x' + i), b: r.b, i: 1000 + i, s: b.subj, q: r.q, o: r.o, a: r.a, x: r.x || '',
    src: 'bank', sc: r.sc, pills: r.p || [], ref: r.r || ''};
  QB.push(q); QM[q.id] = q;
});
/* where a lecture's own quiz asks a question the bank also has, keep the bank's copy:
   it carries the explanation, the source and the exam scope */
(() => {
  const key = q => q.b + '|' + q.q.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
  const bank = {}; QB.forEach(q => { if (q.src === 'bank') bank[key(q)] = 1; });
  for (let i = QB.length - 1; i >= 0; i--){ const q = QB[i]; if (q.src !== 'bank' && bank[key(q)]){ delete QM[q.id]; QB.splice(i, 1); } }
})();
const WRQ = (typeof QWR !== 'undefined' ? QWR : []).filter(r => byId(r.b));
/* ----- flashcards: every recall table cell and every tap-to-reveal card ----- */
const CARDS = [], CM = {};
BOOKS.forEach(b => {
  let ti = 0, vi = 0;
  [...b.tpl.content.querySelectorAll('section.page')].forEach((s, pi) => {
    const pt = s.dataset.t || '';
    s.querySelectorAll('[data-ix="recall"] table.rt, [data-rv]').forEach(el => {
      if (el.matches('[data-rv]')){
        const sm = el.querySelector('small'), sp = el.querySelector('span'), id = b.id + ':v' + vi++;
        if (sm && sp) CARDS.push({id, b: b.id, p: pi + 1, pt, f: sm.innerHTML, k: '', a: sp.innerHTML});
        return;
      }
      const rows = [...el.rows], hasHead = rows[0] && rows[0].querySelector('th'), head = hasHead ? [...rows[0].cells].map(c => c.innerHTML.trim()) : [], t = ti++;
      rows.forEach((r, ri) => {
        if (hasHead && ri === 0) return;
        const cells = [...r.cells], k = cells.find(c => c.classList.contains('k') || (c.tagName === 'TH' && c === r.cells[0]));
        cells.forEach((c, ci) => {
          if (c === k || c.tagName === 'TH' || !c.textContent.trim()) return;
          const col = head[ci] || '', key = k ? k.innerHTML : '';
          if (!col && !key) return;
          CARDS.push({id: b.id + ':t' + t + ':' + ri + ':' + ci, b: b.id, p: pi + 1, pt, f: key || col, k: key ? col : '', a: c.innerHTML});
        });
      });
    });
  });
});
CARDS.forEach(c => CM[c.id] = c);
/* ----- search index ----- */
let IDX = null;
function buildIdx(){
  IDX = [];
  BOOKS.forEach(b => [...b.tpl.content.querySelectorAll('section.page')].forEach((s, pi) => {
    const c = s.cloneNode(true); c.querySelectorAll('script,style').forEach(x => x.remove());
    c.querySelectorAll('*').forEach(x => x.append(' '));
    const txt = (c.textContent || '').replace(/\s+/g, ' ').trim();
    IDX.push({b: b.id, p: pi + 1, t: s.dataset.t || '', g: s.dataset.g || '', txt, low: (s.dataset.t + ' ' + txt).toLowerCase()});
  }));
}

/* ----- the extra progress kept next to pages and quiz scores ----- */
const PX = () => { const d = Prog.data; d.qb = d.qb || {}; d.fg = d.fg || {}; d.fc = d.fc || {}; d.hk = d.hk || {}; d.ex = d.ex || []; d.d = d.d || []; return d; };
(() => {
  const save0 = Prog.save.bind(Prog), merge0 = Prog.merge.bind(Prog);
  Prog.save = function(){ const d = PX(), k = dayKey(); if (!d.d.includes(k)){ d.d.push(k); d.d = d.d.slice(-120); } save0(); };
  Prog.merge = function(R){
    let ch = merge0(R); if (!R) return ch; const L = PX();
    for (const k in R.qb || {}){ const r = R.qb[k], l = L.qb[k]; if (!l || r[0] > l[0] || (r[0] === l[0] && r[3] > l[3])){ if (!l || l.join() !== r.join()){ L.qb[k] = r; ch = true; } } }
    for (const k in R.fg || {}){ const r = R.fg[k], l = L.fg[k]; if (l === undefined || Math.abs(r) > Math.abs(l)){ if (l !== r){ L.fg[k] = r; ch = true; } } }
    for (const k in R.fc || {}){ const r = R.fc[k], l = L.fc[k]; if (!l || r[4] > l[4]){ if (!l || l.join() !== r.join()){ L.fc[k] = r; ch = true; } } }
    for (const k in R.hk || {}){ const r = R.hk[k], l = L.hk[k]; if (l == null){ L.hk[k] = r; ch = true; } else if (l !== r && r.length > l.length){ L.hk[k] = r; ch = true; } }
    const have = new Set(L.ex.map(e => e[0])); for (const e of R.ex || []) if (!have.has(e[0])){ L.ex.push(e); ch = true; }
    L.ex.sort((a, b) => a[0] - b[0]); if (L.ex.length > 40) L.ex = L.ex.slice(-40);
    const ds = new Set(L.d); for (const x of R.d || []) if (!ds.has(x)){ ds.add(x); ch = true; } L.d = [...ds].sort().slice(-120);
    if (ch){ try { localStorage.setItem(Prog.key, JSON.stringify(Prog.data)); } catch (e){} }
    return ch;
  };
})();
/* the lecture quiz inside a book also counts in the bank */
document.addEventListener('ixans', e => { if (!cur) return; const id = cur.id + ':' + e.detail.i; if (QM[id]) record([[id, e.detail.ok]]); });
/* Bank questions carry a spaced schedule too, on the same FSRS engine as the
   flashcards. Wrong counts as Again, right as Good.
     [seen, right, lastRight, lastTime,  due, S, D, lapses, state]
       0     1      2          3          4   5  6  7       8        */
function qbNext(h, ok){
  const F = fsrsReady(), L = window.FSRSLIB;
  if (!F || !L){                                   // fallback: simple ladder
    if (!ok) return {ivl: 1};
    const prev = h && h[4] != null ? Math.max(1, h[4] - dayNo(h[3])) : 0;
    return {ivl: Math.min(180, prev ? prev * 2 : 3)};
  }
  try {
    const now = new Date(), c = L.createEmptyCard(now);
    if (h && h[5] > 0){
      c.stability = h[5]; c.difficulty = h[6]; c.lapses = h[7] || 0; c.state = h[8];
      c.reps = h[0] || 1;
      const prev = Math.max(1, (h[4] || 0) - dayNo(h[3]));
      c.scheduled_days = prev;
      c.last_review = new Date(now.getTime() - prev * DAYMS);
      c.due = new Date(now.getTime());
    }
    const rec = F.repeat(c, now)[ok ? 3 : 1].card;
    const r2 = n => Math.round(n * 100) / 100;
    return {ivl: Math.max(1, Math.round((rec.due - now) / DAYMS)),
            S: r2(rec.stability), D: r2(rec.difficulty), lapses: rec.lapses, state: rec.state};
  } catch (e){ return {ivl: ok ? 3 : 1}; }
}
function record(list){
  const d = PX(), now = Date.now(), today = dayNo(now);
  for (const [id, ok] of list){
    const o = d.qb[id] || [0, 0, 0, 0], r = qbNext(o[0] ? o : null, ok);
    const rec = [o[0] + 1, o[1] + (ok ? 1 : 0), ok ? 1 : 0, now, today + r.ivl];
    if (r.S) rec.push(r.S, r.D, r.lapses, r.state);
    d.qb[id] = rec;
  }
  Prog.save();
}

/* ----- XP: one number for the leaderboard, built only from things that cannot be farmed ----- */
function xpOf(d = PX()){
  let pg = 0, fin = 0, qz = 0, qc = 0, fc = 0, fm = 0;
  for (const b of BOOKS){ const x = d.books[b.id]; if (!x) continue; const n = (x.r || []).length; pg += n; if (n >= b.pages.length + 1) fin++; if (x.q) qz += x.q[0]; }
  for (const k in d.qb || {}) if (QM[k] && d.qb[k][1] > 0) qc++;
  for (const k in d.fc || {}){ const c = d.fc[k]; if (!CM[k]) continue; if (c[3] > 0) fc++; if (c[1] >= 7) fm++; }
  return {xp: pg + 10 * fin + 3 * qz + 5 * qc + fc + 2 * fm, pg, fin, qz, qc, fc, fm};
}
function streak(d = PX()){
  const s = new Set(d.d); let n = 0, t = Date.now(); if (!s.has(dayKey(t))) t -= 864e5;
  while (s.has(dayKey(t))){ n++; t -= 864e5; } return n;
}
/* weeks run Saturday to Friday, like the university week */
function weekId(t = Date.now()){ const n = new Date(t), d = new Date(n.getFullYear(), n.getMonth(), n.getDate()); d.setDate(d.getDate() - (d.getDay() + 1) % 7); return 's' + d.getFullYear() + String(d.getMonth() + 1).padStart(2, '0') + String(d.getDate()).padStart(2, '0'); }
const Board = {
  calc(){
    const me = xpOf(), doc = Sync.doc || {}, all = Object.assign({}, doc.xp || {}, {[MODULE.id]: me.xp}), tot = Object.values(all).reduce((a, b) => a + (+b || 0), 0), wk = weekId();
    let base = doc.wk && doc.wk.id === wk ? doc.wk.base : null;
    try { const lb = JSON.parse(localStorage.getItem('helpers.wk') || 'null'); if (lb && lb.id === wk) base = base == null ? lb.base : Math.min(base, lb.base); } catch (e){}
    if (base == null || base > tot) base = tot;
    try { localStorage.setItem('helpers.wk', JSON.stringify({id: wk, base})); } catch (e){}
    return {me, all, tot, wk, base, wxp: tot - base};
  },
  /* called after each cloud save: the public board row holds only the username and the numbers */
  write(c){
    const {F, db} = Sync._api || {}, u = Sync.user; if (!F || !u || !Sync.doc || !c) return;
    const se = Sess.get() || {}, nick = Sync.doc.nick || se.nick || '', hide = !!Sync.doc.hide, ref = F.doc(db, 'board', u.uid);
    let last = ''; try { last = localStorage.getItem('helpers.board.' + u.uid) || ''; } catch (e){}
    if (!nick || hide){ if (last){ F.deleteDoc(ref).then(() => { try { localStorage.removeItem('helpers.board.' + u.uid); } catch (e){} }).catch(() => {}); } return; }
    const row = {nick, xp: c.tot, w: {[c.wk]: c.wxp}, pg: c.me.pg, qc: c.me.qc, str: streak(), t: Date.now()}, sig = JSON.stringify([row.nick, row.xp, row.w, row.str]);
    if (sig === last) return;
    F.setDoc(ref, row).then(() => { try { localStorage.setItem('helpers.board.' + u.uid, sig); } catch (e){} }).catch(e => { Board.err = e.code || String(e); });
  }
};

/* ----- the tool panel ----- */
const TBOX = document.createElement('div'); TBOX.id = 'tool'; TBOX.hidden = true; document.body.appendChild(TBOX);
const Tools = {on: false, view: '', from: ''};
const SET_KEY = 'helpers.' + MODULE.id + '.qbset', EX_KEY = 'helpers.' + MODULE.id + '.exam';
let QS = {tutor: true, timed: false, sec: 60, pool: 'all', off: [], n: 20, scope: 'all', src: 'all', mix: true};
try { Object.assign(QS, JSON.parse(localStorage.getItem(SET_KEY) || '{}')); } catch (e){}
const saveQS = () => { try { localStorage.setItem(SET_KEY, JSON.stringify(QS)); } catch (e){} };
let X = null, xTimer = 0, FC = null, srchQ = '', mistTab = 'wrong', perfOpen = '', ankiOpen = false;

function openTool(v){
  Tools.from = cur ? 'book' : 'lib'; Tools.on = true; Tools.view = v; paused = true;
  TBOX.hidden = false; document.body.classList.add('tooling'); drawTool();
  TBOX.scrollTop = 0;
}
function closeTool(){
  if (X && !X.done) saveExam();
  clearInterval(xTimer); Tools.on = false; paused = false; TBOX.hidden = true; TBOX.innerHTML = ''; document.body.classList.remove('tooling');
  if (!cur) paintLib();
}
function drawTool(){
  const v = Tools.view;
  if (v === 'exam' && X) return exDraw();
  if (v === 'results' && X) return tframe('qb', resHtml());
  if (v === 'card' && FC) return cardDraw();
  if (v === 'prac' && PR) return pracDraw();
  if (v === 'mockrun' && typeof MK !== 'undefined' && MK) return mkDraw();
  if (v === 'mockres' && typeof MK !== 'undefined' && MK) return tframe('mock', mockRes());
  if (v === 'play' && typeof TEAM !== 'undefined' && TEAM) return teamDraw();
  tframe(v, v === 'qb' ? qbHtml() : v === 'mist' ? mistHtml() : v === 'cards' ? fcHtml() : v === 'prac' ? pracHtml() : v === 'mock' ? mockHtml() : v === 'lib' ? libHtml() : v === 'search' ? srchHtml() : v === 'perf' ? perfHtml() : v === 'team' ? teamHtml() : v === 'vault' ? vaultHtml() : '');
  if (v === 'search'){ const i = $('#tq'); if (i && matchMedia('(hover:hover)').matches){ i.focus(); i.setSelectionRange(i.value.length, i.value.length); } }
}
function tframe(tab, inner){
  const d = PX(), wrong = QB.filter(q => d.qb[q.id] && d.qb[q.id][2] === 0).length, due = fcCounts(BOOKS.map(b => b.id)).due;
  const qdue = qdueN();
  const tabs = [['qb', 'Question bank', ICO.q, qdue], ['mist', 'Mistakes', ICO.x, wrong], ['cards', 'Flashcards', ICO.cards, due]]
    .concat(typeof PRAC !== 'undefined' && PRAC.length ? [['prac', 'Practical', ICO.cards, ''], ['mock', 'Mock practical', ICO.cup, '']] : [])
    .concat(typeof PAM !== 'undefined' ? [['lib', 'Library', ICO.list, '']] : [])
    .concat([['vault', 'Mnemonics', ICO.cards, ''], ['team', 'Team mode', ICO.cup, '']])
    .concat([['search', 'Search', ICO.find, ''], ['perf', 'Performance', ICO.chart, '']]);
  TBOX.innerHTML = `<header class="t-bar"><button class="t-back" data-t="close">${ICO.back}<span>${Tools.from === 'book' ? 'Back to the book' : 'Library'}</span></button>
    <nav class="t-tabs">${tabs.map(t => `<button data-tv="${t[0]}" class="${tab === t[0] ? 'on' : ''}">${t[2]}<span>${t[1]}</span>${t[3] ? `<i>${t[3]}</i>` : ''}</button>`).join('')}</nav>
    <a class="t-lb" href="../board/">${ICO.cup}<span>Leaderboard</span></a></header><div class="t-wrap">${inner}</div>`;
}
/* ----- slide images -----
   Every practical slide has a 20px base64 placeholder in LQIP, shown stretched
   behind the <img> so a station never opens on an empty grey box; the real
   JPEG paints over it.
   photos/sm/ holds half-width (590px) copies. Thumbnails always use them -- at
   120px on screen there is nothing to lose. The main slide uses them only on a
   narrow, low-density screen: on a high-dpr phone the labels are the whole
   point of the exercise and must stay sharp. */
const slideSmall = () => innerWidth <= 760 && (devicePixelRatio || 1) <= 2;
const slideSrc = (f, thumb) => ((thumb || slideSmall()) ? 'photos/sm/' : 'photos/') + f;
function slideImg(f, cls, eager, thumb){
  const ph = typeof LQIP !== 'undefined' ? LQIP[String(f).replace(/\.jpg$/, '')] : '';
  return `<img class="${cls || 'prim'}" src="${slideSrc(f, thumb)}" alt=""`
    + (eager ? ' fetchpriority="high"' : ' loading="lazy"')
    + (ph ? ` style="background:url(${ph}) 0 0/100% 100% no-repeat"` : '') + '>';
}
/* pull the next images into cache while the student is still naming this one */
function slidePrefetch(){
  for (let i = 0; i < arguments.length; i++){
    const f = arguments[i];
    if (f){ const im = new Image(); im.src = slideSrc(f); }
  }
}
const qdueN = () => { const d = PX(), t = dayNo(); return QB.filter(q => { const h = d.qb[q.id]; return h && h[4] != null && h[4] <= t; }).length; };
const pct = (a, b) => b ? Math.round(100 * a / b) : 0;
const bar = (p, c) => `<span class="t-meter"><i style="width:${Math.max(0, Math.min(100, p))}%;${c ? 'background:' + c : ''}"></i></span>`;

/* ----- question bank: create a test ----- */
const scopeOf = q => Array.isArray(q.sc) ? q.sc : q.sc ? [q.sc] : [];
const inScope = q => (QS.scope === 'all' || q.src !== 'bank' || scopeOf(q).indexOf(QS.scope) >= 0) && (QS.src === 'all' || (QS.src === 'bank' ? q.src === 'bank' : q.src !== 'bank'));
function poolOf(p, d = PX()){
  return QB.filter(q => inScope(q)).filter(q => { const h = d.qb[q.id]; return p === 'all' ? true : p === 'unused' ? !h : p === 'due' ? h && h[4] != null && h[4] <= dayNo() : p === 'wrong' ? h && h[2] === 0 : p === 'right' ? h && h[2] === 1 : p === 'flag' ? d.fg[q.id] > 0 : true; });
}
function qbAvail(){ const off = new Set(QS.off); return poolOf(QS.pool).filter(q => !off.has(q.b)); }
function qbHtml(){
  const d = PX(), used = QB.filter(q => d.qb[q.id]), right = used.filter(q => d.qb[q.id][2] === 1).length, av = qbAvail(), n = Math.min(QS.n, av.length) || 0;
  let saved = null; try { saved = JSON.parse(localStorage.getItem(EX_KEY) || 'null'); } catch (e){}
  const pools = [['all', 'All'], ['due', 'Due again'], ['unused', 'Unused'], ['wrong', 'Incorrect'], ['right', 'Correct'], ['flag', 'Marked']], off = new Set(QS.off);
  return `<div class="t-head"><div><small>${MODULE.title}</small><h1>Question bank</h1><p>${QB.length} questions from ${BOOKS.length} lectures · ${used.length} used${used.length ? ' · ' + pct(right, used.length) + '% correct on the last try' : ''}</p></div></div>
  ${saved && saved.items ? `<div class="t-resume"><div><b>You have a test in progress.</b> ${saved.items.length} questions · ${saved.items.filter(i => i.sel != null).length} answered.</div><button class="btn" data-t="resume">Resume</button><button class="btn gh" data-t="discard">Discard</button></div>` : ''}
  <div class="t-grid">
   <section class="t-card"><h3><b>1</b>Test mode</h3>
    <label class="t-sw"><input type="checkbox" data-qs="tutor" ${QS.tutor ? 'checked' : ''}><i></i><span><b>Tutor</b><small>See the right answer and the explanation after each question.</small></span></label>
    <label class="t-sw"><input type="checkbox" data-qs="timed" ${QS.timed ? 'checked' : ''}><i></i><span><b>Timed</b><small>A clock for the whole block, like the faculty exam.</small></span></label>
    <label class="t-sw"><input type="checkbox" data-qs="mix" ${QS.mix ? 'checked' : ''}><i></i><span><b>Interleave</b><small>Draw evenly across every lecture you picked and keep consecutive questions from different ones. Harder than working through a lecture at a time, and it is one of the few study habits the evidence consistently backs.</small></span></label>
    <div class="t-row ${QS.timed ? '' : 'dim'}"><span class="t-lbl">Time per question</span><div class="seg">${[45, 60, 75, 90].map(s => `<button data-sec="${s}" class="${QS.sec === s ? 'on' : ''}">${s} s</button>`).join('')}</div></div>
   </section>
   <section class="t-card"><h3><b>2</b>Which exam</h3>
    <div class="seg wide">${[['all', 'Everything'], ['end', 'End of Module'], ['final', 'Final']].map(x => `<button data-scope="${x[0]}" class="${QS.scope === x[0] ? 'on' : ''}">${x[1]}</button>`).join('')}</div>
    <div class="seg wide" style="margin-top:.5em">${[['all', 'All sources'], ['bank', 'Question bank'], ['book', 'From the books']].map(x => `<button data-qsrc="${x[0]}" class="${QS.src === x[0] ? 'on' : ''}">${x[1]}</button>`).join('')}</div>
    <p class="t-hint">The question bank holds the staff questions, the GDs and the past papers, each tagged with where it came from. The books' own quizzes are separate.</p></section>
   <section class="t-card"><h3><b>3</b>Questions</h3><div class="t-pools">${pools.map(p => `<button data-pool="${p[0]}" class="${QS.pool === p[0] ? 'on' : ''}"><b>${poolOf(p[0], d).filter(q => !off.has(q.b)).length}</b><span>${p[1]}</span></button>`).join('')}</div>
    <p class="t-hint"><b>Due again</b> holds the questions the schedule says you are about to forget &mdash; a wrong answer comes back within a day, a right one after a gap that grows each time. Incorrect means wrong on your last try. Mark a question during a test to find it again under Marked.</p></section>
   <section class="t-card wide"><h3><b>4</b>Subjects and lectures <span class="sp"></span><button class="lnk" data-all="1">Select all</button><button class="lnk" data-all="0">Clear</button></h3>
    <div class="t-subjs">${MODULE.subjects.map(s => { const ls = s.lectures.filter(l => byId(l.id)), on = ls.filter(l => !off.has(l.id)).length; return `<div class="t-subj" style="--c:${s.color}"><label class="t-chk"><input type="checkbox" data-subj="${esc(s.name)}" ${on === ls.length ? 'checked' : ''} ${on && on < ls.length ? 'data-mixed="1"' : ''}><i></i><b>${s.name}</b></label><div class="t-lecs">${ls.map(l => { const c = poolOf(QS.pool, d).filter(q => q.b === l.id).length; return `<button data-lec="${l.id}" class="${off.has(l.id) ? '' : 'on'}" title="${esc(l.title)}">${l.lec.replace('Lecture ', 'L')}<small>${c}</small></button>`; }).join('')}</div></div>`; }).join('')}</div></section>
   <section class="t-card wide t-start"><div><h3><b>5</b>Number of questions</h3><div class="t-num"><input type="range" min="1" max="${Math.max(1, Math.min(100, av.length))}" value="${Math.max(1, n)}" data-qn ${av.length ? '' : 'disabled'}><output id="qnout">${n}</output><span>of ${av.length} available</span></div>
     <p class="t-hint">${QS.timed ? `Block time ${mmss(n * QS.sec)}.` : 'Untimed: the clock counts up so you can see your pace.'} Keys: A–E choose · Enter submit or next · ← → move · M mark.</p></div>
     <button class="btn big" data-t="start" ${av.length ? '' : 'disabled'}>Start test</button></section>
  </div>
  ${d.ex.length ? `<section class="t-card"><h3>Recent tests</h3><table class="t-tab"><tr><th>When</th><th>Mode</th><th class="n">Score</th><th class="n">Time</th></tr>${d.ex.slice(-6).reverse().map(e => `<tr><td>${new Date(e[0]).toLocaleString([], {day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'})}</td><td>${['Test', 'Tutor', 'Timed test', 'Timed tutor'][e[4] || 0]}</td><td class="n"><b>${pct(e[1], e[2])}%</b> <small>${e[1]}/${e[2]}</small></td><td class="n">${mmss(e[3])}</td></tr>`).join('')}</table></section>` : ''}`;
}
function startExam(ids, opt = {}){
  const tutor = opt.tutor != null ? opt.tutor : QS.tutor, timed = opt.timed != null ? opt.timed : QS.timed;
  const dd = PX();
  X = {id: Date.now(), tutor, timed, sec: QS.sec, items: ids.map(id => ({id, sel: null, sub: false, fl: (dd.fg[id] || 0) > 0, st: [], t: 0, pm: permFor(id)})), at: 0, used: 0, done: false, review: false, nav: innerWidth >= 900};
  try { localStorage.removeItem(EX_KEY); } catch (e){}
  Tools.view = 'exam'; runClock(); exDraw();
}
/* a fresh order of the options every time the question comes round, so the answer
   is never remembered by its position; the first sitting is left in the written order */
function permFor(id){
  const q = QM[id]; if (!q || !q.o) return null;
  const n = q.o.length, seen = (PX().qb[id] || [0])[0] || 0;
  if (!seen) return null;
  const p = []; for (let i = 0; i < n; i++) p.push(i);
  for (let i = n - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; }
  let same = true; for (let i = 0; i < n; i++) if (p[i] !== i) same = false;
  if (same) { [p[0], p[n - 1]] = [p[n - 1], p[0]]; }
  return p;
}
const qView = (q, pm) => pm && q.o && pm.length === q.o.length
  ? Object.assign({}, q, {o: pm.map(i => q.o[i]), a: pm.indexOf(q.a)}) : q;
const shuffle = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--){ const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function saveExam(){ if (!X || X.done) return; try { localStorage.setItem(EX_KEY, JSON.stringify(X)); } catch (e){} }
function runClock(){
  clearInterval(xTimer);
  xTimer = setInterval(() => {
    if (!X || X.done || X.review || document.hidden) return;
    X.used++; X.items[X.at].t++;
    if (X.timed && X.used >= X.items.length * X.sec){ endExam(); return; }
    paintClock(); if (X.used % 10 === 0) saveExam();
  }, 1000);
}
function paintClock(){
  const el = $('#extime'); if (!el || !X) return;
  if (X.review){ el.innerHTML = `<small>Time used</small>${mmss(X.used)}`; return; }
  if (X.timed){ const left = X.items.length * X.sec - X.used; el.innerHTML = `<small>Block time left</small>${mmss(left)}`; el.classList.toggle('low', left <= 60); }
  else el.innerHTML = `<small>Time used</small>${mmss(X.used)}`;
}
function exDraw(){
  const it = X.items[X.at], q = qView(QM[it.id], it.pm), rev = X.review, shown = rev || (X.tutor && it.sub), last = X.at === X.items.length - 1;
  const nav = X.items.map((x, i) => { const qq = qView(QM[x.id], x.pm), sh = rev || (X.tutor && x.sub), ok = x.sel === qq.a; return `<button data-qi="${i}" class="${i === X.at ? 'cur ' : ''}${sh ? (x.sel == null ? 'om' : ok ? 'ok' : 'no') : x.sel != null ? 'ans' : ''}">${i + 1}${x.fl ? '<i></i>' : ''}</button>`; }).join('');
  const opts = q.o.map((o, k) => { let c = it.st.includes(k) ? 'st ' : ''; if (it.sel === k) c += 'sel '; if (shown){ if (k === q.a) c += 'right '; else if (it.sel === k) c += 'wrong '; } return `<div class="opt ${c}" data-opt="${k}" role="button" tabindex="0"><span class="l">${LET[k]}</span><span class="t">${o}</span>${shown ? '' : `<button class="sx" data-sx="${k}" title="Strike out" aria-label="Strike out ${LET[k]}">✕</button>`}</div>`; }).join('');
  const b = byId(q.b), h = PX().qb[q.id];
  const expl = shown ? `<div class="expl ${it.sel == null ? 'om' : it.sel === q.a ? 'ok' : 'no'}"><div class="vt">${it.sel == null ? 'Omitted' : it.sel === q.a ? 'Correct' : 'Incorrect'}</div><p><b>Answer ${LET[q.a]}:</b> ${q.o[q.a]}</p>${q.x ? `<p>${q.x}</p>` : ''}${q.pills && q.pills.length ? `<p class="qpill">${q.pills.map(x => `<span>${esc(x)}</span>`).join('')}${scopeOf(q).map(x => `<span class="sc">${x === 'final' ? 'Final' : 'End of Module'}</span>`).join('')}</p>` : ''}${q.ref ? `<p class="qref">${esc(q.ref)}</p>` : ''}${typeof hookHtml === 'function' ? hookHtml(q) : ''}<div class="src"><span><i style="background:${subjOf(q.b).color}"></i>${b.subj} · ${b.lec} · ${b.title}</span><span>${it.t ? 'Time on this question ' + mmss(it.t) : ''}${h && h[0] && !rev ? ' · answered ' + h[0] + '× before' : ''}</span><button class="lnk" data-ob="${q.b}">Open the lecture</button></div></div>` : '';
  TBOX.innerHTML = `<div class="ex ${X.nav ? 'navon' : ''}">
   <header class="exbar"><button class="exb ic" data-x="nav" aria-label="Question list">${ICO.list}</button>
    <div class="exitem"><b>Item ${X.at + 1} of ${X.items.length}</b><small>${rev ? 'Review' : X.tutor ? 'Tutor mode' : 'Test mode'}${X.timed ? ' · timed' : ''}</small></div>
    ${rev ? '' : `<button class="exb mk ${it.fl ? 'on' : ''}" data-x="flag">${ICO.flag}<span>${it.fl ? 'Marked' : 'Mark'}</span></button>`}
    <span class="sp"></span><div class="extime" id="extime"></div>
    ${rev ? '<button class="exb" data-x="results">Results</button>' : '<button class="exb end" data-x="end">End block</button>'}</header>
   <div class="exbody"><nav class="exnav">${nav}</nav>
    <main class="exq" id="exq"><div class="exin"><div class="stem">${q.q}</div><div class="opts">${opts}</div>${expl}</div></main></div>
   <footer class="exfoot"><button class="exb" data-x="prev" ${X.at ? '' : 'disabled'}>‹ Previous</button><span class="sp"></span>
    ${!rev && X.tutor && !it.sub ? `<button class="exb pri" data-x="submit" ${it.sel == null ? 'disabled' : ''}>Submit</button>` : ''}
    <button class="exb ${!X.tutor || it.sub || rev ? 'pri' : ''}" data-x="next">${last ? (rev ? 'Results' : 'End block') : 'Next ›'}</button></footer></div>`;
  paintClock(); saveExam();
}
function exGo(i){ if (!X) return; X.at = Math.max(0, Math.min(X.items.length - 1, i)); if (innerWidth < 900) X.nav = false; exDraw(); const m = $('#exq'); if (m) m.scrollTop = 0; }
function exConfirmEnd(){
  const un = X.items.filter(i => i.sel == null).length, fl = X.items.filter(i => i.fl).length;
  const d = document.createElement('div'); d.className = 'ov'; d.innerHTML = `<div class="box"><h2>End this block?</h2><p>${un ? `<b>${un}</b> question${un > 1 ? 's are' : ' is'} unanswered. ` : 'Every question is answered. '}${fl ? `<b>${fl}</b> marked for review.` : ''}</p><p style="color:var(--ink-2);font-size:.9em">Unanswered questions count against the score but stay unused in the bank.</p><div class="row" style="justify-content:flex-end"><button class="btn gh" data-c="0">Back to the test</button><button class="btn" data-c="1">End block</button></div></div>`;
  document.body.appendChild(d); d.onclick = e => { const c = e.target.closest('[data-c]'); if (!c && e.target !== d) return; d.remove(); if (c && c.dataset.c === '1') endExam(); };
}
function endExam(){
  if (!X || X.done) return; X.done = true; clearInterval(xTimer);
  const d = PX(), now = Date.now();
  record(X.items.filter(i => i.sel != null).map(i => [i.id, i.sel === qView(QM[i.id], i.pm).a]));
  X.items.forEach(i => { const was = (d.fg[i.id] || 0) > 0; if (i.fl && !was) d.fg[i.id] = now; else if (!i.fl && was) d.fg[i.id] = -now; });
  const c = X.items.filter(i => i.sel === qView(QM[i.id], i.pm).a).length;
  d.ex.push([now, c, X.items.length, X.used, (X.tutor ? 1 : 0) + (X.timed ? 2 : 0)]); if (d.ex.length > 40) d.ex = d.ex.slice(-40);
  Prog.save(); try { localStorage.removeItem(EX_KEY); } catch (e){}
  X.review = false; Tools.view = 'results'; drawTool(); TBOX.scrollTop = 0;
}
const ringSvg = (p, c = '#2e86de', sz = 120) => `<svg class="t-ring" viewBox="0 0 120 120" width="${sz}" height="${sz}"><circle cx="60" cy="60" r="50" fill="none" stroke="#e3ded0" stroke-width="12"/><circle cx="60" cy="60" r="50" fill="none" stroke="${c}" stroke-width="12" stroke-linecap="round" stroke-dasharray="${(p / 100 * 314.16).toFixed(1)} 314.16" ${p ? '' : 'stroke-opacity="0"'} transform="rotate(-90 60 60)"/><text x="60" y="58" text-anchor="middle" class="big">${p}%</text><text x="60" y="78" text-anchor="middle" class="sm">correct</text></svg>`;
function resHtml(){
  const its = X.items, n = its.length, ok = its.filter(i => i.sel === qView(QM[i.id], i.pm).a).length, om = its.filter(i => i.sel == null).length, p = pct(ok, n);
  const by = {}; its.forEach(i => { const q = qView(QM[i.id], i.pm), k = q.b; (by[k] = by[k] || {n: 0, c: 0}).n++; if (i.sel === q.a) by[k].c++; });
  const subj = {}; its.forEach(i => { const s = QM[i.id].s; (subj[s] = subj[s] || {n: 0, c: 0}).n++; if (i.sel === qView(QM[i.id], i.pm).a) subj[s].c++; });
  const wrongIds = its.filter(i => i.sel !== QM[i.id].a).map(i => i.id);
  return `<div class="t-head"><div><small>Test result</small><h1>${p >= 85 ? 'Excellent work.' : p >= 65 ? 'Good, keep going.' : 'Review and try again.'}</h1><p>${['Test', 'Tutor', 'Timed test', 'Timed tutor'][(X.tutor ? 1 : 0) + (X.timed ? 2 : 0)]} · ${new Date(X.id).toLocaleString([], {day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'})}</p></div></div>
   <div class="t-grid"><section class="t-card t-score">${ringSvg(p, p >= 65 ? '#1e9e62' : p >= 45 ? '#e0a422' : '#d64545')}<div class="t-kv"><div><small>Correct</small><b>${ok}</b></div><div><small>Incorrect</small><b>${n - ok - om}</b></div><div><small>Omitted</small><b>${om}</b></div><div><small>Time used</small><b>${mmss(X.used)}</b></div><div><small>Per question</small><b>${mmss(X.used / n)}</b></div></div>
    <div class="t-acts"><button class="btn" data-t="review">Review answers</button>${wrongIds.length ? `<button class="btn gh" data-t="retry">Retry ${wrongIds.length} wrong or skipped</button>` : ''}<button class="btn gh" data-tv="qb">New test</button></div></section>
   <section class="t-card"><h3>By subject</h3><table class="t-tab">${Object.entries(subj).map(([s, v]) => { const sc = MODULE.subjects.find(x => x.name === s); return `<tr><td><i class="dot" style="background:${sc ? sc.color : '#999'}"></i>${s}</td><td class="n">${v.c}/${v.n}</td><td class="w">${bar(pct(v.c, v.n), pct(v.c, v.n) >= 65 ? '#1e9e62' : pct(v.c, v.n) >= 45 ? '#e0a422' : '#d64545')}</td><td class="n"><b>${pct(v.c, v.n)}%</b></td></tr>`; }).join('')}</table>
    <h3 style="margin-top:14px">By lecture</h3><table class="t-tab">${Object.entries(by).map(([b, v]) => `<tr><td>${byId(b).short} · ${byId(b).title}</td><td class="n">${v.c}/${v.n}</td><td class="n"><b>${pct(v.c, v.n)}%</b></td></tr>`).join('')}</table></section>
   <section class="t-card wide"><h3>Every question</h3><table class="t-tab t-qs"><tr><th>#</th><th></th><th>Question</th><th>Lecture</th><th class="n">Time</th></tr>${its.map((i, k) => { const q = qView(QM[i.id], i.pm), st = i.sel == null ? 'om' : i.sel === q.a ? 'ok' : 'no'; return `<tr data-rq="${k}"><td>${k + 1}</td><td><span class="st ${st}">${st === 'ok' ? '✓' : st === 'no' ? '✗' : '–'}</span>${i.fl ? '<span class="fl" title="Marked">⚑</span>' : ''}</td><td class="qt">${strip(q.q).slice(0, 110)}</td><td>${byId(q.b).short}</td><td class="n">${mmss(i.t)}</td></tr>`; }).join('')}</table></section></div>`;
}

/* ----- mistakes and marked questions ----- */
function mistHtml(){
  const d = PX(), wrong = QB.filter(q => d.qb[q.id] && d.qb[q.id][2] === 0), flag = QB.filter(q => d.fg[q.id] > 0), list = mistTab === 'wrong' ? wrong : flag;
  const groups = {}; list.forEach(q => (groups[q.b] = groups[q.b] || []).push(q));
  return `<div class="t-head"><div><small>${MODULE.title}</small><h1>${mistTab === 'wrong' ? 'My mistakes' : 'Marked questions'}</h1><p>${mistTab === 'wrong' ? 'Questions you got wrong on your last try. Answer one correctly and it leaves this list.' : 'Questions you marked during a test.'}</p></div>
   <div class="seg">${[['wrong', 'Mistakes · ' + wrong.length], ['flag', 'Marked · ' + flag.length]].map(t => `<button data-mt="${t[0]}" class="${mistTab === t[0] ? 'on' : ''}">${t[1]}</button>`).join('')}</div></div>
   ${list.length ? `<div class="t-resume"><div><b>${list.length} question${list.length > 1 ? 's' : ''}.</b> Retry them as a tutor test, with the explanation after each.</div><button class="btn" data-retry="all">Retry all</button>${list.filter(q => q.src === 'bank').length ? `<button class="btn gh" data-t="anki">Send to Anki</button>` : ''}</div>${ankiOpen ? ankiPanel(list) : ''}` : `<div class="t-card t-empty">${mistTab === 'wrong' ? 'No mistakes yet. Take a test from the question bank, or finish a lecture quiz, and the ones you miss collect here.' : 'Nothing marked. Use the Mark button during a test.'}</div>`}
   ${Object.entries(groups).map(([b, qs]) => `<section class="t-card"><h3><i class="dot" style="background:${subjOf(b).color}"></i>${byId(b).short} · ${byId(b).title}<span class="sp"></span><button class="lnk" data-retry="${b}">Retry ${qs.length}</button><button class="lnk" data-ob="${b}">Open the lecture</button></h3>
     ${qs.map(q => { const h = d.qb[q.id]; return `<details class="t-mq"><summary><span>${q.q}</span><small>${h ? `right ${h[1]} of ${h[0]}` : 'not answered yet'}</small></summary><p class="ans"><b>Answer ${LET[q.a]}:</b> ${q.o[q.a]}</p>${q.x ? `<p>${q.x}</p>` : ''}${typeof hookHtml === 'function' ? hookHtml(q) : ''}${mistTab === 'flag' ? `<button class="lnk" data-unflag="${q.id}">Remove the mark</button>` : ''}</details>`; }).join('')}</section>`).join('')}`;
}

/* ----- flashcards: spaced repetition ----- */
const FC_KEY = 'helpers.' + MODULE.id + '.fcset';
let FS = {off: [], newN: 20}; try { Object.assign(FS, JSON.parse(localStorage.getItem(FC_KEY) || '{}')); } catch (e){}
const saveFS = () => { try { localStorage.setItem(FC_KEY, JSON.stringify(FS)); } catch (e){} };
function fcCounts(bookIds){
  const d = PX(), set = new Set(bookIds), today = dayNo(); let due = 0, nw = 0, learnt = 0, total = 0;
  for (const c of CARDS){ if (!set.has(c.b)) continue; total++; const s = d.fc[c.id]; if (!s || !s[3]) nw++; else { if (s[0] <= today) due++; if (s[1] >= 7) learnt++; } }
  return {due, nw, learnt, total};
}
function fcHtml(){
  const off = new Set(FS.off), on = BOOKS.filter(b => !off.has(b.id)).map(b => b.id), c = fcCounts(on), all = fcCounts(BOOKS.map(b => b.id)), take = Math.min(FS.newN, c.nw);
  return `<div class="t-head"><div><small>${MODULE.title}</small><h1>Flashcards</h1><p>${CARDS.length} cards made from the recall tables and tap-to-reveal cards in the books. ${all.learnt} learnt so far.</p></div></div>
   <div class="t-grid"><section class="t-card t-fcgo"><div class="t-kv"><div><small>Due today</small><b>${c.due}</b></div><div><small>New</small><b>${c.nw}</b></div><div><small>Learnt</small><b>${c.learnt}</b></div></div>
     <div class="t-row"><span class="t-lbl">New cards per session</span><div class="seg">${[10, 20, 40].map(n => `<button data-newn="${n}" class="${FS.newN === n ? 'on' : ''}">${n}</button>`).join('')}</div></div>
     <div class="t-acts"><button class="btn big" data-t="study" ${c.due + take ? '' : 'disabled'}>Study ${c.due + take} card${c.due + take === 1 ? '' : 's'}</button><button class="btn gh" data-t="cram" ${c.total ? '' : 'disabled'}>Cram all ${c.total}</button></div>
     <p class="t-hint">Rate each card honestly: Again brings it back in this session; Good and Easy push it days or weeks ahead. Scheduling uses <b>FSRS</b>, the same algorithm Anki uses, so the gap after each card is set by how well you actually know it. Cram goes through the cards without changing the schedule.</p></section>
   <section class="t-card"><h3>Lectures <span class="sp"></span><button class="lnk" data-fall="1">Select all</button><button class="lnk" data-fall="0">Clear</button></h3><div class="t-fclist">${MODULE.subjects.map(s => `<div class="t-fcs"><b style="--c:${s.color}">${s.name}</b>${s.lectures.filter(l => byId(l.id)).map(l => { const k = fcCounts([l.id]); return `<label class="t-chk sm"><input type="checkbox" data-fb="${l.id}" ${off.has(l.id) ? '' : 'checked'}><i></i><span>${l.lec.replace('Lecture ', 'L')} · ${l.title}</span><em>${k.due ? `<b>${k.due} due</b> · ` : ''}${k.total}</em></label>`; }).join('')}</div>`).join('')}</div></section></div>`;
}
function fcStart(cram){
  const off = new Set(FS.off), d = PX(), today = dayNo();
  const pool = CARDS.filter(c => !off.has(c.b));
  let q;
  if (cram) q = shuffle(pool).map(c => c.id);
  else { const due = shuffle(pool.filter(c => d.fc[c.id] && d.fc[c.id][3] && d.fc[c.id][0] <= today)).map(c => c.id), nw = pool.filter(c => !d.fc[c.id] || !d.fc[c.id][3]).slice(0, FS.newN).map(c => c.id); q = due.concat(nw); }
  FC = {q, cram, done: 0, again: 0, flip: false, n: q.length}; Tools.view = 'card'; cardDraw();
}
/* ---- scheduling ----------------------------------------------------------
   FSRS-6 (ts-fsrs, MIT) when the library is present, otherwise the original
   SM-2 ladder. The stored record keeps its first five slots unchanged, so
   sync, XP and every existing student schedule carry over untouched:
     [due, ivl, ease, reps, t,  S, D, lapses, state]
      0    1    2     3     4   5  6  7       8                             */
const SM2 = (s, g) => {
  const [, ivl = 0, ease = 250, reps = 0] = s || [];
  if (g === 0) return {ivl: 0, ease: Math.max(130, ease - 20)};
  if (!reps || ivl === 0) return {ivl: [0, 1, 1, 4][g], ease: ease + (g === 3 ? 15 : g === 1 ? -15 : 0)};
  if (g === 1) return {ivl: Math.max(ivl + 1, Math.round(ivl * 1.2)), ease: Math.max(130, ease - 15)};
  if (g === 2) return {ivl: Math.max(ivl + 1, Math.round(ivl * ease / 100)), ease};
  return {ivl: Math.max(ivl + 2, Math.round(ivl * ease / 100 * 1.3)), ease: ease + 15};
};
const DAYMS = 86400000;
let _F = null;
function fsrsReady(){
  if (_F !== null) return _F;
  try {
    const L = window.FSRSLIB;
    /* no sub-day learning steps: this book schedules in whole days */
    _F = L ? L.fsrs(L.generatorParameters({enable_fuzz: true, maximum_interval: 365,
          learning_steps: [], relearning_steps: []})) : false;
  } catch (e){ _F = false; }
  return _F;
}
/* build an FSRS card from the stored record, seeding stability from the
   interval the student already has so nobody's schedule is reset */
function fsrsCard(s, now){
  const L = window.FSRSLIB, c = L.createEmptyCard(now);
  if (!s || !s[3]) return c;
  const ivl = Math.max(1, s[1] || 1), ease = s[2] || 250;
  if (s.length > 8 && s[5] > 0){                       // already on FSRS
    c.stability = s[5]; c.difficulty = s[6];
    c.lapses = s[7] || 0; c.state = s[8];
  } else {                                             // first time: migrate
    c.stability = ivl;
    c.difficulty = Math.min(10, Math.max(1, 11 - (ease - 130) / 20));
    c.state = L.State.Review; c.lapses = 0;
  }
  c.reps = s[3]; c.scheduled_days = ivl;
  c.last_review = new Date(now.getTime() - ivl * DAYMS);
  c.due = new Date(now.getTime());
  return c;
}
function nextIvl(s, g){
  const F = fsrsReady();
  if (!F) return SM2(s, g);
  try {
    const now = new Date(), rec = F.repeat(fsrsCard(s, now), now)[g + 1].card;
    const ivl = Math.max(0, Math.round((rec.due - now) / DAYMS));
    /* round S and D: the whole fc map syncs inside one Firestore document,
       and raw floats would triple its size for no scheduling benefit */
    const r2 = n => Math.round(n * 100) / 100;
    return {ivl, ease: (s && s[2]) || 250, S: r2(rec.stability), D: r2(rec.difficulty),
            lapses: rec.lapses, state: rec.state};
  } catch (e){ return SM2(s, g); }
}
const ivlLbl = n => n === 0 ? '<1 day' : n === 1 ? '1 day' : n < 30 ? n + ' days' : n < 365 ? Math.round(n / 30) + ' mo' : (n / 365).toFixed(1) + ' y';
function cardDraw(){
  if (!FC.q.length){
    Tools.view = 'cards'; tframe('cards', `<div class="t-card t-empty t-fin"><h2>Session done.</h2><p>${FC.done} card${FC.done === 1 ? '' : 's'} reviewed${FC.again ? `, ${FC.again} brought back with Again` : ''}.</p><div class="t-acts" style="justify-content:center"><button class="btn" data-tv="cards">Back to flashcards</button><button class="btn gh" data-t="close">Library</button></div></div>`); FC = null; return;
  }
  const c = CM[FC.q[0]], s = PX().fc[c.id], b = byId(c.b);
  const btn = FC.cram ? `<button class="g g0" data-g="0">Again</button><button class="g g2" data-g="2">Got it</button>` : [0, 1, 2, 3].map(g => `<button class="g g${g}" data-g="${g}"><b>${['Again', 'Hard', 'Good', 'Easy'][g]}</b><small>${g === 0 ? 'this session' : ivlLbl(nextIvl(s, g).ivl)}</small></button>`).join('');
  TBOX.innerHTML = `<div class="fcx"><header class="exbar"><button class="exb" data-tv="cards">${ICO.back}<span>Flashcards</span></button><div class="exitem"><b>${FC.q.length} left</b><small>${FC.cram ? 'Cram · schedule unchanged' : 'Spaced repetition'}</small></div><span class="sp"></span><span class="t-pbar">${bar(pct(FC.done, FC.done + FC.q.length))}</span></header>
   <main class="fcm"><div class="fcard ${FC.flip ? 'flip' : ''}" data-t="flip"><div class="ctx"><i style="background:${subjOf(c.b).color}"></i>${b.short} · ${esc(c.pt)}</div>
     <div class="front">${c.k ? `<span>${c.k}</span>` : ''}<b>${c.f}</b></div>
     ${FC.flip ? `<div class="back">${c.a}</div>` : '<div class="tap">Tap or press Space to show the answer</div>'}</div>
     ${FC.flip ? `<div class="grades">${btn}</div><p class="t-hint" style="text-align:center">Keys 1–4 · <button class="lnk" data-obp="${c.b}:${c.p}">open this page in the book</button></p>` : `<div class="grades"><button class="btn big" data-t="flip">Show answer</button></div>`}</main></div>`;
}
function grade(g){
  if (!FC || !FC.flip) return; const id = FC.q.shift(), d = PX(); FC.flip = false; FC.done++;
  if (!FC.cram){
    const s = d.fc[id], r = nextIvl(s, g), rec = [dayNo() + r.ivl, r.ivl, r.ease, (s ? s[3] : 0) + 1, Date.now()];
    if (r.S) rec.push(r.S, r.D, r.lapses, r.state);
    d.fc[id] = rec; Prog.save();
  }
  if (g === 0){ FC.again++; FC.q.splice(Math.min(3, FC.q.length), 0, id); }
  cardDraw();
}

/* ----- search ----- */
function srchHtml(){
  return `<div class="t-head"><div><small>${MODULE.title}</small><h1>Search the books</h1></div></div>
   <div class="t-search">${ICO.find}<input id="tq" type="search" placeholder="Try: surfactant, Ghon, emphysema, Haldane…" value="${esc(srchQ)}" autocomplete="off" enterkeyhint="search"></div><div id="tres">${srchRes()}</div>`;
}
const srchTerms = () => srchQ.trim().toLowerCase().split(/\s+/).filter(t => t.length > 1);
const srchQs = terms => QB.filter(qq => terms.every(t => strip(qq.q + ' ' + qq.o.join(' ') + ' ' + qq.x).toLowerCase().includes(t)));
function srchRes(){
  if (!IDX) buildIdx();
  const q = srchQ.trim().toLowerCase(), terms = q.split(/\s+/).filter(t => t.length > 1);
  let res = [], qs = [];
  if (terms.length){
    res = IDX.filter(x => terms.every(t => x.low.includes(t))).map(x => ({x, s: terms.reduce((n, t) => n + (x.t.toLowerCase().includes(t) ? 5 : 0) + (x.low.split(t).length - 1), 0)})).sort((a, b) => b.s - a.s).slice(0, 60);
    qs = srchQs(terms);
  }
  const mark = s => { let h = esc(s); terms.forEach(t => { h = h.replace(new RegExp('(' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi'), '<mark>$1</mark>'); }); return h; };
  const snip = txt => { const low = txt.toLowerCase(), i = Math.max(0, low.indexOf(terms[0]) - 70); return (i ? '… ' : '') + txt.slice(i, i + 220) + (i + 220 < txt.length ? ' …' : ''); };
  return `${!terms.length ? `<p class="t-hint" style="color:#d9cfc0">Searches every page of all ${BOOKS.length} lectures and the ${QB.length} questions in the bank.</p>` :
   `<p class="t-hint" style="color:#d9cfc0">${res.length} page${res.length === 1 ? '' : 's'}${res.length === 60 ? ' (first 60)' : ''} · ${qs.length} question${qs.length === 1 ? '' : 's'}${qs.length ? ` · <button class="lnk light" data-t="srchq">Practise these ${qs.length} questions</button>` : ''}</p>
   <div class="t-res">${res.map(({x}) => { const b = byId(x.b); return `<button class="t-hit" data-obp="${x.b}:${x.p}"><span class="w"><i style="background:${subjOf(x.b).color}"></i>${b.short} · ${b.title} · page ${x.p + 1}</span><b>${mark(x.t)}</b><span class="sn">${mark(snip(x.txt))}</span></button>`; }).join('')}</div>`}`;
}

/* ----- performance ----- */
function perfHtml(){
  const d = PX(), used = QB.filter(q => d.qb[q.id]), right = used.filter(q => d.qb[q.id][2] === 1).length, x = xpOf(d), fcn = fcCounts(BOOKS.map(b => b.id));
  const rows = MODULE.subjects.map(s => { const qs = QB.filter(q => q.s === s.name), u = qs.filter(q => d.qb[q.id]), r = u.filter(q => d.qb[q.id][2] === 1).length; return {s, qs, u, r}; });
  const weak = BOOKS.map(b => { const qs = QB.filter(q => q.b === b.id), u = qs.filter(q => d.qb[q.id]); return {b, n: u.length, r: u.filter(q => d.qb[q.id][2] === 1).length}; }).filter(o => o.n >= 3).sort((a, b) => a.r / a.n - b.r / b.n).slice(0, 4);
  const days = [...Array(28)].map((_, i) => dayKey(Date.now() - (27 - i) * 864e5)), act = new Set(d.d);
  return `<div class="t-head"><div><small>${MODULE.title}</small><h1>Your performance</h1><p>Everything here comes from this account${Sync.state === 'in' ? ' on every device you use' : ' on this device'}.</p></div></div>
   <div class="t-kpis">${[['Questions used', used.length + ' / ' + QB.length], ['Correct (last try)', used.length ? pct(right, used.length) + '%' : '–'], ['Tests taken', d.ex.length], ['Cards learnt', fcn.learnt], ['Day streak', streak(d)], ['XP', x.xp]].map(k => `<div class="t-card"><small>${k[0]}</small><b>${k[1]}</b></div>`).join('')}</div>
   <div class="t-grid"><section class="t-card wide"><h3>By subject</h3><table class="t-tab t-perf"><tr><th>Subject</th><th class="n">Used</th><th class="w">Usage</th><th class="n">Correct</th><th class="w">Accuracy</th></tr>
    ${rows.map(o => `<tr class="t-sr" data-po="${esc(o.s.name)}"><td><i class="dot" style="background:${o.s.color}"></i>${o.s.name} <small>${perfOpen === o.s.name ? '▾' : '▸'}</small></td><td class="n">${o.u.length}/${o.qs.length}</td><td class="w">${bar(pct(o.u.length, o.qs.length), '#9cc2ff')}</td><td class="n"><b>${o.u.length ? pct(o.r, o.u.length) + '%' : '–'}</b></td><td class="w">${o.u.length ? bar(pct(o.r, o.u.length), pct(o.r, o.u.length) >= 65 ? '#1e9e62' : pct(o.r, o.u.length) >= 45 ? '#e0a422' : '#d64545') : ''}</td></tr>` +
      (perfOpen === o.s.name ? o.s.lectures.filter(l => byId(l.id)).map(l => { const qs = QB.filter(q => q.b === l.id), u = qs.filter(q => d.qb[q.id]), r = u.filter(q => d.qb[q.id][2] === 1).length; return `<tr class="t-lr"><td>${l.lec} · ${l.title}</td><td class="n">${u.length}/${qs.length}</td><td class="w">${bar(pct(u.length, qs.length), '#9cc2ff')}</td><td class="n">${u.length ? pct(r, u.length) + '%' : '–'}</td><td class="w">${u.length ? bar(pct(r, u.length), pct(r, u.length) >= 65 ? '#1e9e62' : pct(r, u.length) >= 45 ? '#e0a422' : '#d64545') : ''}</td></tr>`; }).join('') : '')).join('')}</table></section>
   <section class="t-card"><h3>Weakest lectures</h3>${weak.length ? weak.map(o => `<div class="t-weak"><span>${o.b.short} · ${o.b.title}</span><b>${pct(o.r, o.n)}%</b><button class="lnk" data-retry="${o.b.id}" data-all-q="1">Practise</button></div>`).join('') : '<p class="t-hint">Answer at least three questions from a lecture to see it here.</p>'}</section>
   <section class="t-card"><h3>Last four weeks</h3><div class="t-cal">${days.map(k => `<i class="${act.has(k) ? 'on' : ''}" title="${k}"></i>`).join('')}</div><p class="t-hint">A filled square is a day you studied. ${streak(d) ? 'Current streak: ' + streak(d) + ' day' + (streak(d) > 1 ? 's' : '') + '.' : 'Study today to start a streak.'}</p></section>
   <section class="t-card wide"><h3>How XP is counted</h3><p class="t-hint" style="margin:0">1 per page read · 10 per lecture finished · 3 per correct answer in your best lecture quiz · 5 per bank question you have ever answered correctly · 1 per flashcard reviewed · 2 more once a card is learnt (interval of a week or more). Repeating the same questions or pages does not add more, so the leaderboard rewards covering the material.</p>
    <p class="t-hint">Your XP: <b>${x.pg}</b> pages · <b>${x.fin}</b> lectures finished · <b>${x.qz}</b> quiz points · <b>${x.qc}</b> questions mastered · <b>${x.fc}</b> cards reviewed · <b>${x.fm}</b> learnt = <b>${x.xp} XP</b>.</p>
    <div class="t-acts"><a class="btn gh" href="../board/" style="text-decoration:none">Open the leaderboard</a><button class="btn gh" data-t="reset">Reset question bank history</button></div></section></div>`;
}

/* ----- events ----- */
function openBookAt(id, p){ closeTool(); at = p || 0; openBook(id, true); }
TBOX.addEventListener('click', e => {
  const t = e.target;
  const sx = t.closest('[data-sx]'); if (sx && X){ e.stopPropagation(); const it = X.items[X.at], k = +sx.dataset.sx; it.st = it.st.includes(k) ? it.st.filter(x => x !== k) : it.st.concat(k); if (it.sel === k && it.st.includes(k)) it.sel = null; return exDraw(); }
  const op = t.closest('[data-opt]'); if (op && X && Tools.view === 'exam'){ const it = X.items[X.at]; if (X.review || (X.tutor && it.sub)) return; const k = +op.dataset.opt; it.sel = k; it.st = it.st.filter(x => x !== k); return exDraw(); }
  const qi = t.closest('[data-qi]'); if (qi) return exGo(+qi.dataset.qi);
  const xb = t.closest('[data-x]'); if (xb && X){
    const a = xb.dataset.x, it = X.items[X.at];
    if (a === 'nav'){ X.nav = !X.nav; return exDraw(); }
    if (a === 'flag'){ it.fl = !it.fl; return exDraw(); }
    if (a === 'prev') return exGo(X.at - 1);
    if (a === 'submit'){ if (it.sel == null) return; it.sub = true; return exDraw(); }
    if (a === 'next'){ if (X.at === X.items.length - 1){ if (X.review){ Tools.view = 'results'; return drawTool(); } return exConfirmEnd(); } return exGo(X.at + 1); }
    if (a === 'end') return exConfirmEnd();
    if (a === 'results'){ Tools.view = 'results'; return drawTool(); }
  }
  const tv = t.closest('[data-tv]'); if (tv){ FC = null; Tools.view = tv.dataset.tv; drawTool(); TBOX.scrollTop = 0; return; }
  const ob = t.closest('[data-ob]'); if (ob) return openBookAt(ob.dataset.ob, 0);
  const obp = t.closest('[data-obp]'); if (obp){ const [b, p] = obp.dataset.obp.split(':'); return openBookAt(b, +p); }
  if (t.closest('[data-tv]')) PR = null;
  const pl = t.closest('[data-pool]'); if (pl){ QS.pool = pl.dataset.pool; saveQS(); return drawTool(); }
  const esx = t.closest('[data-scope]'); if (esx){ QS.scope = esx.dataset.scope; saveQS(); return drawTool(); }
  const qsr = t.closest('[data-qsrc]'); if (qsr){ QS.src = qsr.dataset.qsrc; saveQS(); return drawTool(); }
  const sc = t.closest('[data-sec]'); if (sc){ QS.sec = +sc.dataset.sec; saveQS(); return drawTool(); }
  const lc = t.closest('[data-lec]'); if (lc){ const id = lc.dataset.lec; QS.off = QS.off.includes(id) ? QS.off.filter(x => x !== id) : QS.off.concat(id); saveQS(); return drawTool(); }
  const al = t.closest('[data-all]'); if (al){ QS.off = al.dataset.all === '1' ? [] : BOOKS.map(b => b.id); saveQS(); return drawTool(); }
  const fa = t.closest('[data-fall]'); if (fa){ FS.off = fa.dataset.fall === '1' ? [] : BOOKS.map(b => b.id); saveFS(); return drawTool(); }
  const nn = t.closest('[data-newn]'); if (nn){ FS.newN = +nn.dataset.newn; saveFS(); return drawTool(); }
  const mt = t.closest('[data-mt]'); if (mt){ mistTab = mt.dataset.mt; return drawTool(); }
  const uf = t.closest('[data-unflag]'); if (uf){ PX().fg[uf.dataset.unflag] = -Date.now(); Prog.save(); return drawTool(); }
  const po = t.closest('[data-po]'); if (po){ perfOpen = perfOpen === po.dataset.po ? '' : po.dataset.po; return drawTool(); }
  const rt = t.closest('[data-retry]'); if (rt){
    const d = PX(), b = rt.dataset.retry;
    let ids = rt.dataset.allQ ? QB.filter(q => q.b === b).map(q => q.id) : (mistTab === 'wrong' ? QB.filter(q => d.qb[q.id] && d.qb[q.id][2] === 0) : QB.filter(q => d.fg[q.id] > 0)).filter(q => b === 'all' || q.b === b).map(q => q.id);
    if (ids.length) startExam(shuffle(ids), {tutor: true, timed: false}); return;
  }
  const rq = t.closest('[data-rq]'); if (rq && X){ X.review = true; Tools.view = 'exam'; X.at = +rq.dataset.rq; return exDraw(); }
  const g = t.closest('[data-g]'); if (g) return grade(+g.dataset.g);
  const act = t.closest('[data-t]'); if (!act) return;
  const a = act.dataset.t;
  if (a === 'close') return closeTool();
  if (a === 'start'){
    const av = qbAvail(); if (!av.length) return;
    const d = PX(), want = Math.min(QS.n, av.length);
    const ranked = shuffle(av).sort((p, q) => (d.qb[p.id] ? 1 : 0) - (d.qb[q.id] ? 1 : 0));
    if (!QS.mix) return startExam(shuffle(ranked.slice(0, want).map(q => q.id)));
    /* take in rotation so every chosen lecture is represented, then order so
       neighbours come from different lectures wherever that is possible */
    const by = {}; ranked.forEach(q => (by[q.b] = by[q.b] || []).push(q));
    const keys = shuffle(Object.keys(by)), pick = [];
    for (let i = 0; pick.length < want; i++){
      let moved = false;
      for (const k of keys){ if (by[k][i]){ pick.push(by[k][i]); moved = true; if (pick.length === want) break; } }
      if (!moved) break;
    }
    const left = pick.slice(), out = [];
    while (left.length){
      let j = left.findIndex(q => !out.length || q.b !== out[out.length - 1].b);
      if (j < 0) j = 0;
      out.push(left.splice(j, 1)[0]);
    }
    return startExam(out.map(q => q.id));
  }
  if (a === 'resume'){ try { X = JSON.parse(localStorage.getItem(EX_KEY)); } catch (e){ X = null; } if (X){ X.nav = innerWidth >= 900; Tools.view = 'exam'; runClock(); exDraw(); } return; }
  if (a === 'discard'){ try { localStorage.removeItem(EX_KEY); } catch (e){} return drawTool(); }
  if (a === 'review'){ X.review = true; X.at = 0; Tools.view = 'exam'; return exDraw(); }
  if (a === 'retry'){ const ids = X.items.filter(i => i.sel !== QM[i.id].a).map(i => i.id); return startExam(shuffle(ids), {tutor: true, timed: false}); }
  if (a === 'study') return fcStart(false);
  if (a === 'cram') return fcStart(true);
  if (a === 'flip'){ if (FC && !FC.flip){ FC.flip = true; cardDraw(); } return; }
  if (a === 'srchq'){ const ids = srchQs(srchTerms()).map(q => q.id); if (ids.length) startExam(shuffle(ids), {tutor: true, timed: false}); return; }
  if (a === 'reset'){ if (act.dataset.sure !== '1'){ act.dataset.sure = '1'; act.textContent = 'Tap again to reset: answers, marks and test history'; return; } const d = PX(); d.qb = {}; d.fg = {}; d.ex = []; Prog.save(); return drawTool(); }
});
TBOX.addEventListener('contextmenu', e => { const op = e.target.closest('[data-opt]'); if (!op || !X || Tools.view !== 'exam' || X.review) return; const it = X.items[X.at]; if (X.tutor && it.sub) return; e.preventDefault(); const k = +op.dataset.opt; it.st = it.st.includes(k) ? it.st.filter(x => x !== k) : it.st.concat(k); if (it.sel === k) it.sel = null; exDraw(); });
TBOX.addEventListener('change', e => {
  const t = e.target;
  if (t.dataset.qs){ QS[t.dataset.qs] = t.checked; saveQS(); return drawTool(); }
  if (t.dataset.subj != null){ const s = MODULE.subjects.find(x => x.name === t.dataset.subj), ids = s.lectures.map(l => l.id); QS.off = t.checked ? QS.off.filter(x => !ids.includes(x)) : [...new Set(QS.off.concat(ids))]; saveQS(); return drawTool(); }
  if (t.dataset.fb){ const id = t.dataset.fb; FS.off = t.checked ? FS.off.filter(x => x !== id) : FS.off.concat(id); saveFS(); return drawTool(); }
});
TBOX.addEventListener('input', e => {
  const t = e.target;
  if (t.dataset.qn != null){ QS.n = +t.value; saveQS(); const o = $('#qnout'); if (o) o.textContent = t.value; const h = t.closest('.t-start').querySelector('.t-hint'); if (h && QS.timed) h.firstChild.textContent = `Block time ${mmss(QS.n * QS.sec)}.`; return; }
  if (t.id === 'tq'){ srchQ = t.value; clearTimeout(t._d); t._d = setTimeout(() => { const r = $('#tres'); if (r) r.innerHTML = srchRes(); }, 140); }
});
document.addEventListener('keydown', e => {
  if (!Tools.on) return;
  if (e.target.tagName === 'INPUT' && e.target.type !== 'checkbox' && e.target.type !== 'range'){ if (e.key === 'Escape'){ e.target.blur(); } return; }
  if (Tools.view === 'exam' && X && !document.querySelector('body > .ov')){
    const it = X.items[X.at], k = e.key.toLowerCase(), q = QM[it.id];
    if (/^[a-h]$/.test(k) && LET.indexOf(k.toUpperCase()) < q.o.length && !X.review && !(X.tutor && it.sub)){ it.sel = LET.indexOf(k.toUpperCase()); return exDraw(); }
    if (/^[1-8]$/.test(k) && +k <= q.o.length && !X.review && !(X.tutor && it.sub)){ it.sel = +k - 1; return exDraw(); }
    if (k === 'arrowright' || k === 'n'){ e.preventDefault(); return X.at < X.items.length - 1 ? exGo(X.at + 1) : null; }
    if (k === 'arrowleft' || k === 'p'){ e.preventDefault(); return exGo(X.at - 1); }
    if (k === 'm' && !X.review){ it.fl = !it.fl; return exDraw(); }
    if (k === 'enter'){ e.preventDefault(); if (!X.review && X.tutor && !it.sub){ if (it.sel != null){ it.sub = true; exDraw(); } return; } return X.at < X.items.length - 1 ? exGo(X.at + 1) : (X.review ? (Tools.view = 'results', drawTool()) : exConfirmEnd()); }
    return;
  }
  if (Tools.view === 'card' && FC){
    if (e.key === ' ' || e.key === 'Enter'){ e.preventDefault(); if (!FC.flip){ FC.flip = true; cardDraw(); } else if (!FC.cram) grade(2); else grade(2); return; }
    if (FC.flip && /^[1-4]$/.test(e.key)){ const g = +e.key - 1; if (FC.cram) grade(g === 0 ? 0 : 2); else grade(g); }
    return;
  }
  if (e.key === 'Escape') closeTool();
});
window.addEventListener('beforeunload', () => { if (X && !X.done) saveExam(); });

/* the strip of tools under the library heading */
function toolStrip(){
  const d = PX(), wrong = QB.filter(q => d.qb[q.id] && d.qb[q.id][2] === 0).length, fcn = fcCounts(BOOKS.map(b => b.id)), used = QB.filter(q => d.qb[q.id]).length, x = xpOf(d), st = streak(d);
  const lb = BOOKS.filter(x => hasLearn(x.id)), lsec = lb.reduce((n, x) => n + LEARN[x.id].secs.length, 0), lgot = lb.reduce((n, x) => n + lDone(x.id), 0);
  const it = [['qb', ICO.q, 'Question bank', qdueN() ? `${qdueN()} due again` : used ? `${used} of ${QB.length} used` : `${QB.length} questions`], ['mist', ICO.x, 'Mistakes', wrong ? wrong + ' to retry' : 'none yet'], ['cards', ICO.cards, 'Flashcards', fcn.due ? fcn.due + ' due today' : CARDS.length + ' cards'], ['search', ICO.find, 'Search', 'every page'], ['vault', ICO.cards, 'Mnemonics', (typeof MNEM !== 'undefined' ? Object.values(MNEM).reduce((a, x) => a + x.length, 0) : 0) + ' hooks'], ['team', ICO.cup, 'Team mode', 'host a session'], ['perf', ICO.chart, 'Performance', x.xp + ' XP' + (st ? ' · ' + st + '-day streak' : '')]];
  const pc = planCount();
  return `<div class="tstrip"><button class="tplan" data-plan=""><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18M8 14h3M8 17h6"/></svg><b>Study plan</b><small>${pc.done ? `${pc.done} of ${pc.total} tasks done` : '3 weeks, day by day'}</small></button>${lb.length ? `<button class="tlrn" data-learn="">${ICO.learn}<b>Learn mode</b><small>${lgot ? `${lgot} of ${lsec} rounds done` : `${lb.length} lecture${lb.length > 1 ? 's' : ''} ready`}</small></button>` : ''}${it.map(t => `<button data-tool="${t[0]}">${t[1]}<b>${t[2]}</b><small>${t[3]}</small></button>`).join('')}<a href="../board/">${ICO.cup}<b>Leaderboard</b><small>this week</small></a></div>`;
}
document.addEventListener('click', e => { const b = e.target.closest('[data-tool]'); if (b){ closeOv(); openTool(b.dataset.tool); } });

/* start once every part of the page is defined */
if (document.fonts && document.fonts.ready) Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1200))]).then(start); else start();

/* ---------- practical: the lab photo slides, question side then answer side ---------- */
const PRACL = (() => {
  if (typeof PRAC === 'undefined') return [];
  const m = new Map();
  PRAC.forEach(c => { const k = c.s + '|' + c.l; if (!m.has(k)) m.set(k, {s: c.s, l: c.l, n: 0, cards: []}); const g = m.get(k); g.n++; g.cards.push(c); });
  return [...m.values()];
})();
const PRD = () => { const d = PX(); d.pr = d.pr || {}; return d.pr; };
let PR = null;
const pracOn = () => typeof PRAC !== 'undefined' && PRAC.length;
const SUBC = n => (MODULE.subjects.find(s => s.name === n) || {}).color || '#8c92a2';

function pracHtml(){
  const d = PRD(), seen = Object.keys(d).length;
  return `<div class="t-head"><div><small>${MODULE.title}</small><h1>Practical</h1>
    <p>${PRAC.length} slides from ${PRACL.length} labs · ${seen} seen. The slide comes up with its labels covered; uncover it when you have named them.</p></div></div>
   <div class="t-grid">${PRACL.map((g, i) => { const done = g.cards.filter(c => d[c.i]).length;
     return `<button class="t-card prl" data-prl="${i}" style="--c:${SUBC(g.s)}">
       <span class="pl-s">${esc(g.s)}</span><b>${esc(g.l)}</b>
       <span class="pl-n">${g.n} slides${done ? ` · ${done} seen` : ''}</span>
       ${bar(pct(done, g.n), SUBC(g.s))}</button>`; }).join('')}</div>
   <div class="t-foot"><button class="btn big" data-prl="all">Shuffle every lab</button></div>`;
}
function pracOpen(which){
  const cards = which === 'all' ? PRAC.slice() : PRACL[which].cards.slice();
  PR = {q: shuffle(cards.map(c => c.i)), at: 0, show: false, which};
  Tools.view = 'prac'; drawTool();
}
function pracDraw(){
  const id = PR.q[PR.at], c = PRAC[id], d = PRD();
  const img = f => slideImg(f, 'prim', true);
  TBOX.innerHTML = `<div class="ex">
   <header class="exbar"><button class="exb" data-pr="back">${ICO.back}<span>All labs</span></button>
    <div class="exitem"><b>${esc(c.h)}</b><small>Slide ${PR.at + 1} of ${PR.q.length}${c.o ? ' · ' + esc(c.o) : ''}</small></div>
    <span class="sp"></span><span class="lxdots">${PR.q.map((x, i) => `<i class="${d[x] ? 'on' : ''}${i === PR.at ? ' cur' : ''}"></i>`).slice(0, 24).join('')}</span></header>
   <main class="exbody prbody">
    <div class="prwrap">${img(PR.show ? c.a : c.q)}</div>
    ${PR.show ? '' : '<p class="t-hint ctr">Name every label out loud first. Then uncover it.</p>'}
   </main>
   <footer class="exfoot"><button class="exb" data-pr="prev" ${PR.at ? '' : 'disabled'}>‹ Previous</button><span class="sp"></span>
    ${PR.show ? `<button class="btn gh" data-pr="again">Not yet</button><button class="btn" data-pr="got">I had it ›</button>`
      : `<button class="btn big" data-pr="show">Uncover the labels</button>`}</footer></div>`;
  const nx = PR.q[PR.at + 1];
  slidePrefetch(PR.show ? null : c.a, nx != null ? PRAC[nx].q : null);
}
TBOX.addEventListener('click', e => {
  const pl = e.target.closest('[data-prl]'); if (pl){ const v = pl.dataset.prl; return pracOpen(v === 'all' ? 'all' : +v); }
  const pb = e.target.closest('[data-pr]'); if (!pb || !PR) return;
  const a = pb.dataset.pr;
  if (a === 'back'){ PR = null; Tools.view = 'prac'; return drawTool(); }
  if (a === 'show'){ PR.show = true; return pracDraw(); }
  if (a === 'prev'){ if (PR.at){ PR.at--; PR.show = false; pracDraw(); } return; }
  if (a === 'got' || a === 'again'){
    const id = PR.q[PR.at], d = PRD(); d[id] = a === 'got' ? 1 : 0; Prog.save();
    if (a === 'again') PR.q.push(id);
    if (PR.at === PR.q.length - 1){ PR = null; Tools.view = 'prac'; return drawTool(); }
    PR.at++; PR.show = false; return pracDraw();
  }
});

/* ---------- library: the pamphlets, the written questions and the deck ---------- */
const hasPam = typeof PAM !== 'undefined';
const pamOf = id => hasPam && PAM[id] ? PAM[id] : null;
let libTab = 'pam';
function libHtml(){
  const wq = typeof WRQ !== 'undefined' ? WRQ : [];
  const tabs = [['pam', 'Pamphlets'], ['wr', 'Written questions'], ['dl', 'Downloads']];
  let inner = '';
  if (libTab === 'pam'){
    inner = `<div class="t-grid">${MODULE.subjects.map(s => s.lectures.filter(l => byId(l.id) && pamOf(l.id)).map(l => { const p = pamOf(l.id), b = byId(l.id);
      return `<a class="t-card prl" href="pamphlets/${l.id}.pdf" target="_blank" rel="noopener" style="--c:${s.color}">
        <span class="pl-s">${esc(s.name)} · ${esc(l.lec)}</span><b>${esc(b.title)}</b>
        <span class="pl-n">${p[0]} pages · ${p[1]} MB · opens in a new tab</span></a>`; }).join('')).join('')}</div>`;
  } else if (libTab === 'wr'){
    const by = {};
    wq.forEach(q => { const g = (by[q.b] = by[q.b] || {}), k = q.q.slice(0, 90);
      if (g[k]){ if (g[k].sc.indexOf(q.sc) < 0) g[k].sc.push(q.sc); } else g[k] = {q, sc: [q.sc]}; });
    inner = `<p class="t-hint">${wq.length} written and essay questions from the bank, with the model answer hidden until you ask for it. Answer them on paper first.</p>
     ${MODULE.subjects.map(s => s.lectures.filter(l => by[l.id]).map(l => { const b = byId(l.id), items = Object.values(by[l.id]);
       return `<section class="t-card"><h3><i class="dot" style="background:${s.color}"></i>${esc(s.name)} · ${esc(l.lec)} — ${esc(b.title)}<span class="sp"></span><small>${items.length}</small></h3>
        ${items.map(it => `<details class="t-mq"><summary><span>${esc(it.q.q)}</span><small>${it.sc.map(x => x === 'final' ? 'Final' : 'End of Module').join(' · ')}</small></summary>
          <p class="ans">${esc(it.q.m).replace(/\n/g, '<br>')}</p>${it.q.r ? `<p class="qref">${esc(it.q.r)}</p>` : ''}</details>`).join('')}</section>`; }).join('')).join('')}`;
  } else {
    inner = `<div class="t-grid">
      <a class="t-card prl" href="deck/RES_Sem3_Complete.apkg" style="--c:#2f6f4f"><span class="pl-s">Anki</span><b>The whole RES deck</b>
        <span class="pl-n">1,492 cards: the question bank, the written questions and every practical slide. Open it in Anki.</span></a>
      <div class="t-card prl" style="--c:#8c92a2"><span class="pl-s">Already in the site</span><b>No download needed</b>
        <span class="pl-n">The same questions are in the question bank, and the same slides are under Practical, with your progress synced.</span></div></div>`;
  }
  return `<div class="t-head"><div><small>${MODULE.title}</small><h1>Library</h1>
    <p>The pamphlet for every lecture, the written questions, and the deck.</p></div></div>
   <div class="seg wide lseg">${tabs.map(t => `<button data-lib="${t[0]}" class="${libTab === t[0] ? 'on' : ''}">${t[1]}</button>`).join('')}</div>
   ${inner}`;
}
TBOX.addEventListener('click', e => { const b = e.target.closest('[data-lib]'); if (b){ libTab = b.dataset.lib; drawTool(); } });


/* ---------- send the mistakes over to Anki ---------- */
/* AnkiWeb has no API for other sites, and AnkiConnect only works with Anki open on the
   same computer, so the honest link is a search you paste into Anki's own browser:
   the site's questions and the deck share their QIDs. */
function ankiSearch(list){
  const ids = list.filter(q => q.src === 'bank' && q.id).map(q => 'QID:' + q.id);
  return ids.length ? '"tag:RES::QB" (' + ids.join(' OR ') + ')' : '';
}
function ankiPanel(list){
  const q = ankiSearch(list), n = list.filter(x => x.src === 'bank' && x.id).length;
  if (!q) return `<div class="t-card ankib"><p>None of these came from the question bank, so they have no card in the deck.</p></div>`;
  return `<div class="t-card ankib">
    <h3>Send these ${n} to Anki</h3>
    <ol class="anksteps">
      <li>Copy the search below.</li>
      <li>In Anki, open <b>Browse</b> and paste it into the search box.</li>
      <li>Select all (Ctrl/Cmd + A), then <b>Notes → Add Tags</b> and tag them <code>site::wrong</code>.</li>
      <li><b>Tools → Create Filtered Deck</b>, search <code>tag:site::wrong</code>, and drill them with your own scheduling.</li>
    </ol>
    <textarea class="ankiq" readonly rows="3">${esc(q)}</textarea>
    <div class="row"><button class="btn" data-t="ankicopy">Copy the search</button><button class="btn gh" data-t="ankidl">Download as a file</button><button class="btn gh" data-t="anki">Close</button></div>
    <p class="t-hint">This works because the site and your deck share the same question ids. It is one way: Anki has no public API for a website to write back to, so your reviews in Anki stay in Anki.</p></div>`;
}
TBOX.addEventListener('click', async e => {
  const b = e.target.closest('[data-t]'); if (!b) return;
  const a = b.dataset.t;
  if (a === 'anki'){ ankiOpen = !ankiOpen; return drawTool(); }
  if (a === 'ankicopy' || a === 'ankidl'){
    const d = PX(), list = (mistTab === 'wrong' ? QB.filter(q => d.qb[q.id] && d.qb[q.id][2] === 0) : QB.filter(q => d.fg[q.id] > 0));
    const q = ankiSearch(list); if (!q) return;
    if (a === 'ankicopy'){
      try { await navigator.clipboard.writeText(q); b.textContent = 'Copied'; setTimeout(() => { b.textContent = 'Copy the search'; }, 1600); }
      catch (err){ const t = $('.ankiq'); if (t){ t.focus(); t.select(); } }
      return;
    }
    const url = URL.createObjectURL(new Blob([q], {type: 'text/plain'}));
    const a2 = document.createElement('a'); a2.href = url; a2.download = 'anki-search-my-mistakes.txt'; a2.click();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }
});
