/* ---------- CVS reading book engine ----------
   The text scrolls; the figure stays in front of the reader. Any element in <main> with
   data-fig="<name>" (and optionally data-v="<state>", data-cap="caption") shows figure
   #f-<name> when it reaches the reading line, and presses that figure's [data-v=state]
   control. Tapping such an element does the same. The figure's own controls stay live. */
(() => {
  const stage = document.getElementById('stage'), capEl = stage.querySelector('.figcap'), bar = document.querySelector('.rbar .pg');
  const figs = {}; stage.querySelectorAll('.fig').forEach(f => figs[f.id.slice(2)] = f);
  const ticks = [];
  stage.querySelectorAll('[data-ix]').forEach(el => {
    const f = IX[el.dataset.ix]; if (!f) return;
    try { const t = f(el); if (typeof t === 'function') ticks.push([el, t]); else if (t && t.tick) ticks.push([el, t.tick]); }
    catch (e){ console.warn('figure failed', el.dataset.ix, e); }
  });
  let curFig = null, curV = null, active = null;
  function show(name, v, cap){
    const f = figs[name]; if (!f) return;
    const changed = name !== curFig;
    if (changed){ for (const k in figs) figs[k].hidden = k !== name; curFig = name; curV = null; }
    if (v && v !== curV){ const ix = f.querySelector('[data-ix]'); if (ix && ix.setV) ix.setV(v); else { const b = f.querySelector(`[data-v="${v}"]`); if (b) b.click(); } }
    curV = v || curV;
    capEl.innerHTML = cap || f.dataset.cap || '';
  }
  const trig = [...document.querySelectorAll('main [data-fig]')];
  const parts = [...document.querySelectorAll('main .part')], crumb = document.querySelector('.rbar .crumb');
  parts.forEach(p => p.dataset.name = p.querySelector('b').textContent);
  if (crumb) crumb.dataset.def = crumb.textContent;
  /* first visit: one line on how the page works */
  const hint = stage.querySelector('.hint');
  if (hint){ let seen = 0; try { seen = localStorage.getItem('helpers.reader.hint'); } catch (e){}
    if (!seen) hint.hidden = false;
    hint.onclick = () => { hint.hidden = true; try { localStorage.setItem('helpers.reader.hint', '1'); } catch (e){} };
    addEventListener('scroll', function once(){ if (scrollY > 300){ hint.click(); removeEventListener('scroll', once); } }, {passive: true}); }
  const wide = () => matchMedia('(min-width:900px)').matches;
  function pick(){
    const top = wide() ? 41 : stage.getBoundingClientRect().bottom, line = top + (innerHeight - top) * .3;
    let best = trig[0];
    for (const t of trig){ if (t.getBoundingClientRect().top <= line) best = t; }
    let part = null; for (const p of parts){ if (p.getBoundingClientRect().top <= line) part = p; }
    if (crumb) crumb.textContent = part ? part.dataset.name : crumb.dataset.def;
    if (best && best !== active){ if (active) active.classList.remove('on'); best.classList.add('on'); active = best; show(best.dataset.fig, best.dataset.v, best.dataset.cap); }
    const h = document.documentElement, p = h.scrollTop / Math.max(1, h.scrollHeight - innerHeight);
    if (bar) bar.style.width = Math.round(p * 100) + '%';
  }
  let queued = false;
  addEventListener('scroll', () => { if (!queued){ queued = true; requestAnimationFrame(() => { queued = false; pick(); }); } }, {passive: true});
  addEventListener('resize', pick);
  /* a term in the text: tap it to show that part on the figure, without moving the reading place */
  document.querySelector('main').addEventListener('click', e => {
    const k = e.target.closest('[data-tf]'); if (k){ show(k.dataset.tf, k.dataset.tv, k.dataset.cap); return; }
    const t = e.target.closest('[data-fig]'); if (!t || e.target.closest('a,button,input')) return;
    if (active) active.classList.remove('on'); t.classList.add('on'); active = t; show(t.dataset.fig, t.dataset.v, t.dataset.cap);
  });
  let last = 0;
  (function frame(t){
    requestAnimationFrame(frame);
    const dt = Math.min(.05, (t - last) / 1000 || 0); last = t;
    for (const [el, f] of ticks) if (el.offsetParent !== null) { try { f(dt, t / 1000); } catch (e){} }
    if (typeof Snd !== 'undefined') Snd.flush();
  })(0);
  pick();
})();
