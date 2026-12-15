/* ---------- mock practical: a timed station paper over the lab slides ----------
   A paper is generated from a 4-digit number, so the same number always builds
   the same paper: students can sit the identical paper as each other and compare.
   The real final practical leaves microbiology out, so it is off by default. */

const MKD = () => { const d = PX(); d.mk = d.mk || {}; return d.mk; };
let MK = null;
let MKT = null;                                   /* the countdown interval */
const MK_SUBJ = ['Anatomy', 'Pathology', 'Parasitology', 'Physiology', 'Histology'];
let MKCFG = {n: 31, secs: 90, micro: false, paper: 0};

const mockOn = () => typeof PRAC !== 'undefined' && PRAC.length;

/* a small seeded generator, so a paper number reproduces its paper exactly */
function mkRng(seed){
  let a = (seed >>> 0) || 1;
  return () => { a |= 0; a = a + 0x6D2B79F5 | 0;
    let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}
const mkPaperNo = () => 1000 + Math.floor(Math.random() * 9000);

/* how many stations each subject gets: proportional to how many slides it has,
   with the leftover places going to the largest remainders */
function mkQuota(subjects, total){
  const pool = {}, out = {};
  subjects.forEach(s => { pool[s] = PRAC.filter(c => c.s === s).length; });
  const have = subjects.reduce((n, s) => n + pool[s], 0);
  if (!have) return out;
  let used = 0;
  const rem = subjects.map(s => {
    const exact = pool[s] / have * total, k = Math.min(pool[s], Math.floor(exact));
    out[s] = k; used += k; return {s, r: exact - Math.floor(exact)};
  });
  rem.sort((a, b) => b.r - a.r);
  for (let i = 0; used < total && i < rem.length * 4; i++){
    const s = rem[i % rem.length].s;
    if (out[s] < pool[s]){ out[s]++; used++; }
  }
  return out;
}

function mkBuild(cfg){
  const subjects = MK_SUBJ.concat(cfg.micro ? ['Microbiology'] : [])
    .filter(s => PRAC.some(c => c.s === s));
  const rnd = mkRng(cfg.paper), quota = mkQuota(subjects, cfg.n), picked = [];
  subjects.forEach(s => {
    const bag = PRAC.filter(c => c.s === s).map(c => c.i);
    for (let i = bag.length - 1; i > 0; i--){ const j = Math.floor(rnd() * (i + 1)); [bag[i], bag[j]] = [bag[j], bag[i]]; }
    picked.push(...bag.slice(0, quota[s] || 0));
  });
  /* shuffle the running order too, so subjects interleave like a real circuit */
  for (let i = picked.length - 1; i > 0; i--){ const j = Math.floor(rnd() * (i + 1)); [picked[i], picked[j]] = [picked[j], picked[i]]; }
  return picked;
}

function mkStop(){ if (MKT){ clearInterval(MKT); MKT = null; } }

function mkStart(cfg){
  MKCFG = Object.assign({}, MKCFG, cfg);
  if (!MKCFG.paper) MKCFG.paper = mkPaperNo();
  const q = mkBuild(MKCFG);
  MK = {q, at: 0, show: false, marks: {}, secs: MKCFG.secs, left: MKCFG.secs,
        paper: MKCFG.paper, done: false, started: Date.now()};
  Tools.view = 'mockrun'; drawTool();
}

function mkTick(){
  if (!MK || MK.done || MK.show || !MK.secs) return;
  MK.left--;
  const t = $('#mktime'), b = $('#mkbar i');
  if (t) t.textContent = MK.left > 0 ? mkClock(MK.left) : 'time';
  if (b) b.style.width = Math.max(0, 100 * MK.left / MK.secs) + '%';
  if (MK.left <= 0){ MK.show = true; MK.lateness = true; mkDraw(); }
}
const mkClock = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');

/* ----- the setup card ----- */
function mockHtml(){
  mkStop();
  const d = MKD(), last = d.last;
  const avail = MK_SUBJ.filter(s => PRAC.some(c => c.s === s));
  const pool = avail.reduce((n, s) => n + PRAC.filter(c => c.s === s).length, 0)
    + (MKCFG.micro ? PRAC.filter(c => c.s === 'Microbiology').length : 0);
  const quota = mkQuota(avail.concat(MKCFG.micro ? ['Microbiology'] : []), MKCFG.n);
  return `<div class="t-head"><div><small>${MODULE.title}</small><h1>Mock practical</h1>
    <p>A timed station paper built from the ${pool} lab slides. Each station shows the slide with its labels covered: name the specimen and every numbered label out loud, then uncover it and mark yourself.</p></div></div>
   ${last ? `<div class="t-card mkprev"><h3>Last paper</h3>
     <p>Paper ${last.paper} · <b>${last.right}/${last.n}</b> · ${new Date(last.at).toLocaleDateString()}</p>
     <button class="btn gh" data-mk="again" data-paper="${last.paper}">Sit paper ${last.paper} again</button></div>` : ''}
   <div class="t-card mkset">
     <h3>Build a paper</h3>
     <div class="mkrow"><label for="mkn">Stations</label>
       <input id="mkn" class="mkin" type="number" min="5" max="60" value="${MKCFG.n}"></div>
     <div class="mkrow"><label for="mks">Seconds per station</label>
       <input id="mks" class="mkin" type="number" min="0" max="600" step="15" value="${MKCFG.secs}">
       <small>0 turns the timer off</small></div>
     <div class="mkrow"><label for="mkm">Include microbiology</label>
       <input id="mkm" type="checkbox" ${MKCFG.micro ? 'checked' : ''}>
       <small>the final practical paper leaves it out</small></div>
     <div class="mkrow"><label for="mkp">Paper number</label>
       <input id="mkp" class="mkin" type="number" min="1000" max="9999" placeholder="random" value="${MKCFG.paper || ''}">
       <small>the same number always builds the same paper</small></div>
     <p class="mkmix">${Object.keys(quota).filter(s => quota[s]).map(s =>
        `<span class="mkchip" style="--c:${SUBC(s)}">${esc(s)} ${quota[s]}</span>`).join('')}</p>
   </div>
   <div class="t-foot"><button class="btn big" data-mk="start">Start the paper</button></div>`;
}

/* ----- one station ----- */
function mkDraw(){
  const c = PRAC[MK.q[MK.at]], n = MK.q.length, mark = MK.marks[MK.at];
  const img = f => slideImg(f, 'prim', true);
  const timed = MK.secs > 0;
  TBOX.innerHTML = `<div class="ex">
   <header class="exbar"><button class="exb" data-mk="quit">${ICO.back}<span>End paper</span></button>
    <div class="exitem"><b>Station ${MK.at + 1} of ${n}</b><small>${esc(c.s)} · paper ${MK.paper}</small></div>
    <span class="sp"></span>
    ${timed ? `<span class="mkclock${MK.left <= 10 && !MK.show ? ' low' : ''}" id="mktime">${MK.show ? 'marked' : mkClock(Math.max(0, MK.left))}</span>` : ''}
    <span class="lxdots">${MK.q.map((x, i) => `<i class="${MK.marks[i] === 1 ? 'on' : MK.marks[i] === 0 ? 'bad' : ''}${i === MK.at ? ' cur' : ''}"></i>`).slice(0, 31).join('')}</span></header>
   ${timed ? `<span class="mkbar" id="mkbar"><i style="width:${MK.show ? 0 : Math.max(0, 100 * MK.left / MK.secs)}%"></i></span>` : ''}
   <main class="exbody prbody">
    <div class="prwrap">${img(MK.show ? c.a : c.q)}</div>
    ${MK.show
      ? `<p class="t-hint ctr">${MK.lateness ? 'Time ran out — ' : ''}did you have every label?</p>`
      : `<p class="t-hint ctr">Identify the specimen or slide, then name every numbered label.</p>`}
   </main>
   <footer class="exfoot">
    <button class="exb" data-mk="prev" ${MK.at ? '' : 'disabled'}>‹ Previous</button><span class="sp"></span>
    ${MK.show
      ? `<button class="btn gh${mark === 0 ? ' on' : ''}" data-mk="wrong">Wrong</button>
         <button class="btn${mark === 1 ? ' on' : ''}" data-mk="right">Right ›</button>`
      : `<button class="btn big" data-mk="show">Uncover the labels</button>`}</footer></div>`;
  mkStop();
  if (timed && !MK.show) MKT = setInterval(mkTick, 1000);
  /* the answer is one tap away, and the next station follows it */
  const nx = MK.q[MK.at + 1];
  slidePrefetch(MK.show ? null : c.a, nx != null ? PRAC[nx].q : null);
}

function mkMark(ok){
  MK.marks[MK.at] = ok ? 1 : 0;
  if (MK.at === MK.q.length - 1) return mkFinish();
  MK.at++; MK.show = false; MK.lateness = false; MK.left = MK.secs; mkDraw();
}

function mkFinish(){
  mkStop();
  MK.done = true;
  const n = MK.q.length, right = Object.keys(MK.marks).filter(k => MK.marks[k] === 1).length;
  const d = MKD();
  d.last = {paper: MK.paper, n, right, at: Date.now()};
  d.runs = (d.runs || 0) + 1;
  /* a station answered right also counts as seen in the practical tool */
  const pr = PRD();
  MK.q.forEach((id, i) => { if (MK.marks[i] != null) pr[id] = MK.marks[i]; });
  Prog.save();
  Tools.view = 'mockres'; drawTool();
}

function mockRes(){
  const n = MK.q.length, right = Object.keys(MK.marks).filter(k => MK.marks[k] === 1).length;
  const secs = Math.round((Date.now() - MK.started) / 1000);
  const took = secs < 90 ? secs + ' sec' + (secs === 1 ? '' : 's')
    : Math.round(secs / 60) + ' mins';
  const by = {};
  MK.q.forEach((id, i) => { const s = PRAC[id].s; const g = (by[s] = by[s] || {n: 0, r: 0});
    g.n++; if (MK.marks[i] === 1) g.r++; });
  const missed = MK.q.map((id, i) => [id, i]).filter(([, i]) => MK.marks[i] !== 1);
  return `<div class="t-head"><div><small>Paper ${MK.paper}</small><h1>${right} / ${n}</h1>
    <p>${pct(right, n)}% · ${took}. Self-marked, so it is only as honest as you were.</p></div></div>
   <div class="t-card"><h3>By subject</h3>
     ${Object.keys(by).map(s => `<div class="mkres"><span class="pl-s" style="color:${SUBC(s)}">${esc(s)}</span>
       <b>${by[s].r}/${by[s].n}</b>${bar(pct(by[s].r, by[s].n), SUBC(s))}</div>`).join('')}</div>
   ${missed.length ? `<div class="t-card"><h3>The ${missed.length} you missed</h3>
     <div class="mkmiss">${missed.map(([id, i]) => `<button class="mkthumb" data-mk="goto" data-i="${i}">
       ${slideImg(PRAC[id].a, "", false, true)}<span>${i + 1} · ${esc(PRAC[id].s)}</span></button>`).join('')}</div></div>`
     : '<div class="t-card"><h3>Nothing missed.</h3><p>Every station marked right.</p></div>'}
   <div class="t-foot"><button class="btn gh" data-mk="again" data-paper="${MK.paper}">Sit this paper again</button>
     <button class="btn big" data-mk="new">New paper</button></div>`;
}

TBOX.addEventListener('click', e => {
  const b = e.target.closest('[data-mk]'); if (!b) return;
  const a = b.dataset.mk;
  if (a === 'start'){
    const n = Math.max(5, Math.min(60, +($('#mkn') || {}).value || 31));
    const secs = Math.max(0, Math.min(600, +($('#mks') || {}).value || 0));
    const micro = !!($('#mkm') || {}).checked;
    const paper = +($('#mkp') || {}).value || 0;
    return mkStart({n, secs, micro, paper: paper >= 1000 && paper <= 9999 ? paper : 0});
  }
  if (a === 'again'){ return mkStart({paper: +b.dataset.paper}); }
  if (a === 'new'){ MK = null; MKCFG.paper = 0; mkStop(); Tools.view = 'mock'; return drawTool(); }
  if (!MK) return;
  if (a === 'quit'){ if (Object.keys(MK.marks).length) return mkFinish();
    MK = null; mkStop(); Tools.view = 'mock'; return drawTool(); }
  if (a === 'show'){ MK.show = true; mkStop(); return mkDraw(); }
  if (a === 'prev'){ if (MK.at){ MK.at--; MK.show = false; MK.lateness = false; MK.left = MK.secs; mkDraw(); } return; }
  if (a === 'right') return mkMark(true);
  if (a === 'wrong') return mkMark(false);
  if (a === 'goto'){ MK.done = false; MK.at = +b.dataset.i; MK.show = true; Tools.view = 'mockrun'; return drawTool(); }
});
