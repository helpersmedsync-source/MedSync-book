/* ---------- CVS Pharmacology: bespoke figures ---------- */

/* BP = CO x PVR: pick an antihypertensive group and watch the three bars and the pressure.
   JSON: {"key":[co, pvr, vol, "message", [co, pvr, vol, "reflex note"] or null]}  (1 = normal) */
IX.cvs_pha_bp = root => {
  const D = JSON.parse($('script', root).textContent), cv = $('canvas', root), msg = $('[data-k=msg]', root), out = $('[data-k=bp]', root);
  const bs = mine('[data-v]', root), rb = $('[data-k=rf]', root);
  let key = bs[0].dataset.v, reflex = false, last = '';
  const cur = [1, 1, 1];
  const sel = v => { key = v; bs.forEach(b => b.classList.toggle('on', b.dataset.v === v)); };
  bs.forEach(b => b.onclick = () => sel(b.dataset.v)); sel(key);
  if (rb) rb.onclick = () => { reflex = !reflex; rb.classList.toggle('on', reflex); rb.textContent = reflex ? 'Hide the reflex' : 'Show the body\u2019s reflex'; };
  return dt => {
    const d = D[key], r = reflex && d[4] ? d[4] : null, tgt = r ? r.slice(0, 3) : d.slice(0, 3);
    for (let i = 0; i < 3; i++) cur[i] += (tgt[i] - cur[i]) * Math.min(1, (dt || .016) * 4);
    const bp = cur[0] * cur[1];
    const c = fit(cv); if (!c) return; const {ctx, W, H, u, f} = c;
    const base = H - 30 * u, top = 22 * u, scale = (base - top) / 1.5, bw = 46 * u;
    const cols = [['Cardiac output', cur[0], '#2e86de'], ['Peripheral resistance', cur[1], '#16a3a3'], ['Blood volume', cur[2], '#8a55e0'], ['Blood pressure', bp, '#d64545']];
    const xs = [40, 118, 196, 296].map(x => x * u);
    ctx.strokeStyle = '#e3ded0'; ctx.lineWidth = u; ctx.setLineDash([4 * u, 4 * u]);
    ctx.beginPath(); ctx.moveTo(14 * u, base - scale); ctx.lineTo(W - 8 * u, base - scale); ctx.stroke(); ctx.setLineDash([]);
    ctx.font = f(7); ctx.fillStyle = '#8c92a2'; ctx.textAlign = 'left'; ctx.textBaseline = 'bottom'; ctx.fillText('normal', 14 * u, base - scale - 2 * u);
    ctx.beginPath(); ctx.moveTo(14 * u, base); ctx.lineTo(W - 8 * u, base); ctx.stroke();
    cols.forEach(([name, v, col], i) => {
      const x = xs[i], h = Math.max(0, Math.min(1.5, v)) * scale;
      ctx.fillStyle = col; ctx.globalAlpha = .85; ctx.fillRect(x - bw / 2, base - h, bw, h); ctx.globalAlpha = 1;
      ctx.fillStyle = '#0b1f45'; ctx.font = f(8.5, 700); ctx.textAlign = 'center'; ctx.textBaseline = 'bottom';
      ctx.fillText(Math.round(v * 100) + '%', x, base - h - 3 * u);
      ctx.font = f(7.2); ctx.fillStyle = '#5b6375'; ctx.textBaseline = 'top';
      const w = name.split(' '); ctx.fillText(w[0], x, base + 4 * u); if (w[1]) ctx.fillText(w[1], x, base + 13 * u);
    });
    ctx.font = f(13, 700); ctx.fillStyle = '#5b6375'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('\u00d7', (xs[0] + xs[1]) / 2, top + 4 * u); ctx.fillText('=', (xs[2] + xs[3]) / 2 + 6 * u, top + 4 * u);
    ctx.font = f(7.5); ctx.fillText('BP = CO \u00d7 PVR', (xs[0] + xs[1]) / 2, top - 10 * u);
    out.textContent = Math.round(bp * 100) + '% of normal';
    const m = d[3] + (reflex ? (r ? '<br><b>The reflex:</b> ' + r[3] : '<br><b>The reflex:</b> the lecture names no reflex response for this group.') : '');
    if (m !== last){ msg.innerHTML = m; last = m; }
  };
};

