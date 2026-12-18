/* ---------- CVS anatomy: bespoke live figures ---------- */

/* the heart tube: two tubes fuse, five dilatations appear, the tube loops into an S */
IX.cvs_ana_loop = root => {
  const cv = $('[data-k=cv]', root), sl = $('[data-k=t]', root), pv = $('[data-k=pv]', root), msg = $('[data-k=msg]', root), D = JSON.parse($('script', root).textContent);
  const SEG = [['Truncus arteriosus', '#d64545', 8], ['Bulbus cordis', '#e0a422', 13], ['Primitive ventricle', '#2e86de', 17], ['Primitive atrium', '#8a55e0', 14], ['Sinus venosus', '#1e9e62', 11]];
  // 11 key points (2 per segment + end) in fractions of W and H: straight tube, then the S-shaped loop
  const ST = Array.from({length: 11}, (_, i) => [.5, .08 + i * .084]);
  const LP = [[.5, .05], [.5, .15], [.47, .26], [.37, .38], [.36, .54], [.42, .72], [.56, .74], [.64, .52], [.6, .32], [.6, .2], [.64, .1]];
  const LBL = [[1, -.02], [-1, 0], [-1, .07], [1, -.05], [1, 0]];
  let cur = 0, last = '';
  const cr = (p0, p1, p2, p3, t) => { const t2 = t * t, t3 = t2 * t; return [0, 1].map(k => .5 * (2 * p1[k] + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3)); };
  const spline = P => { const out = []; for (let i = 0; i < P.length - 1; i++){ const p0 = P[Math.max(0, i - 1)], p3 = P[Math.min(P.length - 1, i + 2)]; for (let s = 0; s < 8; s++) out.push(cr(p0, P[i], P[i + 1], p3, s / 8)); } out.push(P[P.length - 1]); return out; };
  return dt => {
    const T = +sl.value / 100; cur += (T - cur) * Math.min(1, dt * 6);
    const c = fit(cv); if (!c) return; const {ctx, W, H, u, f} = c, t = cur;
    const fuse = Math.min(1, t / .25), dil = Math.max(0, Math.min(1, (t - .25) / .15)), loop = ease((t - .45) / .4), late = Math.max(0, Math.min(1, (t - .85) / .12));
    const st = D.stages.reduce((a, s) => T * 100 >= s[0] ? s : a, D.stages[0]);
    if (pv.textContent !== st[1]) pv.textContent = st[1];
    if (st[2] !== last){ msg.innerHTML = st[2]; last = st[2]; }
    ctx.textBaseline = 'middle';
    // pericardial cavity outline
    ctx.strokeStyle = '#e3d6c4'; ctx.lineWidth = 1.2 * u; ctx.setLineDash([4 * u, 4 * u]); ctx.beginPath(); ctx.ellipse(W * .5, H * .5, W * .3, H * .47, 0, 0, 7); ctx.stroke(); ctx.setLineDash([]);
    ctx.font = f(6.5); ctx.fillStyle = '#b0a590'; ctx.textAlign = 'left'; ctx.fillText('pericardial cavity', W * .78, H * .1);
    ctx.fillStyle = '#8c92a2'; ctx.textAlign = 'center'; ctx.fillText('cranial', W * .5, 5 * u); ctx.fillText('caudal', W * .5, H - 5 * u);
    if (t < .25){
      // two endothelial tubes fusing from cranial to caudal
      const front = fuse * .85 - .05;
      for (const side of [-1, 1]){
        ctx.strokeStyle = '#c9b49a'; ctx.lineWidth = 5 * u; ctx.beginPath();
        for (let i = 0; i <= 40; i++){ const s = i / 40, sep = W * .09 * Math.max(0, Math.min(1, (s - front) / .15)), x = W * .5 + side * sep, y = H * (.08 + s * .84); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
        ctx.stroke();
      }
      ctx.font = f(7.5, 700); ctx.fillStyle = '#5b6375'; ctx.textAlign = 'left'; ctx.fillText(fuse < .05 ? 'two endothelial heart tubes' : 'fusing, cranial end first', W * .64, H * .5);
      return;
    }
    const P = ST.map((p, i) => [W * lerp(p[0], LP[i][0], loop), H * lerp(p[1], LP[i][1], loop)]);
    const S = spline(P), per = 16, order = [4, 3, 2, 1, 0];
    // auricles: the atrium bulges forwards on either side of the truncus
    if (late > 0){ ctx.globalAlpha = late; ctx.fillStyle = '#b79be8'; for (const sx of [-1, 1]){ ctx.beginPath(); ctx.ellipse(P[1][0] + sx * 15 * u, P[1][1] + 14 * u, 9 * u, 6 * u, 0, 0, 7); ctx.fill(); } ctx.globalAlpha = 1; }
    for (const k of order){
      const [name, col, w] = SEG[k], a = k * per, b = Math.min(S.length - 1, (k + 1) * per), lw = (4 + dil * (w - 4)) * u;
      ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); for (let i = a; i <= b; i++) i === a ? ctx.moveTo(S[i][0], S[i][1]) : ctx.lineTo(S[i][0], S[i][1]); ctx.stroke();
      if (dil > .3){
        const m = S[Math.round((a + b) / 2)], o = LBL[k];
        ctx.globalAlpha = Math.min(1, (dil - .3) / .4); ctx.font = f(7, 700); ctx.fillStyle = '#3b4252'; ctx.textAlign = o[0] > 0 ? 'left' : 'right';
        ctx.fillText(name, m[0] + o[0] * (lw / 2 + 6 * u), m[1] + o[1] * H); ctx.globalAlpha = 1;
      }
    }
    // the caudal ends stay unfused: right and left horns of the sinus venosus
    const e = S[S.length - 1], e2 = S[S.length - 4], dx = e[0] - e2[0], dy = e[1] - e2[1], L = Math.hypot(dx, dy) || 1;
    ctx.strokeStyle = '#1e9e62'; ctx.lineWidth = 5 * u;
    for (const sx of [-1, 1]){ ctx.beginPath(); ctx.moveTo(e[0], e[1]); ctx.lineTo(e[0] + dx / L * 10 * u - dy / L * sx * 12 * u, e[1] + dy / L * 10 * u + dx / L * sx * 12 * u); ctx.stroke(); }
    // bulboventricular sulcus, which disappears late
    const q = S[2 * per]; if (loop > .5 && late < 1){ ctx.globalAlpha = 1 - late; ctx.strokeStyle = '#fff'; ctx.lineWidth = 2 * u; ctx.beginPath(); ctx.arc(q[0], q[1], 7 * u, 0, 7); ctx.stroke(); ctx.globalAlpha = 1; }
    if (late > .5){ const av = S[3 * per]; ctx.globalAlpha = (late - .5) * 2; ctx.font = f(6.5); ctx.fillStyle = '#5b6375'; ctx.textAlign = 'left'; ctx.fillText('AV canal (narrow)', av[0] + 12 * u, av[1] + 10 * u); ctx.fillText('auricles', P[1][0] + 26 * u, P[1][1] + 24 * u); ctx.globalAlpha = 1; }
  };
};

