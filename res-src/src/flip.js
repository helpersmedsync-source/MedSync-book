/* ---------- page-turn engine: a real diagonal fold that follows the finger.
   Every frame only changes CSS transforms and opacity, so the browser never re-lays-out or repaints a page while it turns. ---------- */
function FlipBook(book, pages, o){
  const pw = o.pw, ph = o.ph, spread = o.mode === 'spread', N = pages.length, diag = Math.hypot(pw, ph), S = Math.ceil(Math.hypot(pw * 2, ph) * 2.6), SW = Math.round(pw * .5);
  let at = spread ? o.start - o.start % 2 : o.start, fl = null, raf = 0, drag = null;
  const mk = (c, p) => { const d = document.createElement('div'); d.className = c; p.appendChild(d); return d; };
  const ush = mk('fl-ush', book), ushs = mk('fl-s2', ush), clip = mk('fl-clip', book), inner = mk('fl-inner', clip), back = mk('fl-back', inner), bsh = mk('fl-s1', back);
  clip.style.width = clip.style.height = S + 'px';
  for (const e of [back, ush]){ e.style.width = pw + 'px'; e.style.height = ph + 'px'; }
  for (const e of [bsh, ushs]){ e.style.width = SW + 'px'; e.style.height = 2 * diag + 'px'; }
  const step = () => spread ? 2 : 1;
  function place(){ pages.forEach((p, i) => { p.style.left = (spread && i % 2 ? pw : 0) + 'px'; p.classList.toggle('show', spread ? i === at || i === at + 1 : i === at); }); }
  function move(el, parent, before){ const sc = el.querySelector('.pin'), t = sc ? sc.scrollTop : 0; parent.insertBefore(el, before); if (sc && t) sc.scrollTop = t; }

  function begin(dir, bottom, quiet){
    if (fl) return null;
    let front, backP = null, under, x0 = 0, side = 1;
    if (spread){
      if (dir > 0){ if (at + 2 >= N) return null; front = pages[at + 1]; backP = pages[at + 2]; under = pages[at + 3]; x0 = pw; }
      else { if (at - 2 < 0) return null; front = pages[at]; backP = pages[at - 1]; under = pages[at - 2]; side = -1; }
    } else if (dir > 0){ if (at + 1 >= N) return null; front = pages[at]; under = pages[at + 1]; }
    else { if (at - 1 < 0) return null; front = pages[at - 1]; under = pages[at]; }
    const C = {x: side > 0 ? x0 + pw : x0, y: bottom ? ph : 0}, sx = side > 0 ? x0 : x0 + pw;
    fl = {dir, bottom, front, backP, C, E: {x: 2 * sx - C.x, y: C.y}, A1: {x: sx, y: C.y}, A2: {x: sx, y: bottom ? 0 : ph}, x0, ox: side > 0 ? 0 : pw, oy: bottom ? ph : 0, rev: !spread && dir < 0, M: null, quiet};
    if (under){ under.style.left = x0 + 'px'; under.classList.add('show'); }
    front.style.left = x0 + 'px'; front.classList.add('show'); move(front, inner, back);
    if (backP){ backP.classList.add('show'); move(backP, back, bsh); }
    back.classList.toggle('blank', !backP); back.style.transformOrigin = fl.ox + 'px ' + fl.oy + 'px';
    ush.style.left = x0 + 'px'; clip.style.display = ush.style.display = 'block';
    if (!quiet && o.onstate) o.onstate(true);
    set(fl.rev ? fl.E : C);
    return fl;
  }
  function set(M){
    const f = fl, m = {x: M.x, y: M.y};
    for (const [A, r] of [[f.A1, pw], [f.A2, diag]]){ const dx = m.x - A.x, dy = m.y - A.y, l = Math.hypot(dx, dy); if (l > r){ m.x = A.x + dx / l * r; m.y = A.y + dy / l * r; } }
    let dx = f.C.x - m.x, dy = f.C.y - m.y, len = Math.hypot(dx, dy);
    if (len < 1){ dx = f.C.x > f.A1.x ? 1 : -1; dy = 0; len = 1; m.x = f.C.x - dx; m.y = f.C.y; }
    f.M = m;
    const a = Math.atan2(dy, dx), mx = (f.C.x + m.x) / 2, my = (f.C.y + m.y) / 2, k = .12 + .88 * Math.min(1, len / (pw * 1.3));
    clip.style.transform = `translate(${mx}px,${my}px) rotate(${a}rad) translate(${-S}px,${-S / 2}px)`;
    inner.style.transform = `translate(${S}px,${S / 2}px) rotate(${-a}rad) translate(${-mx}px,${-my}px)`;
    back.style.transform = `translate(${m.x - f.ox}px,${m.y - f.oy}px) rotate(${2 * a}rad)`;
    bsh.style.transform = `translate(${f.ox + len / 2 * Math.cos(a)}px,${f.oy - len / 2 * Math.sin(a)}px) rotate(${-a}rad) scaleX(${k}) translate(${-SW}px,${-diag}px)`;
    ushs.style.transform = `translate(${mx - f.x0}px,${my}px) rotate(${a}rad) scaleX(${k}) translate(0,${-diag}px)`;
    bsh.style.opacity = ushs.style.opacity = Math.max(0, Math.min(1, len / 50, (2 * pw - len) / 70));
  }
  function end(done){
    const f = fl; cancelAnimationFrame(raf);
    move(f.front, book, ush); if (f.backP) move(f.backP, book, ush);
    clip.style.display = ush.style.display = 'none';
    if (done) at += step() * f.dir;
    fl = null; place();
    if (!f.quiet && o.onstate) o.onstate(false);
    if (done && o.onflip) o.onflip(at);
  }
  function run(to, dur, lift, cb){
    const f = fl, from = {x: f.M.x, y: f.M.y}, t0 = performance.now(); cancelAnimationFrame(raf);
    const tick = now => {
      const t = Math.min(1, (now - t0) / dur), e = t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
      set({x: from.x + (to.x - from.x) * e, y: from.y + (to.y - from.y) * e + (f.bottom ? -1 : 1) * Math.sin(Math.PI * e) * lift});
      if (t < 1) raf = requestAnimationFrame(tick); else cb();
    };
    raf = requestAnimationFrame(tick);
  }
  const goal = f => f.rev ? f.C : f.E, home = f => f.rev ? f.E : f.C;
  function turn(dir){
    if (fl && fl.quiet){ if (fl.dir === dir){ fl.quiet = false; if (o.onstate) o.onstate(true); run(goal(fl), o.time || 600, ph * .1, () => end(true)); return true; } end(false); }
    const f = begin(dir, true); if (!f) return false;
    run(goal(f), o.time || 600, ph * .13, () => end(true)); return true;
  }

  /* drag a page with the finger or the mouse; widgets never start a drag */
  const pt = e => { const r = book.getBoundingClientRect(); return {x: e.clientX - r.left, y: e.clientY - r.top}; };
  const inter = t => t.closest && t.closest('.ix,button,input,a,.toc,[data-nodrag]');
  function down(e){
    if (e.button || inter(e.target)) return;
    if (fl && !fl.quiet) return;
    drag = {p: pt(e), id: e.pointerId, t: performance.now(), on: false};
  }
  function moveP(e){
    const p = pt(e);
    if (!drag){ if (e.pointerType === 'mouse' && !e.buttons) peek(p); return; }
    if (e.pointerId !== drag.id) return;
    const dx = p.x - drag.p.x, dy = p.y - drag.p.y;
    if (!drag.on){
      if (Math.abs(dx) < 9) { if (Math.abs(dy) > 14 && e.pointerType !== 'mouse') drag = null; return; }
      if (Math.abs(dx) < Math.abs(dy) * 1.1){ drag = null; return; }
      const dir = dx < 0 ? 1 : -1;
      if (fl && fl.quiet && fl.dir !== dir) end(false);
      if (fl && fl.quiet){ fl.quiet = false; if (o.onstate) o.onstate(true); }
      else if (!begin(dir, drag.p.y > ph * .45)) { drag = null; return; }
      drag.on = true; drag.base = {x: fl.M.x, y: fl.M.y}; drag.p = p; cancelAnimationFrame(raf);
      try { book.setPointerCapture(e.pointerId); } catch (err){}
      return;
    }
    const g = spread ? 1.5 : 2.2;
    set({x: drag.base.x + dx * g, y: drag.base.y + dy * .9});
    const now = performance.now(); if (!drag.s0 || now - drag.s1.t > 60){ drag.s0 = drag.s1 || {dx: 0, t: drag.t}; drag.s1 = {dx, t: now}; } drag.last = {dx, t: now};
    e.preventDefault();
  }
  function up(e){
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag; drag = null; if (!d.on || !fl) return;
    const f = fl, tot = Math.abs(f.E.x - f.C.x), prog = Math.abs(f.M.x - home(f).x) / tot, v = d.last && d.s0 && performance.now() - d.last.t < 110 ? (d.last.dx - d.s0.dx) / Math.max(40, d.last.t - d.s0.t) : 0;
    const done = e.type !== 'pointercancel' && (prog > .28 || Math.abs(v) > .45), to = done ? goal(f) : home(f), rest = Math.hypot(to.x - f.M.x, to.y - f.M.y) / tot;
    run(to, 160 + 420 * rest, 0, () => end(done));
  }
  /* desktop: the outer bottom corner lifts a little when the mouse comes near */
  function peek(p){
    const nearR = (spread ? at + 2 < N : at + 1 < N) && Math.hypot(p.x - (spread ? 2 * pw : pw), p.y - ph) < 95, nearL = spread && at - 2 >= 0 && Math.hypot(p.x, p.y - ph) < 95;
    if (fl){ if (fl.quiet && !fl.out && !nearR && !nearL){ fl.out = true; run(home(fl), 180, 0, () => end(false)); } return; }
    if (!nearR && !nearL) return;
    const f = begin(nearR ? 1 : -1, true, true); if (!f) return;
    run({x: f.C.x + (nearR ? -34 : 34), y: f.C.y - 30}, 200, 0, () => {});
  }
  book.addEventListener('pointerdown', down); book.addEventListener('pointermove', moveP); book.addEventListener('pointerup', up); book.addEventListener('pointercancel', up);
  book.addEventListener('pointerleave', () => { if (fl && fl.quiet && !fl.out && !drag){ fl.out = true; run(home(fl), 180, 0, () => end(false)); } });
  place();
  return {
    next: () => turn(1), prev: () => turn(-1),
    get index(){ return at; }, get busy(){ return !!fl && !fl.quiet; },
    jump(i){ if (fl) end(false); at = spread ? i - i % 2 : i; place(); if (o.onflip) o.onflip(at); },
    destroy(){ cancelAnimationFrame(raf); }
  };
}
