/* ---------- IX.lungseg : the bronchopulmonary segments, on a real lung ----------
   Geometry: HuBMAP Human Reference Atlas, 3D Reference Organ for Lung, Female v1.4
   (Visible Human female), CC BY 4.0. Compressed with meshopt; names unmodified.
   See models/ATTRIBUTION.md. Everything else here is drawn in code.            */

const LUNGSEG = (() => {
/* node name -> {n: number, t: title, lobe, side, note}
   The source data carries two spelling slips ('segmennt', a truncated 'segm'),
   so match on the exact node name rather than on a pattern. */
const SEG = {
  /* right upper */
  'VH_F_right_apical_bronchopulmonary_segment':        {n: 'B1',  t: 'Apical',          lobe: 'ru', side: 'R'},
  'VH_F_right_posterior_bronchopulmonary_segment':     {n: 'B2',  t: 'Posterior',       lobe: 'ru', side: 'R'},
  'VH_F_right_anterior_bronchopulmonary_segm':         {n: 'B3',  t: 'Anterior',        lobe: 'ru', side: 'R'},
  /* right middle */
  'VH_F_right_lateral_bronchopulmonary_segmennt':      {n: 'B4',  t: 'Lateral',         lobe: 'rm', side: 'R'},
  'VH_F_right_medial_bronchopulmonary_segment':        {n: 'B5',  t: 'Medial',          lobe: 'rm', side: 'R'},
  /* right lower */
  'VH_F_right_superior_bronchopulmonary_segment':      {n: 'B6',  t: 'Superior',        lobe: 'rl', side: 'R', note: 'The apical segment of the lower lobe &mdash; the one that catches aspirated material in a supine patient.'},
  'VH_F_right_medial_basal_bronchopulmonary_segment':  {n: 'B7',  t: 'Medial basal',    lobe: 'rl', side: 'R'},
  'VH_F_right_anterior_basal_bronchopulmonary_segment':{n: 'B8',  t: 'Anterior basal',  lobe: 'rl', side: 'R'},
  'VH_F_right_lateral_basal_bronchopulmonary_segment': {n: 'B9',  t: 'Lateral basal',   lobe: 'rl', side: 'R'},
  'VH_F_right_posterior_basal_bronchopulmonary_segment':{n:'B10', t: 'Posterior basal', lobe: 'rl', side: 'R'},
  /* left upper */
  'VH_F_left_apical_bronchopulmonary_segment':         {n: 'B1',  t: 'Apical',          lobe: 'lu', side: 'L', note: 'On the left, B1 and B2 usually share one stem as the <b>apicoposterior</b> segment. This body has them modelled separately.'},
  'VH_F_left_posterior_bronchopulmonary_segment':      {n: 'B2',  t: 'Posterior',       lobe: 'lu', side: 'L'},
  'VH_F_left_anterior_bronchopulmonary_segment':       {n: 'B3',  t: 'Anterior',        lobe: 'lu', side: 'L'},
  'VH_F_lingula_superior_bronchopulmonary_segment':    {n: 'B4',  t: 'Superior lingular', lobe: 'lu', side: 'L', note: 'The <b>lingula</b> is the left lung&rsquo;s answer to the right middle lobe &mdash; but it belongs to the <b>upper</b> lobe, not to a lobe of its own.'},
  'VH_F_lingula_inferior_bronchopulmonary_segment':    {n: 'B5',  t: 'Inferior lingular', lobe: 'lu', side: 'L'},
  /* left lower */
  'VH_F_left_superior_bronchopulmonary_segment':       {n: 'B6',  t: 'Superior',        lobe: 'll', side: 'L'},
  'VH_F_left_medial_basal_bronchopulmonary_segment':   {n: 'B7',  t: 'Medial basal',    lobe: 'll', side: 'L', note: 'On the left, B7 and B8 usually share one stem as the <b>anteromedial basal</b> segment.'},
  'VH_F_left_anterior_basal_bronchopulmonary_segment': {n: 'B8',  t: 'Anterior basal',  lobe: 'll', side: 'L'},
  'VH_F_left_lateral_basal_bronchopulmonary_segment':  {n: 'B9',  t: 'Lateral basal',   lobe: 'll', side: 'L'},
  'VH_F_left_posterior_basal_bronchopulmonary_segment':{n: 'B10', t: 'Posterior basal', lobe: 'll', side: 'L'}
};
const LOBE = {
  ru: {t: 'Right upper lobe',  c: 0xe8795c},
  rm: {t: 'Right middle lobe', c: 0xe3b94f},
  rl: {t: 'Right lower lobe',  c: 0x4f9bd4},
  lu: {t: 'Left upper lobe',   c: 0x6cc08a},
  ll: {t: 'Left lower lobe',   c: 0x9a7fd0}
};
/* a distinct hue per segment, so "colour by segment" reads as 20 parts not 5 */
const HUE = ['#e8795c','#f0a07e','#c95a3f','#e3b94f','#c9983a','#4f9bd4','#75b8e4','#357fb8','#8fd0f0','#2a6a9c',
             '#6cc08a','#95d6ab','#49a46a','#b6e0c4','#2f8a52','#9a7fd0','#b8a2e0','#7a5cb8','#d0c2ec','#5e3f9c'];
return {SEG, LOBE, HUE};
})();

