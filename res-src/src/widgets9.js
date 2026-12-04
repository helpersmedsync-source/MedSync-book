/* ---------- the acinus, and the four types of emphysema ---------- */
/* one acinus: terminal bronchiole -> respiratory bronchioles -> alveolar ducts -> alveoli.
   Each type destroys a different part of it, which is the whole basis of the naming. */
IX.acinus = root => {
  const cv = $('canvas', root), msg = $('[data-k=msg]', root), T = JSON.parse($('script', root).textContent), bs = $$('[data-v]', root);
  let k = root.dataset.start || bs[0].dataset.v, clock = 0, fade = 1;
  const go = v => { k = v; fade = 0; bs.forEach(b => b.classList.toggle('on', b.dataset.v === k)); msg.innerHTML = T[k]; };
  bs.forEach(b => b.onclick = () => go(b.dataset.v)); go(k);

  /* which part of the acinus each type destroys */
  const HIT = {
    normal: {rb: 0, duct: 0, alv: 0, scar: 0},
    centri: {rb: 1, duct: 0, alv: 0, scar: 1},
    pan:    {rb: 1, duct: 1, alv: 1, scar: 0},
    para:   {rb: 0, duct: 1, alv: 1, scar: 0, distalOnly: 1},
    irreg:  {rb: .5, duct: .5, alv: .5, scar: 1, patchy: 1}
  };
  /* the respiratory bronchioles, then the ducts and alveoli hanging off each */
  const BR = [{a: -21, n: 0}, {a: 1, n: 1}, {a: 23, n: 2}];

  return dt => {
    clock += dt; fade = Math.min(1, fade + dt * 2.6);
    const c = fit(cv); if (!c) return;
    const {ctx, W, H, f} = c, s = Math.min(W / 100, H / 62), ox = (W - 100 * s) / 2, oy = (H - 62 * s) / 2;
    const X = x => ox + x * s, Y = y => oy + y * s;
    const hit = HIT[k] || HIT.normal, br = 1 + .015 * Math.sin(clock * 1.4);
    const amt = p => fade * (typeof p === 'number' ? p : p ? 1 : 0);

    ctx.fillStyle = '#fbf7ef'; ctx.fillRect(0, 0, W, H);

    const tube = (x1, y1, x2, y2, w, col) => { ctx.strokeStyle = col; ctx.lineWidth = w * s; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(X(x1), Y(y1)); ctx.lineTo(X(x2), Y(y2)); ctx.stroke(); };
    const sac = (x, y, r, dead) => {
      ctx.beginPath(); ctx.arc(X(x), Y(y), r * s * br, 0, 7);
      ctx.fillStyle = dead ? '#6d4566' : '#fdf3e4'; ctx.fill();
      ctx.strokeStyle = dead ? '#4e2f4a' : '#c9ab86'; ctx.lineWidth = .5 * s; ctx.stroke();
    };
    const label = (t, x, y, al = 'center', col = '#6c6a63', sz = 4.6) => { ctx.font = f(sz, 700); ctx.textAlign = al; ctx.textBaseline = 'middle'; ctx.fillStyle = col; ctx.fillText(t, X(x), Y(y)); };

    /* terminal bronchiole */
    tube(5, 31, 21, 31, 4.4, '#d9c2a4'); tube(5, 31, 21, 31, 2.6, '#fdf3e4');
    label('terminal bronchiole', 5, 22, 'left');

    /* scar / chronic inflammation around the proximal part */
    if (hit.scar){ ctx.globalAlpha = amt(hit.scar === 1 ? .55 : .35); ctx.strokeStyle = '#a2784a'; ctx.lineWidth = .8 * s;
      for (let i = 0; i < 10; i++){ const a = i * .63, x = 23 + Math.cos(a) * 5, y = 31 + Math.sin(a) * 5;
        ctx.beginPath(); ctx.moveTo(X(23), Y(31)); ctx.lineTo(X(x), Y(y)); ctx.stroke(); }
      ctx.globalAlpha = 1; }

    BR.forEach((b, bi) => {
      const patch = hit.patchy ? (bi === 1 ? 1 : bi === 2 ? .6 : 0) : 1;
      const rbD = amt(hit.rb) * patch, duD = amt(hit.duct) * patch, avD = amt(hit.alv) * patch;
      const rad = b.a * Math.PI / 180, x0 = 22, y0 = 31;
      const rbx = x0 + Math.cos(rad) * 20, rby = y0 + Math.sin(rad) * 20;
      /* respiratory bronchiole: widens and darkens as it is destroyed */
      tube(x0, y0, rbx, rby, 3 + rbD * 5.5, rbD > .3 ? '#6d4566' : '#d9c2a4');
      if (rbD <= .3) tube(x0, y0, rbx, rby, 1.7, '#fdf3e4');
      /* alveolar duct */
      const dx = rbx + Math.cos(rad) * 14, dy = rby + Math.sin(rad) * 14;
      tube(rbx, rby, dx, dy, 2.6 + duD * 6, duD > .3 ? '#6d4566' : '#d9c2a4');
      if (duD <= .3) tube(rbx, rby, dx, dy, 1.4, '#fdf3e4');
      /* alveoli at the end: destroyed means fewer, bigger, merged */
      if (avD > .45){
        sac(dx + 6, dy, 7.4, 1); sac(dx + 13, dy - 4.5, 5.6, 1); sac(dx + 12.5, dy + 5, 5.2, 1);
      } else {
        for (let i = 0; i < 7; i++){ const a = -1.25 + i * .42, r = 9.5 + (i % 2) * 2.4;
          sac(dx + Math.cos(a) * r * .72 + 3, dy + Math.sin(a) * r * .78, 3.1, 0); }
      }
      /* a destroyed respiratory bronchiole swallows the alveoli around itself */
      if (rbD > .45){ sac(rbx - 2, rby, 6.2, 1); if (rbD > .8) sac(rbx + 4, rby - 3.5, 4.4, 1); }
    });

    /* the septum, which is what "paraseptal" is named after */
    ctx.strokeStyle = '#8c8371'; ctx.lineWidth = 1.5 * s; ctx.beginPath();
    ctx.moveTo(X(95), Y(6)); ctx.lineTo(X(95), Y(56)); ctx.stroke();
    label('septum', 93, 59, 'right');
    if (hit.distalOnly){ ctx.globalAlpha = amt(.5); ctx.fillStyle = '#6d4566';
      ctx.fillRect(X(74), Y(5), 18 * s, 52 * s); ctx.globalAlpha = 1;
      label('destruction sits against the septum', 92, 3, 'right', '#6d4566', 4.3); }

    label('respiratory bronchioles', 40, 59, 'center');
    label('alveolar ducts and alveoli', 76, 10, 'center');
  };
};
