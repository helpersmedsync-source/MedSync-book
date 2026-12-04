/* ---------- Study plan ---------- */
const PLAN = {
  src: 'Plan A for Students, by MEDWAY',
  tail: 'The same system continues until the end-term exams.',
  note: '20 slides of the practical every day, so the discussion never catches you out.',
  weeks: [
   { n: 1, days: [
     {d: 'Sunday',    t: [{b: 'pat-l1'}, {b: 'mic-l1'}]},
     {d: 'Monday',    t: [{b: 'pat-l2'}, {b: 'mic-l2'}]},
     {d: 'Tuesday',   t: [{b: 'his-l1'}, {b: 'phy-l1'}]},
     {d: 'Wednesday', t: [{b: 'par-l1', h: 'first half'}, {b: 'bio-l1', h: 'first half'}]},
     {d: 'Thursday',  t: [{b: 'pha-l1'}, {b: 'ana-l1'}]},
     {d: 'Friday',    t: [{k: 'off'}]},
     {d: 'Saturday',  t: [{k: 'rev', lbl: 'Revision of the week', upto: 1}]}
   ]},
   { n: 2, days: [
     {d: 'Sunday',    t: [{b: 'pat-l3'}, {b: 'mic-l3'}]},
     {d: 'Monday',    t: [{b: 'pat-l4'}, {b: 'mic-l4'}]},
     {d: 'Tuesday',   t: [{b: 'his-l2'}, {b: 'phy-l2'}]},
     {d: 'Wednesday', t: [{b: 'par-l1', h: 'second half'}, {b: 'bio-l1', h: 'second half'}]},
     {d: 'Thursday',  t: [{b: 'ana-l2'}, {b: 'pha-l2'}]},
     {d: 'Friday',    t: [{k: 'off'}]},
     {d: 'Saturday',  t: [{k: 'rev', lbl: 'Revision of the previous week', upto: 1}]}
   ]},
   { n: 3, days: [
     {d: 'Sunday',    t: [{b: 'mic-l6'}, {k: 'sub', s: 'Pathology', lbl: 'Revise pathology and solve its questions'}]},
     {d: 'Monday',    t: [{b: 'mic-l5'}, {k: 'sub', s: 'Pathology', lbl: 'Carry on with pathology revision and questions'}]},
     {d: 'Tuesday',   t: [{b: 'phy-l3'}, {k: 'sub', s: 'Histology', lbl: 'Solve the histology questions'}]},
     {d: 'Wednesday', t: [{k: 'sub', s: 'Parasitology', lbl: 'Revise parasitology from week 1, and solve its questions'}, {k: 'sub', s: 'Biochemistry', lbl: 'Revise biochemistry from week 1, and solve its questions'}]},
     {d: 'Thursday',  t: [{b: 'ana-l3'}, {k: 'sub', s: 'Pharmacology', lbl: 'Revise pharmacology from week 1, and solve its questions'}]},
     {d: 'Friday',    t: [{k: 'off'}]},
     {d: 'Saturday',  t: [{k: 'end', lbl: 'Revision sessions for the end-term exams', sub: 'Your own handouts and the staff handouts'}]}
   ]}
  ]
};

const PBOX = document.createElement('div'); PBOX.id = 'plan'; PBOX.hidden = true; document.body.appendChild(PBOX);
let PV = null;
const PD = () => { const d = PX(); d.plan = d.plan || {done: {}}; d.plan.done = d.plan.done || {}; return d.plan; };
const pKey = (w, di, ti) => 'w' + w + 'd' + di + 't' + ti;
const bookDone = id => { const bk = byId(id); return bk ? Prog.pct(bk) >= 1 : false; };
const subLec = name => { const s = MODULE.subjects.find(x => x.name === name); return s ? s.lectures.map(l => l.id).filter(byId) : []; };
const weekLec = w => PLAN.weeks[w - 1].days.flatMap(d => d.t.filter(t => t.b).map(t => t.b));

