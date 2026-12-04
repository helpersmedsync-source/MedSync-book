/* ---------- figures added for Pathology ---------- */
const rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

/* both lungs from the front (as on a chest x-ray: the patient's right is on the left). One pattern per chip. */
IX.lungs = root => {
  const cv = $('canvas', root), msg = $('[data-k=msg]', root), T = JSON.parse($('script', root).textContent), bs = $$('[data-v]', root);
  let k = root.dataset.start || bs[0].dataset.v, clock = 0, fade = 1;
  const go = v => { k = v; fade = 0; bs.forEach(b => b.classList.toggle('on', b.dataset.v === k)); msg.innerHTML = T[k]; };
  bs.forEach(b => b.onclick = () => go(b.dataset.v)); go(k);
  const BAND = {RU: [0, 32], RM: [32, 45], RL: [45, 72], LU: [0, 40], LL: [40, 72], R: [0, 72], L: [0, 72]};
  return dt => {
    clock += dt; fade = Math.min(1, fade + dt * 3);
    const c = fit(cv); if (!c) return; const {ctx, W, H, u, f} = c, s = Math.min(W / 100, H / 72), ox = (W - 100 * s) / 2, oy = (H - 72 * s) / 2;
    const X = x => ox + x * s, Y = y => oy + y * s;
    const lung = (side, sc = 1) => { const hx = side === 'R' ? 42 : 58, hy = 34, P = (x, y) => [X(hx + (x - hx) * sc), Y(hy + (y - hy) * sc)], m = (x, y) => ctx.moveTo(...P(x, y)), b = (a, b2, c2, d, e, g) => ctx.bezierCurveTo(...P(a, b2), ...P(c2, d), ...P(e, g));
      ctx.beginPath();
      if (side === 'R'){ m(36, 8); b(24, 8, 13, 24, 11, 44); b(10, 54, 10, 60, 14, 63); b(24, 66, 36, 64, 42, 60); b(44, 48, 43, 22, 36, 8); }
      else { m(64, 8); b(76, 8, 87, 24, 89, 44); b(90, 54, 90, 60, 86, 63); b(78, 66, 66, 64, 62, 62); b(58, 56, 54, 50, 56, 42); b(57, 30, 58, 18, 64, 8); }
      ctx.closePath(); };
    const inLobe = (lobe, fn, sc = 1) => { ctx.save(); lung(lobe[0], sc); ctx.clip(); const [a, b] = BAND[lobe]; ctx.beginPath(); ctx.rect(X(0), Y(a), 100 * s, (b - a) * s); ctx.clip(); fn(); ctx.restore(); };
    const fillLobe = (lobe, col, al = 1) => inLobe(lobe, () => { ctx.globalAlpha = al * fade; ctx.fillStyle = col; ctx.fillRect(X(0), Y(0), 100 * s, 72 * s); ctx.globalAlpha = 1; });
    const dot = (x, y, r, col, al = 1) => { ctx.globalAlpha = al * fade; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(X(x), Y(y), r * s, 0, 7); ctx.fill(); ctx.globalAlpha = 1; };
    const ring = (x, y, r, col, w) => { ctx.globalAlpha = fade; ctx.strokeStyle = col; ctx.lineWidth = w * s; ctx.beginPath(); ctx.arc(X(x), Y(y), r * s, 0, 7); ctx.stroke(); ctx.globalAlpha = 1; };
    const label = (t, x, y, al = 'center', col = '#3d4354') => { ctx.globalAlpha = fade; ctx.font = f(6.6, 700); ctx.textAlign = al; ctx.textBaseline = 'middle'; ctx.fillStyle = col; ctx.fillText(t, X(x), Y(y)); ctx.globalAlpha = 1; };
    const pleural = {eff: '#e6cf7a', emp: '#c9b53c', chy: '#f3efe2', hem: '#b8312f', pnx: '#20242e', ten: '#20242e', acomp: '#e6cf7a', meso: '#8f8676'}[k];
    const shift = k === 'ten' ? 7 : k === 'ares' ? -3 : 0, scR = {pnx: .62, ten: .4, eff: .8, emp: .82, chy: .8, hem: .8, acomp: .72, meso: .78, ares: 1, acon: .9}[k] || 1, br = 1 + .012 * Math.sin(clock * 1.5);
    /* chest and mediastinum */
    ctx.fillStyle = '#f6efe6'; ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = '#b9a58c'; ctx.lineWidth = 5.5 * s; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(X(50), Y(1)); ctx.lineTo(X(50 + shift * .6), Y(20)); ctx.stroke();
    ctx.lineWidth = 3.6 * s; ctx.beginPath(); ctx.moveTo(X(50 + shift * .6), Y(20)); ctx.lineTo(X(42 + shift * .4), Y(31)); ctx.moveTo(X(50 + shift * .6), Y(20)); ctx.lineTo(X(58 + shift * .5), Y(31)); ctx.stroke();
    ctx.fillStyle = '#e8b9b0'; ctx.beginPath(); ctx.ellipse(X(53 + shift), Y(50), 9 * s, 12 * s, .25, 0, 7); ctx.fill();
    /* right hemithorax content when the pleural space holds something */
    if (pleural){ ctx.save(); lung('R'); ctx.clip(); const level = {eff: 40, emp: 44, chy: 42, hem: 44, acomp: 36}[k]; ctx.globalAlpha = fade; ctx.fillStyle = pleural; if (level) ctx.fillRect(X(0), Y(level + Math.sin(clock * 2) * .4), 100 * s, 72 * s); else ctx.fillRect(X(0), Y(0), 100 * s, 72 * s); ctx.globalAlpha = 1; ctx.restore();
      ctx.strokeStyle = '#a58e77'; ctx.lineWidth = 1.2 * s; lung('R'); ctx.stroke(); }
    for (const side of ['R', 'L']){ const sc = side === 'R' ? 1 - (1 - scR) * fade : 1; lung(side, sc * br); ctx.fillStyle = k === 'emph' && side === 'R' ? '#ffe9ec' : '#ffd0d6'; ctx.fill(); ctx.strokeStyle = '#c0566a'; ctx.lineWidth = 1.3 * s; ctx.stroke(); }
    const scN = 1 - (1 - scR) * fade;
    if (scN > .95){ ctx.strokeStyle = 'rgba(160,70,90,.45)'; ctx.lineWidth = .8 * s; inLobe('R', () => { ctx.beginPath(); ctx.moveTo(X(8), Y(32)); ctx.lineTo(X(46), Y(32)); ctx.moveTo(X(8), Y(45)); ctx.lineTo(X(46), Y(45)); ctx.stroke(); }); inLobe('L', () => { ctx.beginPath(); ctx.moveTo(X(52), Y(40)); ctx.lineTo(X(94), Y(40)); ctx.stroke(); }); }
    /* the patterns */
    const P = {
      lobar(){ fillLobe('RL', '#a8443f', .92); label('whole lobe solid', 26, 55, 'center', '#fff'); },
      broncho(){ for (let i = 0; i < 16; i++){ const L = i % 2, x = L ? 62 + rnd(i) * 22 : 15 + rnd(i) * 24, y = 46 + rnd(i + 40) * 15; inLobe(L ? 'L' : 'R', () => dot(x, y, 1.8 + rnd(i + 9) * 2, '#a8443f', .85)); } },
      viral(){ fillLobe('R', '#c9605c', .55); fillLobe('L', '#c9605c', .55); for (let i = 0; i < 60; i++){ const L = i % 2; inLobe(L ? 'L' : 'R', () => dot(L ? 56 + rnd(i) * 34 : 10 + rnd(i) * 34, 10 + rnd(i + 7) * 54, .9, '#8f2a2a', .5)); } },
      abscess(){ dot(25, 52, 6.5, '#7a6a4a'); dot(25, 52, 5, '#20242e'); inLobe('RL', () => { ctx.save(); ctx.beginPath(); ctx.arc(X(25), Y(52), 5 * s, 0, 7); ctx.clip(); ctx.fillStyle = '#c9b53c'; ctx.globalAlpha = fade; ctx.fillRect(X(18), Y(53), 16 * s, 8 * s); ctx.restore(); }); label('pus and necrotic tissue', 25, 67.5); },
      ghon(){ dot(17, 38, 1.7, '#e9e2c8'); ring(17, 38, 1.7, '#8a7a4a', .5); ctx.globalAlpha = fade; ctx.strokeStyle = '#8a7a4a'; ctx.setLineDash([1.2 * s, 1.2 * s]); ctx.lineWidth = .8 * s; ctx.beginPath(); ctx.moveTo(X(18.5), Y(37.5)); ctx.lineTo(X(38), Y(32)); ctx.stroke(); ctx.setLineDash([]); ctx.globalAlpha = 1; dot(40, 31, 3, '#e9e2c8'); ring(40, 31, 3, '#8a7a4a', .6); dot(43, 35, 2.2, '#e9e2c8'); ring(43, 35, 2.2, '#8a7a4a', .6); label('1', 17, 34.5); label('2', 28, 32.5); label('3', 38, 26); },
      cav(){ inLobe('RU', () => { fillLobe('RU', '#b9a58c', .5); }); dot(31, 18, 5.6, '#8a7a5a'); dot(31, 18, 4.3, '#20242e'); dot(24, 25, 2.6, '#8a7a5a'); dot(24, 25, 1.8, '#20242e'); label('cavity', 31, 9.5); },
      miliary(){ for (let i = 0; i < 150; i++){ const L = i % 2; inLobe(L ? 'L' : 'R', () => dot(L ? 55 + rnd(i) * 36 : 9 + rnd(i) * 36, 8 + rnd(i + 3) * 57, .55, '#e9e2c8')); } },
      emph(){ inLobe('RU', () => { for (let i = 0; i < 9; i++){ const x = 18 + rnd(i) * 22, y = 12 + rnd(i + 5) * 18, r = 1.6 + rnd(i + 2) * 3; dot(x, y, r, '#fff'); ring(x, y, r, '#c0566a', .4); } }); label('air-filled spaces, irregular wall', 27, 5); },
      bect(){ ctx.globalAlpha = fade; for (const [side, hx] of [['RL', 42], ['LL', 58]]) inLobe(side, () => { for (let i = 0; i < 4; i++){ const ex = side === 'RL' ? 13 + i * 7 : 87 - i * 7, ey = 62 - i * 2; ctx.strokeStyle = '#8a5a3a'; ctx.lineWidth = (1.2 + i * .0) * s; ctx.beginPath(); ctx.moveTo(X(hx), Y(36)); ctx.lineTo(X(ex), Y(ey)); ctx.stroke(); ctx.strokeStyle = '#a8703f'; ctx.lineWidth = 2.6 * s; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(X(hx + (ex - hx) * .55), Y(36 + (ey - 36) * .55)); ctx.lineTo(X(ex), Y(ey)); ctx.stroke(); } }); ctx.globalAlpha = 1; label('dilated out to the pleura', 50, 68.5); },
      coal(){ for (let i = 0; i < 26; i++){ const L = i % 2; inLobe(L ? 'LU' : 'RU', () => dot(L ? 60 + rnd(i) * 24 : 16 + rnd(i) * 24, 11 + rnd(i + 3) * 22, .9 + rnd(i + 8), '#1d1d22', .9)); } },
      silic(){ for (let i = 0; i < 18; i++){ const L = i % 2; inLobe(L ? 'LU' : 'RU', () => dot(L ? 60 + rnd(i) * 24 : 16 + rnd(i) * 24, 11 + rnd(i + 3) * 20, 1.5 + rnd(i + 8), '#8e8f99')); } ring(41, 31, 2.6, '#f4f1e6', 1); ring(59, 31, 2.6, '#f4f1e6', 1); },
      asb(){ for (const lobe of ['RL', 'LL']) inLobe(lobe, () => { ctx.globalAlpha = .8 * fade; ctx.strokeStyle = '#7d6f86'; ctx.lineWidth = .6 * s; for (let i = 0; i < 26; i++){ const x = lobe === 'RL' ? 10 + rnd(i) * 34 : 56 + rnd(i) * 34, y = 46 + rnd(i + 4) * 18; ctx.beginPath(); ctx.moveTo(X(x), Y(y)); ctx.lineTo(X(x + rnd(i + 1) * 8 - 4), Y(y + rnd(i + 2) * 6 - 3)); ctx.stroke(); } ctx.globalAlpha = 1; });
        ctx.globalAlpha = fade; ctx.strokeStyle = '#f4f1e6'; ctx.lineWidth = 2 * s; ctx.lineCap = 'round'; for (const [x1, y1, x2, y2] of [[9.5, 40, 9.2, 50], [90.5, 40, 90.8, 50], [12, 26, 10.5, 34]]){ ctx.beginPath(); ctx.moveTo(X(x1), Y(y1)); ctx.lineTo(X(x2), Y(y2)); ctx.stroke(); } ctx.globalAlpha = 1; label('pleural plaque', 4, 55, 'left'); },
      ipf(){ for (const lobe of ['RL', 'LL']) inLobe(lobe, () => { for (let i = 0; i < 40; i++){ const x = lobe === 'RL' ? 10 + rnd(i) * 34 : 56 + rnd(i) * 34, y = 48 + rnd(i + 4) * 16; ring(x, y, 1.3, '#6f6480', .7); } }); },
      sq(){ dot(38, 33, 6, '#d9d6cf'); ring(38, 33, 6, '#8a8780', .6); label('central, at a bronchus', 26, 44.5); },
      adeno(){ ctx.globalAlpha = fade; ctx.strokeStyle = '#8a7a6a'; ctx.lineWidth = .8 * s; for (let i = 0; i < 6; i++){ ctx.beginPath(); ctx.moveTo(X(15), Y(26)); ctx.lineTo(X(15 + Math.cos(i) * 7), Y(26 + Math.sin(i) * 7)); ctx.stroke(); } ctx.globalAlpha = 1; dot(15, 26, 3.6, '#d9d6cf'); ring(15, 26, 3.6, '#8a8780', .6); label('peripheral, on a scar', 24, 17.5); },
      small(){ dot(40, 34, 5, '#d9d6cf'); dot(45, 28, 3, '#d9d6cf'); dot(47, 36, 2.6, '#d9d6cf'); dot(55, 30, 2.8, '#d9d6cf'); for (let i = 0; i < 8; i++) dot(50 + Math.cos(i) * 30 * rnd(i), 36 + Math.sin(i * 2.1) * 22 * rnd(i + 2), 1.1, '#d9d6cf'); label('central, spreads early', 26, 44.5); },
      mets(){ for (let i = 0; i < 16; i++){ const L = i % 2; inLobe(L ? 'L' : 'R', () => { const x = L ? 58 + rnd(i) * 28 : 13 + rnd(i) * 28, y = 14 + rnd(i + 3) * 46, r = 1.6 + rnd(i + 5) * 2.4; dot(x, y, r, '#e6e3dc'); ring(x, y, r, '#8a8780', .4); }); } },
      meso(){ label('tumor encases and compresses the lung', 27, 67.5); },
      edema(){ for (const lobe of ['RL', 'LL']) fillLobe(lobe, '#6fa8dc', .55); for (const lobe of ['RM', 'LU']) fillLobe(lobe, '#6fa8dc', .22); label('wet, heavy · worse in the lower lobes', 50, 68.5); },
      ares(){ dot(42, 33, 1.8, '#3a3a3a'); fillLobe('RL', '#9a5560', .9); label('plug', 46.5, 30, 'left'); label('collapsed lobe', 26, 55, 'center', '#fff'); label('air beyond the block is resorbed', 27, 67.5); },
      acomp(){ label('pleural fluid squeezes the lung', 27, 67.5); },
      acon(){ fillLobe('RU', '#8f8676', .75); inLobe('RU', () => { ctx.globalAlpha = fade; ctx.strokeStyle = '#5f574b'; ctx.lineWidth = .7 * s; for (let i = 0; i < 9; i++){ ctx.beginPath(); ctx.moveTo(X(30), Y(18)); ctx.lineTo(X(30 + Math.cos(i * .7) * 14), Y(18 + Math.sin(i * .7) * 12)); ctx.stroke(); } ctx.globalAlpha = 1; }); label('fibrosis and scarring pull it in', 27, 5); },
      apatch(){ for (let i = 0; i < 22; i++){ const L = i % 2; inLobe(L ? 'L' : 'R', () => dot(L ? 58 + rnd(i) * 28 : 13 + rnd(i) * 28, 14 + rnd(i + 3) * 46, 2 + rnd(i + 5) * 2, '#9a5560', .75)); } },
      eff(){ label('fluid', 27, 55); }, emp(){ label('pus', 27, 56); }, chy(){ label('chylous fluid', 27, 55); }, hem(){ label('blood', 27, 56); },
      pnx(){ label('air', 17, 22); label('collapsed lung', 27, 67.5); },
      ten(){ label('air cannot leave', 22, 16); label('organs pushed across the midline →', 50, 69); },
      normal(){}
    };
    (P[k] || P.normal)();
    ctx.font = f(6.2, 700); ctx.fillStyle = '#8c92a2'; ctx.textAlign = 'left'; ctx.textBaseline = 'top'; ctx.fillText('R', 4 * u, 4 * u); ctx.textAlign = 'right'; ctx.fillText('L', W - 4 * u, 4 * u);
  };
};