/* the six pairs of aortic arch arteries remodel into the adult vessels; the recurrent laryngeal nerves follow */
IX.cvs_ana_arches = root => {
  const cv = $('[data-k=cv]', root), sl = $('[data-k=t]', root), pv = $('[data-k=pv]', root), msg = $('[data-k=msg]', root), D = JSON.parse($('script', root).textContent), bs = mine('.chips [data-v]', root);
  const COL = {1: '#b0a590', 2: '#b0a590', 3: '#e0a422', 4: '#d64545', 5: '#c3c9d6', 6: '#2e86de'}, Y = {1: .14, 2: .26, 3: .38, 4: .51, 5: .61, 6: .71};
  let sel = '', cur = 0, last = '';
  const choose = v => { sel = v; bs.forEach(b => b.classList.toggle('on', b.dataset.v === v)); last = ''; };
  bs.forEach(b => b.onclick = () => choose(sel === b.dataset.v ? '' : b.dataset.v));
  return dt => {
    const T = +sl.value / 100; cur += (T - cur) * Math.min(1, dt * 5);
    const c = fit(cv); if (!c) return; const {ctx, W, H, u, f} = c, k = ease(cur), cx = W * .5, dA = W * .22, sac = [cx, H * .9];
    const lab = T < .34 ? D.when[0] : T < .67 ? D.when[1] : D.when[2]; if (pv.textContent !== lab) pv.textContent = lab;
    const m = sel ? D.arch[sel] : (T < .5 ? D.intro : D.adult); if (m !== last){ msg.innerHTML = m; last = m; }
    ctx.textBaseline = 'middle';
    // dorsal aortae
    ctx.strokeStyle = '#ead9c8'; ctx.lineWidth = 7 * u; for (const sx of [-1, 1]){ ctx.beginPath(); ctx.moveTo(cx + sx * dA, H * .06); ctx.lineTo(cx + sx * dA, H * .97); ctx.stroke(); }
    ctx.font = f(6.5); ctx.fillStyle = '#a7adbb'; ctx.textAlign = 'center'; ctx.fillText('right dorsal aorta', cx - dA, H * .03); ctx.fillText('left dorsal aorta', cx + dA, H * .03);
    // aortic sac
    ctx.fillStyle = '#e8c9b4'; ctx.beginPath(); ctx.ellipse(sac[0], sac[1], 16 * u, 9 * u, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#8c6d5a'; ctx.fillText('aortic sac', cx, H * .985 - 2 * u);
    const arch = (n, sx, from, to) => { const y = H * Y[n], p0 = [cx + sx * 10 * u, sac[1] - 4 * u], c1 = [cx + sx * dA * .35, y + (sac[1] - y) * .25], p1 = [cx + sx * dA, y];
      const pt = s => [(1 - s) * (1 - s) * p0[0] + 2 * (1 - s) * s * c1[0] + s * s * p1[0], (1 - s) * (1 - s) * p0[1] + 2 * (1 - s) * s * c1[1] + s * s * p1[1]];
      ctx.beginPath(); for (let i = 0; i <= 24; i++){ const q = pt(from + (to - from) * i / 24); i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]); } ctx.stroke(); return pt; };
    for (let n = 1; n <= 6; n++){
      for (const sx of [-1, 1]){
        let a = 1, dash = false;
        if (n <= 2) a = 1 - .75 * k, dash = k > .6; if (n === 5){ a = .45; dash = true; }
        const on = sel === String(n);
        ctx.strokeStyle = COL[n]; ctx.globalAlpha = a; ctx.lineWidth = (on ? 7 : 4.2) * u; ctx.setLineDash(dash ? [3 * u, 3 * u] : []);
        if (n === 6){
          const pt = arch(6, sx, 0, .62);                                  // proximal part: becomes the pulmonary artery
          const g = pt(.62); ctx.beginPath(); ctx.moveTo(g[0], g[1]); ctx.lineTo(g[0] + sx * 4 * u, g[1] + 22 * u * Math.min(1, k * 2 + .25)); ctx.stroke(); // branch to the lung bud
          ctx.globalAlpha = sx < 0 ? 1 - k : 1; ctx.strokeStyle = sx < 0 ? COL[6] : (k > .5 ? '#7a5bd0' : COL[6]); arch(6, sx, .62, 1);   // distal part
        } else arch(n, sx, 0, 1);
        ctx.setLineDash([]); ctx.globalAlpha = 1;
      }
      ctx.font = f(7, 700); ctx.fillStyle = COL[n] === '#c3c9d6' ? '#a7adbb' : COL[n]; ctx.textAlign = 'center'; ctx.fillText(['I', 'II', 'III', 'IV', 'V', 'VI'][n - 1], cx, H * Y[n] + (sac[1] - H * Y[n]) * .2 - 2 * u);
    }
    // adult names, faded in as the slider moves
    if (k > .2){
      ctx.globalAlpha = Math.min(1, (k - .2) / .4); ctx.font = f(6.5, 600); ctx.fillStyle = '#3b4252';
      ctx.textAlign = 'right'; ctx.fillText('R common + int. carotid', cx - dA - 6 * u, H * Y[3]); ctx.fillText('R subclavian (part)', cx - dA - 6 * u, H * Y[4]); ctx.fillText('R pulmonary artery', cx - dA - 6 * u, H * Y[6] + 12 * u);
      ctx.textAlign = 'left'; ctx.fillText('L common + int. carotid', cx + dA + 6 * u, H * Y[3]); ctx.fillText('arch of aorta (part)', cx + dA + 6 * u, H * Y[4]); ctx.fillText('ductus arteriosus', cx + dA + 6 * u, H * Y[6]); ctx.fillText('L pulmonary artery', cx + dA + 6 * u, H * Y[6] + 12 * u);
      ctx.fillStyle = '#a7adbb'; ctx.textAlign = 'right'; ctx.fillText('maxillary (part)', cx - dA - 6 * u, H * Y[1]); ctx.fillText('stapedial (part)', cx - dA - 6 * u, H * Y[2]); ctx.globalAlpha = 1;
    }
    // recurrent laryngeal nerves: hooked under arch VI; the right one rises to arch IV (the subclavian)
    const on = sel === 'rln';
    for (const sx of [-1, 1]){
      const hy = H * (sx < 0 ? lerp(Y[6], Y[4], k) : Y[6]) + 9 * u, xo = cx + sx * (dA + 10 * u), xi = cx + sx * (dA - 12 * u);
      ctx.strokeStyle = on ? '#f08a24' : '#e8c440'; ctx.lineWidth = (on ? 3.4 : 2) * u; ctx.beginPath(); ctx.moveTo(xo, H * .06); ctx.lineTo(xo, hy); ctx.quadraticCurveTo(cx + sx * dA, hy + 10 * u, xi, hy); ctx.lineTo(xi, H * .06); ctx.stroke();
    }
    ctx.font = f(6.5); ctx.fillStyle = '#b8981e'; ctx.textAlign = 'center'; ctx.fillText('yellow: vagus and recurrent laryngeal nerves', cx, H * .075);
  };
};

