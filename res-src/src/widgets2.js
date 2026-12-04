/* ---------- reusable figures for every lecture ---------- */
function fit(cv){
  const r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1), W = Math.round(r.width * d), H = Math.round(r.height * d);
  if (!W) return null; if (cv.width !== W || cv.height !== H){ cv.width = W; cv.height = H; }
  const ctx = cv.getContext('2d'); ctx.clearRect(0, 0, W, H); ctx.lineJoin = ctx.lineCap = 'round';
  return {ctx, W, H, u: W / 360, f: (s, w = 600) => `${w} ${s * W / 360}px Poppins, sans-serif`};
}
const mine = (sel, root) => $$(sel, root).filter(e => e.closest('[data-ix]') === root);

/* pick one of several: buttons [data-v] show the panel [data-for] */
IX.pick = root => {
  const bs = mine('[data-v]', root), ps = mine('[data-for]', root);
  const sel = v => { bs.forEach(b => b.classList.toggle('on', b.dataset.v === v)); ps.forEach(p => p.hidden = p.dataset.for !== v); };
  bs.forEach(b => b.onclick = () => sel(b.dataset.v)); sel(bs[0].dataset.v);
};

/* a sequence recalled one step at a time */
IX.steps = root => {
  const li = $$('.stp li', root), n = $('[data-k=n]', root); let k = 0;
  const upd = () => { li.forEach((l, i) => { l.classList.toggle('hid', i >= k); l.classList.toggle('nx', i === k); }); n.textContent = k >= li.length ? 'all shown · tap to restart' : k + ' / ' + li.length; };
  $('.stp', root).onclick = () => { k = k >= li.length ? 0 : k + 1; upd(); }; upd();
};