/* alveoli under the microscope: one pattern per chip */
IX.micro = root => {
  const cv = $('canvas', root), msg = $('[data-k=msg]', root), T = JSON.parse($('script', root).textContent), bs = $$('[data-v]', root);
  let k = root.dataset.start || bs[0].dataset.v, fade = 1, clock = 0;
  const go = v => { k = v; fade = 0; bs.forEach(b => b.classList.toggle('on', b.dataset.v === k)); msg.innerHTML = T[k]; };
  bs.forEach(b => b.onclick = () => go(b.dataset.v)); go(k);
  //        wall colour, wall width, [fluid colour, alpha], rbc, neutrophils, fibrin, macrophages(brown), hyaline, typeII, lymph in wall, spindle
  const M = {
    normal: ['#e07a8a', 1.6, null, 0, 0, 0, 0, 0, 0, 0, 0], cong: ['#d23b4a', 4, ['#f6c9cf', .5], 2, 0, 0, 0, 0, 0, 0, 0],
    red: ['#d23b4a', 3.4, ['#f3b6b6', .8], 16, 9, 1, 0, 0, 0, 0, 0], grey: ['#b9a7a0', 2.2, ['#d9d2cb', .85], 1, 14, 1, 0, 0, 0, 0, 0], reso: ['#e07a8a', 1.8, ['#efe7e2', .35], 0, 2, 0, 3, 0, 0, 0, 0],
    supp: ['#d23b4a', 2.6, ['#e9e2a8', .75], 2, 22, 0, 0, 0, 0, 0, 0], viral: ['#c98aa8', 6, null, 0, 0, 0, 0, 0, 0, 14, 0],
    dad1: ['#c96b7c', 2.4, ['#f7dfe3', .7], 5, 4, 0, 0, 1, 0, 0, 0], dad2: ['#c98aa8', 4.2, ['#f7dfe3', .2], 0, 1, 0, 0, 0, 6, 0, 5], dad3: ['#7d8fb3', 8, null, 0, 0, 0, 0, 0, 2, 0, 2],
    edema: ['#d23b4a', 3.6, ['#f6cfd8', .85], 0, 0, 0, 1, 0, 0, 0, 0], emph: ['#e07a8a', 1.3, null, 0, 0, 0, 0, 0, 0, 0, 0], honey: ['#7d8fb3', 7, null, 0, 0, 0, 0, 0, 7, 0, 0]
  };
  return dt => {
    clock += dt; fade = Math.min(1, fade + dt * 3);
    const c = fit(cv); if (!c) return; const {ctx, W, H, u, f} = c, m = M[k] || M.normal, r = Math.min(W / 9.5, H / 4.4), cells = [];
    ctx.fillStyle = '#fdf6f3'; ctx.fillRect(0, 0, W, H);
    for (let row = -2; row < 5; row++) for (let col = -2; col < 8; col++) cells.push([W / 2 + (col - 2 + (row % 2 ? .5 : 0)) * r * 1.74, H / 2 + (row - 1) * r * 1.5, cells.length]);
    const hex = (x, y, rr) => { ctx.beginPath(); for (let i = 0; i < 6; i++){ const a = Math.PI / 6 + i * Math.PI / 3; i ? ctx.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr) : ctx.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } ctx.closePath(); };
    const big = k === 'emph';
    for (const [x, y, id] of cells){
      const merged = big && rnd(id + 3) > .35;
      if (m[2]){ hex(x, y, r); ctx.globalAlpha = m[2][1] * fade * (k === 'supp' && rnd(id) > .6 ? .15 : 1); ctx.fillStyle = m[2][0]; ctx.fill(); ctx.globalAlpha = 1; }
      ctx.strokeStyle = m[0]; ctx.lineWidth = m[1] * u; ctx.lineJoin = 'round';
      if (!merged){ hex(x, y, r); ctx.stroke(); }
      else for (let i = 0; i < 6; i++){ if (rnd(id * 7 + i) > .55){ const a = Math.PI / 6 + i * Math.PI / 3, a2 = a + Math.PI / 3, t = .3 + rnd(id + i) * .25; ctx.beginPath(); ctx.moveTo(x + Math.cos(a) * r, y + Math.sin(a) * r); ctx.lineTo(x + Math.cos(a) * r + (Math.cos(a2) - Math.cos(a)) * r * t, y + Math.sin(a) * r + (Math.sin(a2) - Math.sin(a)) * r * t); ctx.stroke(); } }
      if (m[7]){ hex(x, y, r * .86); ctx.globalAlpha = fade; ctx.strokeStyle = '#ee8fb0'; ctx.lineWidth = 3.4 * u; ctx.stroke(); ctx.globalAlpha = 1; }                                  // hyaline membrane
      if (m[5]){ ctx.globalAlpha = .6 * fade; ctx.strokeStyle = '#e58aa0'; ctx.lineWidth = .9 * u; for (let i = 0; i < 7; i++){ ctx.beginPath(); ctx.moveTo(x + (rnd(id + i) - .5) * r * 1.5, y + (rnd(id + i + 9) - .5) * r * 1.5); ctx.lineTo(x + (rnd(id + i + 4) - .5) * r * 1.5, y + (rnd(id + i + 13) - .5) * r * 1.5); ctx.stroke(); } ctx.globalAlpha = 1; }   // fibrin mesh
      const put = (n, salt, draw) => { const skip = k === 'supp' && rnd(id) > .6; for (let i = 0; i < (skip ? 0 : n); i++){ const a = rnd(id * 13 + i + salt) * 6.28, d = Math.sqrt(rnd(id * 5 + i + salt + 1)) * r * .68; ctx.globalAlpha = fade; draw(x + Math.cos(a) * d + Math.sin(clock + i) * .4 * u, y + Math.sin(a) * d); ctx.globalAlpha = 1; } };
      put(m[3], 0, (px, py) => { ctx.fillStyle = '#d23b4a'; ctx.beginPath(); ctx.arc(px, py, 2.2 * u, 0, 7); ctx.fill(); });
      put(m[4], 50, (px, py) => { ctx.fillStyle = '#e9dff5'; ctx.beginPath(); ctx.arc(px, py, 2.9 * u, 0, 7); ctx.fill(); ctx.fillStyle = '#5b3d9a'; for (const o of [-1, 0, 1]){ ctx.beginPath(); ctx.arc(px + o * 1.3 * u, py + (o ? .5 : -.7) * u, 1.05 * u, 0, 7); ctx.fill(); } });
      put(m[6], 90, (px, py) => { ctx.fillStyle = '#d9b97a'; ctx.strokeStyle = '#8a5a1c'; ctx.lineWidth = u; ctx.beginPath(); ctx.arc(px, py, 6 * u, 0, 7); ctx.fill(); ctx.stroke(); ctx.fillStyle = '#6e3f0c'; for (let j = 0; j < 5; j++){ ctx.beginPath(); ctx.arc(px + Math.cos(j * 1.3) * 2.8 * u, py + Math.sin(j * 1.3) * 2.8 * u, 1.3 * u, 0, 7); ctx.fill(); } });
      for (let i = 0; i < m[8]; i++){ const a = Math.PI / 6 + (i + .5) * Math.PI / 3 + rnd(id + i) * .3, d = r * (.8 - m[1] * .012); ctx.globalAlpha = fade; ctx.fillStyle = '#f6c1d6'; ctx.strokeStyle = '#a23b6a'; ctx.lineWidth = u; ctx.beginPath(); ctx.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, 3.2 * u, 0, 7); ctx.fill(); ctx.stroke(); ctx.globalAlpha = 1; }   // type II pneumocytes
      for (let i = 0; i < m[9]; i++){ const a = rnd(id * 3 + i) * 6.28; ctx.globalAlpha = fade; ctx.fillStyle = '#3d4fa3'; ctx.beginPath(); ctx.arc(x + Math.cos(a) * r * .97, y + Math.sin(a) * r * .97, 1.5 * u, 0, 7); ctx.fill(); ctx.globalAlpha = 1; }               // lymphocytes in the wall
      for (let i = 0; i < m[10]; i++){ const a = rnd(id * 9 + i) * 6.28; ctx.globalAlpha = fade; ctx.strokeStyle = '#7a4a2a'; ctx.lineWidth = 1.5 * u; ctx.beginPath(); ctx.ellipse(x + Math.cos(a) * r * .97, y + Math.sin(a) * r * .97, 4 * u, 1 * u, a + 1.57, 0, 7); ctx.stroke(); ctx.globalAlpha = 1; }   // myofibroblasts
    }
    ctx.font = f(6.4, 600); ctx.fillStyle = '#8c92a2'; ctx.textAlign = 'right'; ctx.textBaseline = 'bottom'; ctx.fillText('schematic · not a real slide', W - 5 * u, H - 4 * u);
  };
};