/* Antiarrhythmic classes on the action potential.
   JSON: {"key":{"f":"v"|"n", "up":x, "pl":x, "rp":x, "s4":x, "t":"title", "m":"message"}}
   f v = fast-response (ventricular) fibre: up = phase 0 time factor, pl = plateau factor, rp = phase 3 factor.
   f n = slow-response (nodal) fibre: s4 = phase 4 slope factor, up = phase 0 time factor. */
IX.cvs_pha_ap = root => {
  const D = JSON.parse($('script', root).textContent), cv = $('canvas', root), msg = $('[data-k=msg]', root), rd = $('[data-k=rd]', root);
  const bs = mine('[data-v]', root); let key = root.dataset.start || bs[0].dataset.v, clock = 0, last = '';
  const sel = v => { key = v; clock = 0; bs.forEach(b => b.classList.toggle('on', b.dataset.v === v)); };
  bs.forEach(b => b.onclick = () => sel(b.dataset.v)); sel(key);
  /* fast fibre, time in ms from 0 to 480 */
  const vent = (t, p) => {
    const t0 = 40, u0 = 4 * p.up, n1 = 12, pl = 170 * p.pl - 4 * (p.up - 1), rp = 90 * p.rp, pk = 20 - 6 * (p.up - 1) / 3;
    if (t < t0) return -90;
    if (t < t0 + u0) return lerp(-90, pk, (t - t0) / u0);
    if (t < t0 + u0 + n1) return lerp(pk, 2, ease((t - t0 - u0) / n1));
    if (t < t0 + u0 + n1 + pl) return lerp(2, -12, (t - t0 - u0 - n1) / pl);
    if (t < t0 + u0 + n1 + pl + rp) return lerp(-12, -90, ease((t - t0 - u0 - n1 - pl) / rp));
    return -90;
  };
  const ventApd = p => 4 + 12 + 170 * p.pl + 90 * p.rp;   /* a slower upstroke is taken from the plateau, so phase 0 alone does not change APD */
  /* slow fibre: one cycle */
  const nodCycle = p => ({d4: 560 / p.s4, u: 40 * p.up, r: 150});
  const nod = (t, p) => {
    const c = nodCycle(p), L = c.d4 + c.u + c.r; t = ((t % L) + L) % L;
    if (t < c.d4) return lerp(-60, -40, t / c.d4);
    if (t < c.d4 + c.u) return lerp(-40, 10, (t - c.d4) / c.u);
    return lerp(10, -60, ease((t - c.d4 - c.u) / c.r));
  };
  const ctrlV = {up: 1, pl: 1, rp: 1}, ctrlN = {s4: 1, up: 1};
  return dt => {
    clock += dt || .016; const d = D[key], fast = d.f === 'v';
    const p = fast ? {up: d.up || 1, pl: d.pl || 1, rp: d.rp || 1} : {s4: d.s4 || 1, up: d.up || 1};
    const c = fit(cv); if (!c) return; const {ctx, W, H, u, f} = c;
    const x0 = 34 * u, x1 = W - 10 * u, y0 = H - 22 * u, y1 = 12 * u, T = fast ? 480 : 2200;
    const X = t => x0 + t / T * (x1 - x0), Y = v => y0 - (v + 100) / 140 * (y0 - y1);
    ctx.strokeStyle = '#e3ded0'; ctx.lineWidth = u; ctx.font = f(7); ctx.fillStyle = '#8c92a2'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
    for (const v of (fast ? [20, 0, -90] : [10, -40, -60])){ ctx.beginPath(); ctx.moveTo(x0, Y(v)); ctx.lineTo(x1, Y(v)); ctx.stroke(); ctx.fillText(v + ' mV', x0 - 3 * u, Y(v)); }
    ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.fillText(fast ? 'fast-response fibre (ventricular muscle, His\u2013Purkinje) \u00b7 time \u2192' : 'slow-response fibre (SA / AV node) \u00b7 time \u2192', (x0 + x1) / 2, y0 + 8 * u);
    const fn = fast ? vent : nod, ctrl = fast ? ctrlV : ctrlN, changed = key !== 'none' && key !== 'node';
    const draw = (pp, col, w, dash) => { ctx.beginPath(); for (let t = 0; t <= T; t += fast ? 1 : 3){ const x = X(t), y = Y(fn(t, pp)); t ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.strokeStyle = col; ctx.lineWidth = w * u; ctx.setLineDash(dash ? [4 * u, 4 * u] : []); ctx.stroke(); ctx.setLineDash([]); };
    if (changed) draw(ctrl, '#b8bfd0', 1.6, true);
    draw(p, '#16a3a3', 2.8);
    ctx.font = f(8, 700); ctx.fillStyle = '#163a73'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    if (fast){
      const a = ventApd(p), t0 = 40, pl = 170 * p.pl - 4 * (p.up - 1), n1 = 12, u0 = 4 * p.up;
      ctx.fillText('0', X(t0 + u0 / 2) - 7 * u, Y(-30)); ctx.fillText('1', X(t0 + u0 + 6), Y(24)); ctx.fillText('2', X(t0 + u0 + n1 + pl / 2), Y(8));
      ctx.fillText('3', X(t0 + u0 + n1 + pl + 45 * p.rp) + 8 * u, Y(-50)); ctx.fillText('4', X(20), Y(-82));
      /* ERP bracket: from the upstroke until the fibre is back near -60 mV */
      let e = t0; while (e < T && !(e > t0 + u0 + n1 + pl && fn(e, p) < -60)) e++;
      const yb = Y(-98); ctx.strokeStyle = '#f08a24'; ctx.lineWidth = 2 * u;
      ctx.beginPath(); ctx.moveTo(X(t0), yb - 3 * u); ctx.lineTo(X(t0), yb); ctx.lineTo(X(e), yb); ctx.lineTo(X(e), yb - 3 * u); ctx.stroke();
      ctx.fillStyle = '#b8620e'; ctx.font = f(7, 700); ctx.textAlign = 'left'; ctx.fillText('ERP', X(e) + 3 * u, yb);
      rd.textContent = changed ? 'APD ' + Math.round(a / ventApd(ctrl) * 100) + '% of control' : 'control';
      const tt = (clock * 160) % T; ctx.fillStyle = '#ff5c8a'; ctx.beginPath(); ctx.arc(X(tt), Y(fn(tt, p)), 4 * u, 0, 7); ctx.fill();
    } else {
      const cy = nodCycle(p), L = cy.d4 + cy.u + cy.r, hr = Math.round(60000 / L);
      ctx.fillText('4', X(cy.d4 / 2), Y(-56) - 8 * u); ctx.fillText('0', X(cy.d4 + cy.u / 2) - 7 * u, Y(-15)); ctx.fillText('3', X(cy.d4 + cy.u + 60) + 8 * u, Y(-15));
      ctx.font = f(7); ctx.fillStyle = '#8c92a2'; ctx.textAlign = 'left'; ctx.fillText('threshold', x1 - 34 * u, Y(-40) - 6 * u);
      rd.textContent = 'schematic rate ' + hr + '/min';
      const tt = (clock * 600) % T; ctx.fillStyle = '#ff5c8a'; ctx.beginPath(); ctx.arc(X(tt), Y(fn(tt, p)), 4 * u, 0, 7); ctx.fill();
    }
    const m = '<b>' + d.t + '</b> ' + d.m;
    if (m !== last){ msg.innerHTML = m; last = m; }
  };
};