/* a task counts as done when it is ticked, or when its lecture is finished */
function taskDone(t, w, di, ti){
  const P = PD(); if (P.done[pKey(w, di, ti)]) return true;
  if (t.b && !t.h) return bookDone(t.b);
  return false;
}
function planCount(){
  let done = 0, total = 0;
  PLAN.weeks.forEach((wk, wi) => wk.days.forEach((d, di) => d.t.forEach((t, ti) => { if (t.k === 'off') return; total++; if (taskDone(t, wk.n, di, ti)) done++; })));
  return {done, total};
}
/* dates: the student says which Sunday week 1 began */
const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
function lastSunday(){ const d = new Date(); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - d.getDay()); return iso(d); }
function dayDate(w, di){ const P = PD(); if (!P.start) return null; const d = new Date(P.start + 'T00:00:00'); d.setDate(d.getDate() + (w - 1) * 7 + di); return d; }
function todayCell(){
  const P = PD(); if (!P.start) return null;
  const s = new Date(P.start + 'T00:00:00'), n = new Date(); n.setHours(0, 0, 0, 0);
  const diff = Math.round((n - s) / 864e5); if (diff < 0 || diff > 20) return null;
  return {w: Math.floor(diff / 7) + 1, di: diff % 7};
}

function openPlan(){
  if (typeof Tools !== 'undefined' && Tools.on) closeTool();
  const tc = todayCell();
  PV = {w: tc ? tc.w : 1};
  paused = true; PBOX.hidden = false; document.body.classList.add('tooling'); planDraw(); PBOX.scrollTop = 0;
}
function closePlan(){ PV = null; paused = false; PBOX.hidden = true; PBOX.innerHTML = ''; document.body.classList.remove('tooling'); if (!cur) paintLib(); }

function taskHtml(t, w, di, ti){
  const key = pKey(w, di, ti), done = taskDone(t, w, di, ti), P = PD();
  if (t.k === 'off') return `<div class="prow off"><span class="pd"></span><div class="pt"><b>Holiday</b><small>Nothing scheduled. Rest, or catch up if you are behind.</small></div></div>`;
  if (t.k === 'rev'){
    const ls = []; for (let i = 1; i <= t.upto; i++) ls.push(...weekLec(i));
    return `<div class="prow ${done ? 'done' : ''}"><button class="pck" data-pk="${key}" aria-label="Mark done">${done ? '✓' : ''}</button>
      <div class="pt"><b>${esc(t.lbl)}</b><small>${ls.length} lecture${ls.length === 1 ? '' : 's'} so far</small>
      <div class="pacts"><button class="lnk" data-ptest="${ls.join(',')}">Test yourself on them</button><button class="lnk" data-pcards="${ls.join(',')}">Flashcards due</button></div></div></div>`;
  }
  if (t.k === 'sub'){
    const ls = subLec(t.s), sc = MODULE.subjects.find(x => x.name === t.s);
    return `<div class="prow ${done ? 'done' : ''}"><button class="pck" data-pk="${key}" aria-label="Mark done">${done ? '✓' : ''}</button>
      <span class="pd" style="background:${sc ? sc.color : '#999'}"></span>
      <div class="pt"><b>${esc(t.lbl)}</b><small>${ls.length} lecture${ls.length === 1 ? '' : 's'} in ${esc(t.s)}</small>
      <div class="pacts"><button class="lnk" data-ptest="${ls.join(',')}">Solve its questions</button>${ls.filter(hasLearn).length ? `<button class="lnk" data-plearn="${ls.filter(hasLearn)[0]}">Learn mode</button>` : ''}</div></div></div>`;
  }
  if (t.k === 'end'){
    return `<div class="prow ${done ? 'done' : ''}"><button class="pck" data-pk="${key}" aria-label="Mark done">${done ? '✓' : ''}</button>
      <div class="pt"><b>${esc(t.lbl)}</b><small>${esc(t.sub)}</small>
      <div class="pacts"><button class="lnk" data-ptest="all">Full test, every lecture</button><button class="lnk" data-pmist="1">My mistakes</button></div></div></div>`;
  }
  const bk = byId(t.b); if (!bk) return '';
  const sc = subjOf(t.b), pr = Prog.data.books[t.b], pg = pr ? pr.r.length : 0, tot = bk.pages.length + 1, pc = Math.round(100 * Math.min(1, pg / tot));
  const lr = hasLearn(t.b) ? lDone(t.b) : 0, lt = hasLearn(t.b) ? LEARN[t.b].secs.length : 0;
  const q = pr && pr.q ? `quiz ${pr.q[0]}/${pr.q[1]}` : '';
  return `<div class="prow ${done ? 'done' : ''}"><button class="pck" data-pk="${key}" aria-label="Mark done">${done ? '✓' : ''}</button>
    <span class="pd" style="background:${sc.color}"></span>
    <div class="pt"><b>${esc(bk.subj)} · ${esc(bk.lec)}${t.h ? ' · ' + t.h : ''}</b><small>${esc(bk.title)}</small>
     <div class="pbar"><i style="width:${pc}%;background:${sc.color}"></i></div>
     <div class="pacts"><span class="pst">${pg ? `${pg} of ${tot} pages${q ? ' · ' + q : ''}` : 'not started'}${lt ? ` · learn ${lr}/${lt}` : ''}</span>
      <button class="lnk" data-pbook="${t.b}">Open</button>${lt ? `<button class="lnk" data-plearn="${t.b}">Learn</button>` : ''}</div></div></div>`;
}