/* O2 dissociation curve */
IX.odc = root => {
  const cv = $('[data-k=cv]', root), sl = $('[data-k=p]', root), msg = $('[data-k=msg]', root); let sh = 'n', last = '';
  $$('[data-k=sh] button', root).forEach(b => b.onclick = () => { sh = b.dataset.v; $$('[data-k=sh] button', root).forEach(x => x.classList.toggle('on', x === b)); });
  const sat = (p, p50) => 100 * Math.pow(p, 2.7) / (Math.pow(p, 2.7) + Math.pow(p50, 2.7)), P50 = {n: 26.6, r: 35, l: 19.5};
  return () => {
    const c = fit(cv); if (!c) return; const {ctx, W, H, u, f} = c, p = +sl.value;
    const x0 = 34 * u, y0 = H - 26 * u, x1 = W - 10 * u, y1 = 10 * u, X = v => x0 + v / 110 * (x1 - x0), Y = v => y0 - v / 100 * (y0 - y1);
    ctx.strokeStyle = '#e3ded0'; ctx.lineWidth = u; ctx.font = f(7.5); ctx.fillStyle = '#8c92a2';
    ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; for (const v of [0, 25, 50, 75, 100]){ ctx.beginPath(); ctx.moveTo(x0, Y(v)); ctx.lineTo(x1, Y(v)); ctx.stroke(); ctx.fillText(v + '%', x0 - 4 * u, Y(v)); }
    ctx.textAlign = 'center'; ctx.textBaseline = 'top'; for (const v of [20, 40, 60, 80, 100]){ ctx.beginPath(); ctx.moveTo(X(v), y0); ctx.lineTo(X(v), y1); ctx.stroke(); ctx.fillText(v, X(v), y0 + 4 * u); }
    ctx.fillText('O₂ tension (mmHg)', (x0 + x1) / 2, y0 + 14 * u);
    const curve = (k, col, w, dash) => { ctx.beginPath(); for (let v = 0; v <= 110; v += 1){ const x = X(v), y = Y(sat(v, P50[k])); v ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.strokeStyle = col; ctx.lineWidth = w * u; ctx.setLineDash(dash ? [4 * u, 4 * u] : []); ctx.stroke(); ctx.setLineDash([]); };
    if (sh !== 'n') curve('n', '#b8bfd0', 1.6, true);
    curve(sh, sh === 'r' ? '#d64545' : sh === 'l' ? '#2e86de' : '#0b1f45', 2.8);
    if (sh === 'n') for (const [a, b] of [[100, 97], [60, 90], [40, 75]]){ ctx.fillStyle = '#e0a422'; ctx.beginPath(); ctx.arc(X(a), Y(b), 3.4 * u, 0, 7); ctx.fill(); ctx.fillStyle = '#5b6375'; ctx.textAlign = 'left'; ctx.textBaseline = 'top'; ctx.fillText(b + '%', X(a) + 4 * u, Y(b) + 3 * u); }
    const s = sat(p, P50[sh]);
    ctx.strokeStyle = '#ff5c8a'; ctx.lineWidth = 1.2 * u; ctx.setLineDash([3 * u, 3 * u]); ctx.beginPath(); ctx.moveTo(X(p), y0); ctx.lineTo(X(p), Y(s)); ctx.lineTo(x0, Y(s)); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = '#ff5c8a'; ctx.beginPath(); ctx.arc(X(p), Y(s), 4.6 * u, 0, 7); ctx.fill();
    $('[data-k=pv]', root).textContent = p + ' mmHg';
    let m;
    if (sh === 'r') m = '<b>Shift to right: Hb gives more O₂ to the tissues (low affinity).</b> Increased H⁺ (acidity), increased CO₂, increased temperature, increased 2,3-DPG. At the same O₂ tension the saturation is lower than normal (dashed line).';
    else if (sh === 'l') m = '<b>Shift to left: Hb gives less O₂ to the tissues (high affinity).</b> Decreased H⁺, decreased CO₂ tension, decreased temperature, decreased 2,3-DPG, carbon monoxide poisoning.';
    else if (p >= 60) m = '<b>Flat upper part.</b> Between 100 and 60 mmHg the saturation changes little: 97% down to 90% only. Reading here: about ' + Math.round(s) + '%.';
    else if (p >= 40) m = '<b>Towards the tissues at rest.</b> At 40 mmHg the saturation is 75%: only 22% of O₂ is given to the tissues; the rest is the O₂ reserve. Reading here: about ' + Math.round(s) + '%.';
    else m = '<b>Steep part.</b> Below 40 a small drop in tension releases much more O₂. In muscular exercise venous O₂ tension drops to 20 mmHg or less.';
    if (m !== last){ msg.innerHTML = m; last = m; }
  };
};

/* spirogram with volumes and capacities */
IX.spiro = root => {
  const cv = $('[data-k=cv]', root), msg = $('[data-k=msg]', root); let cur = 'TV', clock = 0;
  const D = {
    TV: [2500, 3000, 'Tidal volume (TV)', 'the volume inspired and expired in normal, quiet breathing. Approximately <b>500 ml</b>.'],
    IRV: [3000, 6000, 'Inspiratory reserve volume', 'the volume that can be inspired above tidal volume during maximal inspiration. Approximately <b>3000 ml</b>.'],
    ERV: [1000, 2500, 'Expiratory reserve volume', 'the volume that can be expired following expiration of a tidal volume, during maximal expiration. Approximately <b>1500 ml</b>.'],
    RV: [0, 1000, 'Residual volume', 'the volume remaining in the lungs following maximal expiration. Approximately <b>1000 ml</b>.'],
    IC: [2500, 6000, 'Inspiratory capacity (IC)', 'the total volume inspired during maximal inspiration = tidal volume + inspiratory reserve volume = 500 + 3000 = <b>3500 ml</b>.'],
    FRC: [0, 2500, 'Functional residual capacity (FRC)', 'the volume remaining in the lungs following a normal tidal expiration = expiratory reserve volume + residual volume = 1500 + 1000 = <b>2500 ml</b>.'],
    VC: [1000, 6000, 'Vital capacity (VC)', 'the total volume that can be expired following maximal inspiration = inspiratory capacity + expiratory reserve volume.'],
    TLC: [0, 6000, 'Total lung capacity', 'the sum of all the lung volumes = vital capacity + residual volume.']
  };
  const set = v => { cur = v; $$('[data-v]', root).forEach(b => b.classList.toggle('on', b.dataset.v === v)); msg.innerHTML = '<b>' + D[v][2] + ':</b> ' + D[v][3]; };
  $$('[data-v]', root).forEach(b => b.onclick = () => set(b.dataset.v)); set('TV');
  const T = 14, vol = t => { t = ((t % T) + T) % T; const tid = 2750 - 250 * Math.cos(Math.PI * t);
    if (t < 5) return tid; if (t < 6.6) return 2500 + 3500 * ease((t - 5) / 1.6); if (t < 9.6) return 6000 - 5000 * ease((t - 6.6) / 3); if (t < 11) return 1000 + 1500 * ease((t - 9.6) / 1.4); return 2750 - 250 * Math.cos(Math.PI * (t - 11)); };
  return dt => {
    clock += dt; const c = fit(cv); if (!c) return; const {ctx, W, H, u, f} = c;
    const x0 = 36 * u, x1 = W - 58 * u, y0 = H - 10 * u, y1 = 10 * u, X = t => x0 + t / T * (x1 - x0), Y = v => y0 - v / 6200 * (y0 - y1), d = D[cur];
    ctx.fillStyle = 'rgba(46,134,222,.14)'; ctx.fillRect(x0, Y(d[1]), x1 - x0 + 8 * u, Y(d[0]) - Y(d[1]));
    ctx.strokeStyle = '#e3ded0'; ctx.lineWidth = u; ctx.font = f(7); ctx.fillStyle = '#8c92a2'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
    for (const v of [0, 1000, 2500, 3000, 6000]){ ctx.beginPath(); ctx.moveTo(x0, Y(v)); ctx.lineTo(x1 + 8 * u, Y(v)); ctx.stroke(); ctx.fillText(v, x0 - 3 * u, Y(v)); }
    ctx.beginPath(); for (let t = 0; t <= T; t += .05){ const x = X(t), y = Y(vol(t)); t ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.strokeStyle = '#0b1f45'; ctx.lineWidth = 2.4 * u; ctx.stroke();
    const bx = x1 + 14 * u; ctx.strokeStyle = '#2e86de'; ctx.lineWidth = 2 * u; ctx.beginPath(); ctx.moveTo(bx - 4 * u, Y(d[1])); ctx.lineTo(bx, Y(d[1])); ctx.lineTo(bx, Y(d[0])); ctx.lineTo(bx - 4 * u, Y(d[0])); ctx.stroke();
    ctx.fillStyle = '#163a73'; ctx.font = f(9, 700); ctx.textAlign = 'left'; ctx.fillText(cur, bx + 5 * u, (Y(d[0]) + Y(d[1])) / 2);
    const t = clock % T; ctx.fillStyle = '#ff5c8a'; ctx.beginPath(); ctx.arc(X(t), Y(vol(t)), 4.2 * u, 0, 7); ctx.fill();
    const dv = vol(t + .05) - vol(t); if (Math.abs(dv) > 2) Snd.ask(Math.min(1, Math.abs(dv) / 90), dv > 0);
  };
};

/* forced expiration: normal, obstructive, restrictive */
IX.fev = root => {
  const cv = $('[data-k=cv]', root), msg = $('[data-k=msg]', root); let cur = 'n', t0 = 0, clock = 0;
  const D = {n: [4.0, 5.0, '80%', '#0b1f45', '<b>Normal.</b> Most of the forced vital capacity leaves in the first second.'],
    o: [1.2, 3.0, '40%', '#d64545', '<b>Obstructive.</b> Increased airway resistance: a smaller than normal volume is <b>slowly</b> expired, so FEV₁/FVC falls. Examples: chronic bronchitis, asthma, emphysema.'],
    r: [2.7, 3.0, '90%', '#2e86de', '<b>Restrictive.</b> Total lung capacity is smaller, but the smaller volume is expired <b>quickly and more completely</b>, so FEV₁/FVC is often increased. Examples: ARDS, sarcoidosis, idiopathic pulmonary fibrosis.']};
  const set = v => { cur = v; t0 = clock; $$('[data-k=pt] button', root).forEach(b => b.classList.toggle('on', b.dataset.v === v)); const d = D[v]; $('[data-k=f1]', root).textContent = d[0].toFixed(1) + ' L'; $('[data-k=fvc]', root).textContent = d[1].toFixed(1) + ' L'; $('[data-k=ra]', root).textContent = d[2]; msg.innerHTML = d[4]; };
  $$('[data-k=pt] button', root).forEach(b => b.onclick = () => set(b.dataset.v)); set('n');
  const V = (k, t) => { const d = D[k], tau = -1 / Math.log(1 - d[0] / d[1]); return d[1] * (1 - Math.exp(-t / tau)); };
  return dt => {
    clock += dt; const c = fit(cv); if (!c) return; const {ctx, W, H, u, f} = c;
    const x0 = 30 * u, x1 = W - 12 * u, y0 = H - 24 * u, y1 = 10 * u, X = t => x0 + t / 6 * (x1 - x0), Y = v => y0 - v / 5.4 * (y0 - y1);
    ctx.strokeStyle = '#e3ded0'; ctx.lineWidth = u; ctx.font = f(7.5); ctx.fillStyle = '#8c92a2'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
    for (let v = 0; v <= 5; v++){ ctx.beginPath(); ctx.moveTo(x0, Y(v)); ctx.lineTo(x1, Y(v)); ctx.stroke(); ctx.fillText(v, x0 - 4 * u, Y(v)); }
    ctx.textAlign = 'center'; ctx.textBaseline = 'top'; for (let t = 0; t <= 6; t++) ctx.fillText(t, X(t), y0 + 4 * u); ctx.fillText('time (seconds) · volume expired (liters)', (x0 + x1) / 2, y0 + 13 * u);
    ctx.strokeStyle = '#e0a422'; ctx.setLineDash([3 * u, 3 * u]); ctx.beginPath(); ctx.moveTo(X(1), y0); ctx.lineTo(X(1), y1); ctx.stroke(); ctx.setLineDash([]);
    const el = Math.min(6, (clock - t0) * 1.6);
    for (const k of ['n', 'o', 'r']){ const me = k === cur; ctx.beginPath(); for (let t = 0; t <= (me ? el : 6); t += .05){ const x = X(t), y = Y(V(k, t)); t ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.strokeStyle = me ? D[k][3] : '#d5dae6'; ctx.lineWidth = (me ? 3 : 1.5) * u; ctx.stroke(); }
    ctx.fillStyle = D[cur][3]; ctx.beginPath(); ctx.arc(X(el), Y(V(cur, el)), 4.2 * u, 0, 7); ctx.fill();
    if (el >= 1){ ctx.fillStyle = '#e0a422'; ctx.beginPath(); ctx.arc(X(1), Y(D[cur][0]), 3.6 * u, 0, 7); ctx.fill(); ctx.fillStyle = '#5b6375'; ctx.textAlign = 'left'; ctx.textBaseline = 'bottom'; ctx.font = f(8, 700); ctx.fillText('FEV₁ ' + D[cur][0].toFixed(1), X(1) + 5 * u, Y(D[cur][0]) - 2 * u); }
    if (el < 6) Snd.ask(Math.exp(-el * .8), false);
  };
};

/* breathing reserve and dyspnea index */
IX.dysp = root => {
  const sl = $('[data-k=m]', root), msg = $('[data-k=msg]', root);
  const upd = () => { const m = +sl.value, br = m - 6, di = br / m * 100, bad = di < 60;
    $('[data-k=mv]', root).textContent = m + ' L/min'; $('[data-k=br]', root).textContent = br + ' L/min'; $('[data-k=di]', root).textContent = Math.round(di) + '%';
    const dy = $('[data-k=dy]', root); dy.textContent = bad ? 'Yes' : 'No'; dy.style.color = bad ? 'var(--red)' : 'var(--green)';
    msg.innerHTML = `Breathing reserve = ${m} − 6 = <b>${br} L/min</b>. Dyspnea index = ${br} ÷ ${m} = <b>${Math.round(di)}%</b>. ` + (bad ? 'Below 60%: <b>dyspnea occurs</b>.' : 'Dyspnea occurs only below 60%.'); };
  sl.oninput = upd; upd();
};
