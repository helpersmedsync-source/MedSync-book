/* ---------- Team mode: a hosted quiz for a MedSync session -----------------
   One screen, projected. Teams confer and answer out loud; the host reveals
   the answer and taps whichever teams got it. No sign-in, no network, and
   nothing is written to anybody's progress — a group game is not a record of
   one student's study.                                                      */

let TEAM = null;
let TMS = {n: 3, names: ['Team 1', 'Team 2', 'Team 3'], q: 15, sec: 45, first: true};
const TMS_KEY = 'helpers.res.team';
try { const r = JSON.parse(localStorage.getItem(TMS_KEY) || 'null'); if (r) TMS = Object.assign(TMS, r); } catch (e){}
const saveTMS = () => { try { localStorage.setItem(TMS_KEY, JSON.stringify(TMS)); } catch (e){} };

const tmName = i => (TMS.names[i] || '').trim() || 'Team ' + (i + 1);

function teamHtml(){
  const off = new Set(QS.off);
  const avail = QB.filter(q => inScope(q) && !off.has(q.b));
  const lecN = BOOKS.filter(b => !off.has(b.id)).length;
  return `<div class="t-head"><div><small>${MODULE.title}</small><h1>Team mode</h1>
    <p>A quiz for a live session. Put this screen on the projector, split the room into teams, and read each question out. Teams confer, you reveal the answer and tap whoever got it.</p></div></div>
  <div class="t-grid">
    <section class="t-card"><h3><b>1</b>Teams</h3>
      <div class="t-row"><span class="t-lbl">How many</span><div class="seg">${[2, 3, 4, 5, 6].map(n => `<button data-tn="${n}" class="${TMS.n === n ? 'on' : ''}">${n}</button>`).join('')}</div></div>
      <div class="tmnames">${Array.from({length: TMS.n}, (_, i) => `<label class="tmn"><i style="background:${TMCOL[i]}"></i><input data-tmname="${i}" value="${esc(TMS.names[i] || 'Team ' + (i + 1))}" maxlength="18" placeholder="Team ${i + 1}"></label>`).join('')}</div>
      <p class="t-hint">Name them after whatever the room finds funny. Names are kept for next time.</p></section>
    <section class="t-card"><h3><b>2</b>The round</h3>
      <div class="t-row"><span class="t-lbl">Questions</span><div class="seg">${[10, 15, 20, 30].map(n => `<button data-tq="${n}" class="${TMS.q === n ? 'on' : ''}">${n}</button>`).join('')}</div></div>
      <div class="t-row"><span class="t-lbl">Seconds each</span><div class="seg">${[30, 45, 60, 0].map(n => `<button data-tsec="${n}" class="${TMS.sec === n ? 'on' : ''}">${n || 'No clock'}</button>`).join('')}</div></div>
      <label class="t-sw"><input type="checkbox" data-tfirst ${TMS.first ? 'checked' : ''}><i></i><span><b>Bonus for first</b><small>Two points for the team you tap first, one for the rest who got it. Turn it off to score every right answer the same.</small></span></label>
      <p class="t-hint">Questions come from the lectures you have switched on in the <b>Question bank</b> &mdash; ${lecN} of ${BOOKS.length} right now, ${avail.length} questions to draw from. They are spread across those lectures, and nothing here touches anyone's own progress or XP.</p>
      <div class="t-acts" style="margin-top:.7em"><button class="btn big" data-tm="go" ${avail.length >= 5 ? '' : 'disabled'}>Start the round</button></div></section>
  </div>
  <section class="t-card wide"><h3>Running it</h3>
    <p class="t-hint" style="margin:0">Read the question aloud, give the teams the clock to confer, then <b>Reveal</b>. Tap every team that had it right &mdash; tap again to undo. <b>Next</b> moves on. Keys: <b>Space</b> reveals and moves on, <b>1&ndash;6</b> award a team, <b>Esc</b> ends the round.</p></section>`;
}

