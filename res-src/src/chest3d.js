/* ---------- 3D x-ray chest (three.js, all geometry generated in code) ---------- */
IX.chest = root => {
  const cv = $('canvas', root), phEl = $('[data-k=ph]', root), prEl = $('[data-k=pr]', root), page = root.closest('.pin'), msg = $('[data-k=msg]', page);
  let forced = false, ctl = 'auto', ph = 'in', p = 0, L = 0;
  const seg = (k, fn) => $$(`[data-k=${k}] button`, page).forEach(b => b.onclick = () => { $$(`[data-k=${k}] button`, page).forEach(x => x.classList.toggle('on', x === b)); fn(b.dataset.v); });
  seg('mode', v => { forced = v === 'forced'; });
  seg('ctl', v => { ctl = v; if (v !== 'auto' && ph !== v){ ph = v; p = 0; } });
  const chips = {}; $$('[data-g]', page).forEach(c => chips[c.dataset.g] = c);
  const glow = {dia: 0, ext: 0, acc: 0, int: 0, abd: 0};
  let gl = null;
  const T3 = window.THREE;
  if (T3){ try { gl = build3D(T3); } catch (e){ console.warn('3D unavailable', e); gl = null; } }
  if (!gl) root.classList.add('fail');

  function logic(dt){
    const dur = ph === 'in' ? (forced ? 1.6 : 1.3) : ph === 'out' ? (forced ? 1.8 : 1.7) : .7;
    p += dt / dur;
    if (p >= 1){ if (ctl === 'auto'){ ph = ph === 'in' ? 'out' : ph === 'out' ? (forced ? 'in' : 'pause') : 'in'; p = 0; } else p = 1; }
    const lo = forced ? -1 : 0, hi = forced ? 1 : .45, e = ease(p);
    const target = ph === 'in' ? lo + (hi - lo) * e : ph === 'out' ? hi - (hi - lo) * e : lo;
    L += (target - L) * Math.min(1, dt * 9);
    const moving = p < 1 && ph !== 'pause', s = moving ? Math.sin(Math.PI * p) : 0;
    const press = ph === 'in' ? -(forced ? 20 : 1) * s : ph === 'out' ? (forced ? 30 : 1) * s : 0;
    const act = {dia: ph === 'in', ext: ph === 'in', acc: ph === 'in' && forced, int: ph === 'out' && forced, abd: ph === 'out' && forced};
    for (const k in glow){ glow[k] += ((act[k] ? 1 : 0) - glow[k]) * Math.min(1, dt * 7); chips[k].className = 'chip sm' + (act[k] ? (k === 'int' ? ' lit2' : k === 'abd' ? ' lit3' : ' lit') : ''); }
    const name = ph === 'in' ? (forced ? 'Forced inspiration' : 'Inspiration') : ph === 'out' ? (forced ? 'Forced expiration' : 'Expiration') : 'Expiratory pause';
    const kind = ph === 'pause' ? 'rest' : ph === 'in' || forced ? 'active' : 'passive';
    const h = name + '<small>' + kind + (p >= 1 && ctl !== 'auto' ? ' · held' : '') + '</small>'; if (phEl.innerHTML !== h) phEl.innerHTML = h;
    const pv = Math.abs(press) < .05 ? '0' : (press > 0 ? '+' : '−') + (forced ? Math.round(Math.abs(press)) : Math.abs(press).toFixed(1)); if (prEl.textContent !== pv) prEl.textContent = pv;
    const m = ph === 'pause' ? '<b>Rest.</b> A short pause after expiration, about 0.7 s.'
      : ph === 'in' && !forced ? '<b>Diaphragm contracts and flattens</b>: the vertical diameter increases (about 75% of the increase in chest size). <b>External intercostals</b> elevate the ribs and protrude them forward: transverse and anteroposterior diameters. Pressure falls to −1 mmHg and air rushes in until pressure equalizes.'
      : ph === 'out' && !forced ? '<b>Nothing contracts.</b> The diaphragm and external intercostals relax, all dimensions decrease, pressure rises to about +1 mmHg and air is pumped out.'
      : ph === 'in' ? '<b>Accessory muscles join in</b>: sternocleidomastoid, scaleni, pectoralis minor, serratus anterior and latissimus dorsi increase the thoracic volume further. Pressure falls to about −20 mmHg.'
      : '<b>Now expiration is active.</b> Abdominal muscles raise intra-abdominal pressure and push the diaphragm up; internal intercostals pull the ribs downward and inward. Pressure rises to about +30 mmHg.';
    if (msg.innerHTML !== m && msg.dataset.m !== ph + forced){ msg.innerHTML = m; msg.dataset.m = ph + forced; }
    if (moving) Snd.ask(s * (forced ? 1 : .6), ph === 'in');
    return {vol: (L - lo) / (hi - lo)};
  }

  function build3D(THREE){
    const renderer = new THREE.WebGLRenderer({canvas: cv, antialias: true, alpha: false, powerPreference: 'default'});
    renderer.setClearColor(0x04060b, 1);
    const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(30, 1, .1, 60), pivot = new THREE.Group(); scene.add(pivot);
    const VS = 'varying vec3 vN;varying vec3 vV;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}';
    const FS = 'uniform vec3 uColor;uniform vec3 uGlowColor;uniform float uPow;uniform float uBase;uniform float uGain;uniform float uGlow;varying vec3 vN;varying vec3 vV;void main(){float f=pow(1.-abs(dot(normalize(vN),normalize(vV))),uPow);gl_FragColor=vec4(uColor*(uBase+f*uGain)+uGlowColor*uGlow*(.3+.9*f),1.);}';
    const xray = (color, o = {}) => new THREE.ShaderMaterial({vertexShader: VS, fragmentShader: FS, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
      uniforms: {uColor: {value: new THREE.Color(color)}, uGlowColor: {value: new THREE.Color(o.glow || '#ff8a2a')}, uPow: {value: o.pow || 2.2}, uBase: {value: o.base === undefined ? .05 : o.base}, uGain: {value: o.gain === undefined ? 1 : o.gain}, uGlow: {value: 0}}});
    const V = (x, y, z) => new THREE.Vector3(x, y, z);
    const tube = (pts, r, mat, parent = pivot) => { const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 28, r, 6, false), mat); parent.add(m); return m; };
    const bone = xray('#cfe0ff', {pow: 1.6, base: .1, gain: .75});

    // skin shell
    const prof = [[.2, 2.15], [.23, 1.82], [.5, 1.66], [1.22, 1.5], [1.32, 1.2], [1.2, .4], [1.06, -.5], [.98, -1.3], [1.0, -2.0]].map(a => new THREE.Vector2(a[0], a[1]));
    const skin = new THREE.Mesh(new THREE.LatheGeometry(new THREE.SplineCurve(prof).getPoints(40), 40), xray('#7fb2ff', {pow: 3.2, base: 0, gain: .34})); skin.scale.z = .66; pivot.add(skin);

    // spine
    const vg = new THREE.CylinderGeometry(.115, .115, .17, 12), spineMat = xray('#cfe0ff', {pow: 2, base: .03, gain: .4});
    for (let i = 0; i < 17; i++){ const v = new THREE.Mesh(vg, spineMat); v.position.set(0, 2.05 - i * .245, -.62 + .05 * Math.sin(i * .33)); pivot.add(v); }

    // ribs 1-10, each hinged at the spine
    const S = [.55, .68, .79, .87, .93, .97, .99, 1, .98, .94], END = [.93, .93, .93, .93, .93, .93, .92, .86, .8, .72], ribs = [], K = 16;
    const icMat = xray('#ff8a2a', {pow: 1.2, base: 0, gain: 0}); icMat.uniforms.uGlow.value = 0;
    const ribPts = (i, sx, dy = 0) => { const rx = .92 * S[i], rz = .62 * S[i], drop = .30 + .035 * i, a = []; for (let k = 0; k <= K; k++){ const th = Math.PI * (.08 + (END[i] - .08) * k / K); a.push(V(sx * rx * Math.sin(th), dy - drop * Math.pow((1 - Math.cos(th)) / 2, 1.1), rz * (1 - Math.cos(th)))); } return a; };
    for (let i = 0; i < 10; i++){
      const g = new THREE.Group(); g.position.set(0, 1.15 - i * .215, -.55); pivot.add(g); ribs.push(g);
      for (const sx of [1, -1]){
        const a = ribPts(i, sx); tube(a, .034, bone, g);
        if (i < 9){ const b = ribPts(i + 1, sx, -.215), pos = [], idx = []; for (let k = 2; k <= K; k++){ pos.push(a[k].x, a[k].y, a[k].z, b[k].x, b[k].y, b[k].z); }
          for (let k = 0; k < K - 2; k++){ const o = k * 2; idx.push(o, o + 1, o + 2, o + 2, o + 1, o + 3); }
          const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); geo.setIndex(idx); geo.computeVertexNormals(); g.add(new THREE.Mesh(geo, icMat)); }
      }
    }
    const front = i => { const a = ribPts(i, 1)[K]; return V(0, a.y, a.z); };
    const stern = new THREE.Mesh(new THREE.BoxGeometry(.2, 1, .06), bone); pivot.add(stern);
    const f0 = front(0).add(ribs[0].position);
    for (const sx of [1, -1]) tube([V(sx * .1, f0.y + .06, f0.z + .02), V(sx * .55, f0.y + .2, f0.z + .06), V(sx * 1.02, 1.3, -.12)], .04, bone);

    // lungs: apex at the local origin so they stretch downward
    const lungMat = xray('#ff8d9c', {pow: 1.3, base: .1, gain: .7}), lungs = [];
    for (const sx of [1, -1]){
      const g = new THREE.SphereGeometry(1, 36, 28), a = g.attributes.position;
      for (let i = 0; i < a.count; i++){ let x = a.getX(i), y = a.getY(i), z = a.getZ(i); const tp = 1 - .42 * Math.max(0, y) ** 1.5; x *= tp; z *= tp; if (x * sx < 0) x *= .42; if (y < -.55) y = -.55 - (y + .55) * .25 + .22 * (1 - (x * x + z * z)); a.setXYZ(i, x, y - 1, z); }
      g.computeVertexNormals(); const m = new THREE.Mesh(g, lungMat); m.position.set(sx * .47, 1.02, -.02); pivot.add(m); lungs.push(m);
    }

    // diaphragm dome
    const diaMat = xray('#ff6a5a', {pow: 1.5, base: .04, gain: .4, glow: '#ff7a1a'});
    const dia = new THREE.Mesh(new THREE.SphereGeometry(1, 36, 14, 0, Math.PI * 2, 0, Math.PI / 2), diaMat); dia.position.set(0, -1.36, .02); pivot.add(dia);

    // abdominal wall (front) for forced expiration
    const abdMat = xray('#3ddc97', {pow: 1.2, base: 0, gain: 0, glow: '#3ddc97'});
    const abd = new THREE.Mesh(new THREE.CylinderGeometry(.9, .9, 1.0, 24, 1, true, -1.25, 2.5), abdMat); abd.position.set(0, -1.72, 0); abd.scale.z = .68; pivot.add(abd);

    // accessory muscles (schematic fibres)
    const accMat = xray('#ff8a2a', {pow: 1.2, base: 0, gain: 0}), acc = new THREE.Group(); pivot.add(acc);
    for (const sx of [1, -1]){
      tube([V(sx * .34, 2.1, -.2), V(sx * .22, 1.6, .05), V(sx * .1, f0.y + .08, f0.z + .03)], .05, accMat, acc);                           // sternocleidomastoid
      tube([V(sx * .1, 1.95, -.5), V(sx * .3, 1.5, -.3), V(sx * .46, 1.12, -.2)], .04, accMat, acc);                                         // scaleni
      for (const j of [0, 1, 2]) tube([V(sx * .98, 1.32, .1), V(sx * .8, .9 - j * .12, .34), V(sx * .62, .52 - j * .22, .5 + j * .04)], .03, accMat, acc);   // pectoralis minor
      for (const j of [0, 1, 2, 3]) tube([V(sx * 1.0, .75 - j * .1, -.5), V(sx * 1.02, .45 - j * .2, -.12), V(sx * .93, .2 - j * .27, .2)], .028, accMat, acc); // serratus anterior
      for (const j of [0, 1, 2]) tube([V(sx * .08, -.4 - j * .4, -.7), V(sx * .75, .2 - j * .15, -.72), V(sx * 1.12, 1.1, -.25)], .032, accMat, acc);        // latissimus dorsi
    }

    // bronchial tree with a distance attribute so the air front can light it up
    let seed = 7; const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
    const pos = [], nor = [], dst = [], idx = []; let maxD = 0;
    function segm(a, b, r0, r1, d0){
      const dir = b.clone().sub(a), len = dir.length(); dir.normalize();
      const u = V(dir.y, -dir.x, .01).cross(dir).normalize(), v = dir.clone().cross(u), base = pos.length / 3, N = 6;
      for (let e = 0; e < 2; e++){ const q = e ? b : a, r = e ? r1 : r0; for (let j = 0; j < N; j++){ const an = j / N * Math.PI * 2, n = u.clone().multiplyScalar(Math.cos(an)).addScaledVector(v, Math.sin(an)); pos.push(q.x + n.x * r, q.y + n.y * r, q.z + n.z * r); nor.push(n.x, n.y, n.z); dst.push(d0 + e * len); } }
      for (let j = 0; j < N; j++){ const a0 = base + j, a1 = base + (j + 1) % N; idx.push(a0, a0 + N, a1, a1, a0 + N, a1 + N); }
      maxD = Math.max(maxD, d0 + len); return d0 + len;
    }
    function grow(a, dir, len, r, d, depth, sx){
      const b = a.clone().addScaledVector(dir, len), d1 = segm(a, b, r, r * .78, d); if (!depth) return;
      const c = V(sx * .47, .05, -.02), inside = q => ((q.x - c.x) / .33) ** 2 + ((q.y - c.y) / .82) ** 2 + ((q.z - c.z) / .36) ** 2 < 1;
      for (let k = 0; k < 2; k++){
        let best = null;
        for (let t = 0; t < 10; t++){ const nd = dir.clone().multiplyScalar(.75).add(V(rnd() - .5 + (k ? .25 : -.25) * sx, rnd() - .62, rnd() - .5).multiplyScalar(1.5)).normalize(); const q = b.clone().addScaledVector(nd, len * .8); if (inside(q)){ best = nd; break; } best = best || nd; }
        if (inside(b.clone().addScaledVector(best, len * .8)) || depth > 3) grow(b, best, len * .8, r * .78, d1, depth - 1, sx);
      }
    }
    const carina = V(0, .78, -.1), d0 = segm(V(0, 2.0, -.12), carina, .075, .068, 0);
    for (const sx of [1, -1]){ const hil = V(sx * .26, .5, -.08), d1 = segm(carina, hil, .056, .05, d0); for (const dv of [V(sx * .5, .75, 0), V(sx * .55, -.6, .1), V(sx * .2, -1, -.1)]) grow(hil, dv.normalize(), .36, .04, d1, 5, sx); }
    const tg = new THREE.BufferGeometry(); tg.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); tg.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3)); tg.setAttribute('aD', new THREE.Float32BufferAttribute(dst, 1)); tg.setIndex(idx);
    const treeMat = new THREE.ShaderMaterial({transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, uniforms: {uFront: {value: 0}, uT: {value: 0}},
      vertexShader: 'attribute float aD;varying float vD;varying vec3 vN;varying vec3 vV;void main(){vD=aD;vec4 mv=modelViewMatrix*vec4(position,1.);vN=normalize(normalMatrix*normal);vV=normalize(-mv.xyz);gl_Position=projectionMatrix*mv;}',
      fragmentShader: 'uniform float uFront;uniform float uT;varying float vD;varying vec3 vN;varying vec3 vV;void main(){float f=pow(1.-abs(dot(normalize(vN),normalize(vV))),1.4);float lit=smoothstep(uFront,uFront-.45,vD);float edge=exp(-pow((vD-uFront)*5.,2.));float sp=.75+.25*sin(vD*26.-uT*9.);vec3 c=vec3(.35,.5,.8)*(.1+.35*f)+vec3(.65,.85,1.)*lit*sp*(.55+.6*f)+vec3(1.)*edge*.8;gl_FragColor=vec4(c,1.);}'});
    pivot.add(new THREE.Mesh(tg, treeMat));

    // labels
    const labs = [['Diaphragm', V(0, -.72, .5), 'dia', ''], ['External intercostals', V(.93, .0, .25), 'ext', ''], ['Sternocleidomastoid', V(-.24, 1.72, .05), 'acc', ''], ['Scaleni', V(.3, 1.5, -.3), 'acc', ''],
      ['Pectoralis minor', V(-.8, .88, .36), 'acc', ''], ['Serratus anterior', V(1.02, .3, -.1), 'acc', ''], ['Latissimus dorsi', V(-.8, -.1, -.72), 'acc', ''],
      ['Internal intercostals', V(.93, .0, .25), 'int', 'v'], ['Abdominal muscles', V(0, -1.75, .62), 'abd', 'g']]
      .map(a => { const el = document.createElement('span'); el.className = 'lab ' + a[3]; el.textContent = a[0]; root.appendChild(el); return {el, at: a[1], g: a[2]}; });

    // camera + drag
    let yaw = 0, pitch = .05, user = 0, drag = null, W = 0, H = 0, tt = 0;
    cv.addEventListener('pointerdown', e => { drag = {x: e.clientX, y: e.clientY}; cv.setPointerCapture(e.pointerId); user = 1e9; });
    cv.addEventListener('pointermove', e => { if (!drag) return; yaw += (e.clientX - drag.x) * .012; pitch = Math.max(-.6, Math.min(.6, pitch + (e.clientY - drag.y) * .008)); drag = {x: e.clientX, y: e.clientY}; });
    const end = () => { if (drag){ drag = null; user = 4; } }; cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', end);
    const tmp = V(0, 0, 0), up = V(0, 1, 0);

    function render(dt, st){
      const r = cv.getBoundingClientRect(), w = Math.round(r.width), h = Math.round(r.height); if (!w) return;
      if (w !== W || h !== H){ W = w; H = h; renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1)); renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
      tt += dt; if (!drag){ if (user > 0 && user < 1e8) user -= dt; if (user <= 0) yaw += (Math.sin(tt * .35) * .7 - yaw) * Math.min(1, dt * 1.2); }
      pivot.rotation.set(pitch, yaw, 0); cam.position.set(0, .2, 9.1); cam.lookAt(0, .08, 0);
      const up_ = Math.max(0, L), dn = Math.max(0, -L);
      const phi = -.21 * up_ + .09 * dn;
      ribs.forEach(g => { g.rotation.x = phi; g.scale.x = 1 + .05 * L; });
      const top = front(0).applyAxisAngle(V(1, 0, 0), phi).add(ribs[0].position), bot = front(6).applyAxisAngle(V(1, 0, 0), phi).add(ribs[6].position);
      stern.position.copy(top).add(bot).multiplyScalar(.5); tmp.copy(top).sub(bot); stern.scale.y = tmp.length() * 1.12; stern.quaternion.setFromUnitVectors(up, tmp.normalize());
      const dh = .6 - .34 * up_ + .16 * dn; dia.scale.set(.9 * (1 + .04 * L), dh, .6 * (1 + .05 * L));
      const apex = -1.36 + dh, sy = (1.02 - (apex - .1)) / 2 / .79;
      lungs.forEach(m => m.scale.set(.4 * (1 + .08 * L), sy * .79, .46 * (1 + .09 * L)));
      abd.scale.z = .68 * (1 - .1 * dn + .04 * up_);
      diaMat.uniforms.uGlow.value = glow.dia * .9; abdMat.uniforms.uGlow.value = glow.abd * .8; accMat.uniforms.uGlow.value = glow.acc * .95;
      const ic = Math.max(glow.ext, glow.int); icMat.uniforms.uGlow.value = ic * .5; icMat.uniforms.uGlowColor.value.set(glow.int > glow.ext ? '#9a6bff' : '#ff8a2a');
      lungMat.uniforms.uGain.value = .6 + .3 * st.vol; lungMat.uniforms.uBase.value = .08 + .08 * st.vol;
      treeMat.uniforms.uFront.value = .55 + st.vol * (maxD + .1); treeMat.uniforms.uT.value = tt;
      renderer.render(scene, cam);
      pivot.updateMatrixWorld();
      for (const l of labs){ const on = glow[l.g] > .5; if (on){ tmp.copy(l.at).applyMatrix4(pivot.matrixWorld).project(cam); l.el.style.transform = `translate(${((tmp.x * .5 + .5) * W).toFixed(1)}px,${((-tmp.y * .5 + .5) * H).toFixed(1)}px) translate(-50%,-50%)`; } l.el.style.opacity = on ? 1 : 0; }
    }
    try { cam.position.set(0, .2, 9.1); renderer.compile(scene, cam); } catch (e){}
    return {render, dispose(){ renderer.dispose(); try { renderer.forceContextLoss(); } catch (e){} }};
  }
  return {tick(dt){ const st = logic(dt); if (gl) gl.render(dt, st); }, dispose(){ if (gl) gl.dispose(); }};
};
