/* ---------- figures added for Pharmacology and Anatomy ---------- */

/* tap a chip or a part of a drawing: [data-v] selects, [data-on~=v] lights up, [data-for=v] shows */
IX.hl = root => {
  const bs = mine('[data-v]', root), ps = mine('[data-for]', root), hs = mine('[data-on]', root);
  const sel = v => { bs.forEach(b => b.classList.toggle('on', b.dataset.v === v)); ps.forEach(p => { p.style.display = p.dataset.for === v ? '' : 'none'; }); hs.forEach(h => h.classList.toggle('lit', h.dataset.on.split(' ').includes(v))); };
  bs.forEach(b => b.addEventListener('click', () => sel(b.dataset.v))); hs.forEach(h => h.addEventListener('click', () => sel(h.dataset.on.split(' ')[0]))); sel(root.dataset.start || bs[0].dataset.v);
};

/* sort each item into the right group */
IX.sort = root => {
  const D = JSON.parse($('script', root).textContent), card = $('[data-k=card]', root), fb = $('[data-k=fb]', root), n = $('[data-k=n]', root), bs = $$('[data-b]', root);
  let i = 0, ok = 0, lock = false;
  const cls = bs.map(b => b.className), show = () => { lock = false; bs.forEach((b, j) => b.className = cls[j]); if (i >= D.length){ card.textContent = ok + ' / ' + D.length; fb.innerHTML = 'Done. Tap any group to sort them again.'; n.textContent = ''; return; } card.textContent = D[i][0]; fb.innerHTML = 'Which group?'; n.textContent = (i + 1) + ' / ' + D.length; };
  bs.forEach(b => b.onclick = () => {
    if (i >= D.length){ i = 0; ok = 0; return show(); } if (lock) return; lock = true;
    const right = +b.dataset.b === D[i][1]; if (right) ok++; b.classList.add(right ? 'lit3' : 'no'); bs[D[i][1]].classList.add('lit3');
    fb.innerHTML = (right ? '<b>Right.</b> ' : '<b>Not this one.</b> ') + D[i][2]; i++; setTimeout(show, right ? 1100 : 2400);
  });
  show();
};

/* tap the right place on a drawing */
IX.find = root => {
  const D = JSON.parse($('script', root).textContent), q = $('[data-k=q]', root), fb = $('[data-k=fb]', root), zs = $$('[data-z]', root); let i = 0;
  const ask = () => { zs.forEach(z => z.classList.remove('lit', 'bad')); q.innerHTML = D[i][0]; fb.innerHTML = 'Tap the drawing.'; };
  zs.forEach(z => z.addEventListener('click', () => {
    const good = D[i][1].split(' ').includes(z.dataset.z); zs.forEach(x => x.classList.remove('bad'));
    if (!good){ z.classList.add('bad'); fb.innerHTML = '<b>Not there.</b> Try again.'; return; }
    zs.forEach(x => x.classList.toggle('lit', D[i][1].split(' ').includes(x.dataset.z))); fb.innerHTML = '<b>Yes.</b> ' + D[i][2] + ' <button class="btn" data-a="nx">Next</button>';
    $('[data-a=nx]', fb).onclick = () => { i = (i + 1) % D.length; ask(); };
  }));
  ask();
};

