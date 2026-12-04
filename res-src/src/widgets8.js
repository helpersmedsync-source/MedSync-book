/* ---------- figures added for Anatomy L1 and L3 ---------- */

/* intercostal space in section: three muscle layers, the costal groove and where a needle should go */
IX.ics = root => {
  const cv = $('canvas', root), msg = $('[data-k=msg]', root), T = JSON.parse($('script', root).textContent), bs = $$('[data-v]', root);
  let k = root.dataset.start || bs[0].dataset.v, need = -1, clock = 0;
  const go = v => { k = v; need = v === 'tap' ? 0 : v === 'block' ? 1 : -1; bs.forEach(b => b.classList.toggle('on', b.dataset.v === k)); msg.innerHTML = T[k]; };
  bs.forEach(b => b.onclick = () => go(b.dataset.v)); go(k);
  return dt => {
    clock += dt;
    const c = fit(cv); if (!c) return; const {ctx, W, H, u, f} = c, x0 = W * .1, x1 = W * .78, yU = H * .2, yL = H * .74, rh = H * .17, hi = x => k === x;
    ctx.fillStyle = '#fdf6ec'; ctx.fillRect(0, 0, W, H);
    /* the two ribs */
    const rib = (y, upper) => { ctx.fillStyle = hi('groove') && upper ? '#ffe2b8' : '#f0e4cf'; ctx.strokeStyle = '#b89a6a'; ctx.lineWidth = 1.4 * u;
      ctx.beginPath(); ctx.roundRect(x0, y - rh / 2, x1 - x0, rh, rh * .35); ctx.fill(); ctx.stroke();
      if (upper){ ctx.fillStyle = hi('groove') ? '#ffd194' : '#e6d6bb'; ctx.beginPath(); ctx.moveTo(x0, y + rh / 2); ctx.lineTo(x1, y + rh / 2); ctx.lineTo(x1, y + rh / 2 - rh * .34); ctx.quadraticCurveTo((x0 + x1) / 2, y + rh / 2 - rh * .62, x0, y + rh / 2 - rh * .34); ctx.closePath(); ctx.fill(); ctx.strokeStyle = '#b89a6a'; ctx.stroke(); } };
    rib(yU, 1); rib(yL, 0);
    /* three muscle layers between the ribs */
    const bands = [['ext', '#e58a8f', .0, .34, 1], ['int', '#d9606a', .34, .68, -1], ['inner', '#b8434e', .68, 1, 1]];
    for (const [id, col, a, b, dir] of bands){ const ya = yU + rh / 2 + (yL - rh / 2 - yU - rh / 2) * a, yb = yU + rh / 2 + (yL - rh / 2 - yU - rh / 2) * b;
      ctx.globalAlpha = k === 'ext' || k === 'int' || k === 'inner' ? (hi(id) ? 1 : .3) : .9; ctx.fillStyle = col; ctx.fillRect(x0, ya, x1 - x0, yb - ya);
      ctx.strokeStyle = 'rgba(255,255,255,.55)'; ctx.lineWidth = 1.2 * u; for (let x = x0 - (yb - ya); x < x1; x += 11 * u){ ctx.beginPath(); ctx.moveTo(Math.max(x0, x), ya + Math.max(0, x0 - x)); ctx.lineTo(Math.min(x1, x + (yb - ya) * dir * (dir > 0 ? 1 : 1)) , yb); ctx.stroke(); }
      ctx.globalAlpha = 1; }
    /* the neurovascular bundle in the costal groove: vein, artery, nerve */
    const gy = yU + rh / 2 - rh * .2, VAN = [['V', '#2e6fd0', -1], ['A', '#d23b4a', 0], ['N', '#e0a422', 1]];
    const big = hi('groove') || hi('tap') || hi('block'), rr = (big ? 5.4 : 4.4) * u;
    VAN.forEach(([t, col, o]) => { const y = gy + o * rr * 2.1;
      ctx.fillStyle = col; ctx.beginPath(); ctx.arc(W * .4, y, rr, 0, 7); ctx.fill();
      ctx.font = f(big ? 7 : 6, 700); ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(t, W * .4, y);
      if (big){ ctx.font = f(6.2, 700); ctx.fillStyle = col; ctx.textAlign = 'left'; ctx.fillText({V: 'vein', A: 'artery', N: 'nerve'}[t], W * .4 + rr + 4 * u, y); } });
    /* needle */
    if (need >= 0){ const ty = need === 0 ? yL - rh / 2 - 6 * u : yU + rh / 2 + 6 * u, sweep = Math.min(1, (clock % 3) / 1.2), tipx = x1 * .96 - (x1 * .96 - W * .6) * sweep, tipy = ty - 16 * u * (1 - sweep);
      ctx.strokeStyle = '#4a5468'; ctx.lineWidth = 2.6 * u; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(tipx + 36 * u, tipy - 13 * u); ctx.lineTo(tipx, tipy); ctx.stroke();
      ctx.fillStyle = need === 0 ? '#1e9e62' : '#2e6fd0'; ctx.beginPath(); ctx.arc(tipx, tipy, 3.4 * u, 0, 7); ctx.fill();
      ctx.font = f(6.4, 700); ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; ctx.fillStyle = need === 0 ? '#1e9e62' : '#2e6fd0'; ctx.fillText(need === 0 ? 'lower part of the space' : 'upper part of the space', x1 * .96, ty + (need === 0 ? 10 : -10) * u); }
    ctx.font = f(6.8, 700); ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#7a6a4a';
    ctx.fillText('rib above', x1 + 5 * u, yU); ctx.fillText('rib below', x1 + 5 * u, yL);
    ctx.font = f(6.2, 600); ctx.fillStyle = '#5b6375'; ctx.textAlign = 'center'; ctx.fillText('outside (skin)', W * .5, H * .07); ctx.fillText('inside (pleura)', W * .5, H * .95);
  };
};

