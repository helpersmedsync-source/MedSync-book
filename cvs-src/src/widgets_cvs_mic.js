/* ---------- CVS Microbiology: bespoke figures ---------- */

/* Jones criteria: tick a patient's findings, the figure says whether the criteria are met.
   Buttons: [data-m="1"] major, [data-m="0"] minor, [data-e] evidence of prior S. pyogenes infection, [data-a=reset]. */
IX.cvs_mic_jones = root => {
  const bs = mine('[data-m]', root), ev = mine('[data-e]', root), msg = $('[data-k=msg]', root), nM = $('[data-k=nM]', root), nm = $('[data-k=nm]', root), verdict = $('[data-k=v]', root);
  const upd = () => {
    const M = bs.filter(b => b.dataset.m === '1' && b.classList.contains('on')).length, m = bs.filter(b => b.dataset.m === '0' && b.classList.contains('on')).length, e = ev.some(b => b.classList.contains('on'));
    const met = M >= 2 || (M >= 1 && m >= 2);
    nM.textContent = M; nm.textContent = m; verdict.textContent = met ? 'Met' : 'Not met'; verdict.style.color = met ? '#11694a' : '#a12525';
    let t;
    if (!M && !m) t = 'Tap the findings your patient has. The figure counts them against the rule: <b>2 major</b>, or <b>1 major + 2 minor</b>.';
    else if (met && e) t = '<b>Criteria met, with laboratory evidence of prior <i>S. pyogenes</i> infection.</b> This suggests the diagnosis of rheumatic fever.';
    else if (met) t = '<b>The Jones criteria are met</b> (' + (M >= 2 ? M + ' major' : '1 major + ' + m + ' minor') + '). The lecture adds that the diagnosis also needs <b>laboratory evidence of prior <i>S. pyogenes</i> infection</b>: a positive throat culture, a positive rapid streptococcal antigen test, or a rising ASO titre. Tick it below.';
    else if (!M) t = '<b>Not met.</b> Minor criteria alone are never enough: at least <b>one major</b> criterion is needed.';
    else t = '<b>Not met.</b> One major criterion needs <b>two minor</b> ones beside it, or a second major one. You have ' + m + ' minor.';
    msg.innerHTML = t;
  };
  [...bs, ...ev].forEach(b => b.onclick = () => { b.classList.toggle('on'); upd(); });
  const r = $('[data-a=reset]', root); if (r) r.onclick = () => { [...bs, ...ev].forEach(b => b.classList.remove('on')); upd(); };
  upd();
};

/* Tube agglutination for brucellosis: doubling serum dilutions 1:20 to 1:320, with the prozone and the Coombs test.
   JSON: {scenario: [message, [5 tube results 0/1], [5 tube results after antihuman globulin 0/1]]}. Chips [data-v]; button [data-a=coombs]. */
IX.cvs_mic_titre = root => {
  const cv = $('canvas', root), msg = $('[data-k=msg]', root), T = JSON.parse($('script', root).textContent), bs = mine('[data-v]', root), cb = $('[data-a=coombs]', root);
  const DIL = ['1:20', '1:40', '1:80', '1:160', '1:320'];
  let k = root.dataset.start || bs[0].dataset.v, ahg = false, clock = 0;
  const cur = [0, 0, 0, 0, 0];
  const want = () => (ahg ? T[k][2] : T[k][1]);
  const go = () => {
    bs.forEach(b => b.classList.toggle('on', b.dataset.v === k)); if (cb) cb.classList.toggle('on', ahg);
    const w = want(), pos = w.map((x, i) => x ? DIL[i] : '').filter(Boolean);
    msg.innerHTML = (ahg ? T[k][3] || T[k][0] : T[k][0]) + (pos.length ? ' <span class="dim">Agglutination in: ' + pos.join(', ') + '.</span>' : ' <span class="dim">No tube agglutinates.</span>');
  };
  bs.forEach(b => b.onclick = () => { k = b.dataset.v; ahg = false; go(); });
  if (cb) cb.onclick = () => { ahg = !ahg; go(); };
  go();
  const rr = i => { const x = Math.sin(i * 91.7 + 13.1) * 43758.5; return x - Math.floor(x); };
  return dt => {
    clock += dt; const w = want(); for (let i = 0; i < 5; i++) cur[i] += (w[i] - cur[i]) * Math.min(1, dt * 3);
    const c = fit(cv); if (!c) return; const {ctx, W, H, u, f} = c;
    const tw = W * .11, gap = (W - tw * 5) / 6, top = H * .1, bot = H * .74;
    ctx.font = f(6.6, 600); ctx.fillStyle = '#8c92a2'; ctx.textAlign = 'right'; ctx.textBaseline = 'top'; ctx.fillText(ahg ? 'after antihuman globulin (Coombs)' : 'standard tube agglutination', W - 4 * u, 2 * u);
    for (let i = 0; i < 5; i++){
      const x = gap + i * (tw + gap), p = cur[i], fy = top + (bot - top) * .18;
      /* fluid: turbid when no agglutination, clear when the antigen has clumped */
      ctx.save(); ctx.beginPath(); ctx.moveTo(x, top); ctx.lineTo(x, bot - tw / 2); ctx.arc(x + tw / 2, bot - tw / 2, tw / 2, Math.PI, 0, true); ctx.lineTo(x + tw, top); ctx.closePath(); ctx.clip();
      ctx.fillStyle = `rgba(222,205,170,${.85 - .65 * p})`; ctx.fillRect(x, fy, tw, bot - fy);
      if (p > .05){ ctx.globalAlpha = p; ctx.fillStyle = '#b08a4a';
        for (let j = 0; j < 9; j++){ ctx.beginPath(); ctx.arc(x + tw * (.2 + rr(i * 9 + j) * .6), bot - tw * (.2 + rr(i * 5 + j) * .35), (1.6 + rr(j + i) * 1.6) * u, 0, 7); ctx.fill(); }
        for (let j = 0; j < 4; j++){ const yy = fy + (bot - fy) * (.2 + rr(i * 3 + j) * .5) + Math.sin(clock + j) * u; ctx.beginPath(); ctx.arc(x + tw * (.25 + rr(i + j * 7) * .5), yy, 1.4 * u, 0, 7); ctx.fill(); }
        ctx.globalAlpha = 1; }
      ctx.restore();
      ctx.strokeStyle = '#7d8597'; ctx.lineWidth = 1.6 * u; ctx.beginPath(); ctx.moveTo(x, top); ctx.lineTo(x, bot - tw / 2); ctx.arc(x + tw / 2, bot - tw / 2, tw / 2, Math.PI, 0, true); ctx.lineTo(x + tw, top); ctx.stroke();
      ctx.textAlign = 'center'; ctx.textBaseline = 'top'; ctx.font = f(8, 700); ctx.fillStyle = '#0b1f45'; ctx.fillText(DIL[i], x + tw / 2, bot + 5 * u);
      ctx.font = f(6.6, 700); ctx.fillStyle = w[i] ? '#11694a' : '#a12525'; ctx.fillText(w[i] ? '+ clumps' : '− turbid', x + tw / 2, bot + 17 * u);
    }
    ctx.font = f(6.4, 600); ctx.fillStyle = '#8c92a2'; ctx.textAlign = 'left'; ctx.textBaseline = 'bottom'; ctx.fillText('more antibody  ←  serum dilution  →  less antibody', gap, H - 2 * u);
  };
};