/* fetal against adult circulation: the three shunts open, then closed into ligaments */
IX.cvs_ana_fetal = root => {
  const cv = $('[data-k=cv]', root), msg = $('[data-k=msg]', root), D = JSON.parse($('script', root).textContent), bs = mine('.chips [data-v]', root), seg = $$('[data-k=st] button', root);
  let st = 'fetal', sel = '', clock = 0, last = '', adc = 0;
  const R = '#d64545', M = '#a8478a', B = '#2e86de';
  // [id, points (fractions), fetal density, adult density, fetal colour, adult colour, ligament name]
  const PATHS = [
    ['uv', [[.13, .86], [.22, .8], [.3, .7], [.34, .64]], 1, 0, R, R, 'ligamentum teres'],
    ['dv', [[.34, .64], [.38, .58], [.42, .54]], .7, 0, R, R, 'ligamentum venosum'],
    ['lv', [[.34, .64], [.28, .58], [.31, .5], [.42, .54]], .35, 0, R, R, ''],
    ['ivc', [[.42, .54], [.43, .44], [.43, .38]], 1, .9, M, B, ''],
    ['fo', [[.45, .34], [.54, .32], [.62, .33]], .75, 0, M, M, 'fossa ovalis'],
    ['svc', [[.42, .06], [.42, .2], [.43, .3]], .6, .8, B, B, ''],
    ['tr', [[.43, .38], [.45, .46], [.47, .52]], .45, 1, B, B, ''],
    ['pt', [[.47, .52], [.5, .4], [.52, .24], [.55, .18]], .6, 1, B, B, ''],
    ['da', [[.55, .18], [.66, .15], [.76, .2]], .55, 0, B, B, 'ligamentum arteriosum'],
    ['pa', [[.55, .18], [.68, .1], [.84, .14]], .12, 1, B, B, ''],
    ['pv', [[.84, .3], [.76, .34], [.7, .33]], .12, 1, R, R, ''],
    ['mi', [[.66, .36], [.66, .44], [.66, .5]], .75, 1, M, R, ''],
    ['ao', [[.64, .47], [.58, .38], [.57, .14], [.62, .06], [.7, .08], [.76, .2]], .75, 1, M, R, ''],
    ['de', [[.76, .2], [.77, .5], [.76, .78]], .85, 1, M, R, ''],
    ['ua', [[.76, .78], [.6, .9], [.36, .94], [.17, .9]], .85, 0, M, M, 'umbilical ligaments']
  ];
  const cur = {}; PATHS.forEach(p => cur[p[0]] = p[2]);
  seg.forEach(b => b.onclick = () => { st = b.dataset.v; seg.forEach(x => x.classList.toggle('on', x === b)); last = ''; });
  bs.forEach(b => b.onclick = () => { sel = sel === b.dataset.v ? '' : b.dataset.v; bs.forEach(x => x.classList.toggle('on', x.dataset.v === sel)); last = ''; });
  const mix = (a, b, t) => { const h = s => [1, 3, 5].map(i => parseInt(s.substr(i, 2), 16)), A = h(a), B2 = h(b); return `rgb(${A.map((v, i) => Math.round(v + (B2[i] - v) * t)).join(',')})`; };
  return dt => {
    clock += dt; const ad = st === 'adult' ? 1 : 0; adc += (ad - adc) * Math.min(1, dt * 2.5);
    const m = sel ? D[st][sel] : D[st].intro; if (m !== last){ msg.innerHTML = m; last = m; }
    const c = fit(cv); if (!c) return; const {ctx, W, H, u, f} = c;
    ctx.textBaseline = 'middle'; ctx.textAlign = 'center';
    // organs
    const box = (x, y, w, h, col, txt, a = 1) => { ctx.globalAlpha = a; ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect ? ctx.roundRect(W * x - w * u / 2, H * y - h * u / 2, w * u, h * u, 5 * u) : ctx.rect(W * x - w * u / 2, H * y - h * u / 2, w * u, h * u); ctx.fill(); ctx.globalAlpha = 1; if (txt){ ctx.font = f(6.5, 700); ctx.fillStyle = '#5b6375'; ctx.fillText(txt, W * x, H * y); } };
    box(.13, .87, 50, 26, '#f3d3d3', 'placenta', .4 + .6 * Math.min(1, cur.uv + cur.ua));
    box(.31, .6, 54, 34, '#ecd9c6', ''); ctx.font = f(6.5, 700); ctx.fillStyle = '#8c6d5a'; ctx.fillText('liver', W * .26, H * .66);
    box(.86, .22, 44, 44, '#f6e1e1', 'lungs', .5 + .5 * Math.min(1, cur.pa));
    box(.44, .33, 26, 22, '#f1e5d6', 'RA'); box(.47, .52, 26, 22, '#f1e5d6', 'RV'); box(.66, .33, 26, 22, '#f1e5d6', 'LA'); box(.66, .52, 26, 22, '#f1e5d6', 'LV');
    ctx.font = f(6.5); ctx.fillStyle = '#8c92a2'; ctx.textAlign = 'left'; ctx.fillText('head, neck, brain, upper limbs', W * .67, H * .04); ctx.textAlign = 'right'; ctx.fillText('trunk, viscera, lower limbs', W * .745, H * .68); ctx.textAlign = 'center';
    for (const p of PATHS){
      const [id, pts, fd, adn, fc, ac, lig] = p; cur[id] += ((ad ? adn : fd) - cur[id]) * Math.min(1, dt * 2.5);
      const P = pts.map(q => [W * q[0], H * q[1]]), Ls = []; let L = 0; for (let i = 1; i < P.length; i++){ const l = Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]); Ls.push(l); L += l; }
      const at = s => { let d = s * L; for (let i = 0; i < Ls.length; i++){ if (d <= Ls[i]) { const t = d / Ls[i]; return [lerp(P[i][0], P[i + 1][0], t), lerp(P[i][1], P[i + 1][1], t)]; } d -= Ls[i]; } return P[P.length - 1]; };
      const col = mix(fc, ac, adc), on = sel === id, dead = cur[id] < .05 && lig;
      ctx.strokeStyle = dead ? '#b9bfcc' : on ? '#f08a24' : '#e6dccd'; ctx.lineWidth = (on ? 9 : 6) * u; ctx.setLineDash(dead ? [3 * u, 3 * u] : []);
      ctx.beginPath(); P.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1])); ctx.stroke(); ctx.setLineDash([]);
      const n = Math.round(cur[id] * L / (13 * u)); ctx.fillStyle = col;
      for (let i = 0; i < n; i++){ const s = ((i / n) + clock * 28 * u / L) % 1, q = at(s); ctx.beginPath(); ctx.arc(q[0], q[1], 2.3 * u, 0, 7); ctx.fill(); }
      if (lig && cur[id] < .3){ const q = at(.5); ctx.globalAlpha = 1 - cur[id] / .3; ctx.font = f(6, 600); ctx.fillStyle = '#5b6375'; ctx.fillText(lig, q[0], q[1] - 8 * u); ctx.globalAlpha = 1; }
    }
    ctx.font = f(6.5); ctx.fillStyle = '#8c92a2'; ctx.fillText('SVC', W * .39, H * .1); ctx.fillText('IVC', W * .395, H * .45); ctx.fillText('aorta', W * .54, H * .07);
  };
};
