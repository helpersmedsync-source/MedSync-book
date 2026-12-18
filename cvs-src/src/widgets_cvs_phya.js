/* CVS physiology L1–L3: bespoke live figures (action potentials, conduction, cardiac cycle).
   Built on the RES engine helpers: $, $$, mine, fit, ease, lerp. Plain canvas, no libraries. */

/* ---------- 1. cardiac action potentials: fast (ventricular) and slow (SA node), with refractory periods ---------- */
IX.cvs_phya_ap = root => {
  const cv = $('[data-k=cv]', root), msg = $('[data-k=msg]', root), REFR = root.dataset.mode === 'refr';
  let mode = REFR ? 'fast' : (root.dataset.start || 'fast'), aut = 'n', ph = null, clock = 0, last = '';
  const SPEED = 380, WIN = 2100;                       // simulated ms per real second; window shown (ms)
  /* fast response template, ms after the upstroke: 0 = 0–3, 1 = 3–15, 2 = 15–180, 3 = 180–280, then 4 */
  const fastV = d => {
    if (d < 0) return -90;
    if (d < 3) return lerp(-90, 30, d / 3);
    if (d < 15) return lerp(30, 10, ease((d - 3) / 12));
    if (d < 180) return lerp(10, -5, (d - 15) / 165);
    if (d < 280) return lerp(-5, -90, ease((d - 180) / 100));
    return -90;
  };
  const fastPh = d => d < 3 ? 0 : d < 15 ? 1 : d < 180 ? 2 : d < 280 ? 3 : 4;
  const smallV = d => {                                // a premature response in the relative refractory period
    if (d < 0) return null;
    if (d < 4) return lerp(-75, 0, d / 4);
    if (d < 100) return lerp(0, -12, d / 100);
    if (d < 170) return lerp(-12, -90, ease((d - 100) / 70));
    return null;
  };
  /* slow response (SA node): phase 4 drifts up to threshold, phase 0 is a slower upstroke, phase 3 brings it back */
  const AUT = {n: {mdp: -60, s: .031}, sy: {mdp: -60, s: .055}, va: {mdp: -66, s: .02}};
  const sanAP = (d, mdp) => d < 45 ? lerp(-40, 8, ease(d / 45)) : d < 140 ? lerp(8, mdp, ease((d - 45) / 95)) : mdp;
  let buf = [], beats = [], san = {st: 4, v: -60, t0: 0}, next = 300, stims = [];
  const ARP = 230, RRP = 280;                          // schematic: ARP to about −50 mV in phase 3, RRP to the end of repolarization
  const reset = () => { buf = []; beats = []; stims = []; clock = 0; next = 300; san = {st: 4, v: AUT[aut].mdp, t0: 0}; };
  const MSG = {
    fast: {
      0: '<b>Phase 0 · rapid depolarization.</b> Fast Na⁺ channels open: an <b>inward Na⁺ current</b> takes the membrane from the resting level to the overshoot.',
      1: '<b>Phase 1 · early repolarization.</b> Closure of the fast Na⁺ channels and opening of voltage-gated K⁺ channels.',
      2: '<b>Phase 2 · plateau.</b> Slow (L-type) Ca²⁺ channels open: an <b>inward Ca²⁺ current</b>, while K⁺ channels are open. This keeps the fast response long: <b>250–300 ms</b>.',
      3: '<b>Phase 3 · repolarization.</b> Slow Ca²⁺ channels close and additional voltage-gated K⁺ channels open: an <b>outward K⁺ current</b>.',
      4: '<b>Phase 4 · resting potential.</b> About <b>−85 to −90 mV</b> in ventricular muscle. This fibre does not drift: it waits to be excited by the impulse from the pacemaker.'
    },
    san: {
      4: '<b>Phase 4 · pacemaker potential.</b> Leaky Na⁺ and Ca²⁺ channels let Na⁺ and Ca²⁺ in, so the resting potential is less negative (<b>−55 to −60 mV</b>) and drifts up to the firing threshold, <b>−40 mV</b>.',
      0: '<b>Phase 0 · upstroke.</b> L-type (slow) Ca²⁺ channels open at −40 mV: a large Ca²⁺ inflow starts the action potential. Less steep than the fast response, with a smaller overshoot.',
      3: '<b>Phase 3 · repolarization.</b> L-type Ca²⁺ channels close while K⁺ channels open in increasing number: K⁺ outflux restores the negativity and continues to hyperpolarization, <b>−55 to −60 mV</b>. Then the K⁺ channels close. The whole AP lasts <b>100–150 ms</b>. No phases 1 or 2.'
    },
    aut: {
      n: '<b>Normal.</b> The SA node fires regularly at <b>60–90 impulses/min</b>.',
      sy: '<b>Sympathetic (noradrenaline): faster decay.</b> Phase 4 rises more steeply, threshold comes sooner: a positive chronotropic effect.',
      va: '<b>Vagal (acetylcholine): slowed decay + hyperpolarization.</b> Phase 4 starts lower and rises more slowly, threshold comes later: a negative chronotropic effect.'
    }
  };
  const say = h => { if (h !== last){ msg.innerHTML = h; last = h; } };
  const phaseChips = $$('[data-ph]', root);
  const setPh = p => { ph = p; phaseChips.forEach(b => b.classList.toggle('on', b.dataset.ph === String(p))); if (p !== null) say(MSG[mode][p]); };
  const showChips = () => phaseChips.forEach(b => { b.hidden = !(b.dataset.m || 'fast san').split(' ').includes(mode); });
  mine('.chip[data-v]', root).forEach(b => b.onclick = () => {
    mode = b.dataset.v; mine('.chip[data-v]', root).forEach(x => x.classList.toggle('on', x === b));
    const seg = $('[data-k=ns]', root); if (seg) seg.style.visibility = mode === 'san' ? '' : 'hidden';
    reset(); showChips(); setPh(mode === 'san' ? 4 : 0);
  });
  phaseChips.forEach(b => b.onclick = () => setPh(ph === +b.dataset.ph ? null : +b.dataset.ph));
  $$('[data-k=ns] button', root).forEach(b => b.onclick = () => { aut = b.dataset.v; $$('[data-k=ns] button', root).forEach(x => x.classList.toggle('on', x === b)); say(MSG.aut[aut]); });
  const stim = $('[data-a=stim]', root);
  if (stim) stim.onclick = () => {
    const b = beats[beats.length - 1], d = b ? clock - b.t0 : 1e9;
    if (b && d < ARP){ stims.push({t: clock, ok: 0}); say('<b>Absolute refractory period.</b> No response at all: the excitability of cardiac muscle is <b>zero</b>, whatever the strength of the stimulus.'); }
    else if (b && d < RRP){ stims.push({t: clock, ok: 1}); beats.push({t0: clock, small: true}); next = clock + 800; say('<b>Relative refractory period.</b> Excitability is improved but still <b>subnormal</b>: only a stronger stimulus gives a response, and it is a smaller action potential.'); }
    else { stims.push({t: clock, ok: 2}); beats.push({t0: clock}); next = clock + 800; say('<b>After repolarization.</b> Excitability is back to normal: a full action potential. Because the refractory period is <b>long</b>, a new response can never fuse with the last: cardiac muscle <b>cannot be tetanized</b>.'); }
  };
  /* membrane potential now, and the phase */
  function step(t, dms){
    if (mode === 'fast'){
      if (t >= next){ beats.push({t0: next}); next += 800; }
      const b = beats[beats.length - 1]; if (!b) return [-90, 4];
      if (b.small){ const v = smallV(t - b.t0); if (v !== null) return [v, t - b.t0 < 4 ? 0 : t - b.t0 < 100 ? 2 : 3]; return [-90, 4]; }
      return [fastV(t - b.t0), fastPh(t - b.t0)];
    }
    const A = AUT[aut];
    if (san.st === 4){ san.v = Math.max(san.v, A.mdp) ; san.v += A.s * dms; if (san.v >= -40){ san.st = 0; san.t0 = t; san.mdp = A.mdp; beats.push({t0: t}); } return [san.v, 4]; }
    const d = t - san.t0, v = sanAP(d, san.mdp);
    if (d >= 140){ san.st = 4; san.v = san.mdp; }
    return [v, d < 45 ? 0 : 3];
  }
  reset(); showChips();
  const seg = $('[data-k=ns]', root); if (seg) seg.style.visibility = mode === 'san' ? '' : 'hidden';
  mine('.chip[data-v]', root).forEach(x => x.classList.toggle('on', x.dataset.v === mode));
  if (REFR) say('Tap <b>Stimulate</b> at any moment of the action potential and see whether the fibre answers.'); else setPh(mode === 'san' ? 4 : 0);
  return dt => {
    const dd = Math.min(dt, .1), steps = Math.max(1, Math.round(dd * 240));
    for (let i = 0; i < steps; i++){ const dms = dd * SPEED / steps; clock += dms; const [v, p] = step(clock, dms); buf.push([clock, v, p]); }
    while (buf.length && buf[0][0] < clock - WIN) buf.shift();
    while (beats.length > 6) beats.shift();
    const c = fit(cv); if (!c) return; const {ctx, W, H, u, f} = c;
    const x0 = 34 * u, x1 = W - 8 * u, y0 = H - 12 * u, y1 = 26 * u;
    const X = t => x1 - (clock - t) / WIN * (x1 - x0), Y = v => y0 - (v + 100) / 140 * (y0 - y1);
    /* refractory shading */
    if (REFR) for (const b of beats){ if (b.small) continue;
      const a = Math.max(x0, X(b.t0)), m = Math.max(x0, X(b.t0 + ARP)), e = Math.max(x0, X(b.t0 + RRP));
      ctx.fillStyle = 'rgba(214,69,69,.13)'; ctx.fillRect(a, y1, m - a, y0 - y1); ctx.fillStyle = 'rgba(224,164,34,.2)'; ctx.fillRect(m, y1, e - m, y0 - y1);
      if (m - a > 30 * u){ ctx.font = f(7, 700); ctx.fillStyle = '#b03a3a'; ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.fillText('ARP', (a + m) / 2, y1 + 2 * u); }
      if (e - m > 12 * u){ ctx.fillStyle = '#a06d00'; ctx.fillText('RRP', (m + e) / 2, y1 + 2 * u); } }
    ctx.strokeStyle = '#e3ded0'; ctx.lineWidth = u; ctx.font = f(7); ctx.fillStyle = '#8c92a2'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
    const ticks = mode === 'fast' ? [30, 0, -50, -90] : [0, -40, -60];
    for (const v of ticks){ ctx.beginPath(); ctx.moveTo(x0, Y(v)); ctx.lineTo(x1, Y(v)); ctx.stroke(); ctx.fillText(v, x0 - 3 * u, Y(v)); }
    if (mode === 'san'){ ctx.strokeStyle = '#d64545'; ctx.setLineDash([4 * u, 3 * u]); ctx.beginPath(); ctx.moveTo(x0, Y(-40)); ctx.lineTo(x1, Y(-40)); ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = '#d64545'; ctx.textAlign = 'left'; ctx.fillText('threshold', x0 + 3 * u, Y(-40) - 6 * u); }
    ctx.save(); ctx.translate(9 * u, (y0 + y1) / 2); ctx.rotate(-Math.PI / 2); ctx.textAlign = 'center'; ctx.fillStyle = '#8c92a2'; ctx.fillText('mV', 0, 0); ctx.restore();
    /* the trace, with the chosen phase drawn thick */
    ctx.lineWidth = 2.6 * u; ctx.strokeStyle = '#0b1f45'; ctx.beginPath(); buf.forEach((b, i) => { const x = X(b[0]), y = Y(b[1]); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.stroke();
    if (ph !== null && !REFR){ ctx.lineWidth = 5.5 * u; ctx.strokeStyle = 'rgba(46,134,222,.75)'; ctx.beginPath(); let on = false, pr = null;
      for (const b of buf){ const x = X(b[0]), y = Y(b[1]); if (b[2] === ph){ if (!on){ pr ? ctx.moveTo(pr[0], pr[1]) : ctx.moveTo(x, y); } ctx.lineTo(x, y); on = true; } else on = false; pr = [x, y]; } ctx.stroke(); }
    /* phase numbers on each beat */
    if (!REFR){ ctx.font = f(8, 700); ctx.fillStyle = '#2e86de'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      for (const b of beats){ const lab = mode === 'fast' ? [[0, 1.5, -6, 0], [1, 8, 12, -8], [2, 95, 10, -9], [3, 235, 8, 8], [4, 420, 0, -9]] : [[0, 20, -9, 0], [3, 95, 9, 0], [4, 260, 0, -9]];
        for (const [n, d, dx, dy] of lab){ const t = b.t0 + d; if (t > clock || X(t) < x0 + 6 * u) continue; const bb = buf.find(q => q[0] >= t); if (bb) ctx.fillText(n, X(t) + dx * u, Y(bb[1]) + dy * u); } } }
    /* stimulus markers */
    for (const s of stims){ const x = X(s.t); if (x < x0) continue; ctx.strokeStyle = s.ok ? '#1e9e62' : '#d64545'; ctx.lineWidth = 2 * u; ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y0 - 12 * u); ctx.stroke();
      ctx.font = f(9, 700); ctx.fillStyle = ctx.strokeStyle; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom'; ctx.fillText(s.ok ? '✓' : '✕', x, y0 - 13 * u); }
    const e = buf[buf.length - 1]; ctx.fillStyle = '#ff5c8a'; ctx.beginPath(); ctx.arc(X(e[0]), Y(e[1]), 4.2 * u, 0, 7); ctx.fill();
    /* channel lamps and the live reading */
    const L = mode === 'fast' ? [['Fast Na⁺', e[2] === 0], ['L-type Ca²⁺', e[2] === 2], ['K⁺', e[2] === 1 || e[2] === 2 || e[2] === 3]] : [['Na⁺/Ca²⁺ leak', e[2] === 4], ['L-type Ca²⁺', e[2] === 0], ['K⁺', e[2] === 3]];
    ctx.font = f(7, 700); ctx.textBaseline = 'middle'; let lx = x0;
    for (const [n, on] of L){ const w = ctx.measureText(n).width + 14 * u; ctx.fillStyle = on ? '#2e86de' : '#e9edf6'; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(lx, 5 * u, w, 13 * u, 6 * u) : ctx.rect(lx, 5 * u, w, 13 * u); ctx.fill();
      ctx.fillStyle = on ? '#fff' : '#8c92a2'; ctx.textAlign = 'left'; ctx.fillText(n, lx + 7 * u, 11.5 * u); lx += w + 4 * u; }
    ctx.fillStyle = '#0b1f45'; ctx.textAlign = 'right'; ctx.font = f(8, 700); ctx.fillText('phase ' + e[2] + ' · ' + Math.round(e[1]) + ' mV', x1, 11.5 * u);
  };
};

/* ---------- 2. conduction of the cardiac impulse: SAN → atria → AVN → His–Purkinje → endocardium to epicardium ---------- */
IX.cvs_phya_cond = root => {
  const cv = $('[data-k=cv]', root), msg = $('[data-k=msg]', root); let aut = 'n', sel = null, T = 0, last = '';
  /* schematic times (s); the lecture gives the velocities and the ~0.1 s AV-nodal delay */
  const TIM = {n: {av: .10, cyc: .8}, sy: {av: .06, cyc: .6}, va: {av: .16, cyc: 1.0}};
  const stages = () => { const a = TIM[aut].av; return [['atria', 0, .05, 'SAN → atria · 1 m/s'], ['avn', .05, .05 + a, 'AV node · 0.05 m/s'], ['his', .05 + a, .09 + a, 'His–Purkinje · 4 m/s'], ['epi', .09 + a, .15 + a, 'Endo → epi · 0.3 m/s']]; };
  const INFO = {
    san: '<b>Sinoatrial node.</b> At the junction of the superior vena cava and the right atrium: a <b>~2 mm</b> wide group of small elongated muscle cells, with a rich capillary supply and sympathetic and parasympathetic (<b>right vagal</b>) nerve endings. The heart beat is normally initiated here.',
    atria: '<b>Atrial conduction · ~1 m/s.</b> The impulse spreads from the SAN across the atria. Conduction to the AV node is facilitated by larger cells in the <b>three internodal tracts</b>.',
    avn: '<b>AV node · ~0.05 m/s.</b> The only conducting route through the non-conducting <b>annulus fibrosus</b>. Small cells in a complex arrangement, with <b>fewer gap junctions</b>: very slow conduction and a functionally significant delay of <b>~0.1 s</b> between atrial and ventricular contraction. Innervated by sympathetic and <b>left vagal</b> nerves.',
    his: '<b>Bundle of His and Purkinje system · ~4 m/s.</b> The bundle carries the impulse from the AVN to the top of the interventricular septum, then splits into left and right bundle branches under the endocardium; at the base they divide into the Purkinje fibres. Large cells (<b>~40 μm</b>) with more, highly permeable gap junctions: fast conduction.',
    epi: '<b>Endocardium → epicardium · 0.3–1 m/s.</b> From the Purkinje cells the impulse spreads through the ventricular wall from inside out, initiating contraction.'
  };
  const AUTM = {n: '<b>Normal.</b> AV-nodal delay about <b>0.1 s</b>.', sy: '<b>Sympathetic stimulation</b> increases AV-nodal conduction velocity and <b>reduces the delay</b>.', va: '<b>Vagal stimulation</b> slows AV-nodal conduction and <b>increases the delay</b>.'};
  const say = h => { if (h !== last){ msg.innerHTML = h; last = h; } };
  mine('.chip[data-v]', root).forEach(b => b.onclick = () => { sel = sel === b.dataset.v ? null : b.dataset.v; mine('.chip[data-v]', root).forEach(x => x.classList.toggle('on', x.dataset.v === sel)); say(sel ? INFO[sel] : AUTM[aut]); });
  $$('[data-k=ns] button', root).forEach(b => b.onclick = () => { aut = b.dataset.v; T = 0; $$('[data-k=ns] button', root).forEach(x => x.classList.toggle('on', x === b)); say(AUTM[aut]); });
  say(AUTM.n);
  const P = {san: [56, 40], avn: [104, 92], his: [112, 108], rb: [[112, 108], [106, 150], [100, 184], [70, 168], [48, 132], [42, 104]], lb: [[112, 108], [120, 150], [126, 188], [160, 170], [180, 134], [186, 104]], tract: [[56, 40], [78, 62], [96, 80], [104, 92]]};
  const along = (pts, k) => { const L = []; let tot = 0; for (let i = 1; i < pts.length; i++){ const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); L.push(d); tot += d; }
    let r = Math.max(0, Math.min(1, k)) * tot; for (let i = 0; i < L.length; i++){ if (r <= L[i]) return [lerp(pts[i][0], pts[i + 1][0], r / L[i]), lerp(pts[i][1], pts[i + 1][1], r / L[i])]; r -= L[i]; } return pts[pts.length - 1]; };
  const part = (ctx, pts, k, s) => { ctx.beginPath(); ctx.moveTo(pts[0][0] * s, pts[0][1] * s); const L = []; let tot = 0; for (let i = 1; i < pts.length; i++){ L.push(Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); tot += L[i - 1]; }
    let r = k * tot; for (let i = 1; i < pts.length; i++){ if (r <= 0) break; const q = Math.min(1, r / L[i - 1]); ctx.lineTo(lerp(pts[i - 1][0], pts[i][0], q) * s, lerp(pts[i - 1][1], pts[i][1], q) * s); r -= L[i - 1]; } ctx.stroke(); };
  return dt => {
    const cyc = TIM[aut].cyc; T = (T + Math.min(dt, .1) / 4) % cyc;            // four times slower than life
    const c = fit(cv); if (!c) return; const {ctx, W, H, u, f} = c, s = u, S = stages();
    const prog = k => { const st = S.find(q => q[0] === k); return Math.max(0, Math.min(1, (T - st[1]) / (st[2] - st[1]))); };
    const fade = Math.max(0, 1 - Math.max(0, T - S[3][2]) / .25);
    /* chambers */
    ctx.save(); ctx.scale(s, s); ctx.lineWidth = 1.4;
    const ra = 'M40 36Q40 26 52 26H104Q108 26 108 32V92H44Q40 92 40 86Z', la = 'M116 32Q116 26 122 26H180Q190 26 190 38V86Q190 92 184 92H116Z';
    const rv = 'M40 98H110L116 196Q80 182 52 150Q40 130 40 98Z', lv = 'M114 98H190Q192 132 176 158Q152 188 118 198Z';
    const atr = prog('atria') * fade, ven = prog('epi') * fade;
    const fillCh = (d, k) => { const p = new Path2D(d); ctx.fillStyle = '#f6e8da'; ctx.fill(p); if (k > 0){ ctx.fillStyle = `rgba(255,92,138,${.42 * k})`; ctx.fill(p); } ctx.strokeStyle = '#c9b49a'; ctx.lineWidth = 1.4; ctx.stroke(p); };
    fillCh(ra, Math.min(1, atr * 1.5)); fillCh(la, Math.max(0, atr * 1.5 - .5)); fillCh(rv, ven); fillCh(lv, ven);
    ctx.fillStyle = '#e6d3bd'; ctx.fillRect(40, 92, 150, 6);                                 /* fibrous ring */
    ctx.fillStyle = '#efe2d2'; ctx.strokeStyle = '#c9b49a'; ctx.beginPath(); ctx.rect(46, 4, 20, 22); ctx.fill(); ctx.stroke();   /* SVC */
    ctx.font = '600 7px Poppins, sans-serif'; ctx.fillStyle = '#8c92a2'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('SVC', 56, 12); ctx.fillText('RA', 74, 72); ctx.fillText('LA', 154, 60); ctx.fillText('RV', 70, 130); ctx.fillText('LV', 158, 130);
    ctx.fillText('fibrous ring', 150, 95);
    /* pathway */
    ctx.lineWidth = 2.2; ctx.strokeStyle = '#9cc2ff'; ctx.setLineDash([2, 2]);
    [P.tract, [P.avn, P.his], P.rb, P.lb].forEach(pts => { ctx.beginPath(); pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1])); ctx.stroke(); }); ctx.setLineDash([]);
    ctx.strokeStyle = '#ff5c8a'; ctx.lineWidth = 2.8;
    ctx.save(); ctx.scale(1 / s, 1 / s); ctx.lineWidth = 2.8 * u; ctx.strokeStyle = `rgba(255,92,138,${fade})`;
    part(ctx, P.tract, prog('atria'), s); if (T > S[1][2]){ part(ctx, [P.avn, P.his].concat(P.rb.slice(1)), prog('his'), s); part(ctx, [P.avn, P.his].concat(P.lb.slice(1)), prog('his'), s); } ctx.restore();
    const node = (p, k, lab, on) => { ctx.beginPath(); ctx.arc(p[0], p[1], on ? 6 : 4.5, 0, 7); ctx.fillStyle = k ? '#ff5c8a' : '#2e86de'; ctx.fill(); if (on){ ctx.strokeStyle = '#0b1f45'; ctx.lineWidth = 1.6; ctx.stroke(); }
      ctx.fillStyle = '#0b1f45'; ctx.font = '700 7px Poppins, sans-serif'; ctx.textAlign = 'left'; ctx.fillText(lab, p[0] + 7, p[1] - 5); };
    const sanOn = T < .03, avnOn = T > S[1][1] && T < S[1][2];
    node(P.san, sanOn, 'SAN', sel === 'san'); node(P.avn, avnOn, 'AVN', sel === 'avn');
    if (sel === 'atria' || sel === 'his' || sel === 'epi'){ ctx.strokeStyle = '#0b1f45'; ctx.lineWidth = 1.4; ctx.setLineDash([3, 2]);
      const box = {atria: [36, 22, 158, 74], his: [38, 100, 154, 98], epi: [36, 96, 158, 106]}[sel]; ctx.strokeRect(...box); ctx.setLineDash([]); }
    /* moving impulse */
    let dot = null;
    if (T < S[0][2]) dot = along(P.tract, prog('atria')); else if (T < S[1][2]) dot = P.avn;
    else if (T < S[2][2]){ const k = prog('his'); dot = along([P.avn, P.his].concat(P.rb.slice(1)), k); const d2 = along([P.avn, P.his].concat(P.lb.slice(1)), k); ctx.beginPath(); ctx.arc(d2[0], d2[1], 3.6, 0, 7); ctx.fillStyle = '#ff5c8a'; ctx.fill(); }
    if (dot){ ctx.beginPath(); ctx.arc(dot[0], dot[1], T < S[1][2] && T > S[0][2] ? 3.6 + 1.6 * Math.abs(Math.sin(T * 60)) : 3.6, 0, 7); ctx.fillStyle = '#ff5c8a'; ctx.fill(); }
    /* timeline: one bar per station on a common clock */
    const tx0 = 204, tx1 = 352, tmax = .34, TX = t => tx0 + t / tmax * (tx1 - tx0);
    ctx.textAlign = 'left'; ctx.font = '700 7.5px Poppins, sans-serif'; ctx.fillStyle = '#0b1f45'; ctx.fillText('Time after the SAN fires', tx0, 14);
    S.forEach((st, i) => { const y = 34 + i * 34, on = T >= st[1] && T < st[2];
      ctx.font = '600 7px Poppins, sans-serif'; ctx.fillStyle = on ? '#0b1f45' : '#5b6375'; ctx.fillText(st[3], tx0, y);
      ctx.fillStyle = '#e9edf6'; ctx.fillRect(tx0, y + 6, tx1 - tx0, 9);
      ctx.fillStyle = st[0] === 'avn' ? '#e0a422' : '#2e86de'; ctx.globalAlpha = on ? 1 : .55; ctx.fillRect(TX(st[1]), y + 6, TX(st[2]) - TX(st[1]), 9); ctx.globalAlpha = 1; });
    ctx.strokeStyle = '#e3ded0'; ctx.lineWidth = .8; ctx.fillStyle = '#8c92a2'; ctx.font = '600 6.5px Poppins, sans-serif'; ctx.textAlign = 'center';
    for (const t of [0, .1, .2, .3]){ ctx.beginPath(); ctx.moveTo(TX(t), 170); ctx.lineTo(TX(t), 174); ctx.stroke(); ctx.fillText(t.toFixed(1) + ' s', TX(t), 181); }
    ctx.beginPath(); ctx.moveTo(tx0, 170); ctx.lineTo(tx1, 170); ctx.stroke();
    if (T <= tmax){ ctx.strokeStyle = '#ff5c8a'; ctx.lineWidth = 1.4; ctx.beginPath(); ctx.moveTo(TX(T), 26); ctx.lineTo(TX(T), 172); ctx.stroke(); }
    ctx.fillStyle = '#5b6375'; ctx.textAlign = 'left'; ctx.font = '600 6.5px Poppins, sans-serif';
    ctx.fillText('AV-nodal delay ' + (aut === 'n' ? '≈ 0.1 s' : aut === 'sy' ? 'shorter' : 'longer') + ' · schematic times', tx0, 196);
    ctx.fillText('slowed ×4', tx0, 206);
    ctx.restore();
  };
};