const TMCOL = ['#e8795c', '#4f9bd4', '#6cc08a', '#e3b94f', '#9a7fd0', '#4bb3a8'];

function teamStart(){
  const off = new Set(QS.off);
  const avail = QB.filter(q => inScope(q) && !off.has(q.b));
  if (avail.length < 5) return;
  /* spread across lectures the same way the interleaved bank does */
  const by = {}; shuffle(avail).forEach(q => (by[q.b] = by[q.b] || []).push(q));
  const keys = shuffle(Object.keys(by)), pick = [], want = Math.min(TMS.q, avail.length);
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
  TEAM = {q: out.map(q => q.id), at: 0, shown: false, award: [],
          score: Array.from({length: TMS.n}, () => 0), left: TMS.sec, t: null, done: false};
  Tools.view = 'play'; teamTick(); teamDraw();
}
function teamTick(){
  clearInterval(TEAM && TEAM.t);
  if (!TEAM || !TMS.sec) return;
  TEAM.t = setInterval(() => {
    if (!TEAM || TEAM.shown || TEAM.done) return;
    TEAM.left--;
    if (TEAM.left <= 0){ TEAM.left = 0; clearInterval(TEAM.t); TEAM.shown = true; teamDraw(); return; }
    const el = $('[data-k=tmclock]'); if (el) el.textContent = TEAM.left;
  }, 1000);
}
function teamBoard(){
  const order = TEAM.score.map((s, i) => ({s, i})).sort((a, b) => b.s - a.s);
  const top = order[0].s;
  return `<div class="tmboard">${order.map(o => `<div class="tmsc ${o.s === top && top > 0 ? 'lead' : ''}"><i style="background:${TMCOL[o.i]}"></i><span>${esc(tmName(o.i))}</span><b>${o.s}</b></div>`).join('')}</div>`;
}
function teamDraw(){
  if (!TEAM) return;
  if (TEAM.done){
    const order = TEAM.score.map((s, i) => ({s, i})).sort((a, b) => b.s - a.s);
    const win = order.filter(o => o.s === order[0].s);
    TBOX.innerHTML = `<div class="tmwrap"><div class="tmfin">
      <h1>${win.length > 1 ? 'A tie.' : esc(tmName(win[0].i)) + ' wins.'}</h1>
      <div class="tmpod">${order.map((o, k) => `<div class="tmp p${k}" style="--c:${TMCOL[o.i]}"><b>${o.s}</b><span>${esc(tmName(o.i))}</span></div>`).join('')}</div>
      <div class="t-acts" style="justify-content:center;margin-top:1.2em">
        <button class="btn" data-tm="again">Another round</button>
        <button class="btn gh" data-tm="quit">Finish</button></div></div></div>`;
    return;
  }
  const q = QM[TEAM.q[TEAM.at]], b = byId(q.b), n = TEAM.q.length;
  const opts = q.o.map((o, i) => `<li class="${TEAM.shown && i === q.a ? 'ok' : ''}"><b>${LET[i]}</b><span>${o}</span></li>`).join('');
  TBOX.innerHTML = `<div class="tmwrap">
    <header class="tmbar">
      <span class="tmq">Question ${TEAM.at + 1} <small>of ${n}</small></span>
      ${TMS.sec && !TEAM.shown ? `<span class="tmclock ${TEAM.left <= 10 ? 'low' : ''}"><b data-k="tmclock">${TEAM.left}</b>s</span>` : '<span></span>'}
      <button class="exb" data-tm="quit">End round</button>
    </header>
    ${teamBoard()}
    <main class="tmmain">
      <p class="tmsrc"><i style="background:${subjOf(q.b).color}"></i>${b.subj} · ${b.lec}</p>
      <h2 class="tmqt">${q.q}</h2>
      <ul class="tmopt ${TEAM.shown ? 'rev' : ''}">${opts}</ul>
      ${TEAM.shown && q.x ? `<p class="tmx">${q.x}</p>` : ''}
    </main>
    <footer class="tmfoot">
      ${TEAM.shown ? `<div class="tmaw"><span>Who got it?</span>${TEAM.score.map((_, i) => `<button class="tmab ${TEAM.award.includes(i) ? 'on' : ''}" data-tmaw="${i}" style="--c:${TMCOL[i]}"><b>${i + 1}</b>${esc(tmName(i))}${TMS.first && TEAM.award[0] === i ? '<em>+2</em>' : TEAM.award.includes(i) ? '<em>+1</em>' : ''}</button>`).join('')}</div>
        <button class="btn big" data-tm="next">${TEAM.at + 1 >= n ? 'Final scores' : 'Next question'}</button>`
      : `<button class="btn big" data-tm="show">Reveal the answer</button>`}
    </footer></div>`;
}
function teamNext(){
  if (!TEAM) return;
  TEAM.award.forEach((i, k) => { TEAM.score[i] += (TMS.first && k === 0) ? 2 : 1; });
  TEAM.award = [];
  if (TEAM.at + 1 >= TEAM.q.length){ clearInterval(TEAM.t); TEAM.done = true; return teamDraw(); }
  TEAM.at++; TEAM.shown = false; TEAM.left = TMS.sec; teamTick(); teamDraw();
}
function teamQuit(){ clearInterval(TEAM && TEAM.t); TEAM = null; Tools.view = 'team'; drawTool(); }