/* a bronchiole in cross-section: smooth muscle, inflamed wall, mucus, mast cells */
IX.airway = root => {
  const cv = $('canvas', root), msg = $('[data-k=msg]', root), drugs = JSON.parse($('script', root).textContent);
  let state = 'asthma', drug = '', clock = 0; const cur = {m: 1, i: 1, u: 1, a: 1}, dots = [];
  for (let k = 0; k < 40; k++) dots.push({an: Math.random() * 7, r: Math.random(), s: .4 + Math.random()});
  const pick = (grp, v) => $$(`[data-g=${grp}]`, root).forEach(b => b.classList.toggle('on', b.dataset.v === v));
  $$('[data-g=st]', root).forEach(b => b.onclick = () => { state = b.dataset.v; drug = ''; pick('st', state); pick('dr', ''); say(); });
  $$('[data-g=dr]', root).forEach(b => b.onclick = () => { drug = drug === b.dataset.v ? '' : b.dataset.v; if (state === 'normal'){ state = 'asthma'; pick('st', state); } pick('dr', drug); say(); });
  const base = () => state === 'normal' ? {m: 0, i: 0, u: 0, a: 0} : state === 'ear' ? {m: 1, i: .35, u: .3, a: 1} : state === 'lar' ? {m: .7, i: 1, u: 1, a: .6} : {m: 1, i: 1, u: 1, a: 1};
  const SAY = {normal: '<b>Normal airway.</b> Relaxed smooth muscle, thin wall, open lumen.', asthma: '<b>Asthma.</b> An inflammatory disease with bronchial hyperreactivity, bronchospasm, increased mucus secretion, edema and cellular infiltration. Pick a drug to see what it acts on.',
    ear: '<b>Early asthmatic response</b> (30 to 60 minutes): bronchospasm from the actions of released histamine and leukotrienes.', lar: '<b>Late asthmatic response:</b> eosinophils and lymphocytes infiltrate the airways → bronchoconstriction and inflammation with mucous plugging.'};
  function say(){ msg.innerHTML = drug ? drugs[drug][5] : SAY[state]; }
  say();
  return dt => {
    clock += dt; const b = base(), d = drug ? drugs[drug] : null, T = d ? {m: b.m * d[0], i: b.i * d[1], u: b.u * d[2], a: b.a * d[3]} : b;
    for (const k in cur) cur[k] += (T[k] - cur[k]) * Math.min(1, dt * 2.2);
    const c = fit(cv); if (!c) return; const {ctx, W, H, u, f} = c, cx = W / 2, cy = H / 2, R = Math.min(W, H) * .44;
    const rm = R * (1 - .2 * cur.m), wall = R * (.1 + .17 * cur.i), rl = rm - R * .09 - wall, lum = Math.max(R * .08, rl - R * .06);
    ctx.fillStyle = `rgb(${200 + 30 * cur.m | 0},${92 - 20 * cur.m | 0},${88 - 20 * cur.m | 0})`; ctx.beginPath(); ctx.arc(cx, cy, rm, 0, 7); ctx.fill();          // smooth muscle ring
    ctx.strokeStyle = 'rgba(120,30,30,.35)'; ctx.lineWidth = 1.2 * u; for (let k = 0; k < 28; k++){ const an = k / 28 * 6.283; ctx.beginPath(); ctx.arc(cx, cy, rm - R * .045, an, an + .14); ctx.stroke(); }
    ctx.fillStyle = `rgb(255,${214 - 60 * cur.i | 0},${200 - 70 * cur.i | 0})`; ctx.beginPath(); ctx.arc(cx, cy, rm - R * .09, 0, 7); ctx.fill();                        // wall (edema, cells)
    for (const p of dots){ if (p.r > cur.i) continue; const rr = rl + (rm - R * .09 - rl) * (.2 + .6 * p.s % 1); ctx.fillStyle = 'rgba(150,60,170,.75)'; ctx.beginPath(); ctx.arc(cx + Math.cos(p.an) * rr, cy + Math.sin(p.an) * rr, 2.2 * u, 0, 7); ctx.fill(); }
    ctx.fillStyle = '#f6d98a'; ctx.beginPath(); for (let k = 0; k <= 60; k++){ const an = k / 60 * 6.283, r = rl - R * .01 + Math.sin(an * 9 + 1) * R * .012; k ? ctx.lineTo(cx + Math.cos(an) * r, cy + Math.sin(an) * r) : ctx.moveTo(cx + Math.cos(an) * r, cy + Math.sin(an) * r); } ctx.fill();   // epithelium
    const open = lum * (1 - .55 * cur.u * .6);
    ctx.fillStyle = 'rgba(190,200,120,.9)'; ctx.beginPath(); ctx.arc(cx, cy, lum, 0, 7); ctx.fill();                                                                 // mucus
    ctx.fillStyle = '#eef6ff'; ctx.beginPath(); ctx.arc(cx, cy, Math.max(R * .04, lum * (1 - .45 * cur.u)), 0, 7); ctx.fill();                                           // open lumen
    const mx = [[-1, -1], [1, -1], [1, 1], [-1, 1]];
    mx.forEach((q, k) => { const x = cx + q[0] * R * .93, y = cy + q[1] * R * .8; ctx.fillStyle = '#7a4fd0'; ctx.beginPath(); ctx.arc(x, y, 7 * u, 0, 7); ctx.fill();
      for (let j = 0; j < 5; j++){ const t = (clock * .5 + j / 5 + k * .13) % 1; if (t > cur.a) continue; ctx.fillStyle = `rgba(214,69,69,${1 - t})`; ctx.beginPath(); ctx.arc(x + (cx - x) * t * .5 + Math.sin(j * 9) * 5 * u, y + (cy - y) * t * .5 + Math.cos(j * 7) * 5 * u, 1.8 * u, 0, 7); ctx.fill(); } });
    ctx.font = f(7); ctx.fillStyle = '#5b6375'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('mast cell', cx - R * .93, cy - R * .8 - 12 * u); ctx.fillText('smooth muscle', cx, cy - rm + R * .045); ctx.fillText('lumen', cx, cy + open * 0 );
    const pct = 100 * Math.pow(Math.max(R * .04, lum * (1 - .45 * cur.u)) / (R * .6), 2), w = pct < 16 ? 'very narrow' : pct < 40 ? 'narrowed' : pct < 90 ? 'wider' : 'open'; const o = $('[data-k=open]', root); if (o.textContent !== w) o.textContent = w;
  };
};