/* the diaphragm from below: openings at three levels, and the breathing movement from the side */
IX.diaph = root => {
  const cv = $('canvas', root), msg = $('[data-k=msg]', root), T = JSON.parse($('script', root).textContent), bs = $$('[data-v]', root);
  let k = root.dataset.start || bs[0].dataset.v, clock = 0, breathe = 0;
  const go = v => { k = v; msg.innerHTML = T[k]; bs.forEach(b => b.classList.toggle('on', b.dataset.v === k)); };
  bs.forEach(b => b.onclick = () => go(b.dataset.v)); go(k);
  const HOLE = {t8: [-.44, -.44, .13, 'T8', 'inferior vena cava', -1], t10: [.1, -.1, .12, 'T10', 'oesophagus and vagus', 1], t12: [-.06, .42, .1, 'T12', 'aorta, thoracic duct, azygos', 1]};
  return dt => {
    clock += dt; breathe = (Math.sin(clock * .9) + 1) / 2;
    const c = fit(cv); if (!c) return; const {ctx, W, H, u, f} = c, lw = W * .54, cx = lw / 2, cy = H * .44, R = Math.min(lw * .9, H * .74) * .42;
    ctx.fillStyle = '#fdf6ec'; ctx.fillRect(0, 0, W, H);
    /* muscular part and central tendon, seen from below */
    ctx.fillStyle = k === 'musc' ? '#e4747c' : '#eea0a6'; ctx.beginPath(); ctx.ellipse(cx, cy, R, R * .92, 0, 0, 7); ctx.fill(); ctx.strokeStyle = '#b4555f'; ctx.lineWidth = 1.6 * u; ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,.5)'; ctx.lineWidth = u; for (let i = 0; i < 28; i++){ const a = i / 28 * 6.2832; ctx.beginPath(); ctx.moveTo(cx + Math.cos(a) * R * .98, cy + Math.sin(a) * R * .9); ctx.lineTo(cx + Math.cos(a) * R * .42, cy + Math.sin(a) * R * .38); ctx.stroke(); }
    ctx.fillStyle = k === 'tend' ? '#ffd79a' : '#f4e3c4'; ctx.strokeStyle = '#c9a661'; ctx.lineWidth = 1.5 * u;
    ctx.beginPath(); for (let i = 0; i <= 60; i++){ const a = i / 60 * 6.2832, r = R * (.42 + .1 * Math.cos(a * 3)); i ? ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r * .9) : ctx.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r * .9); } ctx.closePath(); ctx.fill(); ctx.stroke();
    /* crura */
    for (const s of [-1, 1]){ ctx.fillStyle = k === 'crus' ? '#e4747c' : '#e9939a'; ctx.strokeStyle = '#b4555f'; ctx.beginPath();
      ctx.moveTo(cx + s * R * .14, cy + R * .5); ctx.quadraticCurveTo(cx + s * R * .3, cy + R * .95, cx + s * R * (s < 0 ? .16 : .12), cy + R * (s < 0 ? 1.28 : 1.1)); ctx.lineTo(cx + s * R * (s < 0 ? .02 : .0), cy + R * (s < 0 ? 1.26 : 1.08)); ctx.quadraticCurveTo(cx + s * R * .1, cy + R * .9, cx + s * R * .02, cy + R * .5); ctx.closePath(); ctx.fill(); ctx.stroke(); }
    /* the three openings */
    for (const id in HOLE){ const [ox, oy, r, lv, nm, side] = HOLE[id], x = cx + ox * R, y = cy + oy * R, on = k === id;
      ctx.fillStyle = on ? '#fff3dd' : '#f8f4ec'; ctx.strokeStyle = on ? '#f08a24' : '#9a8f7a'; ctx.lineWidth = (on ? 3 : 1.6) * u; ctx.beginPath(); ctx.arc(x, y, R * r, 0, 7); ctx.fill(); ctx.stroke();
      ctx.font = f(6.8, 700); ctx.fillStyle = on ? '#a14a00' : '#6b6456'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(lv, x, y);
      if (on){ const ex = side < 0 ? 4 * u : lw - 4 * u; ctx.strokeStyle = '#f08a24'; ctx.lineWidth = 1.2 * u; ctx.beginPath(); ctx.moveTo(x + side * R * r, y); ctx.lineTo(ex, y); ctx.stroke();
        ctx.font = f(6, 700); ctx.textAlign = side < 0 ? 'left' : 'right'; ctx.textBaseline = 'bottom'; ctx.fillStyle = '#a14a00'; ctx.fillText(nm, ex, y - 2.5 * u); } }
    ctx.font = f(6.2, 600); ctx.fillStyle = '#8c92a2'; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom'; ctx.fillText('from below · anterior at the top', cx, H - 3 * u);
    /* side view: the dome moving */
    const sx = W * .58, sw = W * .4, top = H * .12, bot = H * .72, dome = bot - (bot - top) * (.52 + .2 * (1 - breathe));
    ctx.strokeStyle = '#c9b49a'; ctx.lineWidth = 2 * u; ctx.beginPath(); ctx.roundRect(sx, top, sw, bot - top, 10 * u); ctx.stroke();
    ctx.fillStyle = 'rgba(180,215,245,.45)'; ctx.beginPath(); ctx.moveTo(sx + 2 * u, top + 2 * u); ctx.lineTo(sx + sw - 2 * u, top + 2 * u); ctx.lineTo(sx + sw - 2 * u, dome); ctx.quadraticCurveTo(sx + sw / 2, dome - (bot - top) * .16, sx + 2 * u, dome); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#d9606a'; ctx.lineWidth = 4 * u; ctx.beginPath(); ctx.moveTo(sx + 2 * u, dome); ctx.quadraticCurveTo(sx + sw / 2, dome - (bot - top) * .16, sx + sw - 2 * u, dome); ctx.stroke();
    ctx.font = f(6.6, 700); ctx.fillStyle = breathe > .5 ? '#1e9e62' : '#2e6fd0'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(breathe > .5 ? 'contracts · descends · flattens' : 'relaxes · rises', sx + sw / 2, bot + 11 * u);
    ctx.font = f(6.2, 600); ctx.fillStyle = '#8c92a2'; ctx.textBaseline = 'top'; ctx.fillText(breathe > .5 ? 'inhalation' : 'exhalation', sx + sw / 2, 2 * u);
  };
};

