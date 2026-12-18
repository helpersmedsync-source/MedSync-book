/* ---------- CVS Pathology L1–L2: bespoke figures ----------
   IX.cvs_pata_valve : the left heart through the cardiac cycle, with a valve lesion
   IX.cvs_pata_shunt : a frontal heart with the congenital lesions of L2
   Both read their captions from the JSON block in the book; the text lives in the book. */
(() => {
  /* a polyline that particles travel along, in 360-wide unit coordinates */
  const track = pts => {
    const seg = []; let L = 0;
    for (let i = 1; i < pts.length; i++){ const a = pts[i - 1], b = pts[i], d = Math.hypot(b[0] - a[0], b[1] - a[1]); seg.push([a, b, L, d]); L += d; }
    return {L, at(s){ const d = s * L; let g = seg[seg.length - 1];
      for (const x of seg) if (d <= x[2] + x[3]){ g = x; break; }
      const t = g[3] ? Math.min(1, Math.max(0, (d - g[2]) / g[3])) : 0, a = g[0], b = g[1];
      return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), Math.atan2(b[1] - a[1], b[0] - a[0])]; }};
  };
  /* particle pool: spawn along a track with a sideways spread, move at a speed in units per second */
  const Flow = () => {
    let P = [];
    return {
      clear(){ P = []; },
      spawn(tr, col, spread, speed){ P.push({tr, col, s: 0, off: (Math.random() - .5) * 2 * spread, v: speed / tr.L}); },
      step(dt){ P.forEach(p => p.s += p.v * dt); P = P.filter(p => p.s < 1); if (P.length > 400) P.splice(0, P.length - 400); },
      draw(ctx, u){ for (const p of P){ const [x, y, a] = p.tr.at(p.s), ox = -Math.sin(a) * p.off, oy = Math.cos(a) * p.off;
        ctx.globalAlpha = Math.min(1, (1 - p.s) * 5, p.s * 8); ctx.fillStyle = p.col; ctx.beginPath(); ctx.arc((x + ox) * u, (y + oy) * u, 2.5 * u, 0, 7); ctx.fill(); }
        ctx.globalAlpha = 1; }
    };
  };
  const chipsOf = (root, go) => { const bs = $$('[data-v]', root); bs.forEach(b => b.onclick = () => go(b.dataset.v)); return bs; };

  /* ================= the left heart and its two valves ================= */
  IX.cvs_pata_valve = root => {
    const cv = $('canvas', root), msg = $('[data-k=msg]', root), T = JSON.parse($('script', root).textContent);
    /* la: atrial size · lvD: ventricular dilatation · lvW: wall thickness · thr: thrombus · nod: calcified nodules
       mMax/aMax: how far each valve opens · mGap/aGap: how far it fails to close · bulge: prolapse · mThick: thickened mitral leaflets */
    const S = {
      n:   {la: 1,    lvD: 1,    lvW: 6,  thr: 0, nod: 0, mMax: 1.25, aMax: 1.35, mGap: 0,   aGap: 0,   bulge: 0, mThick: 3},
      ms:  {la: 1.45, lvD: .95,  lvW: 6,  thr: 1, nod: 0, mMax: .32,  aMax: 1.35, mGap: 0,   aGap: 0,   bulge: 0, mThick: 6},
      mi:  {la: 1.4,  lvD: 1.25, lvW: 10, thr: 0, nod: 0, mMax: 1.25, aMax: 1.35, mGap: .55, aGap: 0,   bulge: 0, mThick: 3.5},
      as:  {la: 1,    lvD: .92,  lvW: 14, thr: 0, nod: 1, mMax: 1.25, aMax: .38,  mGap: 0,   aGap: 0,   bulge: 0, mThick: 3},
      ai:  {la: 1,    lvD: 1.3,  lvW: 10, thr: 0, nod: 0, mMax: 1.25, aMax: 1.35, mGap: 0,   aGap: .6,  bulge: 0, mThick: 3},
      mvp: {la: 1.05, lvD: 1,    lvW: 6,  thr: 0, nod: 0, mMax: 1.25, aMax: 1.35, mGap: 0,   aGap: 0,   bulge: 1, mThick: 2.4}
    };
    const cur = Object.assign({}, S.n), fl = Flow(), acc = {}; let k = 'n', clock = 0;
    const go = v => { if (!S[v]) return; k = v; bs.forEach(b => b.classList.toggle('on', b.dataset.v === k)); msg.innerHTML = T[k] || ''; fl.clear(); };
    const bs = chipsOf(root, go); go(root.dataset.start || (bs[0] && bs[0].dataset.v) || 'n');
    const RED = '#d64545', BACK = '#f08a24';
    return dt => {
      dt = Math.min(dt, .05); clock += dt;
      for (const key in cur) cur[key] += (S[k][key] - cur[key]) * Math.min(1, dt * 3);
      const c = fit(cv); if (!c) return; const {ctx, u, f} = c, C = cur;
      /* cycle: systole 0–0.38, diastole after; slowed so the eye can follow */
      const per = 1.9, p = (clock % per) / per, sys = p < .38;
      const sq = sys ? Math.sin(Math.PI * p / .38) : 0;
      const mo = sys ? 0 : ease(Math.min(1, (p - .40) / .08)) * (1 - ease((p - .93) / .06));
      const ao = sys ? Math.min(1, sq * 1.6) : 0;
      /* geometry */
      const D = C.lvD, la = C.la, Lx = 84 - 30 * (D - 1) + 5 * sq, Rx = 212 + 20 * (D - 1) - 5 * sq, ay = 100 + 82 * D - 12 * sq, ax = 150;
      const X = v => v * u;
      /* left atrium */
      const laPath = () => { ctx.beginPath(); ctx.moveTo(X(86), X(100)); ctx.bezierCurveTo(X(86 - 40 * la), X(90), X(86 - 30 * la), X(100 - 70 * la), X(119), X(100 - 68 * la)); ctx.bezierCurveTo(X(152 + 30 * la), X(100 - 70 * la), X(152 + 40 * la), X(90), X(152), X(100)); };
      laPath(); ctx.fillStyle = '#f9dede'; ctx.fill(); ctx.strokeStyle = '#d98c8c'; ctx.lineWidth = 2.4 * u; ctx.stroke();
      /* left ventricle */
      const lvPath = () => { ctx.beginPath(); ctx.moveTo(X(Lx), X(100)); ctx.quadraticCurveTo(X(Lx - 8), X(ay - 26), X(ax), X(ay)); ctx.quadraticCurveTo(X(Rx + 8), X(ay - 26), X(Rx), X(100)); };
      lvPath(); ctx.fillStyle = '#f6c9c9'; ctx.fill(); ctx.strokeStyle = '#cf7a7a'; ctx.lineWidth = C.lvW * u; ctx.stroke();
      ctx.lineWidth = 2.4 * u; ctx.strokeStyle = '#cf7a7a'; ctx.beginPath(); ctx.moveTo(X(Lx), X(100)); ctx.lineTo(X(86), X(100)); ctx.moveTo(X(152), X(100)); ctx.lineTo(X(170), X(100)); ctx.moveTo(X(208), X(100)); ctx.lineTo(X(Rx), X(100)); ctx.stroke();
      /* aorta */
      ctx.beginPath(); ctx.moveTo(X(170), X(100)); ctx.lineTo(X(170), X(40)); ctx.quadraticCurveTo(X(171), X(8), X(215), X(8)); ctx.lineTo(X(300), X(8)); ctx.quadraticCurveTo(X(330), X(8), X(330), X(40)); ctx.lineTo(X(330), X(118));
      ctx.lineTo(X(296), X(118)); ctx.lineTo(X(296), X(50)); ctx.quadraticCurveTo(X(296), X(40), X(286), X(40)); ctx.lineTo(X(225), X(40)); ctx.quadraticCurveTo(X(208), X(40), X(208), X(56)); ctx.lineTo(X(208), X(100)); ctx.closePath();
      ctx.fillStyle = '#f9dede'; ctx.fill(); ctx.strokeStyle = '#d98c8c'; ctx.lineWidth = 2 * u; ctx.stroke();
      /* thrombus in a dilated atrium */
      if (C.thr > .05){ ctx.globalAlpha = C.thr; ctx.fillStyle = '#7a1f1f'; ctx.beginPath(); ctx.ellipse(X(100 - 6 * (la - 1)), X(100 - 38 * la), X(9), X(6.5), -.4, 0, 7); ctx.fill(); ctx.globalAlpha = 1; }
      /* flows: forward is red, back-flow orange */
      const mid = X(119);
      const mWidth = Math.max(.15, Math.sin(Math.min(1.25, C.mMax)) / Math.sin(1.25)), aWidth = Math.max(.15, Math.sin(Math.min(1.35, C.aMax)) / Math.sin(1.35));
      const flows = [];
      if (!sys && mo > .3) flows.push(['mf', [[119, 100 - 40 * la], [119, 100], [ax - 8, ay - 40]], RED, 12 * mWidth, 70 + 60 * (1 - mWidth), 16]);
      if (sys && ao > .3) flows.push(['af', [[ax + 10, ay - 40], [189, 102], [189, 40], [240, 24], [313, 26], [313, 118]], RED, 7 * aWidth, 110 + 80 * (1 - aWidth), 16]);
      if (sys && C.mGap > .2) flows.push(['mb', [[119, 104], [119, 98], [112, 100 - 50 * la]], BACK, 4, 85, 10 * C.mGap / .55]);
      if (!sys && C.aGap > .2) flows.push(['ab', [[189, 60], [189, 98], [178, ay - 30]], BACK, 4, 80, 10 * C.aGap / .6]);
      for (const [id, pts, col, spread, speed, rate] of flows){ acc[id] = (acc[id] || 0) + rate * dt; const tr = track(pts); while (acc[id] >= 1){ acc[id]--; fl.spawn(tr, col, spread, speed); } }
      fl.step(dt);
      fl.draw(ctx, u);
      /* mitral leaflets: hinge, tip, and a control point that bows upward when the valve prolapses */
      const leaflet = (hx, dir, len, ang, bulge, w, col) => {
        const tx = hx + dir * len * Math.cos(ang), ty = 100 + len * Math.sin(ang);
        const cx = (hx + tx) / 2, cy = (100 + ty) / 2 - bulge;
        ctx.strokeStyle = col; ctx.lineWidth = w * u; ctx.beginPath(); ctx.moveTo(X(hx), X(100)); ctx.quadraticCurveTo(X(cx), X(cy), X(tx), X(ty)); ctx.stroke(); return [tx, ty];
      };
      const mAng = mo * C.mMax + (1 - mo) * C.mGap, bulge = C.bulge * (sys ? 26 * Math.min(1, sq * 1.4) + 6 : 0) * (1 - mo);
      leaflet(86, 1, 33, mAng, bulge, C.mThick, '#8a3a3a'); leaflet(152, -1, 33, mAng, bulge, C.mThick, '#8a3a3a');
      /* aortic cusps open upward */
      const aAng = -(ao * C.aMax + (1 - ao) * C.aGap);
      const t1 = leaflet(170, 1, 19, aAng, 0, 3, '#8a3a3a'), t2 = leaflet(208, -1, 19, aAng, 0, 3, '#8a3a3a');
      if (C.nod > .05){ ctx.globalAlpha = C.nod; ctx.fillStyle = '#fffdf5'; ctx.strokeStyle = '#a7a08c'; ctx.lineWidth = u;
        for (const [hx, t] of [[170, t1], [208, t2]]) for (const q of [.45, .85]){ ctx.beginPath(); ctx.arc(X(lerp(hx, t[0], q)), X(lerp(100, t[1], q)), 3.2 * u, 0, 7); ctx.fill(); ctx.stroke(); }
        ctx.globalAlpha = 1; }
      /* labels */
      ctx.font = f(8.5, 700); ctx.fillStyle = '#8a3a3a'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('LA', X(134), X(100 - 40 * la)); ctx.fillText('LV', X(ax), X(100 + 55 * D)); ctx.fillText('Aorta', X(262), X(24));
      ctx.font = f(6.6, 600); ctx.fillStyle = '#8c92a2'; ctx.fillText('mitral', X(119), X(108 + 30 * mo)); ctx.fillText('aortic', X(189), X(110));
      ctx.textAlign = 'left'; ctx.font = f(8, 700); ctx.fillStyle = sys ? '#c0392b' : '#2e86de'; ctx.fillText(sys ? 'SYSTOLE' : 'DIASTOLE', X(10), X(14));
      ctx.font = f(6.6, 600); ctx.fillStyle = '#8c92a2'; ctx.fillText(sys ? 'ventricle contracts · aortic valve opens' : 'ventricle fills · mitral valve opens', X(10), X(26));
      if (C.mGap > .2 || C.aGap > .2){ ctx.fillStyle = BACK; ctx.beginPath(); ctx.arc(X(14), X(214), 3 * u, 0, 7); ctx.fill(); ctx.fillStyle = '#8c92a2'; ctx.fillText('back-flow (regurgitation)', X(21), X(214)); }
      if (C.thr > .5){ ctx.fillStyle = '#7a1f1f'; ctx.beginPath(); ctx.arc(X(14), X(200), 3 * u, 0, 7); ctx.fill(); ctx.fillStyle = '#8c92a2'; ctx.fillText('thrombus in the dilated atrium', X(21), X(200)); }
      if (C.nod > .5){ ctx.fillStyle = '#8c92a2'; ctx.fillText('white dots: calcified nodules', X(222), X(140)); }
      if (C.lvW > 9){ ctx.fillStyle = '#8c92a2'; ctx.textAlign = 'right'; ctx.fillText(C.lvD > 1.1 ? 'dilated, hypertrophied wall' : 'thick wall: concentric hypertrophy', X(350), X(214)); }
    };
  };

  /* ================= congenital heart disease: a frontal heart ================= */
  IX.cvs_pata_shunt = root => {
    const cv = $('canvas', root), msg = $('[data-k=msg]', root), T = JSON.parse($('script', root).textContent);
    const yr = $('[data-k=yr]', root), stg = $('[data-k=stage]', root);
    const LR = {pda: 1, asd: 1, vsd: 1}, fl = Flow(), acc = {};
    let k = 'n', clock = 0, lastStage = '', warm = 1;
    const go = v => { k = v; bs.forEach(b => b.classList.toggle('on', b.dataset.v === k)); msg.innerHTML = T[k] || ''; fl.clear(); warm = 1; for (const i in acc) acc[i] = 0; if (yr) yr.disabled = !LR[k]; };
    const bs = chipsOf(root, go); go(root.dataset.start || (bs[0] && bs[0].dataset.v) || 'n');
    const OX = '#d64545', DE = '#2e6fd6', MIX = '#8a55e0';
    return dt => {
      dt = Math.min(dt, .05); clock += dt;
      const c = fit(cv); if (!c) return; const {ctx, u, f} = c, X = v => v * u;
      const t = yr && LR[k] ? +yr.value / 100 : 0;
      /* the course of a left-to-right shunt, in the lecture's three steps */
      const stage = !LR[k] ? '' : t < .34 ? 'Pulmonary vessels dilate at first' : t < .67 ? 'Pulmonary arterioles constrict: pulmonary hypertension' : 'Right side hypertrophy and failure';
      if (stg && stage !== lastStage){ stg.textContent = stage || 'The slider follows a left-to-right shunt: pick PDA, ASD or VSD'; lastStage = stage; }
      const paW = LR[k] ? (t < .34 ? 9 + 12 * t : 13 - 9 * Math.min(1, (t - .34) / .33)) : 9;
      const paWall = LR[k] ? 2 + 4 * Math.max(0, Math.min(1, (t - .34) / .33)) : 2;
      const rvW = k === 'tof' ? 9 : LR[k] ? 2.4 + 7 * Math.max(0, (t - .67) / .33) : 2.4;
      const lvW = k === 'coa' ? 9 : 3.2;
      const aRoot = k === 'tof' ? 182 : k === 'tgv' ? 148 : 200, pRoot = k === 'tgv' ? 205 : 150;
      const tgv = k === 'tgv';
      const tube = (pts, w, fill, edge, ew) => { ctx.lineJoin = ctx.lineCap = 'round'; ctx.beginPath(); pts.forEach((q, i) => i ? ctx.lineTo(X(q[0]), X(q[1])) : ctx.moveTo(X(q[0]), X(q[1]))); ctx.strokeStyle = edge; ctx.lineWidth = (2 * w + 2 * ew) * u; ctx.stroke(); ctx.strokeStyle = fill; ctx.lineWidth = 2 * w * u; ctx.stroke(); };
      /* veins into the right atrium */
      tube([[118, 0], [118, 70]], 7, '#dbe6fb', '#9db5e0', 1.2);
      tube([[66, 236], [66, 106], [96, 100]], 7, '#dbe6fb', '#9db5e0', 1.2);
      tube([[300, 82], [254, 86]], 4, '#f9dede', '#d98c8c', 1);
      tube([[300, 100], [256, 98]], 4, '#f9dede', '#d98c8c', 1);
      /* chambers */
      const ell = (x, y, rx, ry, fill, edge, w) => { ctx.beginPath(); ctx.ellipse(X(x), X(y), X(rx), X(ry), 0, 0, 7); ctx.fillStyle = fill; ctx.fill(); ctx.strokeStyle = edge; ctx.lineWidth = w * u; ctx.stroke(); };
      const rvMix = k === 'tof', raRight = LR[k] && t > .67 ? 4 : 0;
      ell(134 - raRight / 2, 92, 44 + raRight, 28, '#dbe6fb', '#8aa6d8', 2.4);
      ell(220, 90, 42, 28, '#f9dede', '#d98c8c', 2.4);
      ctx.beginPath(); ctx.moveTo(X(88), X(126)); ctx.quadraticCurveTo(X(92), X(192), X(182), X(214)); ctx.lineTo(X(178), X(126)); ctx.closePath(); ctx.fillStyle = '#dbe6fb'; ctx.fill(); ctx.strokeStyle = '#8aa6d8'; ctx.lineWidth = rvW * u; ctx.stroke();
      ctx.beginPath(); ctx.moveTo(X(178), X(126)); ctx.lineTo(X(182), X(214)); ctx.quadraticCurveTo(X(262), X(192), X(268), X(126)); ctx.closePath(); ctx.fillStyle = '#f9dede'; ctx.fill(); ctx.strokeStyle = '#d98c8c'; ctx.lineWidth = lvW * u; ctx.stroke();
      /* septa with their defects */
      ctx.strokeStyle = '#b99a86'; ctx.lineWidth = 4 * u; ctx.beginPath();
      if (k === 'asd'){ ctx.moveTo(X(178), X(64)); ctx.lineTo(X(178), X(82)); ctx.moveTo(X(178), X(102)); ctx.lineTo(X(178), X(120)); } else { ctx.moveTo(X(178), X(64)); ctx.lineTo(X(178), X(120)); }
      if (k === 'vsd'){ ctx.moveTo(X(178.5), X(126)); ctx.lineTo(X(179.6), X(142)); ctx.moveTo(X(180.8), X(162)); ctx.lineTo(X(182), X(212)); }
      else if (k === 'tof'){ ctx.moveTo(X(179.4), X(146)); ctx.lineTo(X(182), X(212)); }
      else { ctx.moveTo(X(178), X(126)); ctx.lineTo(X(182), X(212)); }
      ctx.stroke();
      /* great vessels: the aorta, then the pulmonary trunk in front of it */
      const aPts = tgv ? [[aRoot, 126], [168, 74], [200, 36], [205, 21], [220, 16], [280, 16], [298, 34], [298, 236]] : [[aRoot, 126], [200, 60], [200, 36], [205, 21], [220, 16], [280, 16], [298, 34], [298, 236]];
      const aCol = tgv ? '#dbe6fb' : rvMix ? '#ead9f7' : '#f9dede', aEdge = tgv ? '#8aa6d8' : rvMix ? '#a98ad0' : '#d98c8c';
      for (const x of [228, 248, 268]) tube([[x, 14], [x, 0]], 3.5, aCol, aEdge, 1);
      tube(aPts, 11, aCol, aEdge, 1.6);
      if (k === 'coa'){ ctx.fillStyle = '#fbf7ef'; ctx.fillRect(X(285), X(44), X(7), X(10)); ctx.fillRect(X(304), X(44), X(7), X(10)); ctx.strokeStyle = aEdge; ctx.lineWidth = 1.6 * u; ctx.beginPath(); ctx.moveTo(X(287), X(40)); ctx.quadraticCurveTo(X(293), X(49), X(287), X(58)); ctx.moveTo(X(309), X(40)); ctx.quadraticCurveTo(X(303), X(49), X(309), X(58)); ctx.stroke(); }
      /* ductus arteriosus: open in PDA, a closed cord otherwise */
      if (k === 'pda') tube([[252, 50], [256, 26]], 3.6, '#f9dede', '#d98c8c', 1.2);
      else { ctx.strokeStyle = '#c9b49a'; ctx.lineWidth = 2 * u; ctx.setLineDash([2 * u, 2 * u]); ctx.beginPath(); ctx.moveTo(X(252), X(48)); ctx.lineTo(X(256), X(27)); ctx.stroke(); ctx.setLineDash([]); }
      const pPts = tgv ? [[pRoot, 126], [214, 90], [228, 60], [252, 52], [272, 50]] : [[pRoot, 126], [162, 84], [172, 58], [200, 52], [252, 52], [272, 50]];
      const pCol = tgv ? '#f9dede' : '#dbe6fb', pEdge = tgv ? '#d98c8c' : '#8aa6d8';
      tube(pPts, paW, pCol, pEdge, paWall);
      if (k === 'tof'){ ctx.fillStyle = pEdge; ctx.beginPath(); ctx.ellipse(X(153), X(118), X(9), X(3.5), -.3, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(X(157), X(104), X(9), X(3.5), -.3, 0, 7); ctx.fill(); }
      /* flows */
      const venous = [[118, 4], [126, 86], [132, 160], [pRoot, 128]].concat(pPts.slice(1).map(q => [q[0], q[1]]));
      const ivc = [[66, 232], [66, 106], [100, 98], [130, 158], [pRoot, 128]].concat(pPts.slice(1));
      const art = [[290, 84], [226, 92], [226, 160], [aRoot + 4, 128]].concat(aPts.slice(1));
      const F = [];
      if (tgv){
        F.push(['v', [[118, 4], [126, 86], [132, 160], [aRoot, 128]].concat(aPts.slice(1)), DE, 6, 9, 70]);
        F.push(['i', [[66, 232], [66, 106], [100, 98], [130, 158], [aRoot, 128]].concat(aPts.slice(1)), DE, 6, 5, 70]);
        F.push(['a', [[290, 84], [226, 92], [226, 160], [pRoot, 128]].concat(pPts.slice(1)), OX, 6, 10, 70]);
      } else {
        F.push(['v', venous, DE, 5, 7, 70]); F.push(['i', ivc, DE, 5, 4, 70]);
        if (k === 'tof') F.push(['a', [[290, 84], [226, 92], [226, 160], [aRoot + 6, 128]].concat(aPts.slice(1)), OX, 6, 9, 70]);
        else F.push(['a', art, OX, 6, 11, k === 'coa' ? 46 : 70]);
      }
      if (k === 'pda') F.push(['s', [[262, 16], [256, 27], [252, 50], [272, 50]], OX, 2.5, 7, 40]);
      if (k === 'asd') F.push(['s', [[214, 92], [178, 92], [146, 96], [132, 156]], OX, 4, 7, 45]);
      if (k === 'vsd') F.push(['s', [[222, 170], [180, 152], [140, 168]], OX, 4, 7, 45]);
      if (k === 'tof') F.push(['s', [[130, 170], [175, 136], [aRoot, 128]].concat(aPts.slice(1)), DE, 3, 7, 70]);
      /* on a new lesion, run the flow ahead for a few seconds so the vessels are already full */
      const TR = F.map(x => track(x[1])), n = warm ? 180 : 1, h = warm ? 1 / 30 : dt; warm = 0;
      for (let j = 0; j < n; j++){ F.forEach(([id, , col, spread, rate, speed], i) => { acc[id] = (acc[id] || 0) + rate * h; while (acc[id] >= 1){ acc[id]--; fl.spawn(TR[i], col, spread, speed); } }); fl.step(h); }
      fl.draw(ctx, u);
      /* labels */
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.font = f(8, 700);
      ctx.fillStyle = '#3d5a95'; ctx.fillText('RA', X(112), X(92)); ctx.fillText('RV', X(130), X(180));
      ctx.fillStyle = '#8a3a3a'; ctx.fillText('LA', X(232), X(88)); ctx.fillText('LV', X(226), X(180));
      ctx.font = f(6.6, 600); ctx.fillStyle = '#8c92a2';
      ctx.fillText('aorta', X(316), X(150)); ctx.fillText('pulmonary a.', X(276), X(62));
      if (k !== 'coa') ctx.fillText('ductus', X(238), X(36));
      ctx.textAlign = 'left'; ctx.fillText('SVC', X(124), X(8)); ctx.fillText('IVC', X(72), X(228)); ctx.fillText('from lungs', X(304), X(91));
      const tag = {n: 'Normal: no shunt', pda: 'Left-to-right: aorta → pulmonary artery', asd: 'Left-to-right: LA → RA', vsd: 'Left-to-right: LV → RV', tof: 'Right-to-left: RV → aorta · cyanosis', tgv: 'Aorta from the RV, pulmonary artery from the LV', coa: 'No shunt: narrowing distal to the ductus'}[k];
      ctx.font = f(7.6, 700); ctx.fillStyle = k === 'tof' || k === 'tgv' ? MIX : '#163a73'; ctx.fillText(tag || '', X(8), X(12));
      if (k === 'coa'){ ctx.font = f(6.6, 700); ctx.fillStyle = '#c0392b'; ctx.textAlign = 'center'; ctx.textAlign = 'left'; ctx.fillText('↑ BP: head and upper limbs', X(8), X(26)); ctx.fillStyle = '#2e6fd6'; ctx.textAlign = 'center'; ctx.fillText('↓ BP: abdomen, lower limbs', X(226), X(228)); }
      ctx.textAlign = 'left'; ctx.font = f(6.4, 600);
      const lg = [[OX, 'oxygenated'], [DE, 'deoxygenated']]; lg.forEach(([col, s], i) => { ctx.fillStyle = col; ctx.beginPath(); ctx.arc(X(10), X(200 + 12 * i), 2.6 * u, 0, 7); ctx.fill(); ctx.fillStyle = '#8c92a2'; ctx.fillText(s, X(16), X(200 + 12 * i)); });
    };
  };
})();