function planDraw(){
  const P = PD(), c = planCount(), tc = todayCell(), w = PV.w, wk = PLAN.weeks[w - 1];
  PBOX.innerHTML = `<div class="lx"><header class="exbar">
    <button class="exb" data-pa="close">${ICO.back}<span>${cur ? 'Back to the book' : 'Library'}</span></button>
    <div class="exitem"><b>Study plan</b><small>${c.done} of ${c.total} tasks done</small></div><span class="sp"></span>
    <nav class="seg pseg">${PLAN.weeks.map(x => `<button data-pw="${x.n}" class="${x.n === w ? 'on' : ''}">Week ${x.n}</button>`).join('')}</nav></header>
   <main class="lxbody"><div class="lxin">
    <div class="phead"><div><small>${esc(MODULE.title)}</small><h1>Week ${w}</h1>
      <p>${tc ? `Today is <b>${wk.days[tc.di] ? PLAN.weeks[tc.w - 1].days[tc.di].d : ''}</b> of week ${tc.w}.` : 'Set the Sunday this plan started and the days will line up with your calendar.'}</p></div>
      <div class="pring">${ringSvg(Math.round(100 * c.done / c.total), '#1e9e62', 104).replace('correct', 'of plan')}</div></div>
    <div class="pstart"><label>Week 1 started on<input type="date" id="pstart" value="${esc(P.start || '')}"></label>
      ${P.start ? `<button class="lnk" data-pa="clear">Clear</button>` : `<button class="lnk" data-pa="sunday">Use this Sunday</button>`}</div>
    ${wk.days.map((d, di) => { const dt = dayDate(w, di), isT = tc && tc.w === w && tc.di === di, past = dt && !isT && dt < new Date(new Date().setHours(0, 0, 0, 0));
      const all = d.t.some(t => t.k !== 'off') && d.t.every((t, ti) => t.k === 'off' || taskDone(t, w, di, ti));
      return `<section class="pday ${isT ? 'today' : ''} ${past ? 'past' : ''} ${all ? 'alldone' : ''}">
        <div class="pdh"><b>${d.d}</b>${dt ? `<span>${dt.toLocaleDateString([], {day: 'numeric', month: 'short'})}</span>` : ''}${isT ? '<i>today</i>' : ''}${all ? '<em>done</em>' : ''}</div>
        ${d.t.map((t, ti) => taskHtml(t, w, di, ti)).join('')}</section>`; }).join('')}
    ${w === 3 ? `<div class="pnote tail">${esc(PLAN.tail)}</div>` : ''}
    <div class="pnote"><b>Every single day</b>${esc(PLAN.note)}</div>
    <div class="lxfoot"><p>Schedule from <b>${esc(PLAN.src)}</b>, matched to the lectures in this module. Ticking is yours to keep; a lecture ticks itself once you have read it all the way through.</p>
      <button class="btn gh" data-pa="reset">Clear my ticks</button></div>
   </div></main></div>`;
}