/* ---------- 3. the cardiac cycle: Wiggers diagram and pressure–volume loop on one clock ---------- */
IX.cvs_phya_cycle = root => {
  const cv = $('[data-k=cv]', root), sl = $('[data-k=t]', root), msg = $('[data-k=msg]', root), tb = $('[data-k=tb]', root), play = $('[data-a=play]', root);
  let view = root.dataset.start || 'w', T = 0, run = true, lastP = -1;
  /* schematic phase boundaries over the lecture's 0.8 s cycle */
  const B = [0, .10, .15, .25, .40, .48, .62, .80];
  const PH = [
    ['A', 'Atrial systole', 'contract', 'relaxed', 'open', 'closed', 'P wave · PR interval', 'Fourth (S4)', 'Atria contract: the final phase of ventricular filling.'],
    ['B', 'Isovolumetric contraction', 'relaxed', 'contract', 'closed', 'closed', 'QRS complex', 'First (S1): mitral valve closes', 'Ventricles contract, ventricular pressure rises; volume is constant because <b>all valves are closed</b>.'],
    ['C', 'Rapid ejection', 'relaxed', 'contract', 'closed', 'open', 'ST segment', '—', 'The aortic valve opens; ventricles eject blood into the arteries. Ventricular pressure reaches its maximum, volume decreases, aortic pressure rises to its maximum.'],
    ['D', 'Reduced ejection', 'relaxed', 'contract', 'closed', 'open', 'T wave', '—', 'Ejection continues at a slower rate; ventricular volume reaches its minimum; aortic pressure starts to fall as blood runs off into the arteries.'],
    ['E', 'Isovolumetric relaxation', 'relaxed', 'relaxed', 'closed', 'closed', '—', 'Second (S2): aortic valve closes', 'Ventricles relaxed, ventricular pressure drops; volume is constant because <b>all valves are closed</b>.'],
    ['F', 'Rapid filling', 'relaxed', 'relaxed', 'open', 'closed', '—', 'Third (S3)', 'The mitral valve opens; the ventricles fill passively with blood from the atria; volume increases, pressure is low.'],
    ['G', 'Reduced filling (diastasis)', 'relaxed', 'relaxed', 'open', 'closed', '—', '—', 'Ventricles relaxed: the final phase of passive filling, before the next atrial systole.']
  ];
  const PV = ['<b>Phase I · filling (A → B).</b> From the end-systolic volume, about <b>50 mL</b> at <b>2–3 mmHg</b>, up to the end-diastolic volume, about <b>120 mL</b>: an increase of 70 mL.',
    '<b>Phase II · isovolumic contraction (B → C).</b> Volume does not change (all valves closed); pressure rises to equal aortic pressure, about <b>80 mmHg</b>.',
    '<b>Phase III · ejection (C → D).</b> The aortic valve opens: systolic pressure rises even higher with more contraction while volume falls as blood flows into the aorta.',
    '<b>Phase IV · isovolumic relaxation (D → A).</b> The aortic valve closes; pressure falls back to the diastolic level with no change in volume, about <b>50 mL</b> left, at 2–3 mmHg.'];
  const seg = (t, a, b) => Math.max(0, Math.min(1, (t - a) / (b - a)));
  const vol = t => t < B[1] ? lerp(99, 120, ease(seg(t, 0, B[1]))) : t < B[2] ? 120 : t < B[3] ? lerp(120, 70, Math.sin(Math.PI / 2 * seg(t, B[2], B[3]))) : t < B[4] ? lerp(70, 50, ease(seg(t, B[3], B[4]))) : t < B[5] ? 50 : t < B[6] ? lerp(50, 90, Math.sin(Math.PI / 2 * seg(t, B[5], B[6]))) : lerp(90, 99, seg(t, B[6], B[7]));
  const lvp = t => t < B[1] ? 3 + 3 * Math.sin(Math.PI * seg(t, 0, B[1])) : t < B[2] ? lerp(3, 80, Math.pow(seg(t, B[1], B[2]), 1.4)) : t < B[3] ? lerp(80, 120, Math.sin(Math.PI / 2 * seg(t, B[2], B[3]))) : t < B[4] ? lerp(120, 100, ease(seg(t, B[3], B[4]))) : t < B[5] ? lerp(100, 2.5, Math.pow(seg(t, B[4], B[5]), .7)) : t < B[6] ? lerp(2.5, 2, seg(t, B[5], B[6])) : lerp(2, 3, seg(t, B[6], B[7]));
  const aop = t => t < B[2] ? lerp(84, 80, seg(t, 0, B[2])) : t < B[3] ? lerp(80, 118, Math.sin(Math.PI / 2 * seg(t, B[2], B[3]))) : t < B[4] ? lerp(118, 99, ease(seg(t, B[3], B[4]))) : t < B[4] + .02 ? 99 - 4 * Math.sin(Math.PI * seg(t, B[4], B[4] + .02)) : lerp(99, 84, seg(t, B[4] + .02, B[7]));
  const lap = t => t < B[1] ? 3 + 5 * Math.sin(Math.PI * seg(t, 0, B[1])) : t < B[2] ? 3 + 2 * Math.sin(Math.PI * seg(t, B[1], B[2])) : t < B[5] ? lerp(3, 10, seg(t, B[2], B[5])) : t < B[6] ? lerp(10, 3, Math.sin(Math.PI / 2 * seg(t, B[5], B[6]))) : 3;
  const ecg = t => { const g = (c, w, a) => a * Math.exp(-Math.pow((t - c) / w, 2)); return g(.045, .018, .15) - g(.103, .004, .12) + g(.113, .006, 1) - g(.126, .005, .25) + g(.33, .03, .3); };
  const phOf = t => { for (let i = 0; i < 7; i++) if (t < B[i + 1]) return i; return 6; };
  const pvOf = t => t < B[1] || t >= B[5] ? 0 : t < B[2] ? 1 : t < B[4] ? 2 : 3;
  const setT = t => { T = t; sl.value = Math.round(t * 1000); };
  mine('[data-v]', root).forEach(b => b.onclick = () => { view = b.dataset.v; mine('[data-v]', root).forEach(x => x.classList.toggle('on', x === b)); lastP = -1; });
  mine('[data-v]', root).forEach(x => x.classList.toggle('on', x.dataset.v === view));
  $$('[data-j]', root).forEach(b => b.onclick = () => { const i = +b.dataset.j; setT((B[i] + B[i + 1]) / 2); run = false; play.textContent = 'Play'; });
  sl.oninput = () => { T = +sl.value / 1000; run = false; play.textContent = 'Play'; };
  play.onclick = () => { run = !run; play.textContent = run ? 'Pause' : 'Play'; };
  function info(){
    const i = phOf(T), key = view + i + (view === 'p' ? pvOf(T) : '');
    if (key === lastP) return; lastP = key; const p = PH[i];
    $$('[data-j]', root).forEach(b => b.classList.toggle('on', +b.dataset.j === i));
    const cell = v => `<td class="${v === 'open' || v === 'contract' ? 'up' : ''}">${v}</td>`;
    if (tb) tb.innerHTML = `<tr><th>Atria</th><th>Ventricles</th><th>AV valves</th><th>Semilunar</th></tr><tr>${cell(p[2])}${cell(p[3])}${cell(p[4])}${cell(p[5])}</tr>`;
    const vl = tb ? '' : `<br><b>Atria</b> ${p[2]} · <b>ventricles</b> ${p[3]} · <b>AV valves</b> ${p[4]} · <b>semilunar</b> ${p[5]}`;
    msg.innerHTML = view === 'p' ? PV[pvOf(T)] + `<br><b>Event ${p[0]}:</b> ${p[1].toLowerCase()} · AV valves ${p[4]} · semilunar ${p[5]}` : `<b>${p[0]} · ${p[1]}.</b> ${p[8]}${vl}<br><b>ECG:</b> ${p[6]} · <b>Heart sound:</b> ${p[7]}`;
  }
  return dt => {
    if (run){ T = (T + Math.min(dt, .1) / 3) % .8; sl.value = Math.round(T * 1000); }       // three times slower than life
    info();
    const c = fit(cv); if (!c) return; const {ctx, W, H, u, f} = c;
    if (view === 'w'){
      const x0 = 40 * u, x1 = W - 8 * u, X = t => x0 + t / .8 * (x1 - x0);
      const rows = {p: [18 * u, H * .52], v: [H * .56, H * .73], s: [H * .76, H * .83], e: [H * .86, H - 4 * u]};
      /* phase bands */
      for (let i = 0; i < 7; i++){ ctx.fillStyle = i % 2 ? 'rgba(46,134,222,.05)' : 'rgba(46,134,222,.11)'; if (i === phOf(T)) ctx.fillStyle = 'rgba(255,92,138,.13)'; ctx.fillRect(X(B[i]), 12 * u, X(B[i + 1]) - X(B[i]), H - 16 * u);
        ctx.font = f(7.5, 700); ctx.fillStyle = '#2e86de'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(PH[i][0], (X(B[i]) + X(B[i + 1])) / 2, 7 * u); }
      const lab = (t, y, s, col, al) => { ctx.font = f(6.8, 700); ctx.fillStyle = col; ctx.textAlign = al || 'left'; ctx.textBaseline = 'middle'; ctx.fillText(s, t, y); };
      /* pressures */
      const [pt, pb] = rows.p, PY = v => pb - v / 130 * (pb - pt);
      ctx.strokeStyle = '#e3ded0'; ctx.lineWidth = u; ctx.font = f(6.5); ctx.fillStyle = '#8c92a2'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      for (const v of [0, 40, 80, 120]){ ctx.beginPath(); ctx.moveTo(x0, PY(v)); ctx.lineTo(x1, PY(v)); ctx.stroke(); ctx.fillText(v, x0 - 3 * u, PY(v)); }
      const line = (fn, Y, col, w) => { ctx.beginPath(); for (let t = 0; t <= .8; t += .002){ const x = X(t), y = Y(fn(t)); t ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.strokeStyle = col; ctx.lineWidth = w * u; ctx.stroke(); };
      line(aop, PY, '#d64545', 2); line(lap, PY, '#e0a422', 1.8); line(lvp, PY, '#0b1f45', 2.4);
      lab(X(.2), PY(126), 'aortic', '#d64545', 'center'); lab(X(.3), PY(70), 'left ventricle', '#0b1f45'); lab(X(.66), PY(14), 'left atrium', '#a06d00', 'center');
      lab(X(.41), PY(88), 'dicrotic notch', '#d64545');
      ctx.save(); ctx.translate(10 * u, (pt + pb) / 2); ctx.rotate(-Math.PI / 2); lab(0, 0, 'mmHg', '#8c92a2', 'center'); ctx.restore();
      /* volume */
      const [vt, vb] = rows.v, VY = v => vb - (v - 40) / 90 * (vb - vt);
      ctx.strokeStyle = '#e3ded0'; ctx.lineWidth = u; for (const v of [50, 120]){ ctx.beginPath(); ctx.moveTo(x0, VY(v)); ctx.lineTo(x1, VY(v)); ctx.stroke(); ctx.font = f(6.5); ctx.fillStyle = '#8c92a2'; ctx.textAlign = 'right'; ctx.fillText(v, x0 - 3 * u, VY(v)); }
      line(vol, VY, '#2e86de', 2.2); lab(X(.56), VY(112), 'LV volume (mL)', '#2e86de', 'center');
      /* heart sounds */
      const [st, sb] = rows.s, sm = (st + sb) / 2;
      lab(x0 - 3 * u, sm, 'sounds', '#8c92a2', 'right');
      for (const [t, w, a, n] of [[.06, .03, .35, 'S4'], [.115, .03, 1, 'S1'], [.405, .025, .8, 'S2'], [.52, .03, .35, 'S3']]){
        ctx.beginPath(); for (let k = 0; k <= 40; k++){ const tt = t - w / 2 + w * k / 40, y = sm + Math.sin(k * 2.1) * a * (sb - st) * .5 * Math.sin(Math.PI * k / 40); k ? ctx.lineTo(X(tt), y) : ctx.moveTo(X(tt), y); }
        ctx.strokeStyle = '#5b6375'; ctx.lineWidth = 1.2 * u; ctx.stroke(); lab(X(t + w / 2) + 2 * u, st + 1 * u, n, '#5b6375'); }
      /* ECG */
      const [et, eb] = rows.e, EY = v => eb - (v + .3) / 1.4 * (eb - et);
      lab(x0 - 3 * u, (et + eb) / 2, 'ECG', '#8c92a2', 'right'); line(ecg, EY, '#1e9e62', 1.8);
      lab(X(.045), EY(.36), 'P', '#1e9e62', 'center'); lab(X(.122), EY(1.02), 'R', '#1e9e62'); lab(X(.33), EY(.5), 'T', '#1e9e62', 'center');
      /* cursor */
      ctx.strokeStyle = '#ff5c8a'; ctx.lineWidth = 1.6 * u; ctx.beginPath(); ctx.moveTo(X(T), 12 * u); ctx.lineTo(X(T), H - 4 * u); ctx.stroke();
      for (const [fn, Y] of [[aop, PY], [lvp, PY], [vol, VY]]){ ctx.fillStyle = '#ff5c8a'; ctx.beginPath(); ctx.arc(X(T), Y(fn(T)), 3.4 * u, 0, 7); ctx.fill(); }
    } else {
      const x0 = 44 * u, x1 = W - 16 * u, y0 = H - 26 * u, y1 = 14 * u, X = v => x0 + (v - 30) / 110 * (x1 - x0), Y = p => y0 - p / 135 * (y0 - y1);
      ctx.strokeStyle = '#e3ded0'; ctx.lineWidth = u; ctx.font = f(7); ctx.fillStyle = '#8c92a2';
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; for (const p of [0, 40, 80, 120]){ ctx.beginPath(); ctx.moveTo(x0, Y(p)); ctx.lineTo(x1, Y(p)); ctx.stroke(); ctx.fillText(p, x0 - 4 * u, Y(p)); }
      ctx.textAlign = 'center'; ctx.textBaseline = 'top'; for (const v of [50, 70, 90, 120]){ ctx.beginPath(); ctx.moveTo(X(v), y0); ctx.lineTo(X(v), y1); ctx.stroke(); ctx.fillText(v, X(v), y0 + 4 * u); }
      ctx.fillText('Left ventricular volume (mL)', (x0 + x1) / 2, y0 + 14 * u);
      ctx.save(); ctx.translate(12 * u, (y0 + y1) / 2); ctx.rotate(-Math.PI / 2); ctx.textBaseline = 'middle'; ctx.fillText('Left ventricular pressure (mmHg)', 0, 0); ctx.restore();
      /* stroke volume band */
      ctx.fillStyle = 'rgba(46,134,222,.08)'; ctx.fillRect(X(50), y1, X(120) - X(50), y0 - y1);
      const cur = pvOf(T), segs = [[B[5], B[7] + B[1]], [B[1], B[2]], [B[2], B[4]], [B[4], B[5]]];
      segs.forEach(([a, b], i) => { ctx.beginPath(); for (let t = a; t <= b + 1e-9; t += .002){ const tt = t % .8, x = X(vol(tt)), y = Y(lvp(tt)); t === a ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.strokeStyle = i === cur ? '#2e86de' : '#0b1f45'; ctx.lineWidth = (i === cur ? 4 : 2.2) * u; ctx.stroke(); });
      ctx.font = f(8.5, 700); ctx.fillStyle = '#0b1f45'; ctx.textBaseline = 'middle';
      for (const [n, v, p, dx, dy] of [['A', 50, 2.5, -9, 6], ['B', 120, 3, 9, 6], ['C', 120, 80, 9, 0], ['D', 50, 100, -9, -4]]){ ctx.fillStyle = '#e0a422'; ctx.beginPath(); ctx.arc(X(v), Y(p), 3.2 * u, 0, 7); ctx.fill(); ctx.fillStyle = '#0b1f45'; ctx.textAlign = 'center'; ctx.fillText(n, X(v) + dx * u, Y(p) + dy * u); }
      ctx.font = f(7.5, 700); ctx.fillStyle = '#2e86de'; ctx.textAlign = 'center';
      ctx.fillText('I', X(85), Y(12)); ctx.fillText('II', X(120) + 10 * u, Y(42)); ctx.fillText('III', X(85), Y(128)); ctx.fillText('IV', X(50) - 10 * u, Y(50));
      ctx.fillStyle = '#5b6375'; ctx.font = f(7, 600); ctx.fillText('stroke volume 70 mL', X(85), Y(60)); ctx.fillText('ESV 50', X(50), y1 + 6 * u); ctx.fillText('EDV 120', X(120), y1 + 6 * u);
      ctx.fillStyle = '#ff5c8a'; ctx.beginPath(); ctx.arc(X(vol(T)), Y(lvp(T)), 4.8 * u, 0, 7); ctx.fill();
    }
    ctx.font = f(7.5, 700); ctx.fillStyle = '#0b1f45'; ctx.textAlign = 'right'; ctx.textBaseline = 'top';
    if (view === 'p') ctx.fillText((T).toFixed(2) + ' s · ' + Math.round(vol(T)) + ' mL · ' + Math.round(lvp(T)) + ' mmHg', W - 8 * u, 2 * u);
  };
};
