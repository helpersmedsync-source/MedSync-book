/* ---------- figures added for Microbiology ---------- */

/* look down the microscope: one organism per chip. Optional [data-t] buttons switch a dimorphic fungus between 25 and 37 degrees. */
IX.field = root => {
  const cv = $('canvas', root), msg = $('[data-k=msg]', root), T = JSON.parse($('script', root).textContent), bs = $$('[data-v]', root), ts = $$('[data-t]', root);
  let k = root.dataset.start || bs[0].dataset.v, temp = '37', clock = 0, fade = 1;
  const key = () => ts.length && ORG[k + temp] ? k + temp : k;
  const go = () => { fade = 0; bs.forEach(b => b.classList.toggle('on', b.dataset.v === k)); ts.forEach(b => b.classList.toggle('on', b.dataset.t === temp)); msg.innerHTML = T[key()] || T[k] || ''; };
  bs.forEach(b => b.onclick = () => { k = b.dataset.v; go(); }); ts.forEach(b => b.onclick = () => { temp = b.dataset.t; go(); });
  const GP = '#5b2d91', GN = '#e0527a';
  const rod = (c, x, y, a, l, w, col) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - Math.cos(a) * l / 2, y - Math.sin(a) * l / 2); c.lineTo(x + Math.cos(a) * l / 2, y + Math.sin(a) * l / 2); c.stroke(); };
  const dot = (c, x, y, r, col) => { c.fillStyle = col; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
  const hypha = (c, x, y, a, len, w, col, sept) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len); c.stroke(); if (sept){ c.strokeStyle = '#fff'; c.lineWidth = w * .22; for (let d = sept; d < len; d += sept){ const px = x + Math.cos(a) * d, py = y + Math.sin(a) * d; c.beginPath(); c.moveTo(px - Math.sin(a) * w / 2, py + Math.cos(a) * w / 2); c.lineTo(px + Math.sin(a) * w / 2, py - Math.cos(a) * w / 2); c.stroke(); } } };
  /* each organism: [background, count, draw(ctx, x, y, angle, unit, index, clock)] */
  const ORG = {
    pneumo: ['#fdf1f5', 22, (c, x, y, a, s) => { c.fillStyle = 'rgba(190,200,230,.45)'; c.beginPath(); c.ellipse(x, y, 7.4 * s, 4.4 * s, a, 0, 7); c.fill(); for (const o of [-1, 1]){ c.fillStyle = GP; c.beginPath(); c.ellipse(x + Math.cos(a) * o * 2.5 * s, y + Math.sin(a) * o * 2.5 * s, 2.7 * s, 1.7 * s, a, 0, 7); c.fill(); } }],
    viridans: ['#fdf1f5', 12, (c, x, y, a, s, i) => { for (let j = 0; j < 5 + i % 3; j++) dot(c, x + Math.cos(a) * j * 3.6 * s, y + Math.sin(a) * j * 3.6 * s + Math.sin(j) * s, 1.9 * s, GP); }],
    pyogenes: ['#fdf1f5', 9, (c, x, y, a, s, i) => { for (let j = 0; j < 10 + i % 5; j++) dot(c, x + Math.cos(a + j * .08) * j * 3.6 * s, y + Math.sin(a + j * .08) * j * 3.6 * s, 1.9 * s, GP); }],
    hinf: ['#fdf1f5', 70, (c, x, y, a, s) => rod(c, x, y, a, 2.2 * s, 2 * s, GN)],
    morax: ['#fdf1f5', 30, (c, x, y, a, s) => { for (const o of [-1, 1]) dot(c, x + Math.cos(a) * o * 2 * s, y + Math.sin(a) * o * 2 * s, 2.1 * s, GN); }],
    diph: ['#fdf1f5', 18, (c, x, y, a, s) => { for (const o of [0, 1.2]){ rod(c, x + Math.cos(a + o) * 4.5 * s, y + Math.sin(a + o) * 4.5 * s, a + o, 9 * s, 2 * s, GP); dot(c, x + Math.cos(a + o) * 8.6 * s, y + Math.sin(a + o) * 8.6 * s, 1.5 * s, '#d2334a'); dot(c, x + Math.cos(a + o) * 1.2 * s, y + Math.sin(a + o) * 1.2 * s, 1.2 * s, '#2f6fd0'); } }],
    bord: ['#fdf1f5', 55, (c, x, y, a, s) => rod(c, x, y, a, 3 * s, 1.6 * s, GN)],
    kleb: ['#fdf1f5', 16, (c, x, y, a, s) => { c.fillStyle = 'rgba(190,200,230,.55)'; c.beginPath(); c.ellipse(x, y, 9.5 * s, 6.5 * s, a, 0, 7); c.fill(); rod(c, x, y, a, 7 * s, 3 * s, GN); }],
    pseudo: ['#eef7ee', 24, (c, x, y, a, s, i, t) => { rod(c, x, y, a, 7 * s, 1.8 * s, GN); c.strokeStyle = 'rgba(224,82,122,.6)'; c.lineWidth = .6 * s; c.beginPath(); for (let j = 0; j < 8; j++){ const d = 3.5 * s + j * 1.3 * s, px = x - Math.cos(a) * d + Math.sin(a) * Math.sin(j + t * 6) * s, py = y - Math.sin(a) * d - Math.cos(a) * Math.sin(j + t * 6) * s; j ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke(); }],
    anthrax: ['#fdf1f5', 7, (c, x, y, a, s, i) => { for (let j = 0; j < 4 + i % 3; j++){ const px = x + Math.cos(a) * j * 10.5 * s, py = y + Math.sin(a) * j * 10.5 * s; c.save(); c.translate(px, py); c.rotate(a); c.fillStyle = GP; c.fillRect(-4.8 * s, -2.2 * s, 9.6 * s, 4.4 * s); c.fillStyle = '#fdf1f5'; c.beginPath(); c.ellipse(0, 0, 1.8 * s, 1.3 * s, 0, 0, 7); c.fill(); c.restore(); } }],
    yersinia: ['#fdf1f5', 28, (c, x, y, a, s) => { rod(c, x, y, a, 5 * s, 2.8 * s, '#f3a9bd'); for (const o of [-1, 1]) dot(c, x + Math.cos(a) * o * 2.5 * s, y + Math.sin(a) * o * 2.5 * s, 1.5 * s, '#b0204a'); }],
    myco: ['#f3e6c9', 10, (c, x, y, a, s) => { dot(c, x, y, 8 * s, 'rgba(255,250,235,.9)'); c.strokeStyle = '#c9b27a'; c.lineWidth = .6 * s; c.beginPath(); c.arc(x, y, 8 * s, 0, 7); c.stroke(); dot(c, x, y, 3.2 * s, '#e0b545'); }],
    legion: ['#fdf1f5', 26, (c, x, y, a, s) => rod(c, x, y, a, 5 * s, 1.3 * s, 'rgba(224,82,122,.4)')],
    tb: ['#cfe3f7', 26, (c, x, y, a, s) => { c.strokeStyle = '#d2203c'; c.lineWidth = 1.5 * s; c.lineCap = 'round'; c.beginPath(); c.moveTo(x - Math.cos(a) * 4.5 * s, y - Math.sin(a) * 4.5 * s); c.quadraticCurveTo(x + Math.sin(a) * 1.6 * s, y - Math.cos(a) * 1.6 * s, x + Math.cos(a) * 4.5 * s, y + Math.sin(a) * 4.5 * s); c.stroke(); }, (c, W, H, s) => { for (let i = 0; i < 9; i++){ dot(c, W * (.25 + rnd(i) * .5), H * (.2 + rnd(i + 9) * .6), 9 * s, 'rgba(90,140,210,.45)'); dot(c, W * (.25 + rnd(i) * .5) + 2 * s, H * (.2 + rnd(i + 9) * .6), 3.6 * s, 'rgba(40,80,170,.6)'); } }],
    cord: ['#cfe3f7', 5, (c, x, y, a, s) => { for (let j = 0; j < 26; j++){ const d = (j - 13) * 3.4 * s, off = Math.sin(j * .45) * 6 * s; rod(c, x + Math.cos(a) * d - Math.sin(a) * off, y + Math.sin(a) * d + Math.cos(a) * off, a + Math.cos(j * .45) * .5, 7 * s, 1.4 * s, '#d2203c'); rod(c, x + Math.cos(a) * d - Math.sin(a) * (off + 2 * s), y + Math.sin(a) * d + Math.cos(a) * (off + 2 * s), a + Math.cos(j * .45) * .5, 7 * s, 1.4 * s, '#d2203c'); } }],
    vincent: ['#fdf1f5', 26, (c, x, y, a, s, i) => { if (i % 2){ c.strokeStyle = GN; c.lineWidth = s; c.beginPath(); for (let j = 0; j <= 14; j++){ const d = (j - 7) * 1.8 * s, o = Math.sin(j * 1.5) * 1.6 * s, px = x + Math.cos(a) * d - Math.sin(a) * o, py = y + Math.sin(a) * d + Math.cos(a) * o; j ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke(); } else { c.fillStyle = GN; c.beginPath(); c.ellipse(x, y, 7 * s, 1.6 * s, a, 0, 7); c.fill(); } }],
    candida: ['#fdf1f5', 14, (c, x, y, a, s, i) => { if (i % 3 === 0){ for (let j = 0; j < 5; j++){ c.fillStyle = GP; c.beginPath(); c.ellipse(x + Math.cos(a) * j * 9 * s, y + Math.sin(a) * j * 9 * s, 5 * s, 2.2 * s, a, 0, 7); c.fill(); } } else { dot(c, x, y, 3.6 * s, GP); dot(c, x + Math.cos(a) * 4.6 * s, y + Math.sin(a) * 4.6 * s, 2 * s, GP); } }],
    crypto: ['#2b2b33', 12, (c, x, y, a, s, i) => { dot(c, x, y, (9 + i % 3 * 2) * s, '#f1f1ee'); dot(c, x, y, 4 * s, '#b9b2a0'); if (i % 3 === 0) dot(c, x + Math.cos(a) * 5 * s, y + Math.sin(a) * 5 * s, 2 * s, '#b9b2a0'); }],
    asper: ['#e6f1fa', 5, (c, x, y, a, s) => { const col = '#3f79c4'; hypha(c, x, y, a, 46 * s, 3 * s, col, 9 * s); hypha(c, x + Math.cos(a) * 16 * s, y + Math.sin(a) * 16 * s, a + .78, 22 * s, 3 * s, col, 9 * s); hypha(c, x + Math.cos(a) * 30 * s, y + Math.sin(a) * 30 * s, a - .78, 18 * s, 3 * s, col, 9 * s); const hx = x + Math.cos(a) * 46 * s, hy = y + Math.sin(a) * 46 * s; dot(c, hx, hy, 4.4 * s, col); for (let j = -5; j <= 5; j++){ const b = a + j * .26; for (let q = 1; q < 5; q++) dot(c, hx + Math.cos(b) * (4.4 + q * 2.4) * s, hy + Math.sin(b) * (4.4 + q * 2.4) * s, 1.1 * s, '#2f8f5b'); } }],
    cocci37: ['#fbeef0', 5, (c, x, y, a, s, i) => { const r = (13 + i * 2) * s; dot(c, x, y, r, '#e9c7d3'); c.strokeStyle = '#8a3b5a'; c.lineWidth = 1.6 * s; c.beginPath(); c.arc(x, y, r, i === 0 ? .5 : 0, i === 0 ? 5.6 : 7); c.stroke(); for (let j = 0; j < 22; j++){ const b = rnd(i * 31 + j) * 6.28, d = Math.sqrt(rnd(i * 17 + j)) * r * .8; dot(c, x + Math.cos(b) * d, y + Math.sin(b) * d, 1.6 * s, '#8a3b5a'); } if (i === 0) for (let j = 0; j < 6; j++) dot(c, x + r + (3 + j * 3) * s, y + (j % 2 ? -2 : 3) * s, 1.6 * s, '#8a3b5a'); }],
    cocci25: ['#e6f1fa', 6, (c, x, y, a, s) => { for (let j = 0; j < 9; j++){ c.save(); c.translate(x + Math.cos(a) * j * 6 * s, y + Math.sin(a) * j * 6 * s); c.rotate(a); c.fillStyle = j % 2 ? 'rgba(63,121,196,.18)' : '#3f79c4'; c.strokeStyle = '#3f79c4'; c.lineWidth = .6 * s; c.beginPath(); c.roundRect(-2.8 * s, -2.2 * s, 5.6 * s, 4.4 * s, 1.4 * s); c.fill(); c.stroke(); c.restore(); } }],
    histo37: ['#fbeef0', 4, (c, x, y, a, s, i) => { dot(c, x, y, 20 * s, '#f1d3dc'); c.strokeStyle = '#b5566a'; c.lineWidth = s; c.beginPath(); c.arc(x, y, 20 * s, 0, 7); c.stroke(); dot(c, x + 8 * s, y - 6 * s, 6.5 * s, '#7d5aa8'); for (let j = 0; j < 20; j++){ const b = rnd(i * 13 + j) * 6.28, d = (6 + rnd(i * 7 + j) * 12) * s, px = x - 3 * s + Math.cos(b) * d * .8, py = y + 3 * s + Math.sin(b) * d * .8; dot(c, px, py, 1.9 * s, '#fff'); dot(c, px, py, 1.1 * s, '#5b2d91'); } }],
    histo25: ['#e6f1fa', 6, (c, x, y, a, s) => { hypha(c, x, y, a, 44 * s, 1.8 * s, '#3f79c4', 0); for (let j = 1; j < 6; j++){ const px = x + Math.cos(a) * j * 7 * s, py = y + Math.sin(a) * j * 7 * s, o = j % 2 ? 1 : -1; dot(c, px - Math.sin(a) * o * 3.4 * s, py + Math.cos(a) * o * 3.4 * s, 1.7 * s, '#3f79c4'); } }],
    blasto37: ['#fbeef0', 6, (c, x, y, a, s) => { for (const [d, r] of [[0, 9], [12.5, 5.5]]){ const px = x + Math.cos(a) * d * s, py = y + Math.sin(a) * d * s; dot(c, px, py, r * s, '#8a3b5a'); dot(c, px, py, (r - 1.6) * s, '#f6dbe4'); dot(c, px, py, (r - 2.6) * s, '#e2b4c4'); } rod(c, x + Math.cos(a) * 8 * s, y + Math.sin(a) * 8 * s, a + 1.57, 6.5 * s, 2.4 * s, '#e2b4c4'); }],
    blasto25: ['#e6f1fa', 6, (c, x, y, a, s) => { hypha(c, x, y, a, 44 * s, 1.8 * s, '#3f79c4', 0); for (let j = 1; j < 5; j++){ const px = x + Math.cos(a) * j * 9 * s, py = y + Math.sin(a) * j * 9 * s, o = j % 2 ? 1 : -1, ex = px - Math.sin(a) * o * 6 * s, ey = py + Math.cos(a) * o * 6 * s; c.strokeStyle = '#3f79c4'; c.lineWidth = s; c.beginPath(); c.moveTo(px, py); c.lineTo(ex, ey); c.stroke(); dot(c, ex, ey, 2.6 * s, '#3f79c4'); } }]
  };
  go();
  return dt => {
    clock += dt; fade = Math.min(1, fade + dt * 3);
    const c = fit(cv); if (!c) return; const {ctx, W, H, u, f} = c, o = ORG[key()] || ORG.pneumo, R = Math.min(W, H) * .47, cx = W / 2, cy = H / 2, s = R / 62;
    ctx.fillStyle = '#1d2230'; ctx.fillRect(0, 0, W, H);
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.clip(); ctx.fillStyle = o[0]; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = fade;
    if (o[3]) o[3](ctx, W, H, s);
    for (let i = 0; i < o[1]; i++){ const an = rnd(i * 3.1 + 1) * 6.28, d = Math.sqrt(rnd(i * 5.3 + 2)) * R * .82; o[2](ctx, cx + Math.cos(an) * d + Math.sin(clock * .6 + i) * s, cy + Math.sin(an) * d + Math.cos(clock * .5 + i * 2) * s, rnd(i * 7.7 + 3) * 6.28, s, i, clock); }
    ctx.restore(); ctx.strokeStyle = '#0c0f18'; ctx.lineWidth = 5 * u; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.stroke();
    ctx.font = f(6.6, 600); ctx.fillStyle = '#9aa3b8'; ctx.textAlign = 'right'; ctx.textBaseline = 'bottom'; ctx.fillText('schematic field', W - 5 * u, H - 4 * u);
  };
};

/* build a virus from its family features */
IX.virion = root => {
  const cv = $('canvas', root), msg = $('[data-k=msg]', root), T = JSON.parse($('script', root).textContent), bs = $$('[data-v]', root);
  //          envelope, capsid, segments, size, spikes, genome label, colour
  const V = {paramyxo: [1, 'helix', 1, 1, 'stick', '− ssRNA', '#2e86de'], picorna: [0, 'ico', 1, .5, '', '+ ssRNA', '#1e9e62'], herpes: [1, 'ico', 1, 1.15, 'stick', 'dsDNA', '#8a55e0'], adeno: [0, 'ico', 1, .8, 'fiber', 'dsDNA', '#d64545'], ortho: [1, 'helix', 8, .95, 'hn', '− ssRNA', '#e0a422'], corona: [1, 'helix', 1, 1, 'club', '+ ssRNA', '#c0392b'], bunya: [1, 'helix', 3, .85, 'stick', '− ssRNA', '#16a3a3']};
  let k = root.dataset.start || bs[0].dataset.v, clock = 0, sz = 1;
  const go = v => { k = v; bs.forEach(b => b.classList.toggle('on', b.dataset.v === k)); msg.innerHTML = T[k]; };
  bs.forEach(b => b.onclick = () => go(b.dataset.v)); go(k);
  return dt => {
    clock += dt; const v = V[k]; sz += (v[3] - sz) * Math.min(1, dt * 4);
    const c = fit(cv); if (!c) return; const {ctx, W, H, u, f} = c, cx = W * .34, cy = H * .5, R = Math.min(W * .28, H * .44) * sz, col = v[6];
    const n = 22;
    if (v[4]) for (let i = 0; i < n; i++){ const a = i / n * 6.2832 + clock * .15, r0 = v[0] ? R : R * .78, x0 = cx + Math.cos(a) * r0, y0 = cy + Math.sin(a) * r0, L = v[4] === 'fiber' ? R * .34 : R * .2, x1 = cx + Math.cos(a) * (r0 + L), y1 = cy + Math.sin(a) * (r0 + L);
      if (v[4] === 'fiber' && i % 2) continue;
      ctx.strokeStyle = v[4] === 'hn' ? (i % 3 ? '#d64545' : '#2e86de') : col; ctx.lineWidth = 1.6 * u; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); ctx.fillStyle = ctx.strokeStyle;
      if (v[4] === 'club' || v[4] === 'fiber'){ ctx.beginPath(); ctx.arc(x1, y1, (v[4] === 'club' ? 3.6 : 2.4) * u, 0, 7); ctx.fill(); }
      else if (v[4] === 'hn' && i % 3 === 0){ ctx.fillRect(x1 - 2.6 * u, y1 - 2.6 * u, 5.2 * u, 5.2 * u); } else if (v[4] === 'hn'){ ctx.beginPath(); ctx.moveTo(x1 + Math.cos(a) * 3 * u, y1 + Math.sin(a) * 3 * u); ctx.lineTo(x1 + Math.cos(a + 2.2) * 3 * u, y1 + Math.sin(a + 2.2) * 3 * u); ctx.lineTo(x1 + Math.cos(a - 2.2) * 3 * u, y1 + Math.sin(a - 2.2) * 3 * u); ctx.closePath(); ctx.fill(); } }
    if (v[0]){ ctx.fillStyle = '#fff7e6'; ctx.strokeStyle = col; ctx.lineWidth = 3 * u; ctx.beginPath(); ctx.arc(cx, cy, R, 0, 7); ctx.fill(); ctx.stroke(); ctx.setLineDash([2 * u, 3 * u]); ctx.lineWidth = u; ctx.beginPath(); ctx.arc(cx, cy, R - 4 * u, 0, 7); ctx.stroke(); ctx.setLineDash([]); }
    if (v[1] === 'ico'){ const r = R * .78; ctx.fillStyle = '#eef3ff'; ctx.strokeStyle = '#0b1f45'; ctx.lineWidth = 2.2 * u; ctx.beginPath(); for (let i = 0; i < 6; i++){ const a = i * Math.PI / 3 + Math.PI / 6; i ? ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r) : ctx.moveTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.lineWidth = u; ctx.beginPath(); for (let i = 0; i < 6; i += 2){ const a = i * Math.PI / 3 + Math.PI / 6; ctx.moveTo(cx, cy); ctx.lineTo(cx + Math.cos(a) * r, cy + Math.sin(a) * r); } ctx.stroke();
      ctx.strokeStyle = col; ctx.lineWidth = 2 * u; ctx.beginPath(); for (let i = 0; i <= 40; i++){ const a = i / 40 * 12.56, rr = r * .12 + i / 40 * r * .34; i ? ctx.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr) : ctx.moveTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } ctx.stroke(); }
    else { const segs = v[2], rows = segs > 1 ? segs : 4, span = R * 1.3; for (let j = 0; j < rows; j++){ const y = cy - span / 2 + (j + .5) * span / rows, half = Math.sqrt(Math.max(0, (R * .8) ** 2 - (y - cy) ** 2)) * (segs > 1 ? .8 : 1); ctx.strokeStyle = segs > 1 ? `hsl(${j * 45},65%,45%)` : col; ctx.lineWidth = 2.2 * u; ctx.beginPath(); for (let i = 0; i <= 30; i++){ const x = cx - half + i / 30 * 2 * half, yy = y + Math.sin(i * 1.3 + clock * 2) * span / rows * .28; i ? ctx.lineTo(x, yy) : ctx.moveTo(x, yy); } ctx.stroke(); if (segs === 1 && j < rows - 1){ ctx.beginPath(); const xe = j % 2 ? cx - half : cx + half; ctx.moveTo(xe, y); ctx.quadraticCurveTo(xe + (j % 2 ? -1 : 1) * span * .08, y + span / rows / 2, xe * 1, y + span / rows); ctx.stroke(); } } }
    const tx = W * .68; ctx.textAlign = 'left'; ctx.textBaseline = 'middle'; const rowsT = [['Envelope', v[0] ? 'enveloped' : 'naked'], ['Capsid', v[1] === 'ico' ? 'icosahedral' : 'helical'], ['Genome', v[5]], ['Segments', v[2] > 1 ? v[2] + ' segments' : 'not segmented']];
    rowsT.forEach((r, i) => { const y = H * (.26 + i * .16); ctx.font = f(6.4, 700); ctx.fillStyle = '#8c92a2'; ctx.fillText(r[0].toUpperCase(), tx, y - 6 * u); ctx.font = f(9, 700); ctx.fillStyle = '#0b1f45'; ctx.fillText(r[1], tx, y + 5 * u); });
  };
};