/* the oesophagus and its four constrictions */
IX.eso = root => {
  const cv = $('canvas', root), msg = $('[data-k=msg]', root), T = JSON.parse($('script', root).textContent), bs = $$('[data-v]', root);
  let k = root.dataset.start || bs[0].dataset.v, clock = 0, bol = 0;
  const go = v => { k = v; bol = 0; msg.innerHTML = T[k]; bs.forEach(b => b.classList.toggle('on', b.dataset.v === k)); };
  bs.forEach(b => b.onclick = () => go(b.dataset.v)); go(k);
  const C = {c1: [.1, 'origin from the pharynx'], c2: [.37, 'behind the arch of the aorta'], c3: [.52, 'behind the left primary bronchus'], c4: [.88, 'oesophageal hiatus']};
  return dt => {
    clock += dt; bol = (bol + dt * .13) % 1;
    const c = fit(cv); if (!c) return; const {ctx, W, H, u, f} = c, x = W * .28, top = H * .07, bot = H * .93, wid = W * .14;
    ctx.fillStyle = '#fdf6ec'; ctx.fillRect(0, 0, W, H);
    const half = t => { let w = wid / 2; for (const id in C){ const [p] = C[id]; const d = Math.abs(t - p); if (d < .07) w *= .42 + .58 * (d / .07); } return w; };
    ctx.fillStyle = '#f7dfe3'; ctx.strokeStyle = '#c0566a'; ctx.lineWidth = 1.6 * u;
    ctx.beginPath(); for (let i = 0; i <= 60; i++){ const t = i / 60, y = top + (bot - top) * t; i ? ctx.lineTo(x - half(t), y) : ctx.moveTo(x - half(t), y); }
    for (let i = 60; i >= 0; i--){ const t = i / 60, y = top + (bot - top) * t; ctx.lineTo(x + half(t), y); } ctx.closePath(); ctx.fill(); ctx.stroke();
    /* the structures that press on it */
    ctx.globalAlpha = k === 'c2' ? 1 : .5; ctx.strokeStyle = '#d23b4a'; ctx.lineWidth = 5 * u; ctx.beginPath(); ctx.arc(x + wid * .9, top + (bot - top) * .37, wid * .95, Math.PI * .55, Math.PI * 1.5); ctx.stroke(); ctx.globalAlpha = 1;
    ctx.globalAlpha = k === 'c3' ? 1 : .5; ctx.strokeStyle = '#8a8f9c'; ctx.lineWidth = 5 * u; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x + wid * .4, top + (bot - top) * .48); ctx.lineTo(x + wid * 1.9, top + (bot - top) * .56); ctx.stroke(); ctx.globalAlpha = 1;
    ctx.globalAlpha = k === 'c4' ? 1 : .5; ctx.strokeStyle = '#d9606a'; ctx.lineWidth = 5 * u; ctx.beginPath(); ctx.moveTo(x - wid * 2.4, top + (bot - top) * .9); ctx.quadraticCurveTo(x, top + (bot - top) * .82, x + wid * 2.4, top + (bot - top) * .9); ctx.stroke(); ctx.globalAlpha = 1;
    ctx.globalAlpha = k === 'c1' ? 1 : .5; ctx.fillStyle = '#e9c7a0'; ctx.beginPath(); ctx.ellipse(x, top + (bot - top) * .04, wid * 1.1, wid * .55, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1;
    /* a bolus travelling down */
    const by = top + (bot - top) * bol, bw = half(bol) * .78;
    ctx.fillStyle = 'rgba(60,110,200,.55)'; ctx.beginPath(); ctx.ellipse(x, by, bw, bw * 1.2, 0, 0, 7); ctx.fill();
    for (const id in C){ const [p, lab] = C[id], y = top + (bot - top) * p, on = k === id;
      ctx.strokeStyle = on ? '#f08a24' : '#c9cfdd'; ctx.lineWidth = (on ? 2 : 1.2) * u; ctx.beginPath(); ctx.moveTo(x + wid * 2.1, y); ctx.lineTo(W * .45, y); ctx.stroke();
      ctx.font = f(on ? 7.4 : 6.8, on ? 700 : 600); ctx.fillStyle = on ? '#a14a00' : '#6b6456'; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; ctx.fillText(lab, W * .48, y);
      ctx.fillStyle = on ? '#f08a24' : '#9aa0ad'; ctx.beginPath(); ctx.arc(x + wid * 1.9, y, 3 * u, 0, 7); ctx.fill(); }
  };
};