IX.lungseg = root => {
  const page = root.closest('.pin') || root.parentElement;
  const cv = $('canvas', root);
  const msg   = $('[data-k=msg]', page);
  const chips = $('[data-k=chips]', page);
  const score = $('[data-k=score]', page);
  const SEG = LUNGSEG.SEG, LOBE = LUNGSEG.LOBE, HUE = LUNGSEG.HUE;
  const KEYS = Object.keys(SEG);
  const label = k => SEG[k].t + ' (' + SEG[k].n + ')';
  const full  = k => SEG[k].t + ' segment, ' + LOBE[SEG[k].lobe].t.toLowerCase() + ' (' + SEG[k].n + ')';

  let mode = 'lobe', side = 'R', sel = null, iso = 0;
  let quiz = null, right = 0, asked = 0, done = [];

  const say = h => { if (msg) msg.innerHTML = h; };
  const blurb = m => m === 'lobe'
    ? (side === 'R'
       ? `Coloured by <b>lobe</b>. Three segments in the upper, two in the middle, five in the lower &mdash; <b>10 on the right</b>. Tap any segment to name it.`
       : `Coloured by <b>lobe</b>. Five segments in the upper lobe (two of them the <b>lingula</b>) and five in the lower &mdash; <b>10 on the left</b>, in two lobes rather than three. Tap any segment to name it.`)
    : (side === 'R'
       ? `Coloured by <b>segment</b>: 10 on the right. Tap one to name it.`
       : `Coloured by <b>segment</b>: 10 on the left, with the lingula counted into the upper lobe. Tap one to name it.`);
  const paintChips = () => {
    if (!chips) return;
    if (mode === 'quiz'){ chips.innerHTML = ''; return; }
    const ks = KEYS.filter(k => SEG[k].side === side);
    chips.innerHTML = ks.map(k => {
      const c = mode === 'lobe' ? '#' + LOBE[SEG[k].lobe].c.toString(16).padStart(6, '0') : HUE[KEYS.indexOf(k) % 20];
      return `<button class="sgc${k === sel ? ' on' : ''}" data-s="${k}"><i style="background:${c}"></i>${label(k)}</button>`;
    }).join('');
  };
  const nextQ = () => {
    const pool = KEYS.filter(k => SEG[k].side === side && done.indexOf(k) < 0);
    if (!pool.length){
      quiz = null;
      say(`<b>All ${asked} done.</b> ${right} right first time. Switch sides, or go back to Explore.`);
      return;
    }
    quiz = pool[Math.floor(Math.random() * pool.length)];
    asked++;
    say(`<b>Find it:</b> the <b>${full(quiz)}</b>. Rotate the lung and tap the segment.`);
  };
  const setMode = m => {
    mode = m; sel = null; iso = 0;
    $$('[data-k=mode] button', page).forEach(b => b.classList.toggle('on', b.dataset.v === m));
    if (score) score.hidden = m !== 'quiz';
    if (m === 'quiz'){ right = 0; asked = 0; done = []; nextQ(); }
    else say(blurb(m));
    paintChips(); dirty = 1;
  };

  $$('[data-k=mode] button', page).forEach(b => b.onclick = () => setMode(b.dataset.v));
  $$('[data-k=side] button', page).forEach(b => b.onclick = () => {
    $$('[data-k=side] button', page).forEach(x => x.classList.toggle('on', x === b));
    side = b.dataset.v; sel = null; iso = 0;
    if (mode === 'quiz'){ right = 0; asked = 0; done = []; nextQ(); }
    if (mode !== 'quiz') say(blurb(mode));
    paintChips(); if (loaded){ recentre(); repaint(); } dirty = 1;
  });
  if (chips) chips.onclick = e => {
    const b = e.target.closest('[data-s]'); if (!b) return;
    pick(b.dataset.s, 1);
  };

  if (!window.THREE || !THREE.GLTFLoader){ root.classList.add('fail'); return {tick(){}}; }

  const S = P3.scene3(cv, {yaw: -.45, dist: 8.4, spin: .10, exposure: 1.0}), T = S.THREE;
  const grp = new T.Group(); S.pivot.add(grp);
  const ray = new T.Raycaster(), ndc = new T.Vector2();
  const meshes = [];            // {k, mesh, base}
  let dirty = 1, loaded = 0, failed = 0, down = null;
  const mid = {}; let root3 = null;
  /* offsets are measured in grp space while the model sits at the origin,
     so they stay correct however the pivot is rotating */
  function recentre(){
    const c = mid[side]; if (!c || !root3) return;
    root3.position.set(-c.x, -c.y, -c.z);
  }

  const matFor = c => new T.MeshStandardMaterial({color: c, roughness: .55, metalness: .02});
  const GHOST = new T.MeshStandardMaterial({color: 0x8b95a3, transparent: true, opacity: .10,
    depthWrite: false, side: T.DoubleSide});

  function colourOf(k){
    if (mode === 'segment') return new T.Color(HUE[KEYS.indexOf(k) % 20]).getHex();
    return LOBE[SEG[k].lobe].c;
  }
  function repaint(){
    meshes.forEach(m => {
      const s = SEG[m.k], on = s.side === side;
      const hidden = iso && sel && m.k !== sel;
      if (!on || hidden){ m.mesh.material = GHOST; m.mesh.visible = !hidden || m.k === sel; if (hidden) m.mesh.visible = false; return; }
      m.mesh.visible = true;
      let c = colourOf(m.k);
      if (mode === 'quiz') c = (done.indexOf(m.k) >= 0) ? 0x3f8f63 : 0x9aa4b0;
      m.base.color.setHex(c);
      /* selected: keep its own hue, lift it and add a glow, so it reads on cream */
      if (m.k === sel){ m.base.color.offsetHSL(0, .06, .13); m.base.emissive.setHex(0x2b3b4d); }
      else m.base.emissive.setHex(0x000000);
      m.mesh.material = m.base;
    });
  }
  function pick(k, fromChip){
    if (mode === 'quiz'){
      if (!quiz) return;
      if (k === quiz){
        if (done.indexOf(k) < 0){ done.push(k); right++; }
        say(`<b>Yes.</b> ${full(k)}.${SEG[k].note ? ' ' + SEG[k].note : ''}`);
        sel = k; repaint(); dirty = 1;
        setTimeout(() => { sel = null; nextQ(); repaint(); dirty = 1; }, 1400);
      } else {
        say(`<b>Not that one</b> &mdash; that is the ${full(k)}. Looking for the <b>${full(quiz)}</b>.`);
        sel = k; repaint(); dirty = 1;
      }
      if (score) score.textContent = right + ' / ' + asked;
      return;
    }
    sel = (sel === k && !fromChip) ? null : k;
    if (sel){
      const s = SEG[sel];
      say(`<b>${full(sel)}.</b> ${s.note || ''} <span class="dim">Tap it again to deselect, or use <b>Isolate</b> to see it alone.</span>`);
    } else say('Tap any segment to name it.');
    paintChips(); repaint(); dirty = 1;
  }

  const isoBtn = $('[data-k=iso]', page);
  if (isoBtn) isoBtn.onclick = () => {
    if (!sel){ say('Pick a segment first, then isolate it.'); return; }
    iso = !iso; isoBtn.classList.toggle('on', !!iso); repaint(); dirty = 1;
  };

  cv.addEventListener('pointerdown', e => { down = {x: e.clientX, y: e.clientY}; });
  cv.addEventListener('pointerup', e => {
    if (!down) return;
    const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y); down = null;
    if (moved > 6 || !loaded) return;                       // a drag, not a tap
    const r = cv.getBoundingClientRect();
    ndc.x = ((e.clientX - r.left) / r.width) * 2 - 1;
    ndc.y = -((e.clientY - r.top) / r.height) * 2 + 1;
    ray.setFromCamera(ndc, S.cam);
    const hits = ray.intersectObjects(meshes.filter(m => m.mesh.visible).map(m => m.mesh), false);
    if (hits.length){ const h = meshes.find(m => m.mesh === hits[0].object); if (h) pick(h.k, 0); }
  });

  say('Loading the lung&hellip;');
  const loader = new T.GLTFLoader();
  try { loader.setMeshoptDecoder(T.MeshoptDecoder); } catch (e){}
  loader.load('models/lung.glb', g => {
    g.scene.traverse(o => {
      if (!o.isMesh) return;
      const k = o.name || (o.parent && o.parent.name) || '';
      if (SEG[k]){ o.material = matFor(0xcccccc); meshes.push({k, mesh: o, base: o.material}); }
      else o.visible = false;
    });
    if (!meshes.length){ failed = 1; root.classList.add('fail'); say('The lung model loaded but carried no segments.'); return; }
    /* scale into the scene's unit space, using both lungs so the two sides
       stay the same size; recentre per side so the active lung fills the frame */
    const box = new T.Box3();
    meshes.forEach(m => box.expandByObject(m.mesh));
    const sz = box.getSize(new T.Vector3());
    const k = 3.5 / Math.max(sz.x, sz.y, sz.z);
    g.scene.scale.setScalar(k);
    g.scene.position.set(0, 0, 0);
    g.scene.updateMatrixWorld(true);          // still detached: world == grp space
    ['R', 'L'].forEach(sd => {
      const b2 = new T.Box3();
      meshes.filter(m => SEG[m.k].side === sd).forEach(m => b2.expandByObject(m.mesh));
      mid[sd] = b2.getCenter(new T.Vector3());
    });
    root3 = g.scene; grp.add(g.scene);
    loaded = 1; setMode('lobe'); recentre(); repaint(); dirty = 1;
  }, undefined, () => { failed = 1; root.classList.add('fail'); say('The lung model could not be loaded.'); });

  return {
    tick(dt){ if (!failed) S.frame(dt); dirty = 0; },
    dispose(){ S.dispose(); }
  };
};