/* a laboratory decision tree: answer each test to reach the organism */
IX.tree = root => {
  const D = JSON.parse($('script', root).textContent), q = $('[data-k=q]', root), opts = $('[data-k=opts]', root), trail = $('[data-k=trail]', root); let path = [];
  const show = id => { const nd = D.nodes[id]; trail.innerHTML = path.length ? path.map(p => `<span class="tag">${p}</span>`).join(' → ') : 'Start at the top of the bench.';
    if (nd.r){ q.innerHTML = nd.r; opts.innerHTML = ''; q.classList.add('ok'); } else { q.classList.remove('ok'); q.innerHTML = nd.q; opts.innerHTML = nd.o.map((o, i) => `<button class="chip" data-i="${i}">${o[0]}</button>`).join(''); $$('button', opts).forEach(b => b.onclick = () => { const o = nd.o[+b.dataset.i]; path.push(o[0]); show(o[1]); }); } };
  $('[data-a=reset]', root).onclick = () => { path = []; show(D.start); }; show(D.start);
};

/* influenza: antigenic drift (small mutations) against antigenic shift (reassortment of segments) */
IX.flu = root => {
  const cv = $('canvas', root), msg = $('[data-k=msg]', root), T = JSON.parse($('script', root).textContent);
  let mode = 'idle', t = 0, drift = 0, clock = 0;
  const set = m => { mode = m; t = 0; if (m === 'drift') drift++; if (m === 'idle') drift = 0; msg.innerHTML = T[m]; $$('[data-v]', root).forEach(b => b.classList.toggle('on', b.dataset.v === m)); };
  $$('[data-v]', root).forEach(b => b.onclick = () => set(b.dataset.v)); set('idle');
  return dt => {
    clock += dt; t = Math.min(1, t + dt * (mode === 'shift' ? .28 : .9));
    const c = fit(cv); if (!c) return; const {ctx, W, H, u, f} = c, R = Math.min(W * .12, H * .22);
    const A = '#2e86de', B = '#d64545';
    const virus = (x, y, r, segCols, hCol, nCol, lab, al = 1) => { ctx.globalAlpha = al; const n = 16; for (let i = 0; i < n; i++){ const a = i / n * 6.2832 + clock * .2, x0 = x + Math.cos(a) * r, y0 = y + Math.sin(a) * r, x1 = x + Math.cos(a) * r * 1.26, y1 = y + Math.sin(a) * r * 1.26, isN = i % 4 === 0; ctx.strokeStyle = ctx.fillStyle = isN ? nCol : hCol; ctx.lineWidth = 1.5 * u; ctx.beginPath(); ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.stroke(); if (isN) ctx.fillRect(x1 - r * .09, y1 - r * .09, r * .18, r * .18); else { ctx.beginPath(); ctx.arc(x1, y1, r * .1, 0, 7); ctx.fill(); } }
      ctx.fillStyle = '#fff7e6'; ctx.strokeStyle = '#8a6a2a'; ctx.lineWidth = 2 * u; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); ctx.stroke();
      segCols.forEach((col, i) => { ctx.strokeStyle = col; ctx.lineWidth = r * .09; ctx.lineCap = 'round'; const yy = y - r * .62 + i * r * .177, half = Math.sqrt(Math.max(0, (r * .8) ** 2 - (yy - y) ** 2)); ctx.beginPath(); ctx.moveTo(x - half, yy); ctx.lineTo(x + half, yy); ctx.stroke(); });
      if (lab){ ctx.font = f(7, 700); ctx.fillStyle = '#3d4354'; ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.fillText(lab, x, y + r * 1.4); } ctx.globalAlpha = 1; };
    const eight = col => Array(8).fill(col), hue = `hsl(${212 + drift * 28},70%,${52 - Math.min(20, drift * 3)}%)`;
    if (mode !== 'shift'){
      virus(W * .3, H * .46, R, eight(A), mode === 'drift' || drift ? hue : A, A, drift ? 'Human strain · H drifted ×' + drift : 'Human influenza A strain');
      virus(W * .72, H * .46, R * .8, eight(B), B, B, 'Another influenza A strain', .45);
      if (mode === 'drift' && t < 1) for (let i = 0; i < 6; i++){ const a = i / 6 * 6.28 + clock * 3; ctx.fillStyle = `rgba(240,138,36,${1 - t})`; ctx.beginPath(); ctx.arc(W * .3 + Math.cos(a) * R * (1.3 + t * .6), H * .46 + Math.sin(a) * R * (1.3 + t * .6), 2.4 * u, 0, 7); ctx.fill(); }
    } else {
      const cellx = W / 2, celly = H * .44, p1 = Math.min(1, t / .35), p2 = Math.max(0, Math.min(1, (t - .35) / .3)), p3 = Math.max(0, (t - .65) / .35);
      ctx.fillStyle = '#fde9ee'; ctx.strokeStyle = '#d9a2ad'; ctx.lineWidth = 2 * u; ctx.beginPath(); ctx.ellipse(cellx, celly, W * .2, H * .34, 0, 0, 7); ctx.fill(); ctx.stroke();
      ctx.font = f(6.6, 600); ctx.fillStyle = '#b5566a'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('one cell, two strains', cellx, celly - H * .28);
      if (p2 < 1){ virus(W * .14 + (cellx - R * .9 - W * .14) * p1, celly, R * .72, eight(A), A, A, p1 < 1 ? 'strain 1' : '', 1 - p2 * .8); virus(W * .86 + (cellx + R * .9 - W * .86) * p1, celly, R * .72, eight(B), B, B, p1 < 1 ? 'strain 2' : '', 1 - p2 * .8); }
      if (p2 > 0 && p3 < 1) for (let i = 0; i < 16; i++){ const a = i / 16 * 6.28 + clock * 2.5, rr = R * (.4 + .5 * Math.sin(i * 1.7)); ctx.strokeStyle = i % 2 ? A : B; ctx.lineWidth = 2.4 * u; ctx.lineCap = 'round'; ctx.globalAlpha = p2 * (1 - p3); ctx.beginPath(); ctx.moveTo(cellx + Math.cos(a) * rr - 5 * u, celly + Math.sin(a) * rr); ctx.lineTo(cellx + Math.cos(a) * rr + 5 * u, celly + Math.sin(a) * rr); ctx.stroke(); ctx.globalAlpha = 1; }
      if (p3 > 0){ virus(cellx, celly, R * (.5 + .5 * p3), [A, B, A, A, B, A, B, A], B, A, '', p3);
        ctx.globalAlpha = p3; ctx.font = f(8, 700); ctx.fillStyle = '#0b1f45'; ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.fillText('New virus: mixed segments', cellx, celly + H * .36); ctx.globalAlpha = 1; }
    }
  };
};