PBOX.addEventListener('click', e => {
  const t = e.target;
  const ck = t.closest('[data-pk]'); if (ck){ const P = PD(), k = ck.dataset.pk; if (P.done[k]) delete P.done[k]; else P.done[k] = 1; Prog.save(); return planDraw(); }
  const pw = t.closest('[data-pw]'); if (pw){ PV.w = +pw.dataset.pw; planDraw(); PBOX.scrollTop = 0; return; }
  const pb = t.closest('[data-pbook]'); if (pb){ const id = pb.dataset.pbook; closePlan(); at = 0; return openBook(id, true); }
  const pl = t.closest('[data-plearn]'); if (pl){ const id = pl.dataset.plearn; closePlan(); return openLearn(id); }
  const pt = t.closest('[data-ptest]'); if (pt){
    const v = pt.dataset.ptest, ids = v === 'all' ? BOOKS.map(b => b.id) : v.split(',').filter(Boolean);
    closePlan(); openTool('qb'); QS.off = BOOKS.map(b => b.id).filter(x => !ids.includes(x)); QS.pool = 'all';
    QS.n = Math.min(20, QB.filter(q => ids.includes(q.b)).length); saveQS(); return drawTool();
  }
  const pc = t.closest('[data-pcards]'); if (pc){ const ids = pc.dataset.pcards.split(',').filter(Boolean); closePlan(); FS.off = BOOKS.map(b => b.id).filter(x => !ids.includes(x)); saveFS(); openTool('cards'); return; }
  const pm = t.closest('[data-pmist]'); if (pm){ closePlan(); return openTool('mist'); }
  const pa = t.closest('[data-pa]'); if (!pa) return;
  const a = pa.dataset.pa;
  if (a === 'close') return closePlan();
  if (a === 'sunday'){ PD().start = lastSunday(); Prog.save(); const tc = todayCell(); if (tc) PV.w = tc.w; return planDraw(); }
  if (a === 'clear'){ delete PD().start; Prog.save(); return planDraw(); }
  if (a === 'reset'){
    if (pa.dataset.sure !== '1'){ pa.dataset.sure = '1'; pa.textContent = 'Tap again to clear every tick'; return; }
    PD().done = {}; Prog.save(); return planDraw();
  }
});
PBOX.addEventListener('change', e => { if (e.target.id === 'pstart'){ const v = e.target.value; const P = PD(); if (v) P.start = v; else delete P.start; Prog.save(); const tc = todayCell(); if (tc) PV.w = tc.w; planDraw(); } });
document.addEventListener('keydown', e => { if (PV && e.key === 'Escape' && e.target.tagName !== 'INPUT') closePlan(); });
document.addEventListener('click', e => { if (e.target.closest('[data-plan]')){ closeOv(); openPlan(); } });

/* plan progress travels with the rest */
(() => {
  const m0 = Prog.merge.bind(Prog);
  Prog.merge = function(R){
    let ch = m0(R); if (!R || !R.plan) return ch; const P = PD();
    if (R.plan.start && R.plan.start !== P.start && !P.start){ P.start = R.plan.start; ch = true; }
    for (const k in R.plan.done || {}) if (!P.done[k]){ P.done[k] = 1; ch = true; }
    if (ch){ try { localStorage.setItem(Prog.key, JSON.stringify(Prog.data)); } catch (e){} }
    return ch;
  };
})();
