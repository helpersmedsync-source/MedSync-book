/* ---------- CVS Pathology L3-L5: bespoke figures ---------- */

/* Atherosclerosis as a reaction to endothelial injury: five steps in a section of arterial wall.
   Chips [data-v="0".."5"] pick the step, [data-a=play] plays them in order; JSON holds one message per step. */
IX.cvs_patb_athero = root => {
  const cv = $('canvas', root), msg = $('[data-k=msg]', root), M = JSON.parse($('script', root).textContent);
  const bs = mine('[data-v]', root), play = $('[data-a=play]', root);
  let tgt = 0, s = 0, auto = false, hold = 0, clock = 0, last = '';
  const set = v => { tgt = v; bs.forEach(b => b.classList.toggle('on', +b.dataset.v === v)); const m = M[v] || ''; if (m !== last){ msg.innerHTML = m; last = m; } };
  bs.forEach(b => b.onclick = () => { auto = false; set(+b.dataset.v); });
  if (play) play.onclick = () => { auto = true; s = 0; hold = 0; set(0); };
  set(+(root.dataset.start || 0));
  const K = (a, b) => Math.max(0, Math.min(1, (s - a) / (b - a)));
  /* fixed layout, in a 360 x 200 design box */
  const mono = [[70, 96], [150, 104], [232, 92]], plat = [[150, 112], [162, 110], [174, 113], [186, 111], [198, 112], [168, 106], [182, 105]];
  const smc = [[60, 168], [110, 172], [160, 166], [210, 171], [262, 167], [310, 172], [84, 182], [186, 184], [236, 182], [286, 184]];
  const ldl = []; for (let i = 0; i < 26; i++) ldl.push([18 + (i * 97) % 330, 22 + (i * 37) % 60, i]);
  return dt => {
    clock += dt;
    if (auto){ if (Math.abs(s - tgt) < .02){ hold += dt; if (hold > 2.6){ hold = 0; if (tgt < 5) set(tgt + 1); else auto = false; } } }
    s += (tgt - s) * Math.min(1, dt * 1.6); if (Math.abs(tgt - s) < .002) s = tgt;
    const c = fit(cv); if (!c) return; const {ctx, W, H, u, f} = c, sy = H / 200;
    const X = x => x * u, Y = y => y * sy;
    const bulge = 26 * K(4, 5) + 6 * K(3, 4), plaque = x => { const d = (x - 175) / 85; return Math.abs(d) < 1 ? bulge * (1 - d * d) : 0; };
    /* lumen */
    ctx.fillStyle = '#fbeeee'; ctx.fillRect(0, 0, W, Y(118));
    /* intima, thickened where the plaque grows */
    ctx.fillStyle = '#f6e8da'; ctx.beginPath(); ctx.moveTo(0, Y(150));
    for (let x = 0; x <= 360; x += 4) ctx.lineTo(X(x), Y(118 - plaque(x)));
    ctx.lineTo(W, Y(150)); ctx.closePath(); ctx.fill();
    /* lipid core */
    if (K(4, 5) > 0){ ctx.globalAlpha = K(4, 5); ctx.fillStyle = '#f2cf6b'; ctx.beginPath(); ctx.ellipse(X(175), Y(132 - bulge * .45), X(48), Y(6 + bulge * .32), 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1; }
    /* internal elastic lamina and media */
    ctx.fillStyle = '#ead7d7'; ctx.fillRect(0, Y(152), W, Y(48));
    ctx.strokeStyle = '#c9b49a'; ctx.lineWidth = 1.6 * u; ctx.setLineDash([5 * u, 3 * u]); ctx.beginPath(); ctx.moveTo(0, Y(151)); ctx.lineTo(W, Y(151)); ctx.stroke(); ctx.setLineDash([]);
    /* endothelium: lost over the middle in step 2 */
    const lost = K(1.3, 1.8);
    for (let x = 4; x < 360; x += 16){
      const mid = Math.abs(x + 6 - 175) < 34; if (mid && lost > .5) continue;
      const hurt = Math.abs(x + 6 - 175) < 110 ? K(0, .5) : 0;
      ctx.fillStyle = hurt > .5 ? '#e7a3a3' : '#d9b8a0'; ctx.beginPath(); ctx.ellipse(X(x + 6), Y(118 - plaque(x + 6)), X(6.5), Y(2.6), 0, 0, 7); ctx.fill();
    }
    /* LDL in plasma, drifting; oxidised (orange) once it is in the wall */
    for (const [x0, y0, i] of ldl){
      const x = (x0 + clock * 14) % 360, inWall = i < 10 && K(.6, 1.2) > 0;
      let xx = x, yy = Y(y0);
      if (inWall){ const p = Math.min(1, K(.6, 1.2) + K(4, 5)); xx = 120 + (i * 13) % 110; yy = lerp(Y(y0), Y(128 + (i % 3) * 5 - bulge * .4), p); }
      ctx.fillStyle = inWall && s > 1.1 ? '#e8892a' : '#e0b84a'; ctx.beginPath(); ctx.arc(inWall ? X(xx) : X(x), yy, 2.4 * u, 0, 7); ctx.fill();
    }
    /* smooth muscle cells: those that migrate rise into the intima (step 3) and multiply (step 4) */
    smc.forEach(([x, y], i) => {
      const go = i < 4 ? K(2, 3) : 0, ty = 136 - (i % 2) * 6 - bulge * .3;
      const yy = lerp(y, ty, ease(go)), xx = lerp(x, 125 + i * 17, ease(go));
      const lipid = go > .9 ? K(4, 5) : 0;
      ctx.fillStyle = lipid > .5 ? '#d9a96b' : '#b97b7b'; ctx.beginPath(); ctx.ellipse(X(xx), Y(yy), X(11), Y(2.4), 0, 0, 7); ctx.fill();
    });
    for (let i = 0; i < 4; i++){ const a = K(3, 4); if (!a) break; ctx.globalAlpha = a; ctx.fillStyle = '#b97b7b'; ctx.beginPath(); ctx.ellipse(X(140 + i * 18), Y(143 - bulge * .2), X(10), Y(2.2), 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1; }
    /* monocytes: adhere, enter the intima and become macrophages, then foam cells */
    mono.forEach(([x, y], i) => {
      const p = K(.2 + i * .1, .9 + i * .03), x2 = 150 + i * 22, y2 = 128 - bulge * .55;
      const xx = lerp(x, x2, ease(p)), yy = lerp(Y(60 + i * 8), Y(y2), ease(p)), r = (5 + 2.5 * K(.8, 1)) * u, foam = K(4, 5);
      ctx.fillStyle = p > .8 ? '#9b6fc6' : '#7d5bb0'; ctx.beginPath(); ctx.arc(X(xx), yy, r, 0, 7); ctx.fill();
      if (foam){ ctx.fillStyle = 'rgba(255,248,220,.9)'; for (let k = 0; k < 5; k++){ ctx.beginPath(); ctx.arc(X(xx) + Math.cos(k * 1.3) * r * .5, yy + Math.sin(k * 1.3) * r * .5, r * .28 * foam, 0, 7); ctx.fill(); } }
      if (s > 1 && s < 2.6){ const a = K(1, 1.3) * (1 - K(2.2, 2.6)); ctx.strokeStyle = `rgba(232,137,42,${a})`; ctx.lineWidth = 1.2 * u; for (let k = 0; k < 6; k++){ const an = k + clock * 2; ctx.beginPath(); ctx.moveTo(X(xx) + Math.cos(an) * r * 1.3, yy + Math.sin(an) * r * 1.3); ctx.lineTo(X(xx) + Math.cos(an) * r * 1.9, yy + Math.sin(an) * r * 1.9); ctx.stroke(); } }
    });
    /* platelets on the bared surface: microthrombi */
    const pl = K(1.5, 2);
    if (pl) plat.forEach(([x, y], i) => { ctx.globalAlpha = pl; ctx.fillStyle = '#c0392b'; ctx.beginPath(); ctx.ellipse(X(x), Y(y - plaque(x)), X(3.6), Y(2), i, 0, 7); ctx.fill(); ctx.globalAlpha = 1; });
    /* mitogenic signal from platelets to the media */
    const mg = K(2, 2.4) * (1 - K(3, 3.4));
    if (mg){ ctx.strokeStyle = `rgba(192,57,43,${mg})`; ctx.lineWidth = 1.4 * u; ctx.setLineDash([3 * u, 3 * u]); for (const x of [150, 175, 200]){ ctx.beginPath(); ctx.moveTo(X(x), Y(116)); ctx.lineTo(X(x - 30 + (x - 150)), Y(160)); ctx.stroke(); } ctx.setLineDash([]); }
    /* cytokines */
    const cy = K(3, 3.4) * (1 - K(4.2, 4.6));
    if (cy){ ctx.globalAlpha = cy; ctx.font = f(7.5, 700); ctx.fillStyle = '#8a55e0'; ctx.textAlign = 'center';
      ['PDGF', 'TNF', 'FGF', 'IL-1'].forEach((t, i) => ctx.fillText(t, X(120 + i * 38), Y(108 - 10 * Math.sin(clock * 1.5 + i)))); ctx.globalAlpha = 1; }
    /* labels */
    ctx.font = f(7.5, 700); ctx.textAlign = 'left'; ctx.fillStyle = '#8c92a2';
    ctx.fillText('LUMEN', X(6), Y(12)); ctx.fillText('INTIMA', X(6), Y(146)); ctx.fillText('MEDIA', X(6), Y(196));
    ctx.textAlign = 'right'; ctx.fillStyle = '#0b1f45'; ctx.fillText('step ' + Math.round(tgt) + ' / 5', X(354), Y(12));
  };
};

/* Coronary supply against myocardial demand: a stenosis slider, rest or exertion, and a thrombus that starts the ischaemia clock.
   Seg [data-v=rest|ex|occ]; range [data-k=st]; JSON holds the messages. */
IX.cvs_patb_ischemia = root => {
  const cv = $('canvas', root), msg = $('[data-k=msg]', root), sl = $('[data-k=st]', root), out = $('[data-k=sv]', root), M = JSON.parse($('script', root).textContent);
  const bs = mine('[data-v]', root);
  let mode = root.dataset.start || 'rest', mins = 0, last = '', clock = 0;
  const set = v => { mode = v; mins = 0; bs.forEach(b => b.classList.toggle('on', b.dataset.v === v)); };
  bs.forEach(b => b.onclick = () => set(b.dataset.v)); set(mode);
  const cells = 9, enz = []; for (let i = 0; i < 18; i++) enz.push([Math.random(), Math.random(), ['CK', 'LDH', 'cTnI'][i % 3]]);
  return dt => {
    clock += dt; if (mode === 'occ' && mins < 60) mins = Math.min(60, mins + dt * 4);
    const st = +sl.value; if (out) out.textContent = mode === 'occ' ? '100%' : st + '%';
    const demand = mode === 'ex' ? .9 : .35, cap = mode === 'occ' ? 0 : st <= 70 ? 1 : lerp(.85, .4, (st - 70) / 25), isch = mode === 'occ' || (mode === 'ex' && st > 70);
    let key = mode === 'occ' ? (mins < 20 ? 'occ1' : mins < 40 ? 'occ2' : 'occ3') : mode === 'ex' ? (isch ? 'exHi' : 'exLo') : 'rest';
    const m = M[key] || ''; if (m !== last){ msg.innerHTML = m; last = m; }
    const c = fit(cv); if (!c) return; const {ctx, W, H, u, f} = c, sy = H / 200, X = x => x * u, Y = y => y * sy;
    /* coronary artery in cross-section */
    const cx = X(62), cyy = Y(78), R = 44 * u, r0 = 30 * u;
    ctx.fillStyle = '#ead7d7'; ctx.beginPath(); ctx.arc(cx, cyy, R, 0, 7); ctx.fill();
    ctx.fillStyle = '#fbeeee'; ctx.beginPath(); ctx.arc(cx, cyy, r0, 0, 7); ctx.fill();
    const occl = mode === 'occ' ? .95 : st / 100, pr = r0 * Math.sqrt(1 - occl * .98);
    /* plaque fills the lumen from one side, leaving an eccentric channel */
    ctx.save(); ctx.beginPath(); ctx.arc(cx, cyy, r0, 0, 7); ctx.clip();
    ctx.fillStyle = '#f2d88a'; ctx.beginPath(); ctx.arc(cx, cyy, r0, 0, 7); ctx.fill();
    ctx.fillStyle = mode === 'occ' ? '#c0392b' : '#fbeeee'; ctx.beginPath(); ctx.arc(cx, cyy - (r0 - pr), pr, 0, 7); ctx.fill();
    if (mode !== 'occ' && st > 3){ ctx.fillStyle = '#c0392b'; for (let i = 0; i < 4; i++){ const a = clock * (1.2 + .8 * (1 - occl)) + i * 1.6; ctx.beginPath(); ctx.arc(cx + Math.cos(a) * pr * .5, cyy - (r0 - pr) + Math.sin(a) * pr * .5, 2 * u, 0, 7); ctx.fill(); } }
    ctx.restore();
    ctx.font = f(7.5, 700); ctx.textAlign = 'center'; ctx.fillStyle = '#5b6375';
    ctx.fillText(mode === 'occ' ? 'thrombus on the plaque' : st >= 70 ? 'critical stenosis' : 'lumen ' + (100 - st) + '% open', cx, Y(140));
    /* supply against demand bars */
    const bx = X(130), bw = X(90), by = Y(24), bh = Y(12);
    const bar = (y, v, col, lab) => { ctx.fillStyle = '#eef0f5'; ctx.fillRect(bx, y, bw, bh); ctx.fillStyle = col; ctx.fillRect(bx, y, bw * v, bh); ctx.fillStyle = '#5b6375'; ctx.textAlign = 'left'; ctx.fillText(lab, bx, y - 3 * sy); };
    bar(by, cap, isch ? '#e8892a' : '#1e9e62', 'Coronary supply'); bar(by + Y(30), demand, '#2e86de', 'O\u2082 demand (' + (mode === 'ex' ? 'exertion' : 'rest') + ')');
    /* ischaemia clock */
    if (mode === 'occ'){
      const tx = X(240), tw = X(110), ty = Y(32);
      ctx.fillStyle = '#eef0f5'; ctx.fillRect(tx, ty, tw, Y(8)); ctx.fillStyle = 'rgba(232,137,42,.35)'; ctx.fillRect(tx + tw / 3, ty, tw / 3, Y(8));
      ctx.fillStyle = '#c0392b'; ctx.fillRect(tx, ty, tw * mins / 60, Y(8));
      ctx.fillStyle = '#5b6375'; ctx.textAlign = 'left'; ctx.fillText('Minutes of ischaemia: ' + Math.floor(mins), tx, ty - 4 * sy);
      ctx.textAlign = 'center'; ctx.font = f(6.5, 600); ctx.fillText('0', tx, ty + Y(17)); ctx.fillText('20', tx + tw / 3, ty + Y(17)); ctx.fillText('40', tx + tw * 2 / 3, ty + Y(17)); ctx.fillText('60', tx + tw, ty + Y(17));
      const atp = Math.max(.08, 1 - mins / 30), lac = Math.min(1, mins / 25);
      ctx.font = f(7.5, 700); ctx.textAlign = 'left';
      ctx.fillStyle = '#5b6375'; ctx.fillText('ATP', tx, Y(76)); ctx.fillText('Lactic acid', tx, Y(96));
      ctx.fillStyle = '#eef0f5'; ctx.fillRect(tx + X(46), Y(70), X(64), Y(8)); ctx.fillRect(tx + X(46), Y(90), X(64), Y(8));
      ctx.fillStyle = '#1e9e62'; ctx.fillRect(tx + X(46), Y(70), X(64) * atp, Y(8)); ctx.fillStyle = '#e8892a'; ctx.fillRect(tx + X(46), Y(90), X(64) * lac, Y(8));
    }
    /* the myocardium: a row of myocytes over a strip of blood */
    const nec = mode === 'occ' ? Math.max(0, Math.min(1, (mins - 20) / 20)) : 0, hurt = mode === 'occ' ? Math.min(1, mins / 20) : mode === 'ex' && isch ? .5 + .2 * Math.sin(clock * 4) : 0;
    const my = Y(158), cw = (W - X(150)) / cells;
    ctx.fillStyle = '#fbeeee'; ctx.fillRect(X(130), Y(186), W - X(130), Y(14));
    ctx.fillStyle = '#8c92a2'; ctx.font = f(6.5, 700); ctx.textAlign = 'left'; ctx.fillText('MYOCARDIUM', X(130), Y(146)); ctx.fillText('BLOOD', X(132), Y(197));
    for (let i = 0; i < cells; i++){
      const x = X(140) + i * cw, col = nec > 0 ? `rgb(${Math.round(lerp(214, 236, nec))},${Math.round(lerp(120, 214, nec))},${Math.round(lerp(130, 200, nec))})` : hurt > .3 ? '#e6a0a8' : '#d67a86';
      ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(x, my - Y(9), cw - X(4), Y(18), 3 * u) : ctx.rect(x, my - Y(9), cw - X(4), Y(18)); ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.45)'; ctx.lineWidth = .8 * u; for (let k = 1; k < 4; k++){ ctx.beginPath(); ctx.moveTo(x + k * (cw - X(4)) / 4, my - Y(8)); ctx.lineTo(x + k * (cw - X(4)) / 4, my + Y(8)); ctx.stroke(); }
      if (nec < .7){ ctx.globalAlpha = 1 - nec / .7; ctx.fillStyle = '#5a3b78'; ctx.beginPath(); ctx.ellipse(x + (cw - X(4)) / 2, my, X(3), Y(2.2), 0, 0, 7); ctx.fill(); ctx.globalAlpha = 1; }
    }
    if (nec > .5){ ctx.font = f(6.5, 700); ctx.textAlign = 'center';
      enz.forEach(([a, b, t]) => { const p = (b + clock * .25) % 1, x = X(140) + a * (W - X(160)), y = lerp(my + Y(10), Y(196), p); ctx.globalAlpha = (nec - .5) * 2 * (1 - p * .5); ctx.fillStyle = '#c0392b'; ctx.fillText(t, x, y); });
      ctx.globalAlpha = 1; }
  };
};
