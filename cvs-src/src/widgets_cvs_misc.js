/* ---------- CVS module · bespoke figures shared by histology and parasitology ---------- */

/* A blood vessel in cross-section. Chips data-g="v" pick the vessel, chips data-g="l" pick a layer.
   JSON: { "<vessel>": overview html, "<vessel>.<layer>": layer html }.
   Vessels: elastic, muscular, arteriole, vein, ivc (layers int, iel, med, eel, adv)
            cont, fend, fen, sin (layers endo, bl, peri, pore, mac). */
IX.cvs_misc_vessel = root => {
  const cv = $('canvas', root), msg = $('[data-k=msg]', root), T = JSON.parse($('script', root).textContent);
  const vb = mine('[data-g=v]', root), lb = mine('[data-g=l]', root);
  //  R: overall size · lum: lumen radius · int/med/adv: layer thickness (fractions of R) · iel/eel: 'prom' | 'faint' | 0
  //  el: elastic laminae in the media · smL: rings of smooth muscle · sq: squash · wob: irregular lumen · pulse: systolic stretch
  const V = {
    elastic:   {name: 'Elastic artery', R: 1, lum: .5, int: .06, iel: 'faint', med: .3, eel: 'faint', adv: .1, el: 10, smL: 3, sq: 1, wob: 0, pulse: .045, vasa: 1},
    muscular:  {name: 'Muscular artery', R: .82, lum: .34, int: .06, iel: 'prom', med: .42, eel: 'prom', adv: .12, el: 0, smL: 6, sq: 1, wob: 0, pulse: .018, vasa: 1},
    arteriole: {name: 'Arteriole', R: .5, lum: .4, int: .1, iel: 0, med: .34, eel: 0, adv: .1, el: 0, smL: 2, sq: 1, wob: 0, pulse: .01},
    vein:      {name: 'Medium-sized vein', R: .84, lum: .62, int: .04, iel: 0, med: .1, eel: 0, adv: .22, el: 0, smL: 1, sq: .6, wob: .1, pulse: 0, valve: 1, vasa: 1},
    ivc:       {name: 'Inferior vena cava', nd: ['iel', 'eel'], R: 1, lum: .62, int: .04, iel: 0, med: .1, eel: 0, adv: .24, el: 0, smL: 1, sq: .74, wob: .07, pulse: 0, lng: 1, valve: 1, vasa: 1},
    cont:      {name: 'Continuous capillary', cap: 1, R: .86, lum: .62, pore: 0, bl: 1, peri: 1},
    fend:      {name: 'Fenestrated, with diaphragm', cap: 1, R: .86, lum: .62, pore: 'd', bl: 1, peri: 1},
    fen:       {name: 'Fenestrated, no diaphragm', cap: 1, R: .86, lum: .62, pore: 'o', bl: 1, peri: 1},
    sin:       {name: 'Blood sinusoid', nd: ['peri'], cap: 1, R: .9, lum: .74, pore: 'g', bl: 0, peri: 0, mac: 1, wob: .1}
  };
  const ROWS = {
    int: ['Tunica intima', v => v.valve ? 'folds into valves' : v.int > .07 ? 'thin sub-endothelium' : 'endothelium + loose CT'],
    iel: ['Internal elastic lamina', v => v.iel === 'prom' ? 'prominent' : v.iel ? 'present, not apparent' : 'absent'],
    med: ['Tunica media', v => v.el ? '50+ elastic laminae' : v.smL <= 1 ? 'thin, poor muscle' : v.smL <= 2 ? '1–5 muscle layers' : 'thick smooth muscle'],
    eel: ['External elastic lamina', v => v.eel === 'prom' ? 'prominent' : v.eel ? 'not apparent' : 'absent'],
    adv: ['Tunica adventitia', v => v.lng ? 'longitudinal muscle' : v.adv >= .2 ? 'thickest layer' : v.adv <= .1 && !v.vasa ? 'very thin' : 'vasa vasorum, nerves'],
    endo: ['Endothelium', v => v.pore === 'g' ? 'wide clefts' : 'one flat layer'],
    bl: ['Basal lamina', v => v.bl ? 'continuous' : 'discontinuous'],
    peri: ['Pericytes', v => v.peri ? 'around the wall' : '—'],
    pore: ['Fenestrae', v => ({0: 'none', d: 'with diaphragm', o: 'no diaphragm', g: 'more, + gaps'})[v.pore]],
    mac: ['Macrophages', v => v.mac ? 'present' : '—']
  };
  let vk = root.dataset.start || vb[0].dataset.v, lk = root.dataset.layer || '', clock = 0, fade = 1;
  const rows = () => (V[vk].cap ? ['endo', 'bl', 'peri', 'pore', 'mac'] : ['int', 'iel', 'med', 'eel', 'adv']);
  const mark = () => {
    vb.forEach(b => b.classList.toggle('on', b.dataset.v === vk)); lb.forEach(b => b.classList.toggle('on', b.dataset.v === lk));
    msg.innerHTML = (lk && (T[vk + '.' + lk] || T[lk])) || T[vk] || '';
  };
  vb.forEach(b => b.onclick = () => { vk = b.dataset.v; fade = 0; if (lk && !rows().includes(lk)) lk = ''; mark(); });
  lb.forEach(b => b.onclick = () => { lk = lk === b.dataset.v ? '' : b.dataset.v; mark(); });
  let G = null;   // last geometry, for hit testing
  cv.addEventListener('click', e => {
    if (!G) return; const r = cv.getBoundingClientRect(), d = cv.width / r.width, x = (e.clientX - r.left) * d, y = (e.clientY - r.top) * d;
    if (x > G.sx){ const i = Math.floor((y - G.sy) / G.rh); const rs = rows(); if (i >= 0 && i < rs.length){ lk = lk === rs[i] ? '' : rs[i]; mark(); } return; }
    const v = V[vk], dx = x - G.cx, dy = (y - G.cy) / (v.sq || 1), rr = Math.hypot(dx, dy) / G.R;
    if (v.cap){ const l = v.lum; lk = rr < l - .04 ? '' : rr < l + .1 ? 'endo' : rr < l + .16 ? 'bl' : rr < l + .3 ? (v.mac ? 'mac' : v.peri ? 'peri' : '') : ''; mark(); return; }
    const a = v.lum, b = a + v.int, c = b + v.med, o = c + v.adv;
    let k = '';
    if (rr < a) k = ''; else if (v.iel && Math.abs(rr - b) < .025) k = 'iel'; else if (v.eel && Math.abs(rr - c) < .025) k = 'eel';
    else if (rr < b) k = 'int'; else if (rr < c) k = 'med'; else if (rr < o + .03) k = 'adv';
    lk = k === lk ? '' : k; mark();
  });
  mark();
  const rnd = s => { const x = Math.sin(s * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  return dt => {
    clock += dt; fade = Math.min(1, fade + dt * 2.5);
    const c = fit(cv); if (!c) return; const {ctx, W, H, u, f} = c, v = V[vk];
    const sx = W * .64, cx = W * .32, cy = H * .5, R0 = Math.min(W * .3, H * .46);
    const beat = v.pulse ? Math.max(0, Math.sin(clock * 5.2)) ** 2 : 0, R = R0 * (.55 + .45 * ease(fade)) * v.R * (1 + (v.pulse || 0) * beat), sq = v.sq || 1;
    G = {cx, cy, R, sx, sy: H * .1, rh: H * .16};
    const wob = (a, r) => { const w = v.wob || 0, lr = v.lum * R; if (!w) return r; const fd = Math.max(0, 1 - (r - lr) / (R * .3)); return r + w * R * fd * (Math.sin(a * 3 + 1) * .7 + Math.sin(a * 5 + 2) * .3); };
    const ring = (r, w = true) => { ctx.beginPath(); for (let i = 0; i <= 72; i++){ const a = i / 72 * 6.2832, rr = w ? wob(a, r) : r, x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr * sq; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.closePath(); };
    const band = (r1, r2) => { ctx.beginPath(); for (let i = 0; i <= 72; i++){ const a = i / 72 * 6.2832, rr = wob(a, r2); i ? ctx.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * sq) : ctx.moveTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * sq); } for (let i = 72; i >= 0; i--){ const a = i / 72 * 6.2832, rr = wob(a, r1); ctx.lineTo(cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * sq); } ctx.closePath(); };
    const wavy = (r, amp, col, lw) => { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); for (let i = 0; i <= 160; i++){ const a = i / 160 * 6.2832, rr = wob(a, r) + Math.sin(a * 46) * amp, x = cx + Math.cos(a) * rr, y = cy + Math.sin(a) * rr * sq; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.closePath(); ctx.stroke(); };
    const hi = (r1, r2) => { band(r1, r2); ctx.fillStyle = 'rgba(255,170,80,.42)'; ctx.fill(); ctx.strokeStyle = '#f08a24'; ctx.lineWidth = 1.6 * u; ring(r1); ctx.stroke(); ring(r2); ctx.stroke(); };
    const at = (a, r) => { const rr = wob(a, r); return [cx + Math.cos(a) * rr, cy + Math.sin(a) * rr * sq]; };
    ctx.fillStyle = '#fbf7f2'; ctx.fillRect(0, 0, W, H);
    if (!v.cap){
      const a = v.lum * R, b = a + v.int * R, cc = b + v.med * R, o = cc + v.adv * R;
      // adventitia: fibroblasts, collagen, vasa vasorum, longitudinal bundles
      band(cc, o); ctx.fillStyle = '#f2e3cf'; ctx.fill(); ring(o); ctx.strokeStyle = '#c9b49a'; ctx.lineWidth = u; ctx.stroke();
      ctx.strokeStyle = '#d8bf9c'; ctx.lineWidth = .8 * u; for (let i = 0; i < 40; i++){ const an = rnd(i) * 6.28, r = cc + (o - cc) * (.15 + .7 * rnd(i + 50)), [x, y] = at(an, r); ctx.beginPath(); ctx.moveTo(x - 4 * u, y - 1 * u); ctx.quadraticCurveTo(x, y + 2 * u, x + 4 * u, y - u); ctx.stroke(); }
      if (v.vasa) for (let i = 0; i < 5; i++){ const an = i * 1.27 + .4, [x, y] = at(an, (cc + o) / 2); ctx.fillStyle = '#fff'; ctx.strokeStyle = '#c0392b'; ctx.lineWidth = .9 * u; ctx.beginPath(); ctx.arc(x, y, Math.max(1.6 * u, (o - cc) * .16), 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#d23b4a'; ctx.beginPath(); ctx.arc(x, y, Math.max(.7 * u, (o - cc) * .07), 0, 7); ctx.fill(); }
      if (v.lng) for (let i = 0; i < 14; i++){ const an = i / 14 * 6.28 + .2, [x, y] = at(an, cc + (o - cc) * .62); ctx.fillStyle = '#e9a3a3'; ctx.strokeStyle = '#b5566a'; ctx.lineWidth = .8 * u; ctx.beginPath(); ctx.ellipse(x, y, (o - cc) * .22, (o - cc) * .16, an, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#7a2a3a'; for (let j = 0; j < 3; j++){ ctx.beginPath(); ctx.arc(x + (j - 1) * (o - cc) * .09, y + (j % 2 ? 1 : -1) * (o - cc) * .04, .8 * u, 0, 7); ctx.fill(); } }
      // media: smooth muscle and elastic laminae
      band(b, cc); ctx.fillStyle = v.el ? '#f5dde4' : '#f1c4c4'; ctx.fill();
      const nM = Math.round(v.smL * 26); ctx.fillStyle = '#9b3a4c';
      for (let i = 0; i < nM; i++){ const an = rnd(i + 7) * 6.28, r = b + (cc - b) * (.1 + .8 * rnd(i + 90)), [x, y] = at(an, r); ctx.save(); ctx.translate(x, y); ctx.rotate(an + 1.5708); ctx.beginPath(); ctx.ellipse(0, 0, 3.2 * u, .9 * u, 0, 0, 7); ctx.fill(); ctx.restore(); }
      for (let i = 1; i <= v.el; i++) wavy(b + (cc - b) * i / (v.el + 1), .5 * u, '#8a55e0', 1.1 * u);
      // intima
      band(a, b); ctx.fillStyle = '#fbeef0'; ctx.fill();
      if (v.iel) wavy(b, .7 * u, v.iel === 'prom' ? '#6a2fc0' : 'rgba(138,85,224,.35)', (v.iel === 'prom' ? 2.4 : 1.1) * u);
      if (v.eel) wavy(cc, .6 * u, v.eel === 'prom' ? '#6a2fc0' : 'rgba(138,85,224,.35)', (v.eel === 'prom' ? 2.2 : 1) * u);
      // lumen and endothelium
      ring(a); ctx.fillStyle = '#fff7f5'; ctx.fill(); ctx.strokeStyle = '#d98a9a'; ctx.lineWidth = 1.2 * u; ctx.stroke();
      ctx.fillStyle = '#7a3b6a'; for (let i = 0; i < 16; i++){ const an = i / 16 * 6.28, [x, y] = at(an, a + .9 * u); ctx.save(); ctx.translate(x, y); ctx.rotate(an + 1.5708); ctx.beginPath(); ctx.ellipse(0, 0, 2.6 * u, .8 * u, 0, 0, 7); ctx.fill(); ctx.restore(); }
      if (v.valve){ ctx.fillStyle = '#fbeef0'; ctx.strokeStyle = '#d98a9a'; ctx.lineWidth = 1.2 * u; for (const s of [-1, 1]){ const [x, y] = at(s > 0 ? .2 : 3.34, a); ctx.beginPath(); ctx.moveTo(x, y - 4 * u); ctx.quadraticCurveTo(cx + (x - cx) * .25, cy - 2 * u, cx + s * 3 * u, cy + 6 * u); ctx.quadraticCurveTo(cx + (x - cx) * .3, cy + 6 * u, x, y + 4 * u); ctx.fill(); ctx.stroke(); } }
      const nR = Math.max(2, Math.round(a / (9 * u))); ctx.fillStyle = '#d23b4a';
      for (let i = 0; i < nR; i++){ const an = clock * .35 + i * 2.39, d = a * .55 * Math.sqrt(rnd(i + 3)), x = cx + Math.cos(an) * d, y = cy + Math.sin(an) * d * sq * .8; ctx.globalAlpha = .75; ctx.beginPath(); ctx.ellipse(x, y, 3 * u, 2.4 * u, an, 0, 7); ctx.fill(); ctx.globalAlpha = 1; }
      // highlight
      if (lk === 'int') hi(a, b); else if (lk === 'med') hi(b, cc); else if (lk === 'adv') hi(cc, o);
      else if (lk === 'iel' || lk === 'eel'){ const r = lk === 'iel' ? b : cc, has = v[lk]; ctx.setLineDash(has ? [] : [4 * u, 3 * u]); ring(r); ctx.strokeStyle = has ? '#f08a24' : '#8c92a2'; ctx.lineWidth = (has ? 3.2 : 1.6) * u; ctx.stroke(); ctx.setLineDash([]); }
      if (v.pulse){ ctx.font = f(6.2, 700); ctx.fillStyle = beat > .3 ? '#c0392b' : '#a7adbb'; ctx.textAlign = 'left'; ctx.textBaseline = 'top'; ctx.fillText(beat > .3 ? 'SYSTOLE · wall expands' : 'DIASTOLE · wall recoils', 5 * u, 5 * u); }
    } else {
      // capillaries and sinusoids
      const a = v.lum * R, e = a + .1 * R, bl = e + .07 * R, PO = [];
      if (v.mac){ ctx.strokeStyle = '#c9b49a'; ctx.lineWidth = .9 * u; for (let i = 0; i < 9; i++){ const an = i * .7, r1 = bl + 2 * u, r2 = bl + .2 * R; ctx.beginPath(); const [x1, y1] = at(an, r1), [x2, y2] = at(an + .35, r2); ctx.moveTo(x1, y1); ctx.quadraticCurveTo((x1 + x2) / 2 + 6 * u, (y1 + y2) / 2, x2, y2); ctx.stroke(); } }
      band(a, e); ctx.fillStyle = '#f6d3dc'; ctx.fill();
      // nuclei of the endothelial cells
      const nCell = v.pore === 'g' ? 5 : 2; ctx.fillStyle = '#7a3b6a';
      for (let i = 0; i < nCell; i++){ const an = i / nCell * 6.28 + .6, [x, y] = at(an, (a + e) / 2); ctx.save(); ctx.translate(x, y); ctx.rotate(an + 1.5708); ctx.beginPath(); ctx.ellipse(0, 0, 6 * u, 2.2 * u, 0, 0, 7); ctx.fill(); ctx.restore(); }
      // pores, gaps and junctions
      const cut = (an, wd) => { const [x1, y1] = at(an, a - 1), [x2, y2] = at(an, e + 1); ctx.strokeStyle = '#fbf7f2'; ctx.lineWidth = wd; ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); };
      if (v.pore === 'd' || v.pore === 'o') for (let i = 0; i < 12; i++){ const an = i / 12 * 6.28 + 1.9; PO.push(an); cut(an, 2.6 * u); if (v.pore === 'd'){ const [x, y] = at(an, a + .3 * u); ctx.strokeStyle = '#8a55e0'; ctx.lineWidth = .9 * u; ctx.beginPath(); ctx.arc(x, y, 1.4 * u, 0, 7); ctx.stroke(); } }
      if (v.pore === 'g'){ for (let i = 0; i < nCell; i++){ PO.push(i / nCell * 6.28 + 1.25); cut(i / nCell * 6.28 + 1.25, 6 * u); } for (let i = 0; i < 16; i++){ PO.push(i / 16 * 6.28 + .1); cut(i / 16 * 6.28 + .1, 1.8 * u); } }
      if (!v.pore){ ctx.strokeStyle = '#1e9e62'; ctx.lineWidth = 2 * u; for (let i = 0; i < nCell; i++){ const an = i / nCell * 6.28 + 2.2, [x1, y1] = at(an, a), [x2, y2] = at(an, e); ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke(); } ctx.strokeStyle = '#b5566a'; ctx.lineWidth = .8 * u; for (let i = 0; i < 14; i++){ const [x, y] = at(i * .45 + .3, (a + e) / 2 + (i % 2 ? 1 : -1) * u); ctx.beginPath(); ctx.arc(x, y, 1.2 * u, 0, 7); ctx.stroke(); } }
      // basal lamina
      ring(bl); ctx.strokeStyle = '#5b6375'; ctx.lineWidth = 1.3 * u; ctx.setLineDash(v.bl ? [] : [7 * u, 6 * u]); ctx.stroke(); ctx.setLineDash([]);
      // pericyte, enclosed within the basal lamina
      if (v.peri){ const an = 4.4, [x, y] = at(an, e + .035 * R); ctx.fillStyle = '#f3d9a8'; ctx.strokeStyle = '#b8862e'; ctx.lineWidth = u; ctx.beginPath(); ctx.ellipse(x, y, 9 * u, 3.4 * u, an + 1.5708, 0, 7); ctx.fill(); ctx.stroke(); for (const s of [-1, 1]){ ctx.beginPath(); for (let k = 0; k <= 10; k++){ const [px, py] = at(an + s * (.15 + k * .07), e + .035 * R); k ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.lineWidth = 1.8 * u; ctx.stroke(); } ctx.fillStyle = '#8a5a1c'; ctx.beginPath(); ctx.ellipse(x, y, 3.4 * u, 1.6 * u, an + 1.5708, 0, 7); ctx.fill(); }
      if (v.mac) for (const an of [.9, 3.6]){ const [x, y] = at(an, bl + .1 * R); ctx.fillStyle = '#d9b97a'; ctx.strokeStyle = '#8a5a1c'; ctx.lineWidth = u; ctx.beginPath(); ctx.arc(x, y, 7 * u, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#6e3f0c'; for (let j = 0; j < 4; j++){ ctx.beginPath(); ctx.arc(x + Math.cos(j * 1.6) * 3 * u, y + Math.sin(j * 1.6) * 3 * u, 1.2 * u, 0, 7); ctx.fill(); } }
      ring(a); ctx.fillStyle = '#fff7f5'; ctx.fill();
      // red cells: one at a time through a capillary, several in a sinusoid
      ctx.fillStyle = '#d23b4a'; const nR = v.pore === 'g' ? 4 : 1;
      for (let i = 0; i < nR; i++){ const an = clock * .5 + i * 1.6, d = nR > 1 ? a * .45 : a * .12, x = cx + Math.cos(an) * d, y = cy + Math.sin(an) * d * .8; ctx.beginPath(); ctx.ellipse(x, y, a * (nR > 1 ? .2 : .55), a * (nR > 1 ? .16 : .45), an, 0, 7); ctx.fill(); }
      if (v.pore === 'g'){ const s = (clock * .25) % 1, [x, y] = at(1.25, a + (e - a + 14 * u) * s); ctx.globalAlpha = 1 - s; ctx.beginPath(); ctx.ellipse(x, y, 3 * u, 2.4 * u, 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1; }
      if (lk === 'endo') hi(a, e); else if (lk === 'bl'){ ring(bl); ctx.strokeStyle = '#f08a24'; ctx.lineWidth = 3 * u; ctx.setLineDash(v.bl ? [] : [7 * u, 6 * u]); ctx.stroke(); ctx.setLineDash([]); }
      else if (lk === 'peri' && v.peri){ const [x, y] = at(4.4, e + .035 * R); ctx.strokeStyle = '#f08a24'; ctx.lineWidth = 2.4 * u; ctx.beginPath(); ctx.arc(x, y, 13 * u, 0, 7); ctx.stroke(); }
      else if (lk === 'pore' && v.pore){ ctx.strokeStyle = '#f08a24'; ctx.lineWidth = 1.8 * u; for (const an of PO){ const [x, y] = at(an, (a + e) / 2); ctx.beginPath(); ctx.arc(x, y, 4.5 * u, 0, 7); ctx.stroke(); } }
      else if (lk === 'mac' && v.mac) for (const an of [.9, 3.6]){ const [x, y] = at(an, bl + .1 * R); ctx.strokeStyle = '#f08a24'; ctx.lineWidth = 2.4 * u; ctx.beginPath(); ctx.arc(x, y, 10 * u, 0, 7); ctx.stroke(); }
    }
    // the side panel: one row per layer, tap to pick
    ctx.textBaseline = 'middle'; ctx.textAlign = 'left';
    ctx.font = f(7.6, 700); ctx.fillStyle = '#3d2a6e'; ctx.fillText(v.name, sx, H * .05);
    rows().forEach((k, i) => {
      const y = G.sy + i * G.rh, on = k === lk, desc = v.nd && v.nd.includes(k) ? 'not described' : ROWS[k][1](v), none = desc === 'absent' || desc === '—' || desc === 'none' || desc === 'not described';
      ctx.fillStyle = on ? '#fff3dd' : '#fff'; ctx.strokeStyle = on ? '#f08a24' : '#e3dccd'; ctx.lineWidth = (on ? 2 : 1) * u;
      ctx.beginPath(); ctx.roundRect ? ctx.roundRect(sx, y + 2 * u, W - sx - 4 * u, G.rh - 4 * u, 5 * u) : ctx.rect(sx, y + 2 * u, W - sx - 4 * u, G.rh - 4 * u); ctx.fill(); ctx.stroke();
      ctx.font = f(6.6, 700); ctx.fillStyle = on ? '#a14a00' : '#5b6375'; ctx.fillText(ROWS[k][0], sx + 5 * u, y + G.rh * .36);
      ctx.font = f(6.2, 600); ctx.fillStyle = none ? '#a7adbb' : '#8a55e0'; ctx.fillText(desc, sx + 5 * u, y + G.rh * .7);
    });
    ctx.font = f(5.8, 600); ctx.fillStyle = '#a7adbb'; ctx.textAlign = 'left'; ctx.textBaseline = 'bottom'; ctx.fillText('schematic · not to scale · tap a layer', 5 * u, H - 3 * u);
  };
};

/* Trypanosoma cruzi: one loop in man, one in the winged bug.
   JSON: [[title, short label, html, icon, host ('h' | 'b'), tag ('inf' | 'dx' | '')]] */
IX.cvs_misc_cruzi = root => {
  const cv = $('canvas', root), S = JSON.parse($('script', root).textContent), msg = $('[data-k=msg]', root), cnt = $('[data-k=n]', root), n = S.length;
  let at = 0, pos = 0, clock = 0;
  // station positions (fractions of the canvas): man on the left loop, the bug on the right loop
  const HP = [[.45, .25], [.26, .12], [.08, .45], [.24, .74], [.45, .62]], BP = [[.64, .64], [.91, .42], [.64, .22]];
  const PT = []; { let h = 0, b = 0; S.forEach(s => PT.push(s[4] === 'b' ? BP[Math.min(b++, BP.length - 1)] : HP[Math.min(h++, HP.length - 1)])); }
  const go = i => { at = (i + n) % n; msg.innerHTML = `<b>${S[at][0]}.</b> ${S[at][2]}`; if (cnt) cnt.textContent = (at + 1) + ' / ' + n; };
  $('[data-a=next]', root).onclick = () => go(at + 1); $('[data-a=prev]', root).onclick = () => go(at - 1);
  cv.addEventListener('click', e => { const r = cv.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height; let best = -1, bd = .1; PT.forEach((p, i) => { const d = Math.hypot((x - p[0]) * 1.5, y - p[1]); if (d < bd){ bd = d; best = i; } }); if (best >= 0) go(best); });
  go(0);
  const cr = (p0, p1, p2, p3, t) => { const t2 = t * t, t3 = t2 * t; return .5 * (2 * p1 + (-p0 + p2) * t + (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 + (-p0 + 3 * p1 - 3 * p2 + p3) * t3); };
  const path = (s, W, H) => { const i = Math.floor(s) % n, t = s - Math.floor(s), q = k => PT[(i + k + n) % n]; return [cr(q(-1)[0], q(0)[0], q(1)[0], q(2)[0], t) * W, cr(q(-1)[1], q(0)[1], q(1)[1], q(2)[1], t) * H]; };
  // a trypomastigote: C-shaped body, undulating membrane, free flagellum, kinetoplast at the back
  const tryp = (c, x, y, r, t, col = '#7a3b9a') => {
    c.save(); c.translate(x, y); c.strokeStyle = col; c.lineCap = 'round';
    c.lineWidth = r * .16; c.beginPath(); for (let k = 0; k <= 16; k++){ const a = 3.6 - k / 16 * 3.2, w = Math.sin(k * .9 + t * 6) * r * .03; const px = Math.cos(a) * (r * .42 + w), py = Math.sin(a) * (r * .42 + w); k ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke();
    const ea = .4, ex = Math.cos(ea) * r * .42, ey = Math.sin(ea) * r * .42; c.lineWidth = r * .05; c.beginPath(); c.moveTo(ex, ey); c.quadraticCurveTo(ex + r * .2, ey + r * .1 + Math.sin(t * 8) * r * .06, ex + r * .3, ey + r * .32); c.stroke();
    c.fillStyle = '#3d1a5a'; c.beginPath(); c.arc(Math.cos(2.2) * r * .42, Math.sin(2.2) * r * .42, r * .07, 0, 7); c.fill();
    c.beginPath(); c.arc(Math.cos(3.4) * r * .42, Math.sin(3.4) * r * .42, r * .05, 0, 7); c.fill(); c.restore();
  };
  const amas = (c, x, y, r) => { c.fillStyle = '#efe4ff'; c.strokeStyle = '#7a3b9a'; c.lineWidth = r * .04; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#3d1a5a'; c.beginPath(); c.arc(x - r * .2, y, r * .32, 0, 7); c.fill(); c.fillRect(x + r * .25, y - r * .3, r * .14, r * .6); };
  const ICON = {
    bug(c, x, y, r, t){ c.save(); c.translate(x, y); c.rotate(-.5); c.fillStyle = '#5a3a22'; c.strokeStyle = '#3a2412'; c.lineWidth = r * .05; for (const s of [-1, 1]) for (let j = -1; j <= 1; j++){ c.beginPath(); c.moveTo(s * r * .12, j * r * .16); c.lineTo(s * r * .42, j * r * .22 + r * .08); c.stroke(); } c.beginPath(); c.ellipse(0, r * .05, r * .2, r * .38, 0, 0, 7); c.fill(); c.fillStyle = '#c9a26a'; c.beginPath(); c.ellipse(0, -r * .02, r * .16, r * .26, 0, 0, 7); c.fill(); c.fillStyle = '#5a3a22'; c.beginPath(); c.ellipse(0, -r * .42, r * .07, r * .12, 0, 0, 7); c.fill(); c.restore(); },
    feces(c, x, y, r, t){ ICON.bug(c, x - r * .25, y - r * .15, r * .75, t); c.fillStyle = '#8a5a2a'; c.beginPath(); c.arc(x + r * .32, y + r * .32, r * .22, 0, 7); c.fill(); tryp(c, x + r * .32, y + r * .3, r * .38, t, '#f3d9ff'); },
    entry(c, x, y, r){ c.fillStyle = '#d6a6c8'; c.beginPath(); c.ellipse(x, y - r * .12, r * .5, r * .3, 0, 3.14, 6.28); c.fill(); c.fillStyle = '#fff'; c.strokeStyle = '#8a5a6a'; c.lineWidth = r * .05; c.beginPath(); c.moveTo(x - r * .5, y); c.quadraticCurveTo(x, y - r * .32, x + r * .5, y); c.quadraticCurveTo(x, y + r * .3, x - r * .5, y); c.fill(); c.stroke(); c.fillStyle = '#4a3a2a'; c.beginPath(); c.arc(x, y, r * .13, 0, 7); c.fill(); },
    amas(c, x, y, r){ c.fillStyle = '#f6c9cf'; c.strokeStyle = '#c0566a'; c.lineWidth = r * .05; c.beginPath(); c.ellipse(x, y, r * .62, r * .5, 0, 0, 7); c.fill(); c.stroke(); c.fillStyle = '#9b3a4c'; c.beginPath(); c.ellipse(x - r * .32, y - r * .15, r * .13, r * .1, 0, 0, 7); c.fill(); [[.05, -.18], [.28, -.05], [-.02, .12], [.25, .22], [-.25, .2]].forEach(([dx, dy]) => amas(c, x + dx * r, y + dy * r, r * .1)); },
    burst(c, x, y, r, t){ c.strokeStyle = '#c0566a'; c.lineWidth = r * .05; c.setLineDash([r * .12, r * .1]); c.beginPath(); c.ellipse(x, y, r * .5, r * .42, 0, 0, 7); c.stroke(); c.setLineDash([]); for (let k = 0; k < 3; k++){ const a = k * 2.1 + t * .6, d = r * (.15 + .3 * ((t * .4 + k / 3) % 1)); tryp(c, x + Math.cos(a) * d, y + Math.sin(a) * d, r * .4, t + k); } },
    tryp(c, x, y, r, t){ c.fillStyle = '#e8737f'; for (const [dx, dy] of [[-.32, -.25], [.3, .3], [-.25, .32], [.34, -.22]]){ c.beginPath(); c.ellipse(x + dx * r, y + dy * r, r * .17, r * .13, 0, 0, 7); c.fill(); } tryp(c, x, y, r * .9, t); },
    meal(c, x, y, r, t){ ICON.bug(c, x, y - r * .05, r, t); tryp(c, x + r * .35, y + r * .35, r * .35, t); },
    epi(c, x, y, r, t){ for (const [dy, ph] of [[-.18, 0], [.2, 1.5]]){ c.save(); c.translate(x, y + dy * r); c.strokeStyle = '#7a3b9a'; c.lineWidth = r * .14; c.beginPath(); for (let k = 0; k <= 12; k++){ const px = -r * .4 + k / 12 * r * .7, py = Math.sin(k * .7 + t * 5 + ph) * r * .04; k ? c.lineTo(px, py) : c.moveTo(px, py); } c.stroke(); c.lineWidth = r * .04; c.beginPath(); c.moveTo(r * .3, 0); c.quadraticCurveTo(r * .42, Math.sin(t * 7 + ph) * r * .08, r * .52, 0); c.stroke(); c.fillStyle = '#3d1a5a'; c.beginPath(); c.arc(-r * .08, 0, r * .06, 0, 7); c.fill(); c.beginPath(); c.arc(r * .08, 0, r * .04, 0, 7); c.fill(); c.restore(); } },
    meta(c, x, y, r, t){ c.fillStyle = '#efe2cf'; c.strokeStyle = '#c9b49a'; c.lineWidth = r * .04; c.beginPath(); c.ellipse(x, y, r * .55, r * .4, 0, 0, 7); c.fill(); c.stroke(); tryp(c, x - r * .1, y, r * .55, t); tryp(c, x + r * .2, y + r * .05, r * .45, t + 1); }
  };
  return dt => {
    clock += dt; let d = at - pos; if (d > n / 2) d -= n; if (d < -n / 2) d += n; pos += d * Math.min(1, dt * 3.5); pos = (pos + n) % n;
    const c = fit(cv); if (!c) return; const {ctx, W, H, u, f} = c, R = Math.min(W * .062, H * .08);
    ctx.fillStyle = '#fbf7ef'; ctx.fillRect(0, 0, W, H);
    ctx.fillStyle = '#fdeef0'; ctx.beginPath(); ctx.ellipse(W * .27, H * .45, W * .23, H * .41, 0, 0, 7); ctx.fill();
    ctx.fillStyle = '#f3ead9'; ctx.beginPath(); ctx.ellipse(W * .77, H * .44, W * .19, H * .34, 0, 0, 7); ctx.fill();
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = f(7.4, 700); ctx.fillStyle = '#b5566a'; ctx.fillText('MAN', W * .27, H * .41); ctx.font = f(5.8, 600); ctx.fillText('definitive host', W * .27, H * .48);
    ctx.font = f(7.4, 700); ctx.fillStyle = '#8a6a3a'; ctx.fillText('WINGED BUG', W * .76, H * .4); ctx.font = f(5.8, 600); ctx.fillText('vector', W * .76, H * .47);
    ctx.strokeStyle = '#d9d2c2'; ctx.lineWidth = 2 * u; ctx.setLineDash([5 * u, 5 * u]); ctx.beginPath(); for (let s = 0; s <= n; s += .05){ const [x, y] = path(s, W, H); s ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.setLineDash([]);
    for (let i = 0; i < n; i++){ const [x1, y1] = path(i + .5, W, H), [x2, y2] = path(i + .53, W, H), ta = Math.atan2(y2 - y1, x2 - x1); ctx.fillStyle = '#b9b09c'; ctx.beginPath(); ctx.moveTo(x1 + Math.cos(ta) * 5 * u, y1 + Math.sin(ta) * 5 * u); ctx.lineTo(x1 + Math.cos(ta + 2.5) * 5 * u, y1 + Math.sin(ta + 2.5) * 5 * u); ctx.lineTo(x1 + Math.cos(ta - 2.5) * 5 * u, y1 + Math.sin(ta - 2.5) * 5 * u); ctx.closePath(); ctx.fill(); }
    const [mx, my] = path(pos, W, H); ctx.fillStyle = '#f08a24'; ctx.beginPath(); ctx.arc(mx, my, 4 * u, 0, 7); ctx.fill();
    S.forEach((s, i) => {
      const x = PT[i][0] * W, y = PT[i][1] * H, on = i === at;
      ctx.fillStyle = on ? '#fff3dd' : '#fff'; ctx.strokeStyle = on ? '#f08a24' : s[5] === 'inf' ? '#d64545' : s[5] === 'dx' ? '#1e9e62' : '#c9cfdd'; ctx.lineWidth = (on ? 3 : 1.8) * u; ctx.beginPath(); ctx.arc(x, y, R, 0, 7); ctx.fill(); ctx.stroke();
      (ICON[s[3]] || ICON.tryp)(ctx, x, y, R * .95, clock + i);
      const ly = y + R + 3 * u;
      ctx.font = f(6.2, 700); ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.fillStyle = on ? '#a14a00' : '#5b6375';
      const tw = ctx.measureText ? ctx.measureText(s[1]).width : 0, lx = Math.max(tw / 2 + 3 * u, Math.min(W - tw / 2 - 3 * u, x)); ctx.fillText(s[1], lx, ly);
      if (s[5]){ ctx.font = f(5.4, 700); ctx.fillStyle = s[5] === 'inf' ? '#d64545' : '#1e9e62'; ctx.fillText(s[5] === 'inf' ? 'INFECTIVE STAGE' : 'DIAGNOSTIC STAGE', Math.max(30 * u, Math.min(W - 30 * u, x)), ly + 9 * u); }
    });
  };
};