/* tuberculin skin test: read the induration */
IX.ppd = root => {
  const cv = $('canvas', root), sl = $('input', root), out = k => $(`[data-k=${k}]`, root); let cur = +sl.value, last = '';
  return dt => {
    cur += (+sl.value - cur) * Math.min(1, dt * 8);
    const c = fit(cv); if (!c) return; const {ctx, W, H, u, f} = c, cx = W * .5, cy = H * .5, px = Math.min(W / 60, H / 26);
    ctx.fillStyle = '#f3d2b5'; ctx.beginPath(); ctx.roundRect(W * .04, H * .16, W * .92, H * .68, H * .3); ctx.fill();
    ctx.strokeStyle = '#e2b996'; ctx.lineWidth = 2 * u; ctx.stroke();
    if (cur > .3){ ctx.fillStyle = 'rgba(214,69,69,.25)'; ctx.beginPath(); ctx.arc(cx, cy, cur * px / 2 + 5 * u, 0, 7); ctx.fill(); ctx.fillStyle = 'rgba(200,50,60,.75)'; ctx.beginPath(); ctx.arc(cx, cy, cur * px / 2, 0, 7); ctx.fill(); }
    ctx.fillStyle = '#7a4a2a'; ctx.beginPath(); ctx.arc(cx, cy, 1.4 * u, 0, 7); ctx.fill();
    const y = H * .9; ctx.strokeStyle = '#5b6375'; ctx.lineWidth = u; ctx.beginPath(); ctx.moveTo(cx - 10 * px, y); ctx.lineTo(cx + 10 * px, y); for (let i = 0; i <= 20; i++){ ctx.moveTo(cx - 10 * px + i * px, y); ctx.lineTo(cx - 10 * px + i * px, y - (i % 5 ? 3 : 6) * u); } ctx.stroke();
    ctx.font = f(6.4); ctx.fillStyle = '#5b6375'; ctx.textAlign = 'center'; ctx.textBaseline = 'top'; for (const i of [0, 5, 10, 15, 20]) ctx.fillText(i + ' mm', cx - 10 * px + i * px, y + 1.5 * u);
    ctx.textBaseline = 'middle'; ctx.fillText('forearm · intradermal PPD · read after 48–72 hours', cx, H * .08);
    const mm = Math.round(+sl.value), res = mm < 5 ? ['Negative', 'No induration, or less than 5 mm. A healthy individual, or a very recent infection.', '#11694a'] : mm >= 9 ? ['Positive', 'Red induration not less than 9 mm: active disease or latent infection. It cannot tell the two apart.', '#c0392b'] : ['In between', 'The lecture calls less than 5 mm negative and not less than 9 mm positive. It does not name this range.', '#b27a00'];
    const t = mm + res[0]; if (t === last) return; last = t; out('mm').textContent = mm + ' mm'; out('res').textContent = res[0]; out('res').style.color = res[2]; out('msg').innerHTML = res[1];
  };
};