TBOX.addEventListener('click', e => {
  const aw = e.target.closest('[data-tmaw]');
  if (aw && TEAM && TEAM.shown){
    const i = +aw.dataset.tmaw;
    TEAM.award = TEAM.award.includes(i) ? TEAM.award.filter(x => x !== i) : TEAM.award.concat(i);
    return teamDraw();
  }
  const tm = e.target.closest('[data-tm]');
  if (!tm) return;
  const a = tm.dataset.tm;
  if (a === 'go') return teamStart();
  if (a === 'show' && TEAM){ TEAM.shown = true; clearInterval(TEAM.t); return teamDraw(); }
  if (a === 'next') return teamNext();
  if (a === 'again') return teamStart();
  if (a === 'quit') return teamQuit();
});
TBOX.addEventListener('click', e => {
  const n = e.target.closest('[data-tn]'); if (n){ TMS.n = +n.dataset.tn; while (TMS.names.length < TMS.n) TMS.names.push('Team ' + (TMS.names.length + 1)); saveTMS(); return drawTool(); }
  const q = e.target.closest('[data-tq]'); if (q){ TMS.q = +q.dataset.tq; saveTMS(); return drawTool(); }
  const s = e.target.closest('[data-tsec]'); if (s){ TMS.sec = +s.dataset.tsec; saveTMS(); return drawTool(); }
});
TBOX.addEventListener('input', e => {
  if (e.target.dataset.tmname != null){ TMS.names[+e.target.dataset.tmname] = e.target.value; saveTMS(); }
});
TBOX.addEventListener('change', e => {
  if (e.target.dataset.tfirst != null){ TMS.first = e.target.checked; saveTMS(); if (TEAM) teamDraw(); }
});
addEventListener('keydown', e => {
  if (!TEAM || Tools.view !== 'play' || TEAM.done) return;
  if (e.key === ' '){ e.preventDefault(); return TEAM.shown ? teamNext() : (TEAM.shown = true, clearInterval(TEAM.t), teamDraw()); }
  if (e.key === 'Escape'){ e.preventDefault(); return teamQuit(); }
  if (TEAM.shown && /^[1-6]$/.test(e.key)){
    const i = +e.key - 1; if (i >= TEAM.score.length) return;
    e.preventDefault();
    TEAM.award = TEAM.award.includes(i) ? TEAM.award.filter(x => x !== i) : TEAM.award.concat(i);
    teamDraw();
  }
});