/* protease against anti-protease: tilt the balance and the alveolar walls go */
IX.seesaw = root => {
  const cv = $('canvas', root), msg = $('[data-k=msg]', root), T = JSON.parse($('script', root).textContent), bs = $$('[data-v]', root);
  const G = {n: [3, 3], smoke: [6, 1.5], a1: [3, .4]}; let k = 'n', el = 3, at = 3, ang = 0, dmg = 0;
  const go = v => { k = v; if (v === 'n') dmg = 0; bs.forEach(b => b.classList.toggle('on', b.dataset.v === k)); msg.innerHTML = T[k]; };
  bs.forEach(b => b.onclick = () => go(b.dataset.v)); go('n');
  return dt => {
    el += (G[k][0] - el) * Math.min(1, dt * 2); at += (G[k][1] - at) * Math.min(1, dt * 2);
    const target = Math.max(-.32, Math.min(.32, (at - el) * .09)); ang += (target - ang) * Math.min(1, dt * 3); dmg = Math.min(1, dmg + Math.max(0, -ang - .03) * dt * .9);
    const c = fit(cv); if (!c) return; const {ctx, W, H, u, f} = c, cx = W / 2, cy = H * .36, L = W * .3;
    ctx.fillStyle = '#5b6375'; ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx - 12 * u, cy + 26 * u); ctx.lineTo(cx + 12 * u, cy + 26 * u); ctx.closePath(); ctx.fill();
    ctx.save(); ctx.translate(cx, cy); ctx.rotate(ang); ctx.fillStyle = '#0b1f45'; ctx.fillRect(-L, -2.5 * u, 2 * L, 5 * u);
    const pan = (x, n, col, lab) => { ctx.save(); ctx.translate(x, 0); ctx.rotate(-ang); const cnt = Math.max(0, Math.round(n * 2)); for (let i = 0; i < cnt; i++){ ctx.fillStyle = col; ctx.beginPath(); ctx.arc((i % 4 - 1.5) * 9 * u, -8 * u - Math.floor(i / 4) * 9 * u, 4.2 * u, 0, 7); ctx.fill(); } ctx.font = f(7.2, 700); ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.fillStyle = col; ctx.fillText(lab, 0, 7 * u); ctx.restore(); };
    pan(-L * .8, el, '#d64545', 'Elastase (protease)'); pan(L * .8, at, '#1e9e62', 'α1-antitrypsin (anti-protease)'); ctx.restore();
    const y0 = H * .68, n = 12, w = (W - 24 * u) / n, hh = H * .24;
    for (let i = 0; i < n; i++){ const gone = rnd(i + 2) < dmg * .85, x = 12 * u + i * w; ctx.strokeStyle = '#e07a8a'; ctx.lineWidth = 1.6 * u; ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x + w, y0); ctx.moveTo(x, y0 + hh); ctx.lineTo(x + w, y0 + hh); ctx.stroke();
      if (i && !gone){ ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y0 + hh); ctx.stroke(); } else if (i){ ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y0 + hh * .2); ctx.moveTo(x, y0 + hh); ctx.lineTo(x, y0 + hh * .82); ctx.stroke(); } }
    ctx.strokeStyle = '#e07a8a'; ctx.beginPath(); ctx.moveTo(12 * u, y0); ctx.lineTo(12 * u, y0 + hh); ctx.moveTo(W - 12 * u, y0); ctx.lineTo(W - 12 * u, y0 + hh); ctx.stroke();
    ctx.font = f(6.8, 600); ctx.fillStyle = '#8c92a2'; ctx.textAlign = 'center'; ctx.textBaseline = 'bottom'; ctx.fillText(dmg > .15 ? 'alveolar septa destroyed: enlarged air spaces, loss of elastic recoil' : 'alveolar septa intact', W / 2, y0 - 4 * u);
  };
};