/* lower borders of lung and pleura at three lines; a deep breath moves the lung into the recess */
IX.borders = root => {
  const cv = $('canvas', root), sl = $('input', root), msg = $('[data-k=msg]', root);
  const cols = [['Midclavicular line', 6, 8, 'rib'], ['Midaxillary line', 8, 10, 'rib'], ['Beside the vertebral column', 10, 12, 'T spine']];
  return () => {
    const c = fit(cv); if (!c) return; const {ctx, W, H, u, f} = c, k = sl.value / 100, top = 26 * u, bot = H - 10 * u, Y = lv => top + (lv - 4) / 9 * (bot - top);
    cols.forEach((col, j) => {
      const x0 = W * (j / 3) + 8 * u, w = W / 3 - 16 * u, lung = col[1] + (col[2] - col[1]) * k * .92;
      ctx.fillStyle = '#5b6375'; ctx.font = f(7.5, 700); ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(col[0], x0 + w / 2, 10 * u);
      for (let lv = 4; lv <= 13; lv++){ ctx.fillStyle = '#e9e4d6'; ctx.fillRect(x0, Y(lv) - 3 * u, w, 6 * u); ctx.fillStyle = '#8c92a2'; ctx.font = f(6.5); ctx.textAlign = 'left'; ctx.fillText((col[3] === 'rib' ? 'rib ' : 'T') + lv, x0 + 3 * u, Y(lv)); }
      ctx.fillStyle = 'rgba(255,141,156,.55)'; ctx.fillRect(x0 + w * .34, top - 6 * u, w * .6, Y(lung) - top + 6 * u);                 // lung
      ctx.fillStyle = 'rgba(46,134,222,.16)'; ctx.fillRect(x0 + w * .34, Y(lung), w * .6, Y(col[2]) - Y(lung));                            // recess
      ctx.strokeStyle = '#d64545'; ctx.lineWidth = 2.4 * u; ctx.beginPath(); ctx.moveTo(x0 + w * .3, Y(lung)); ctx.lineTo(x0 + w, Y(lung)); ctx.stroke();
      ctx.strokeStyle = '#2e86de'; ctx.beginPath(); ctx.moveTo(x0 + w * .3, Y(col[2])); ctx.lineTo(x0 + w, Y(col[2])); ctx.stroke();
      ctx.font = f(6.8, 700); ctx.textAlign = 'right'; ctx.fillStyle = '#d64545'; if (k < .75) ctx.fillText('lung', x0 + w - 2 * u, Y(lung) - 6 * u); ctx.fillStyle = '#2e86de'; ctx.fillText('pleura', x0 + w - 2 * u, Y(col[2]) + 7 * u);
    });
    const m = k < .1 ? '<b>Quiet breathing.</b> Lung: 6th rib, 8th rib, T10. Pleura: 8th rib, 10th rib, T12. The blue gap is the <b>costodiaphragmatic recess</b>: costal and diaphragmatic pleura in contact, no lung.' : k < .8 ? '<b>Breathing in.</b> The lower border of the lung moves down into the recess.' : '<b>Deep inspiration.</b> The recess is a potential space: lung tissue occupies it only during deep inspiration.';
    if (msg.dataset.m !== m){ msg.innerHTML = m; msg.dataset.m = m; }
  };
};
