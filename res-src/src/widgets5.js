/* ---------- figures added for Biochemistry and Parasitology ---------- */

/* oxygen dissociation curves side by side: how much O2 is unloaded between lungs (100) and tissues (40) */
IX.odc2 = root => {
  const cv = $('canvas', root), msg = $('[data-k=msg]', root), un = $('[data-k=un]', root), T = JSON.parse($('script', root).textContent), bs = $$('[data-v]', root);
  const P50 = {n: 26.6, r: 35, l: 19.5, bpg: 33, hbf: 20}, COL = {n: '#0b1f45', r: '#d64545', l: '#2e86de', bpg: '#d64545', hbf: '#8a55e0', mb: '#1e9e62'};
  const sat = (p, k) => k === 'mb' ? 100 * p / (p + 2.8) : 100 * Math.pow(p, 2.7) / (Math.pow(p, 2.7) + Math.pow(P50[k], 2.7));
  let k = root.dataset.start || 'n', shown = 0;
  const go = v => { k = v; bs.forEach(b => b.classList.toggle('on', b.dataset.v === k)); msg.innerHTML = T[k]; };
  bs.forEach(b => b.onclick = () => go(b.dataset.v)); go(k);
  return dt => {
    const c = fit(cv); if (!c) return; const {ctx, W, H, u, f} = c, x0 = 34 * u, y0 = H - 26 * u, x1 = W - 44 * u, y1 = 10 * u, X = v => x0 + v / 110 * (x1 - x0), Y = v => y0 - v / 100 * (y0 - y1);
    ctx.strokeStyle = '#e3ded0'; ctx.lineWidth = u; ctx.font = f(7.5); ctx.fillStyle = '#8c92a2';
    ctx.textAlign = 'right'; ctx.textBaseline = 'middle'; for (const v of [0, 25, 50, 75, 100]){ ctx.beginPath(); ctx.moveTo(x0, Y(v)); ctx.lineTo(x1, Y(v)); ctx.stroke(); ctx.fillText(v + '%', x0 - 4 * u, Y(v)); }
    ctx.textAlign = 'center'; ctx.textBaseline = 'top'; for (const v of [20, 40, 60, 80, 100]) ctx.fillText(v, X(v), y0 + 4 * u);
    ctx.fillText('O₂ partial pressure (mm Hg)', (x0 + x1) / 2, y0 + 14 * u);
    for (const [p, t] of [[40, 'tissues'], [100, 'lungs']]){ ctx.strokeStyle = '#c9cfdd'; ctx.setLineDash([3 * u, 3 * u]); ctx.beginPath(); ctx.moveTo(X(p), y0); ctx.lineTo(X(p), y1); ctx.stroke(); ctx.setLineDash([]); ctx.fillStyle = '#5b6375'; ctx.font = f(7, 700); ctx.textBaseline = 'bottom'; ctx.fillText(t, X(p), y0 - 2 * u); }
    const curve = (kk, col, w, dash) => { ctx.beginPath(); for (let v = 0; v <= 110; v++){ const x = X(v), y = Y(sat(v, kk)); v ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.strokeStyle = col; ctx.lineWidth = w * u; ctx.setLineDash(dash ? [4 * u, 4 * u] : []); ctx.stroke(); ctx.setLineDash([]); };
    if (k !== 'n') curve('n', '#b8bfd0', 1.6, true);
    curve(k, COL[k], 2.8);
    const a = sat(100, k), b = sat(40, k), d = a - b; shown += (d - shown) * Math.min(1, dt * 5);
    for (const [p, s] of [[100, a], [40, b]]){ ctx.fillStyle = COL[k]; ctx.beginPath(); ctx.arc(X(p), Y(s), 4.2 * u, 0, 7); ctx.fill(); }
    const bx = x1 + 12 * u; ctx.fillStyle = '#eef0f6'; ctx.fillRect(bx, y1, 14 * u, y0 - y1); ctx.fillStyle = COL[k]; ctx.fillRect(bx, Y(a), 14 * u, Y(a - shown) - Y(a));
    ctx.fillStyle = '#5b6375'; ctx.font = f(6.6, 700); ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.fillText('unloaded', bx + 7 * u, y0 + 4 * u);
    const t = Math.round(d) + '%'; if (un.textContent !== t) un.textContent = t;
  };
};

/* O2 concentration of blood: anemia, polycythemia and carbon monoxide change the amount carried, not the PO2 */
IX.o2c = root => {
  const cv = $('canvas', root), msg = $('[data-k=msg]', root), T = JSON.parse($('script', root).textContent), bs = $$('[data-v]', root);
  const C = {n: [15, 26.6, 1, '#0b1f45', 'Hb = 15'], an: [10, 26.6, 1, '#2e86de', 'Anemia · Hb = 10'], po: [20, 26.6, 1, '#d64545', 'Polycythemia · Hb = 20'], co: [15, 17, .67, '#8a55e0', 'CO · HbCO = 33%']};
  let k = root.dataset.start || 'n'; const go = v => { k = v; bs.forEach(b => b.classList.toggle('on', b.dataset.v === k)); msg.innerHTML = T[k]; };
  bs.forEach(b => b.onclick = () => go(b.dataset.v)); go(k);
  return () => {
    const c = fit(cv); if (!c) return; const {ctx, W, H, u, f} = c, x0 = 30 * u, y0 = H - 26 * u, x1 = W - 12 * u, y1 = 10 * u, X = v => x0 + v / 120 * (x1 - x0), Y = v => y0 - v / 30 * (y0 - y1);
    ctx.strokeStyle = '#e3ded0'; ctx.lineWidth = u; ctx.font = f(7.5); ctx.fillStyle = '#8c92a2'; ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
    for (const v of [0, 10, 20, 30]){ ctx.beginPath(); ctx.moveTo(x0, Y(v)); ctx.lineTo(x1, Y(v)); ctx.stroke(); ctx.fillText(v, x0 - 4 * u, Y(v)); }
    ctx.textAlign = 'center'; ctx.textBaseline = 'top'; for (const v of [0, 30, 60, 90, 120]) ctx.fillText(v, X(v), y0 + 4 * u); ctx.fillText('PO₂ (mm Hg)', (x0 + x1) / 2, y0 + 14 * u);
    ctx.save(); ctx.translate(9 * u, (y0 + y1) / 2); ctx.rotate(-Math.PI / 2); ctx.fillText('O₂ concentration (ml / 100 ml)', 0, 0); ctx.restore();
    for (const id in C){ const [hb, p50, fr, col, lab] = C[id], on = id === k, val = p => 1.34 * hb * fr * Math.pow(p, 2.7) / (Math.pow(p, 2.7) + Math.pow(p50, 2.7));
      ctx.globalAlpha = on ? 1 : .3; ctx.strokeStyle = col; ctx.lineWidth = (on ? 3 : 1.6) * u; ctx.beginPath(); for (let p = 0; p <= 120; p += 2) p ? ctx.lineTo(X(p), Y(val(p))) : ctx.moveTo(X(p), Y(val(p))); ctx.stroke();
      ctx.fillStyle = col; ctx.font = f(on ? 7.6 : 6.8, 700); ctx.textAlign = 'right'; ctx.textBaseline = id === 'co' ? 'top' : 'bottom'; ctx.fillText(lab, x1 - 2 * u, Y(val(120)) + (id === 'co' ? 3 : -2.5) * u); ctx.globalAlpha = 1; }
  };
};

/* acid-base: CO2 is set by the lungs, HCO3 by the kidneys; pH follows Henderson-Hasselbalch */
IX.abg = root => {
  const cv = $('canvas', root), sc = $('[data-k=c]', root), sh = $('[data-k=h]', root), out = k => $(`[data-k=${k}]`, root), msg = out('msg');
  let tc = null, th = null, last = '', vc = +sc.value, vh = +sh.value;
  const pH = (c, h) => 6.1 + Math.log10(h / (.03 * c));
  const PRE = {hypo: [65, 24], hyper: [24, 24], mac: [40, 13], mal: [40, 36], norm: [40, 24]};
  $$('[data-v]', root).forEach(b => b.onclick = () => { [tc, th] = PRE[b.dataset.v]; });
  out('comp').onclick = () => { const c = vc, h = vh, p = pH(c, h); if (p > 7.35 && p < 7.45) return;
    const goal = p < 7.4 ? 7.36 : 7.44, resp = c > 45 || c < 35, r = Math.pow(10, goal - 6.1);
    if (resp && !(h < 22 && p < 7.4) && !(h > 26 && p > 7.4)){ th = Math.max(10, Math.min(40, .03 * c * r)); tc = c; } else { tc = Math.max(20, Math.min(80, h / (.03 * r))); th = h; } };
  [sc, sh].forEach(s => s.addEventListener('input', () => { tc = th = null; vc = +sc.value; vh = +sh.value; }));
  return dt => {
    if (tc !== null){ const k = Math.min(1, dt * 3); vc += (tc - vc) * k; vh += (th - vh) * k; if (Math.abs(tc - vc) < .3 && Math.abs(th - vh) < .2){ vc = tc; vh = th; tc = th = null; } sc.value = Math.round(vc); sh.value = Math.round(vh); }
    const c0 = vc, h0 = vh, p = pH(c0, h0);
    const c = fit(cv); if (!c) return; const {ctx, W, H, u, f} = c, x0 = 14 * u, x1 = W - 14 * u, y = H * .5, hb = 15 * u, X = v => x0 + (Math.max(6.7, Math.min(8.1, v)) - 6.7) / 1.4 * (x1 - x0);
    const band = (a, b, col) => { ctx.fillStyle = col; ctx.fillRect(X(a), y - hb / 2, X(b) - X(a), hb); };
    band(6.7, 6.8, '#3b3b46'); band(6.8, 7.35, '#f2a09a'); band(7.35, 7.45, '#9bd8b7'); band(7.45, 8, '#a9cdf5'); band(8, 8.1, '#3b3b46');
    ctx.font = f(7, 700); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillStyle = '#7a1f1f'; ctx.fillText('ACIDOSIS', X(7.08), y); ctx.fillStyle = '#11694a'; ctx.fillText('NORMAL', X(7.4), y - hb / 2 - 7 * u); ctx.fillStyle = '#1f4f8a'; ctx.fillText('ALKALOSIS', X(7.72), y);
    ctx.fillStyle = '#5b6375'; ctx.font = f(6.6); for (const v of [6.8, 7.35, 7.45, 8]) ctx.fillText(v, X(v), y + hb / 2 + 7 * u); ctx.fillText('death', X(6.75), y - hb / 2 - 7 * u); ctx.fillText('death', X(8.05), y - hb / 2 - 7 * u);
    const nx = X(p); ctx.fillStyle = '#0b1f45'; ctx.beginPath(); ctx.moveTo(nx, y - hb / 2 + 2 * u); ctx.lineTo(nx - 6 * u, y - hb / 2 - 9 * u); ctx.lineTo(nx + 6 * u, y - hb / 2 - 9 * u); ctx.closePath(); ctx.fill(); ctx.fillRect(nx - u, y - hb / 2, 2 * u, hb);
    const ch = c0 > 45, cl = c0 < 35, hh = h0 > 26, hl = h0 < 22; let d, m;
    if (p < 7.35){
      if (ch && hl){ d = 'Mixed acidosis'; m = 'CO₂ is increased <b>and</b> HCO₃⁻ is decreased: more than one primary disorder is present at the same time (a mixed acid–base disorder).'; }
      else if (ch){ d = 'Respiratory acidosis'; m = '<b>Hypoventilation:</b> alveolar ventilation is not adequate to allow CO₂ removal, and CO₂ rises. Causes: respiratory depression, narcotics overdose, CNS depression, COPD, pneumothorax, atelectasis.' + (hh ? ' <b>Compensating:</b> the kidney retains an increased amount of HCO₃⁻ to raise the pH.' : ' Press Compensate to see the kidney respond.'); }
      else { d = 'Metabolic acidosis'; m = 'A primary decrease in HCO₃⁻.' + (cl ? ' <b>Compensating:</b> chemoreceptors increase ventilation to lower CO₂.' : ' Press Compensate to see the lungs respond.'); }
    } else if (p > 7.45){
      if (cl && hh){ d = 'Mixed alkalosis'; m = 'CO₂ is decreased <b>and</b> HCO₃⁻ is increased: a mixed acid–base disorder.'; }
      else if (cl){ d = 'Respiratory alkalosis'; m = '<b>Hyperventilation:</b> breathing rapidly exhales too much CO₂, which makes blood pH rise. Causes: anxiety, pregnancy, respiratory conditions and mechanical ventilation.' + (hl ? ' <b>Compensating:</b> the kidney alters HCO₃⁻.' : ' Press Compensate to see the kidney respond.'); }
      else { d = 'Metabolic alkalosis'; m = 'A primary increase in HCO₃⁻.' + (ch ? ' <b>Compensating:</b> ventilation is lowered to increase CO₂. This is not very effective: once O₂ reaches low levels, the peripheral chemoreceptors increase ventilation again.' : ' Press Compensate to see the lungs respond.'); }
    } else if ((ch && hh) || (cl && hl)){ d = 'Compensated'; m = 'Both CO₂ and HCO₃⁻ have moved in the same direction, so their ratio, and the pH, is back near normal. The primary problem is still there.'; }
    else { d = 'Normal'; m = '<b>pH = pK + log [HCO₃⁻] / [CO₂].</b> An increase in HCO₃⁻ or a decrease in CO₂ makes the pH rise. Move a slider, or pick a cause.'; }
    const t = p.toFixed(2) + '|' + Math.round(c0) + '|' + Math.round(h0) + '|' + d + m; if (t === last) return; last = t;
    out('ph').textContent = p.toFixed(2); out('cv').textContent = Math.round(c0); out('hv').textContent = Math.round(h0); out('dx').textContent = d; msg.innerHTML = m;
    out('dx').style.color = d === 'Normal' || d === 'Compensated' ? '#11694a' : p < 7.4 ? '#c0392b' : '#1f5fa8';
  };
};

/* a life cycle as a ring of stations: tap a station or press Next */
IX.life = root => {
  const cv = $('canvas', root), S = JSON.parse($('script', root).textContent), msg = $('[data-k=msg]', root), n = S.length, cnt = $('[data-k=n]', root);
  let at = 0, pos = 0, clock = 0;
  const go = i => { at = (i + n) % n; msg.innerHTML = `<b>${S[at][0]}.</b> ${S[at][2]}`; if (cnt) cnt.textContent = (at + 1) + ' / ' + n; };
  $('[data-a=next]', root).onclick = () => go(at + 1); $('[data-a=prev]', root).onclick = () => go(at - 1);
  const geo = () => { const r = cv.getBoundingClientRect(); return {w: r.width, h: r.height, left: r.left, top: r.top}; };
  const P = (i, W, H) => { const an = -Math.PI / 2 + i / n * 6.2832; return [W / 2 + Math.cos(an) * W * .36, H / 2 + Math.sin(an) * H * .34]; };
  cv.addEventListener('click', e => { const g = geo(); let best = 0, bd = 1e9; for (let i = 0; i < n; i++){ const [x, y] = P(i, g.w, g.h), d = Math.hypot(e.clientX - g.left - x, e.clientY - g.top - y); if (d < bd){ bd = d; best = i; } } if (bd < g.w * .14) go(best); });
  go(0);
  const ICON = {
    egg(c, x, y, r){ c.fillStyle = '#c99a3a'; c.strokeStyle = '#7a5a12'; c.lineWidth = r * .09; c.beginPath(); c.ellipse(x, y, r * .42, r * .6, 0, 0, 7); c.fill(); c.stroke(); c.beginPath(); c.moveTo(x - r * .3, y - r * .4); c.lineTo(x + r * .3, y - r * .4); c.stroke(); },
    water(c, x, y, r, t){ c.strokeStyle = '#2e86de'; c.lineWidth = r * .1; for (let j = -1; j <= 1; j++){ c.beginPath(); for (let k = -5; k <= 5; k++){ const xx = x + k * r * .12, yy = y + j * r * .28 + Math.sin(k + t * 3 + j) * r * .07; k === -5 ? c.moveTo(xx, yy) : c.lineTo(xx, yy); } c.stroke(); } c.fillStyle = '#c99a3a'; c.beginPath(); c.ellipse(x + Math.sin(t) * r * .2, y, r * .1, r * .15, 0, 0, 7); c.fill(); },
    snail(c, x, y, r){ c.fillStyle = '#b98a5a'; c.strokeStyle = '#6e4a22'; c.lineWidth = r * .08; c.beginPath(); c.moveTo(x - r * .55, y + r * .3); c.lineTo(x + r * .6, y + r * .3); c.lineTo(x + r * .1, y - r * .55); c.closePath(); c.fill(); c.stroke(); for (let j = 1; j < 4; j++){ c.beginPath(); c.moveTo(x - r * .55 + j * r * .22, y + r * .3); c.lineTo(x - r * .4 + j * r * .25, y + r * .3 - j * r * .2); c.stroke(); } },
    crab(c, x, y, r){ c.fillStyle = '#e0633a'; c.strokeStyle = '#9a3212'; c.lineWidth = r * .08; c.beginPath(); c.ellipse(x, y + r * .08, r * .5, r * .32, 0, 0, 7); c.fill(); c.stroke(); for (const s of [-1, 1]){ c.beginPath(); c.arc(x + s * r * .58, y - r * .3, r * .17, 0, 7); c.fill(); c.stroke(); for (let j = 0; j < 3; j++){ c.beginPath(); c.moveTo(x + s * r * .4, y + r * (.1 + j * .1)); c.lineTo(x + s * r * .72, y + r * (.25 + j * .13)); c.stroke(); } } c.fillStyle = '#fff'; c.beginPath(); c.arc(x + r * .1, y + r * .08, r * .09, 0, 7); c.fill(); },
    human(c, x, y, r){ c.fillStyle = '#f0c9a0'; c.strokeStyle = '#a8763e'; c.lineWidth = r * .08; c.beginPath(); c.arc(x, y - r * .34, r * .24, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#5a7fd0'; c.beginPath(); c.moveTo(x - r * .5, y + r * .6); c.quadraticCurveTo(x - r * .5, y - r * .02, x, y - r * .04); c.quadraticCurveTo(x + r * .5, y - r * .02, x + r * .5, y + r * .6); c.closePath(); c.fill(); },
    lung(c, x, y, r, t){ c.fillStyle = '#ffb3bd'; c.strokeStyle = '#c0566a'; c.lineWidth = r * .07; for (const s of [-1, 1]){ c.beginPath(); c.ellipse(x + s * r * .3, y + r * .05, r * .26, r * .52, s * .12, 0, 7); c.fill(); c.stroke(); } const a = t * 1.2; c.fillStyle = '#7a3b12'; c.beginPath(); c.ellipse(x + Math.cos(a) * r * .32, y + Math.sin(a * 1.4) * r * .3, r * .1, r * .06, a, 0, 7); c.fill(); },
    cyst(c, x, y, r){ c.fillStyle = '#ffb3bd'; c.beginPath(); c.arc(x, y, r * .6, 0, 7); c.fill(); c.fillStyle = '#e9e2d6'; c.strokeStyle = '#8c8577'; c.lineWidth = r * .12; c.beginPath(); c.arc(x, y, r * .4, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#9a4a2a'; c.beginPath(); c.ellipse(x, y, r * .26, r * .17, .5, 0, 7); c.fill(); }
  };
  return dt => {
    clock += dt; let d = at - pos; if (d > n / 2) d -= n; if (d < -n / 2) d += n; pos += d * Math.min(1, dt * 4); pos = (pos + n) % n;
    const c = fit(cv); if (!c) return; const {ctx, W, H, u, f} = c, R = Math.min(W * .1, H * .14);
    ctx.strokeStyle = '#d9d2c2'; ctx.lineWidth = 2 * u; ctx.setLineDash([5 * u, 5 * u]); ctx.beginPath(); ctx.ellipse(W / 2, H / 2, W * .36, H * .34, 0, 0, 7); ctx.stroke(); ctx.setLineDash([]);
    for (let i = 0; i < n; i++){ const an = -Math.PI / 2 + (i + .5) / n * 6.2832, x = W / 2 + Math.cos(an) * W * .36, y = H / 2 + Math.sin(an) * H * .34, ta = Math.atan2(Math.cos(an) * H * .34, -Math.sin(an) * W * .36); ctx.fillStyle = '#b9b09c'; ctx.beginPath(); ctx.moveTo(x + Math.cos(ta) * 5 * u, y + Math.sin(ta) * 5 * u); ctx.lineTo(x + Math.cos(ta + 2.5) * 5 * u, y + Math.sin(ta + 2.5) * 5 * u); ctx.lineTo(x + Math.cos(ta - 2.5) * 5 * u, y + Math.sin(ta - 2.5) * 5 * u); ctx.closePath(); ctx.fill(); }
    S.forEach((s, i) => { const [x, y] = P(i, W, H), on = i === at; ctx.fillStyle = on ? '#fff3dd' : '#fff'; ctx.strokeStyle = on ? '#f08a24' : s[4] === 'inf' ? '#d64545' : s[4] === 'dx' ? '#1e9e62' : '#c9cfdd'; ctx.lineWidth = (on ? 3.2 : 1.8) * u; ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.fill(); ctx.stroke();
      (ICON[s[3]] || ICON.egg)(ctx, x, y, R * .95, clock);
      ctx.font = f(6.8, 700); ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.fillStyle = on ? '#a14a00' : '#5b6375'; ctx.fillText(s[1], x, y + R + 3 * u);
      if (s[4]){ ctx.font = f(5.8, 700); ctx.fillStyle = s[4] === 'inf' ? '#d64545' : '#1e9e62'; ctx.fillText(s[4] === 'inf' ? 'INFECTIVE STAGE' : 'DIAGNOSTIC STAGE', x, y + R + 13 * u); } });
    const an = -Math.PI / 2 + pos / n * 6.2832; ctx.fillStyle = '#f08a24'; ctx.beginPath(); ctx.arc(W / 2 + Math.cos(an) * W * .36 * .72, H / 2 + Math.sin(an) * H * .34 * .72, 4 * u, 0, 7); ctx.fill();
    ctx.font = f(7, 600); ctx.fillStyle = '#8c92a2'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(root.dataset.title || 'life cycle', W / 2, H / 2);
  };
};
