/* ---------- CVS Physiology L4-L5: bespoke figures (cardiac output, venous return, arterial pressure) ---------- */
(() => {
const NAVY = '#0b1f45', BLUE = '#2e86de', PINK = '#ff5c8a', GOLD = '#e0a422', RED = '#d64545', GRID = '#e3ded0', MUTE = '#8c92a2', INK2 = '#5b6375', GREEN = '#1e9e62';
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const segs = (root, k, cb) => { const bs = mine(`[data-k=${k}] button`, root); const sel = v => { bs.forEach(b => b.classList.toggle('on', b.dataset.v === v)); cb(v); }; bs.forEach(b => b.onclick = () => sel(b.dataset.v)); const on = bs.find(b => b.classList.contains('on')) || bs[0]; if (on) sel(on.dataset.v); return sel; };
const setTxt = (root, k, v) => { const e = $(`[data-k=${k}]`, root); if (e && e.textContent !== v) e.textContent = v; };
const axes = (ctx, u, f, x0, y0, x1, y1, xs, ys, X, Y, xl, yl, fmt = v => v) => {
  ctx.strokeStyle = GRID; ctx.lineWidth = u; ctx.font = f(7.2); ctx.fillStyle = MUTE;
  ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
  for (const v of ys){ ctx.beginPath(); ctx.moveTo(x0, Y(v)); ctx.lineTo(x1, Y(v)); ctx.stroke(); ctx.fillText(fmt(v), x0 - 3 * u, Y(v)); }
  ctx.textAlign = 'center'; ctx.textBaseline = 'top';
  for (const v of xs){ ctx.beginPath(); ctx.moveTo(X(v), y0); ctx.lineTo(X(v), y1); ctx.stroke(); ctx.fillText(v, X(v), y0 + 3 * u); }
  ctx.fillText(xl, (x0 + x1) / 2, y0 + 12 * u);
  ctx.save(); ctx.translate(9 * u, (y0 + y1) / 2); ctx.rotate(-Math.PI / 2); ctx.textBaseline = 'middle'; ctx.fillText(yl, 0, 0); ctx.restore();
};
const dot = (ctx, x, y, r, col) => { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); };

/* ===== 1. COP = HR x SV, with a beating ventricle and its volume trace =====
   markup: canvas[data-k=cv], ranges data-k = hr, edv, esv; spans hrv, edvv, esvv; read b data-k = sv, co, ef; button data-a=lec; .msg data-k=msg */
IX.cvs_phyb_cop = root => {
  const cv = $('[data-k=cv]', root), hr = $('[data-k=hr]', root), edv = $('[data-k=edv]', root), esv = $('[data-k=esv]', root), msg = $('[data-k=msg]', root), lec = $('[data-a=lec]', root);
  if (lec) lec.onclick = () => { hr.value = 70; edv.value = 120; esv.value = 50; };
  let ph = 0, last = '';
  const SYS = .35, vol = (p, E, S) => p < SYS ? E - (E - S) * ease(p / SYS) : S + (E - S) * ease((p - SYS) / (1 - SYS) * 1.3);
  return dt => {
    const R = +hr.value, E = +edv.value; let S = +esv.value;
    if (S > E - 10){ S = E - 10; esv.value = S; }
    const sv = E - S, co = R * sv / 1000, ef = Math.round(sv / E * 100), per = 60 / R;
    ph = (ph + (dt || .016) / per) % 1;
    setTxt(root, 'hrv', R + ' beats/min'); setTxt(root, 'edvv', E + ' mL'); setTxt(root, 'esvv', S + ' mL');
    setTxt(root, 'sv', sv + ' mL'); setTxt(root, 'co', co.toFixed(1) + ' L/min'); setTxt(root, 'ef', ef + '%');
    let m;
    if (R === 70 && E === 120 && S === 50) m = '<b>The lecture\u2019s numbers.</b> SV = EDV \u2212 ESV = 120 \u2212 50 = <b>70 mL</b>. COP = SV \u00d7 HR = 70 \u00d7 70 = 4.9, about <b>5 L/min</b>. EF = SV \u00f7 EDV = 70 \u00f7 120, about <b>60%</b>.';
    else {
      m = `<b>COP = HR \u00d7 SV = ${R} \u00d7 ${sv} mL = ${co.toFixed(1)} L/min.</b> `;
      m += co > 5.6 ? 'Above the resting 5 L/min. ' : co < 4.4 ? 'Below the resting 5 L/min. ' : 'About the resting 5 L/min. ';
      m += 'Alterations in COP can be brought about by alterations in either determinant, HR or SV. EF ' + ef + '% \u2014 a sensitive indicator of myocardial contractility.';
    }
    if (m !== last){ msg.innerHTML = m; last = m; }
    const c = fit(cv); if (!c) return; const {ctx, W, H, u, f} = c;
    /* the ventricle */
    const v = vol(ph, E, S), k = 6.4 * u * Math.cbrt(v), cx = 58 * u, cy = H * .46;
    ctx.fillStyle = '#f6e8da'; ctx.strokeStyle = '#c9b49a'; ctx.lineWidth = 6 * u;
    ctx.beginPath(); ctx.ellipse(cx, cy, k * .78 + 5 * u, k * 1.18 + 5 * u, 0, 0, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(214,69,69,.78)'; ctx.beginPath(); ctx.ellipse(cx, cy, k * .78, k * 1.18, 0, 0, 7); ctx.fill();
    ctx.font = f(8.5, 700); ctx.fillStyle = NAVY; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    ctx.fillText(Math.round(v) + ' mL', cx, H - 30 * u);
    ctx.font = f(7); ctx.fillStyle = MUTE; ctx.fillText(ph < SYS ? 'systole \u00b7 ejecting' : 'diastole \u00b7 filling', cx, H - 18 * u);
    /* the volume trace */
    const x0 = 132 * u, x1 = W - 34 * u, y0 = H - 24 * u, y1 = 12 * u, WIN = 3.5, Y = q => y0 - q / 180 * (y0 - y1);
    ctx.strokeStyle = GRID; ctx.lineWidth = u; ctx.font = f(7); ctx.fillStyle = MUTE; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
    for (const q of [0, 60, 120, 180]){ ctx.beginPath(); ctx.moveTo(x0, Y(q)); ctx.lineTo(x1, Y(q)); ctx.stroke(); ctx.fillText(q, x0 - 3 * u, Y(q)); }
    ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.fillText('ventricular volume (mL) over ' + WIN + ' s \u00b7 one beat = ' + per.toFixed(2) + ' s', (x0 + x1) / 2, y0 + 5 * u);
    ctx.setLineDash([3 * u, 3 * u]); ctx.strokeStyle = BLUE;
    for (const q of [E, S]){ ctx.beginPath(); ctx.moveTo(x0, Y(q)); ctx.lineTo(x1, Y(q)); ctx.stroke(); }
    ctx.setLineDash([]);
    ctx.beginPath();
    for (let i = 0; i <= 220; i++){ const s = i / 220, back = (1 - s) * WIN, p = ((ph - back / per) % 1 + 1) % 1, x = x0 + s * (x1 - x0), y = Y(vol(p, E, S)); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    ctx.strokeStyle = NAVY; ctx.lineWidth = 2.4 * u; ctx.stroke();
    dot(ctx, x1, Y(v), 4 * u, PINK);
    const bx = x1 + 8 * u; ctx.strokeStyle = GOLD; ctx.lineWidth = 2 * u; ctx.beginPath(); ctx.moveTo(bx - 3 * u, Y(E)); ctx.lineTo(bx, Y(E)); ctx.lineTo(bx, Y(S)); ctx.lineTo(bx - 3 * u, Y(S)); ctx.stroke();
    ctx.font = f(7.5, 700); ctx.fillStyle = '#163a73'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle';
    ctx.fillText('SV', bx + 3 * u, (Y(E) + Y(S)) / 2);
    ctx.font = f(7, 700); ctx.fillStyle = BLUE; ctx.textBaseline = 'bottom'; ctx.fillText('EDV ' + E, x0 + 3 * u, Y(E) - 2 * u); ctx.textBaseline = 'top'; ctx.fillText('ESV ' + S, x0 + 3 * u, Y(S) + 2 * u);
  };
};

/* ===== 2. Curves: data-mode = starling | pv | func =====
   starling: canvas cv, range edv, read lv/ps/ct
   pv: canvas cv, seg data-k=st (n pre aft con), read sv/esv/ef
   func: canvas cv, segs data-k=hz (hypo n hyper) and data-k=vs (lo n hi), read op/rap/ms */
IX.cvs_phyb_curves = root => {
  const mode = root.dataset.mode || 'func', cv = $('[data-k=cv]', root), msg = $('[data-k=msg]', root);
  let clock = 0, last = '';
  const say = m => { if (m !== last){ msg.innerHTML = m; last = m; } };

  if (mode === 'starling'){
    const sl = $('[data-k=edv]', root);
    const P = q => 20 + 255 * Math.exp(-Math.pow((q - 160) / (q < 160 ? 70 : 60), 2));
    return dt => {
      clock += dt || .016; const q = +sl.value, pk = P(q);
      setTxt(root, 'edvv', q + ' mL'); setTxt(root, 'lv', q + ' mL');
      setTxt(root, 'ps', q < 150 ? 'rising' : q <= 170 ? '250\u2013300 mmHg' : 'falling');
      setTxt(root, 'ct', q < 150 ? '\u2191 with stretch' : q <= 170 ? 'maximal' : '\u2193 overstretched');
      say(q < 150 ? '<b>Within limits:</b> the force of contraction is directly proportional to the initial muscle length. More LV-EDV \u2192 more stretch \u2192 stronger contraction \u2192 higher LV systolic pressure.'
        : q <= 170 ? '<b>LV-EDV 150\u2013170 mL:</b> left ventricular contractility increases and the LV systolic pressure reaches <b>250\u2013300 mmHg</b>.'
        : '<b>LV-EDV more than 170 mL:</b> LV contractility decreases, so the LV systolic pressure decreases. That is what \u201cwithin limits\u201d means in the Frank\u2013Starling law.');
      const c = fit(cv); if (!c) return; const {ctx, W, H, u, f} = c;
      const x0 = 34 * u, x1 = W - 10 * u, y0 = H - 26 * u, y1 = 10 * u, X = v => x0 + (v - 40) / 200 * (x1 - x0), Y = v => y0 - v / 320 * (y0 - y1);
      ctx.fillStyle = 'rgba(224,164,34,.16)'; ctx.fillRect(X(150), y1, X(170) - X(150), y0 - y1); ctx.fillRect(x0, Y(300), x1 - x0, Y(250) - Y(300));
      axes(ctx, u, f, x0, y0, x1, y1, [40, 80, 120, 160, 200, 240], [0, 100, 200, 300], X, Y, 'left ventricular end-diastolic volume (mL)', 'LV systolic pressure');
      ctx.font = f(7, 700); ctx.fillStyle = '#a77a10'; ctx.textAlign = 'left'; ctx.textBaseline = 'bottom'; ctx.fillText('150\u2013170 mL', X(170) + 3 * u, Y(40)); ctx.textBaseline = 'top'; ctx.fillText('250\u2013300 mmHg', X(42), Y(300) + 2 * u);
      ctx.beginPath(); for (let v = 40; v <= 240; v += 2){ const x = X(v), y = Y(P(v)); v > 40 ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.strokeStyle = NAVY; ctx.lineWidth = 2.6 * u; ctx.stroke();
      const per = .86, p = (clock % per) / per, beat = p < .4 ? Math.sin(Math.PI * p / .4) : 0;
      ctx.strokeStyle = PINK; ctx.lineWidth = 3 * u; ctx.globalAlpha = .55; ctx.beginPath(); ctx.moveTo(X(q), y0); ctx.lineTo(X(q), Y(pk * beat)); ctx.stroke(); ctx.globalAlpha = 1;
      ctx.setLineDash([3 * u, 3 * u]); ctx.strokeStyle = PINK; ctx.lineWidth = 1.2 * u; ctx.beginPath(); ctx.moveTo(X(q), y0); ctx.lineTo(X(q), Y(pk)); ctx.stroke(); ctx.setLineDash([]);
      dot(ctx, X(q), Y(pk), (4.2 + 1.4 * beat) * u, PINK);
    };
  }

  if (mode === 'pv'){
    const L = {n: [120, 50, 80, 120, 100], pre: [150, 55, 80, 126, 102], aft: [120, 70, 105, 140, 124], con: [120, 30, 80, 132, 100]};
    const T = {
      n: ['70 mL', '50 mL', '\u224860%', '<b>Normal loop.</b> EDV 120 mL, ESV 50 mL: SV 70 mL and EF about 60%. Width of the loop = stroke volume. Pick a change to compare.'],
      pre: ['\u2191', 'not stated', 'not stated', '<b>\u2191 Preload \u2192 \u2191 SV.</b> More venous return fills the ventricle further (\u2191 EDV), so by the Frank\u2013Starling law it contracts more forcefully and the loop widens to the right.'],
      aft: ['\u2193', '\u2191', 'not stated', '<b>\u2191 Afterload (\u2191 aortic pressure) \u2192 \u2193 SV, \u2191 ESV.</b> The ventricle must build a higher pressure before the aortic valve opens, so less blood is ejected and more is left behind.'],
      con: ['\u2191', '\u2193', '\u2191', '<b>\u2191 Contractility \u2192 \u2191 SV, \u2191 EF, \u2193 ESV.</b> A stronger contraction from the same EDV empties the ventricle further.']
    };
    let st = 'n'; const cur = L.n.slice(), ph0 = {t: 0};
    segs(root, 'st', v => { st = v; const t = T[v]; setTxt(root, 'sv', t[0]); setTxt(root, 'esv', t[1]); setTxt(root, 'ef', t[2]); say(t[3]); });
    const pt = (l, t) => { const [E, S, O, Pk, En] = l;
      if (t < .45){ const q = t / .45; return [S + (E - S) * ease(q), 5 + 4 * q * q]; }
      if (t < .55){ const q = (t - .45) / .1; return [E, 9 + (O - 9) * ease(q)]; }
      if (t < .85){ const q = (t - .55) / .3; return [E - (E - S) * q, lerp(O, En, q) + (Pk - (O + En) / 2) * Math.sin(Math.PI * q)]; }
      const q = (t - .85) / .15; return [S, En - (En - 5) * ease(q)]; };
    return dt => {
      dt = dt || .016; clock += dt; ph0.t = (ph0.t + dt / 1.6) % 1;
      const tg = L[st]; for (let i = 0; i < 5; i++) cur[i] += (tg[i] - cur[i]) * Math.min(1, dt * 4);
      const c = fit(cv); if (!c) return; const {ctx, W, H, u, f} = c;
      const x0 = 34 * u, x1 = W - 10 * u, y0 = H - 26 * u, y1 = 10 * u, X = v => x0 + v / 170 * (x1 - x0), Y = v => y0 - v / 150 * (y0 - y1);
      axes(ctx, u, f, x0, y0, x1, y1, [0, 40, 80, 120, 160], [0, 40, 80, 120], X, Y, 'left ventricular volume (mL)', 'LV pressure (mmHg)');
      const loop = (l, col, w, dash) => { ctx.beginPath(); for (let i = 0; i <= 200; i++){ const [v, p] = pt(l, i / 200); i ? ctx.lineTo(X(v), Y(p)) : ctx.moveTo(X(v), Y(p)); } ctx.closePath(); ctx.strokeStyle = col; ctx.lineWidth = w * u; ctx.setLineDash(dash ? [4 * u, 4 * u] : []); ctx.stroke(); ctx.setLineDash([]); };
      if (st !== 'n') loop(L.n, '#b8bfd0', 1.6, true);
      ctx.fillStyle = 'rgba(46,134,222,.10)'; ctx.beginPath(); for (let i = 0; i <= 200; i++){ const [v, p] = pt(cur, i / 200); i ? ctx.lineTo(X(v), Y(p)) : ctx.moveTo(X(v), Y(p)); } ctx.fill();
      loop(cur, st === 'n' ? NAVY : st === 'aft' ? RED : BLUE, 2.6);
      ctx.strokeStyle = GOLD; ctx.lineWidth = 2 * u; const yb = Y(146) ; ctx.beginPath(); ctx.moveTo(X(cur[1]), yb + 4 * u); ctx.lineTo(X(cur[1]), yb); ctx.lineTo(X(cur[0]), yb); ctx.lineTo(X(cur[0]), yb + 4 * u); ctx.stroke();
      ctx.font = f(7.2, 700); ctx.fillStyle = '#a77a10'; ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.fillText('SV', (X(cur[0]) + X(cur[1])) / 2, yb + 2 * u);
      ctx.fillStyle = INK2; ctx.font = f(7); ctx.textBaseline = 'top'; ctx.fillText('ESV', X(cur[1]), Y(5) + 2 * u); ctx.fillText('EDV', X(cur[0]), Y(9) + 2 * u);
      const [v, p] = pt(cur, ph0.t); dot(ctx, X(v), Y(p), 4.4 * u, PINK);
    };
  }

  /* func: ventricular (cardiac) function curve and vascular function curve on one plot */
  const HZ = {hypo: 4.2, n: 5 / (1 - Math.exp(-1)), hyper: 11.5}, VS = {lo: 4.5, n: 7, hi: 10}, RES = 7 / 5, KNEE = -2;
  const TX = {
    hypo: '<b>Hypo-effective heart</b> \u2014 pumps less than normal: \u2193 sympathetic activity, vagal stimulation, myocardial infarction, heart failure, \u2191 afterload.',
    n: '<b>Normal heart.</b>',
    hyper: '<b>Hyper-effective heart</b> \u2014 pumps more than normal: \u2191 sympathetic activity, \u2191 circulating catecholamines, drugs such as digitalis.',
    lo: '<b>\u2193 Blood volume or dilation of veins</b> shifts the vascular curve to the left.',
    vn: '<b>Normal vascular curve:</b> venous return falls to zero at the mean systemic filling pressure, <b>+7 mmHg</b>.',
    hi: '<b>\u2191 Blood volume or venoconstriction</b> shifts the vascular curve to the right.'
  };
  let hz = 'n', vs = 'n'; const cur = {A: HZ.n, M: 7};
  const upd = () => say(TX[hz] + ' ' + TX[vs === 'n' ? 'vn' : vs] + ' CO and venous return are equal only at the <b>operating point A</b>, where the two curves cross.');
  segs(root, 'hz', v => { hz = v; upd(); }); segs(root, 'vs', v => { vs = v; upd(); });
  const CO = (r, A) => r <= -3 ? 0 : A * (1 - Math.exp(-(r + 3) / 3));
  const VR = (r, M) => Math.max(0, (M - Math.max(r, KNEE)) / RES);
  const cross = (A, M) => { let a = -3, b = 14; for (let i = 0; i < 40; i++){ const m = (a + b) / 2; if (CO(m, A) - VR(m, M) > 0) b = m; else a = m; } return (a + b) / 2; };
  return dt => {
    dt = dt || .016; clock += dt;
    cur.A += (HZ[hz] - cur.A) * Math.min(1, dt * 3.5); cur.M += (VS[vs] - cur.M) * Math.min(1, dt * 3.5);
    const r = cross(cur.A, cur.M), q = CO(r, cur.A);
    setTxt(root, 'op', q.toFixed(1) + ' L/min'); setTxt(root, 'rap', (Math.abs(r) < .05 ? 0 : r).toFixed(1) + ' mmHg'); setTxt(root, 'ms', '+' + cur.M.toFixed(1) + ' mmHg');
    const c = fit(cv); if (!c) return; const {ctx, W, H, u, f} = c;
    const x0 = 34 * u, x1 = W - 10 * u, y0 = H - 26 * u, y1 = 10 * u, X = v => x0 + (v + 4) / 16 * (x1 - x0), Y = v => y0 - v / 12 * (y0 - y1);
    axes(ctx, u, f, x0, y0, x1, y1, [-4, -2, 0, 2, 4, 6, 8, 10, 12], [0, 3, 6, 9, 12], X, Y, 'right atrial pressure / CVP (mmHg)', 'L/min');
    ctx.strokeStyle = '#b8bfd0'; ctx.lineWidth = 1.2 * u; ctx.beginPath(); ctx.moveTo(X(0), y0); ctx.lineTo(X(0), y1); ctx.stroke();
    const curve = (fn, col, w, dash) => { ctx.beginPath(); for (let v = -4; v <= 12.01; v += .1){ const x = X(v), y = Y(Math.min(12, fn(v))); v > -4 ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.strokeStyle = col; ctx.lineWidth = w * u; ctx.setLineDash(dash ? [4 * u, 4 * u] : []); ctx.stroke(); ctx.setLineDash([]); };
    if (hz !== 'n') curve(v => CO(v, HZ.n), '#c5d9f2', 1.4, true);
    if (vs !== 'n') curve(v => VR(v, 7), '#f2c9c9', 1.4, true);
    curve(v => CO(v, cur.A), BLUE, 2.6); curve(v => VR(v, cur.M), RED, 2.6);
    ctx.font = f(7, 700); ctx.textAlign = 'left'; ctx.textBaseline = 'bottom';
    ctx.fillStyle = BLUE; ctx.fillText('cardiac output (ventricular function curve)', X(3.2), Y(Math.min(11.6, CO(3, cur.A))) - 2 * u);
    ctx.fillStyle = RED; ctx.fillText('venous return (vascular function curve)', X(-3.9), Y(VR(-4, cur.M)) - 3 * u);
    ctx.fillStyle = RED; ctx.textBaseline = 'top'; ctx.textAlign = 'center'; ctx.fillText('MSFP', X(cur.M), y0 - 11 * u);
    dot(ctx, X(cur.M), y0, 3 * u, RED);
    const pulse = .5 + .5 * Math.sin(clock * 4);
    ctx.strokeStyle = PINK; ctx.lineWidth = 1.4 * u; ctx.globalAlpha = .5 * (1 - pulse) + .2; ctx.beginPath(); ctx.arc(X(r), Y(q), (6 + 6 * pulse) * u, 0, 7); ctx.stroke(); ctx.globalAlpha = 1;
    dot(ctx, X(r), Y(q), 4.6 * u, PINK);
    ctx.font = f(8.5, 700); ctx.fillStyle = NAVY; ctx.textAlign = 'left'; ctx.textBaseline = 'bottom'; ctx.fillText('A', X(r) + 6 * u, Y(q) - 4 * u);
  };
};

/* ===== 3. Arterial pressure: data-mode = wave | baro =====
   wave: canvas cv, ranges sp/dp, read rsp, rdp, pp, map, button data-a=lec
   baro: canvas.trace tr, seg data-k=ev (rest rise fall), read br/vg/sy/hr */
IX.cvs_phyb_abp = root => {
  const mode = root.dataset.mode || 'wave', msg = $('[data-k=msg]', root);
  let clock = 0, last = '';
  const say = m => { if (m !== last){ msg.innerHTML = m; last = m; } };
  const K = 3.2, wv = p => p < .12 ? ease(p / .12) : (Math.exp(-K * (p - .12) / .88) - Math.exp(-K)) / (1 - Math.exp(-K));

  if (mode === 'wave'){
    const cv = $('[data-k=cv]', root), sp = $('[data-k=sp]', root), dp = $('[data-k=dp]', root), lec = $('[data-a=lec]', root), PER = .8, WIN = 3;
    if (lec) lec.onclick = () => { sp.value = 120; dp.value = 80; };
    return dt => {
      clock += dt || .016;
      let S = +sp.value, D = +dp.value; if (D > S - 10){ D = S - 10; dp.value = D; }
      const pp = S - D, map = Math.round(D + pp / 3);
      setTxt(root, 'spv', S + ' mmHg'); setTxt(root, 'dpv', D + ' mmHg');
      setTxt(root, 'rsp', S + ''); setTxt(root, 'rdp', D + ''); setTxt(root, 'pp', pp + ''); setTxt(root, 'map', map + '');
      let m;
      if (S === 120 && D === 80) m = '<b>The lecture\u2019s values.</b> Pulse pressure 120 \u2212 80 = <b>40 mmHg</b>. Mean = diastolic + \u2153 pulse pressure = 80 + 13 = <b>93 mmHg</b>.';
      else if (S > 140 || D > 90) m = `<b>Hypertension range.</b> In adults hypertension is a systolic pressure greater than 140 mmHg and/or a diastolic pressure greater than 90 mmHg. Mean = ${D} + \u2153 \u00d7 ${pp} = ${map} mmHg.`;
      else if (S < 110 || D < 60) m = `<b>Below the lecture\u2019s normal ranges</b> (systolic 110\u2013140, diastolic 60\u201390 mmHg). Mean = ${D} + \u2153 \u00d7 ${pp} = ${map} mmHg.`;
      else m = `<b>Within the normal ranges</b> (systolic 110\u2013140, diastolic 60\u201390 mmHg). Pulse pressure ${pp} mmHg: if all other factors are equal, it reflects the stroke volume. Mean = ${D} + \u2153 \u00d7 ${pp} = ${map} mmHg.`;
      say(m);
      const c = fit(cv); if (!c) return; const {ctx, W, H, u, f} = c;
      const x0 = 34 * u, x1 = W - 40 * u, y0 = H - 22 * u, y1 = 10 * u, Y = v => y0 - (v - 40) / 180 * (y0 - y1);
      ctx.strokeStyle = GRID; ctx.lineWidth = u; ctx.font = f(7.2); ctx.fillStyle = MUTE; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      for (const v of [40, 80, 120, 160, 200]){ ctx.beginPath(); ctx.moveTo(x0, Y(v)); ctx.lineTo(x1, Y(v)); ctx.stroke(); ctx.fillText(v, x0 - 3 * u, Y(v)); }
      ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.fillText('arterial pressure (mmHg) \u00b7 time \u2192', (x0 + x1) / 2, y0 + 6 * u);
      const ln = (v, col, lab, dash) => { ctx.strokeStyle = col; ctx.lineWidth = 1.4 * u; ctx.setLineDash(dash ? [4 * u, 3 * u] : []); ctx.beginPath(); ctx.moveTo(x0, Y(v)); ctx.lineTo(x1, Y(v)); ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = col; ctx.font = f(7.2, 700); ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(lab, x1 + 4 * u, Y(v)); };
      ln(S, RED, 'SYS ' + S, true); ln(D, BLUE, 'DIA ' + D, true); ln(map, GOLD, 'MEAN ' + map, false);
      ctx.beginPath();
      for (let i = 0; i <= 260; i++){ const s = i / 260, t = clock - (1 - s) * WIN, p = ((t / PER) % 1 + 1) % 1, x = x0 + s * (x1 - x0), y = Y(D + pp * wv(p)); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
      ctx.strokeStyle = NAVY; ctx.lineWidth = 2.5 * u; ctx.stroke();
      const bx = x0 + 10 * u; ctx.strokeStyle = GREEN; ctx.lineWidth = 2 * u; ctx.beginPath(); ctx.moveTo(bx + 3 * u, Y(S)); ctx.lineTo(bx, Y(S)); ctx.lineTo(bx, Y(D)); ctx.lineTo(bx + 3 * u, Y(D)); ctx.stroke();
      ctx.fillStyle = GREEN; ctx.font = f(7, 700); ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText('PP ' + pp, bx + 5 * u, (Y(S) + Y(D)) / 2);
      const pn = ((clock / PER) % 1 + 1) % 1; dot(ctx, x1, Y(D + pp * wv(pn)), 4.2 * u, PINK);
    };
  }

  /* baro: a disturbance in pressure and the baroreceptor reflex that buffers it */
  const tr = Trace($('[data-k=tr]', root), 12, {mid: (93 - 40) / 160, color: NAVY});
  let dist = 0, comp = 0, ev = 'rest', tEv = -9, ph = 0;
  const TX = {
    rest: '<b>Baroreceptors are stretch receptors stimulated by an increase in BP</b>, in the carotid sinus (glossopharyngeal nerve) and the wall of the aortic arch (vagus nerve). Disturb the pressure and watch the reflex.',
    rise: '<b>BP rises</b> \u2192 baroreceptors stretched, fire more \u2192 nucleus tractus solitarius \u2192 <b>stimulation of the cardiac decelerator centre</b> (vagus \u2192 SA node, \u2193 heart rate) and, by reciprocal innervation, inhibition of the pressor area \u2192 less sympathetic drive to the heart and to arterioles and venules \u2192 BP is brought back down.',
    fall: '<b>BP falls</b> \u2192 baroreceptors fire less \u2192 nucleus tractus solitarius \u2192 the decelerator centre is released less and the pressor area takes over: <b>cardiac accelerator</b> (\u2191 SA node firing, \u2191 AV conduction, \u2191 contractility) and <b>vasoconstrictor</b> (constriction of arterioles and venules) \u2192 BP is brought back up.'
  };
  segs(root, 'ev', v => { ev = v; tEv = clock; dist = v === 'rise' ? 40 : v === 'fall' ? -35 : 0; say(TX[v]); });
  return dt => {
    dt = dt || .016; clock += dt;
    const lag = clock - tEv > .6;
    if (lag) comp += (-.75 * dist - comp) * Math.min(1, dt / 1.8);
    const map = 93 + dist + comp, e = -comp / 30, hr = 72 * (1 + .3 * e);
    ph = (ph + dt * hr / 60) % 1;
    const p = map - 13 + 40 * wv(ph);
    tr.push(clock, clamp((p - 40) / 160, 0, 1), clock - tEv < .35 && ev !== 'rest' ? (ev === 'rise' ? 'BP rises' : 'BP falls') : (lag && Math.abs(dist) > 0 && clock - tEv < 1 ? 'reflex' : null));
    tr.draw(clock);
    const err = map - 93;
    setTxt(root, 'br', err > 6 ? '\u2191 firing' : err < -6 ? '\u2193 firing' : 'baseline');
    setTxt(root, 'vg', e < -.25 ? '\u2191 stimulated' : e > .25 ? '\u2193 less active' : 'tonic');
    setTxt(root, 'sy', e > .25 ? '\u2191 stimulated' : e < -.25 ? '\u2193 inhibited' : 'tonic');
    setTxt(root, 'hr', e < -.25 ? '\u2193 slower' : e > .25 ? '\u2191 faster' : 'resting');
  };
};
})();
