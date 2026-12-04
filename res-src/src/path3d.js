/* ---------- 3D pathology models (three.js; all geometry, colour and relief generated in code) ---------- */
/* shared: noise, lung surface, lobes, scene */
const P3 = (() => {
const T = () => window.THREE;
/* ---- value noise ---- */
const PERM = new Uint8Array(512); (() => { const p = []; for (let i = 0; i < 256; i++) p.push(i);
  let s = 1337; const rnd = () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
  for (let i = 255; i > 0; i--){ const j = Math.floor(rnd() * (i + 1)); [p[i], p[j]] = [p[j], p[i]]; }
  for (let i = 0; i < 512; i++) PERM[i] = p[i & 255]; })();
const fade = t => t * t * t * (t * (t * 6 - 15) + 10);
const lerp = (a, b, t) => a + (b - a) * t;
const grad = (h, x, y, z) => { const u = h < 8 ? x : y, v = h < 4 ? y : (h === 12 || h === 14 ? x : z);
  return ((h & 1) ? -u : u) + ((h & 2) ? -v : v); };
function noise(x, y, z){
  const X = Math.floor(x) & 255, Y = Math.floor(y) & 255, Z = Math.floor(z) & 255;
  x -= Math.floor(x); y -= Math.floor(y); z -= Math.floor(z);
  const u = fade(x), v = fade(y), w = fade(z);
  const A = PERM[X] + Y, AA = PERM[A] + Z, AB = PERM[A + 1] + Z, B = PERM[X + 1] + Y, BA = PERM[B] + Z, BB = PERM[B + 1] + Z;
  return lerp(lerp(lerp(grad(PERM[AA] & 15, x, y, z), grad(PERM[BA] & 15, x - 1, y, z), u),
                   lerp(grad(PERM[AB] & 15, x, y - 1, z), grad(PERM[BB] & 15, x - 1, y - 1, z), u), v),
              lerp(lerp(grad(PERM[AA + 1] & 15, x, y, z - 1), grad(PERM[BA + 1] & 15, x - 1, y, z - 1), u),
                   lerp(grad(PERM[AB + 1] & 15, x, y - 1, z - 1), grad(PERM[BB + 1] & 15, x - 1, y - 1, z - 1), u), v), w);
}
const fbm = (x, y, z, oct = 4, g = .5) => { let a = 1, f = 1, s = 0, n = 0; for (let i = 0; i < oct; i++){ s += a * noise(x * f, y * f, z * f); n += a; a *= g; f *= 2; } return s / n; };

/* ---- lung surface ---------------------------------------------------- */
const KEY = [[0, 1.02], [.16, 1.08], [.34, 1.05], [.52, .98], [.68, .90], [.82, .79], [.93, .66], [1, .56]];
function prof(t){
  t = Math.max(0, Math.min(1, t));
  for (let i = 1; i < KEY.length; i++) if (t <= KEY[i][0]){
    const a = KEY[i - 1], b = KEY[i], u = (t - a[0]) / (b[0] - a[0]);
    return lerp(a[1], b[1], u * u * (3 - 2 * u));
  }
  return KEY[KEY.length - 1][1];
}
/* dir: unit vector on a sphere. side: +1 right, -1 left. medial is -x before the flip. */
function surf(dx, dy, dz, side){
  const t = (dy + 1) / 2, w = prof(t);
  let X = dx * w, Z = dz * w, Y = dy * 1.44;
  Z *= Z > 0 ? .84 : 1.02;                        // posterior a little deeper
  if (X < 0) X *= .56;                            // flat mediastinal surface
  const rad = Math.hypot(X, Z);
  /* diaphragmatic surface: concave, meeting the costal surface at a sharp inferior border */
  const floor = -1.42 + .74 * Math.max(0, 1 - Math.pow(rad / .90, 1.8));
  if (Y < floor) Y = floor;
  /* apex tips forward and medially, as it sits behind the clavicle */
  if (Y > .78){ const u = (Y - .78) / .66; Z += u * u * .16; X += u * u * .05; }
  /* hilum: a shallow dent in the middle of the medial surface */
  if (X < -.10){
    const hy = (Y - .10) / .42, hz = (Z + .02) / .46, d2 = hy * hy + hz * hz;
    if (d2 < 1){ const k = (1 - d2) * (1 - d2); X += .20 * k; }
  }
  /* left lung: cardiac notch. A clamp on how far forward the anterior border may reach,
     so the surface can never fold through itself. */
  if (side < 0){
    const ky = Math.max(0, 1 - Math.pow(Math.abs((Y + .16) / .52), 1.6));   // tallest at mid height
    const kx = Math.max(0, 1 - Math.pow(Math.max(0, (X + .34) / .60), 1.5)); // medial half only
    const k = ky * kx;
    if (k > 0){ const lim = .95 - .62 * k; if (Z > lim) Z = lim; }
  }
  return [X * side, Y, Z];
}

/* ---- fissures, in world coordinates after the side flip ---------------- */
const OBL = (() => { const n = [0, -.82, -.57], L = Math.hypot(n[0], n[1], n[2]); return [n[0] / L, n[1] / L, n[2] / L]; })();
const OBL_D = .02, HOR_Y = .13;

/* ---- one lung: a single closed mesh, fissures cut in as grooves -------- */
function lungGeo(THREE, side, o = {}){
  const seg = o.seg || 190;
  const g = new THREE.SphereGeometry(1, seg, Math.round(seg * .78));
  const p = g.attributes.position, n = p.count;
  const dirs = new Float32Array(n * 3), base = new Float32Array(n * 3), lobe = new Uint8Array(n);
  const col = new Float32Array(n * 3);
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  for (let i = 0; i < n; i++){
    const dx = p.getX(i), dy = p.getY(i), dz = p.getZ(i);
    dirs[i * 3] = dx; dirs[i * 3 + 1] = dy; dirs[i * 3 + 2] = dz;
    const v = surf(dx, dy, dz, side);
    /* which lobe */
    const so = v[0] * OBL[0] * side + v[1] * OBL[1] + v[2] * OBL[2] - OBL_D;
    let id = 0;                                   // 0 upper, 1 middle, 2 lower
    if (so > 0) id = 2; else if (side > 0 && v[1] < HOR_Y) id = 1;
    lobe[i] = id;
    base[i * 3] = v[0]; base[i * 3 + 1] = v[1]; base[i * 3 + 2] = v[2];
  }
  g.userData = {dirs, base, lobe, side, n};
  return g;
}
/* groove depth at a vertex: 0 away from a fissure, 1 in the middle of one */
function fissure(v, side, lobeId){
  const GW = .055;
  const so = v[0] * OBL[0] * side + v[1] * OBL[1] + v[2] * OBL[2] - OBL_D;
  let f = Math.max(0, 1 - Math.abs(so) / GW);
  if (side > 0 && so < .02){                      // horizontal fissure, upper part only
    const sh = v[1] - HOR_Y;
    f = Math.max(f, Math.max(0, 1 - Math.abs(sh) / GW) * Math.min(1, Math.max(0, -so) / .05 + .25));
  }
  return f * f;
}

/* ---- procedural tissue texture --------------------------------------- */
function tissueTex(THREE, o = {}){
  const S = 512, c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d');
  const img = x.createImageData(S, S), d = img.data;
  const base = o.base || [236, 198, 196], sp = o.speck || [168, 120, 124];
  for (let j = 0; j < S; j++) for (let i = 0; i < S; i++){
    const u = i / S * 9, v = j / S * 9;
    const f = fbm(u, v, o.seed || 3.7, 5, .55) * .5 + .5;
    const g = fbm(u * 3.1 + 11, v * 3.1 + 5, (o.seed || 3.7) + 9, 3, .6) * .5 + .5;
    const k = .72 + .5 * f - .22 * g;
    const o4 = (j * S + i) * 4;
    d[o4] = Math.max(0, Math.min(255, base[0] * k + (g < .34 ? (sp[0] - base[0]) * .55 : 0)));
    d[o4 + 1] = Math.max(0, Math.min(255, base[1] * k + (g < .34 ? (sp[1] - base[1]) * .55 : 0)));
    d[o4 + 2] = Math.max(0, Math.min(255, base[2] * k + (g < .34 ? (sp[2] - base[2]) * .55 : 0)));
    d[o4 + 3] = 255;
  }
  x.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}
function bumpTex(THREE, scale = 7, seed = 1.3){
  const S = 512, c = document.createElement('canvas'); c.width = c.height = S; const x = c.getContext('2d');
  const img = x.createImageData(S, S), d = img.data;
  for (let j = 0; j < S; j++) for (let i = 0; i < S; i++){
    const f = fbm(i / S * scale, j / S * scale, seed, 5, .55) * .5 + .5;
    const o4 = (j * S + i) * 4; const v = 120 + f * 135;
    d[o4] = d[o4 + 1] = d[o4 + 2] = v; d[o4 + 3] = 255;
  }
  x.putImageData(img, 0, 0);
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; return t;
}

/* ---- scene scaffolding ----------------------------------------------- */
function scene3(cv, o = {}){
  const THREE = T();
  const renderer = new THREE.WebGLRenderer({canvas: cv, antialias: true, alpha: true});
  renderer.setClearColor(0x000000, 0);
  try { renderer.outputColorSpace = THREE.SRGBColorSpace; } catch (e){}
  try { renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = o.exposure || 1.05; } catch (e){}
  const scene = new THREE.Scene(), cam = new THREE.PerspectiveCamera(o.fov || 30, 1, .1, 80), pivot = new THREE.Group();
  scene.add(pivot);
  scene.add(new THREE.HemisphereLight(0xdfe9ff, 0x4a2b2b, .85));
  const key = new THREE.DirectionalLight(0xfff4ea, 2.0); key.position.set(3.2, 4.4, 5.2); scene.add(key);
  const fill = new THREE.DirectionalLight(0xbfd4ff, .75); fill.position.set(-4.4, 1.2, 2.4); scene.add(fill);
  const rim = new THREE.DirectionalLight(0xffd9c4, 1.25); rim.position.set(-1.6, 2.2, -5.4); scene.add(rim);
  let W = 0, H = 0, yaw = o.yaw || .5, pitch = o.pitch || .05, drag = null, user = 0, tt = 0;
  const dist = o.dist || 9.2;
  cv.style.touchAction = 'none';
  cv.addEventListener('pointerdown', e => { drag = {x: e.clientX, y: e.clientY, yaw, pitch}; cv.setPointerCapture(e.pointerId); user = 1e9; });
  cv.addEventListener('pointermove', e => { if (!drag) return; yaw = drag.yaw + (e.clientX - drag.x) * .0085; pitch = Math.max(-.9, Math.min(.9, drag.pitch + (e.clientY - drag.y) * .006)); });
  const up = e => { if (drag){ drag = null; user = 4; } };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
  return {
    THREE, renderer, scene, cam, pivot,
    get yaw(){ return yaw; },
    frame(dt){
      const w = cv.clientWidth | 0, h = cv.clientHeight | 0;
      if (!w || !h) return false;
      if (w !== W || h !== H){ W = w; H = h; renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1)); renderer.setSize(w, h, false); cam.aspect = w / h; cam.updateProjectionMatrix(); }
      tt += dt;
      if (!drag){ if (user > 0 && user < 1e8) user -= dt; if (user <= 0) yaw += dt * (o.spin === undefined ? .16 : o.spin); }
      pivot.rotation.set(pitch, yaw, 0);
      cam.position.set(0, o.camY || .1, dist); cam.lookAt(0, o.look || 0, 0);
      renderer.render(scene, cam);
      return true;
    },
    project(v, out){ const p = v.clone().applyMatrix4(pivot.matrixWorld).project(cam); out.x = (p.x * .5 + .5) * W; out.y = (-p.y * .5 + .5) * H; out.z = p.z; return out; },
    get size(){ return [W, H]; },
    dispose(){ renderer.dispose(); try { renderer.forceContextLoss(); } catch (e){} }
  };
}
return {noise, fbm, surf, prof, lungGeo, fissure, tissueTex, bumpTex, scene3, OBL, OBL_D, HOR_Y};
})();

/* ---- shape a lung for a given state ----------------------------------- */
/* st: {shrink, nod, cyst, zone:'upper'|'lower'|'diffuse'|null, amount, tint:[r,g,b], dust} */
P3.shapeLung = function(geo, st){
  const {dirs, base, lobe, side, n} = geo.userData, p = geo.attributes.position, c = geo.attributes.color;
  const am = st.amount || 0, zone = st.zone || 'diffuse';
  const fbm = P3.fbm;
  const BASE = st.base || [.92, .62, .60];
  const TINT = st.tint || [.70, .66, .64];
  for (let i = 0; i < n; i++){
    let x = base[i * 3], y = base[i * 3 + 1], z = base[i * 3 + 2];
    const len = Math.hypot(x, y, z) || 1;
    /* how much this part of the lung is involved */
    const t = (y + 1.42) / 2.86;                        // 0 base .. 1 apex
    let zw = 1;
    if (zone === 'upper') zw = Math.max(0, Math.min(1, (t - .42) / .34));
    else if (zone === 'lower') zw = Math.max(0, Math.min(1, (.62 - t) / .34));
    const inv = am * zw;
    /* fine surface relief, always present */
    const fine = fbm(x * 7.5, y * 7.5, z * 7.5, 4, .5) * .012;
    /* nodules and cobblestoning */
    const nod = st.nod ? fbm(x * 16 + 31, y * 16, z * 16, 2, .5) : 0;
    const bump = st.nod ? Math.max(0, nod) * st.nod * inv * .085 : 0;
    /* honeycomb cysts: subpleural pitting, strongest at the surface */
    const cy = st.cyst ? fbm(x * 21 + 7, y * 21 + 3, z * 21 + 13, 2, .5) : 0;
    const pit = st.cyst ? Math.max(0, cy - .12) * st.cyst * inv * .19 : 0;
    /* volume loss pulls the surface in */
    const sh = 1 - (st.shrink || 0) * inv;
    const groove = P3.fissure([x, y, z], side, lobe[i]) * .030;
    const r = sh + (fine + bump - pit - groove) / len;
    p.setXYZ(i, x * r, y * r, z * r);
    /* colour */
    let cr = BASE[0], cg = BASE[1], cb = BASE[2];
    const mot = fbm(x * 4.2 + 2, y * 4.2, z * 4.2, 4, .55) * .5 + .5;
    cr *= .78 + .34 * mot; cg *= .74 + .38 * mot; cb *= .76 + .36 * mot;
    const grey = Math.max(0, fbm(x * 9 + 41, y * 9 + 7, z * 9 + 19, 3, .5));   // grey-blue mottling
    cr -= grey * .10; cg -= grey * .06; cb -= grey * .02;
    const sp = fbm(x * 34 + 77, y * 34 + 13, z * 34 + 5, 2, .5);               // anthracotic specks
    if (sp > .30){ const k = Math.min(1, (sp - .30) * 5) * .42; cr *= 1 - k; cg *= 1 - k; cb *= 1 - k * .9; }
    if (inv > 0){
      const k = Math.min(1, inv * (st.tintK || 1));
      cr = cr + (TINT[0] - cr) * k; cg = cg + (TINT[1] - cg) * k; cb = cb + (TINT[2] - cb) * k;
    }
    if (st.dust){                                       // black carbon pigment
      const d = Math.max(0, fbm(x * 13 + 51, y * 13 + 17, z * 13, 2, .6));
      const k = Math.min(1, d * 2.4) * st.dust * inv;
      cr *= 1 - k * .86; cg *= 1 - k * .88; cb *= 1 - k * .86;
    }
    const gk = Math.min(1, P3.fissure([x, y, z], side, lobe[i]) * 1.6);
    cr *= 1 - gk * .42; cg *= 1 - gk * .46; cb *= 1 - gk * .46;
    if (pit > 0){ const k = Math.min(1, pit * 7); cr *= 1 - k * .5; cg *= 1 - k * .54; cb *= 1 - k * .54; }
    c.setXYZ(i, cr, cg, cb);
  }
  p.needsUpdate = true; c.needsUpdate = true; geo.computeVertexNormals();
};

/* ---------- IX.rest3d : restrictive lung disease, in 3D ---------- */
const REST = {
  normal: {t: 'Normal lung', zone: null, amount: 0,
    m: `<b>A normal lung.</b> Pink-grey, smooth, soft, with a little black carbon pigment in any adult who has breathed city air. Pick a disease and drag the severity to watch the lung change.`},
  uip: {t: 'Idiopathic pulmonary fibrosis', zone: 'lower', shrink: .18, nod: .8, cyst: 1.9, tint: [.88, .85, .79], tintK: 1.6, honey: 1,
    m: `<b>Patchy interstitial fibrosis and inflammation, worst at the bases and under the pleura.</b> The surface becomes cobbled and pulls inward as scar contracts. At the end, dilated cystic spaces lined by type II pneumocytes give <b>honeycomb fibrosis</b>, which the lecture calls consistent with end-stage lung. The disease is fatal.`},
  silica: {t: 'Silicosis', zone: 'upper', shrink: .09, nod: .6, cyst: 0, tint: [.86, .83, .78], tintK: 1.2, nodule: 1, nodes: 'eggshell',
    m: `<b>Dense nodular fibrosis of the upper lobes</b>, from sandblasting, metal grinding or mining. Discrete hard nodules stud the upper zones and may become confluent as <b>progressive massive fibrosis</b>. Biopsy under polarised light shows <b>birefringent silica particles</b>, and the hilar nodes may show <b>eggshell calcification</b>.`},
  asb: {t: 'Asbestosis', zone: 'lower', shrink: .13, nod: .5, cyst: .8, tint: [.84, .81, .76], tintK: 1.35, plaque: 1,
    m: `<b>Diffuse interstitial fibrosis beginning in the lower lobes</b>, from construction and shipyard work. Raised white <b>parietal pleural plaques</b> appear on the pleural surface and may lead to adhesions. Asbestos is the one dust that also carries a risk of <b>lung cancer and malignant mesothelioma</b>.`},
  coal: {t: "Coal worker's pneumoconiosis", zone: 'upper', shrink: .07, nod: .5, cyst: 0, tint: [.30, .29, .30], tintK: 1.25, dust: 1.5,
    m: `<b>Anthracosis:</b> carbon pigment accumulating in macrophages along the pleural lymphatics and the interstitium, blackening the lung. <b>Simple</b> disease is macules and nodules in the upper lobes with little dysfunction. <b>Complicated</b> disease is progressive massive fibrosis, with pulmonary hypertension and cor pulmonale.`}
};
IX.rest3d = root => {
  const page = root.closest('.pin') || root.parentElement;
  const cv = $('canvas', root), msg = $('[data-k=msg]', page), labBox = $('[data-k=lab]', root);
  const sev = $('[data-k=sev]', page), out = $('[data-k=sevout]', page);
  let dz = 'normal', amt = .7, dirty = true;
  $$('[data-k=dz] button', page).forEach(b => b.onclick = () => {
    $$('[data-k=dz] button', page).forEach(x => x.classList.toggle('on', x === b));
    dz = b.dataset.v; dirty = true;
  });
  if (sev) sev.oninput = () => { amt = +sev.value / 100; dirty = true; };
  if (!window.THREE){ root.classList.add('fail'); return {tick(){}}; }
  const S = P3.scene3(cv, {yaw: .55, dist: 7.7, spin: .13}), T = S.THREE;
  const geo = P3.lungGeo(T, 1, {seg: 150});
  const mat = new T.MeshStandardMaterial({vertexColors: true, roughness: .54, metalness: .02});
  const lung = new T.Mesh(geo, mat); S.pivot.add(lung);
  const V3 = (x, y, z) => new T.Vector3(x, y, z);
  /* extras are anchored to real vertices of the lung, so they follow it as it deforms */
  const extra = new T.Group(); S.pivot.add(extra);
  const P = geo.attributes.position, N = geo.attributes.normal, NV = geo.userData.n;
  const zoneOf = i => (P.getY(i) + 1.42) / 2.86;
  function pickIdx(test, want, minDist){
    const pool = [];
    for (let i = 0; i < NV; i += 3) if (test(i)) pool.push(i);
    const out = [];
    for (let g = 0; g < want * 120 && out.length < want; g++){
      const i = pool[(Math.random() * pool.length) | 0];
      if (i === undefined) break;
      if (minDist){
        let ok = true;
        for (const j of out){ const dx = P.getX(i) - P.getX(j), dy = P.getY(i) - P.getY(j), dz = P.getZ(i) - P.getZ(j);
          if (dx * dx + dy * dy + dz * dz < minDist * minDist){ ok = false; break; } }
        if (!ok) continue;
      }
      out.push(i);
    }
    return out;
  }
  const lateral = i => P.getX(i) > .10;
  const iSil = pickIdx(i => zoneOf(i) > .54 && lateral(i), 150, .055);
  const iHon = pickIdx(i => zoneOf(i) < .44 && lateral(i), 170, .052);
  const iPlq = pickIdx(i => zoneOf(i) < .46 && lateral(i), 9, .62);
  const iPMF = pickIdx(i => zoneOf(i) > .62 && zoneOf(i) < .82 && lateral(i), 1, 0);

  const dummy = new T.Object3D(), nv = new T.Vector3();
  function inst(count, colour, rough, flat){
    const g = flat ? new T.CylinderGeometry(1, .94, .22, 22, 1) : new T.SphereGeometry(1, 12, 9);
    const m = new T.InstancedMesh(g, new T.MeshStandardMaterial({color: colour, roughness: rough}), Math.max(1, count));
    m.visible = false; extra.add(m); return m;
  }
  const silNod = inst(iSil.length, 0xe9e1d2, .52);
  const honey  = inst(iHon.length, 0x73675d, .74);
  const plaque = inst(iPlq.length, 0xf4f1e8, .34, true);
  /* a knobbly black mass for progressive massive fibrosis */
  const pmfGeo = (() => { const g = new T.SphereGeometry(.30, 26, 18), q = g.attributes.position;
    for (let i = 0; i < q.count; i++){ const x = q.getX(i), y = q.getY(i), z = q.getZ(i);
      const k = 1 + P3.fbm(x * 4.2 + 9, y * 4.2, z * 4.2, 3, .55) * .38; q.setXYZ(i, x * k, y * k, z * k); }
    g.computeVertexNormals(); return g; })();
  const pmf = new T.Mesh(pmfGeo, new T.MeshStandardMaterial({color: 0x15151a, roughness: .8}));
  pmf.visible = false; extra.add(pmf);

  function place(mesh, idx, rad, sink, squash){
    let k = 0;
    for (const i of idx){
      nv.set(N.getX(i), N.getY(i), N.getZ(i));
      dummy.position.set(P.getX(i), P.getY(i), P.getZ(i)).addScaledVector(nv, -rad * sink);
      dummy.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), nv);
      const r = rad * (.62 + ((i * 2654435761) % 1000) / 1000 * .8);
      dummy.scale.set(r, r * (squash === undefined ? .85 : squash), r);
      dummy.updateMatrix(); mesh.setMatrixAt(k++, dummy.matrix);
    }
    mesh.count = k; mesh.instanceMatrix.needsUpdate = true;
  }

  /* floating labels */
  const LAB = {uip: ['Honeycombing, lower zones and subpleural', .55, -.95, .55],
               silica: ['Nodules, upper zones', .55, .80, .35],
               asb: ['Parietal pleural plaques', 1.0, -.72, .18],
               coal: ['Black macules, upper zones', .5, .80, .30]};
  let labEl = null;
  if (labBox){ labEl = document.createElement('i'); labEl.className = 'l3tag'; labBox.appendChild(labEl); }
  const tmp = {x: 0, y: 0, z: 0}, vtmp = V3(0, 0, 0);
  function apply(){
    const d = REST[dz], a = dz === 'normal' ? 0 : amt;
    P3.shapeLung(geo, {amount: a, zone: d.zone, shrink: d.shrink, nod: d.nod, cyst: d.cyst, tint: d.tint, tintK: d.tintK, dust: d.dust});
    const showP = dz === 'asb' ? a : 0, showN = dz === 'silica' ? a : 0;
    const showM = dz === 'coal' ? Math.max(0, a - .55) / .45 : 0;
    const showH = dz === 'uip' ? Math.max(0, a - .30) / .70 : 0;
    silNod.visible = showN > .18; if (silNod.visible) place(silNod, iSil, .062 * (.6 + .75 * showN), .30);
    honey.visible = showH > .08;  if (honey.visible)  place(honey, iHon, .058 * (.55 + .7 * showH), .62);
    plaque.visible = showP > .14; if (plaque.visible) place(plaque, iPlq, .25 * (.55 + .65 * showP), -.16, .95);
    pmf.visible = showM > .05;
    if (pmf.visible && iPMF.length){ const i = iPMF[0];
      nv.set(N.getX(i), N.getY(i), N.getZ(i));
      pmf.position.set(P.getX(i), P.getY(i), P.getZ(i)).addScaledVector(nv, -.16);
      pmf.scale.setScalar(.55 + .85 * showM);
    }
    const sevTxt = a === 0 ? '' : a < .34 ? ' · early' : a < .7 ? ' · established' : ' · advanced';
    const h = `<b>${d.t}${sevTxt}.</b> ` + d.m.replace(/^<b>[^<]*<\/b>\s*/, m => d.t === 'Normal lung' ? m : m);
    if (msg && msg.dataset.k2 !== dz + (sevTxt)){ msg.innerHTML = d.m; msg.dataset.k2 = dz + sevTxt; }
    if (out) out.textContent = dz === 'normal' ? '—' : Math.round(a * 100) + '%';
    if (labEl){ const L = LAB[dz]; if (L && a > .25){ labEl.textContent = L[0]; labEl.dataset.on = '1'; labEl.dataset.x = L[1]; labEl.dataset.y = L[2]; labEl.dataset.z = L[3]; } else labEl.dataset.on = ''; }
    dirty = false;
  }
  apply();
  return {tick(dt){
    if (dirty) apply();
    if (!S.frame(dt)) return;
    if (labEl && labEl.dataset.on){
      S.pivot.updateMatrixWorld();
      vtmp.set(+labEl.dataset.x, +labEl.dataset.y, +labEl.dataset.z);
      S.project(vtmp, tmp);
      labEl.style.transform = `translate(${tmp.x.toFixed(1)}px,${tmp.y.toFixed(1)}px) translate(-50%,-50%)`;
      labEl.style.opacity = tmp.z < 1 ? 1 : 0;
    } else if (labEl) labEl.style.opacity = 0;
  }, dispose(){ S.dispose(); }};
};

/* ---------- IX.tum3d : bronchogenic carcinoma, in 3D ---------- */
const TUM = {
  sq: {t: 'Squamous cell carcinoma', site: 'central', col: 0xcdbda0,
    m: `<b>Central, related to a bronchus, strongly related to smoking, commoner in men.</b> It develops through <b>metaplasia → dysplasia → carcinoma in situ → invasive carcinoma</b>. Grossly a grey-white bronchial mass; microscopically malignant squamous epithelium with <b>cell nest formation</b>. It is the type that produces <b>PTH</b> and so hypercalcaemia.`},
  sc: {t: 'Small cell carcinoma', site: 'central', col: 0xc5b396, fast: 1,
    m: `<b>Central grey-white masses, smoking related, male predominance.</b> Small round or polygonal cells in clusters. It is <b>aggressive and rapidly disseminating</b>, and the type <b>commonly associated with paraneoplastic syndromes</b>: ACTH giving Cushing syndrome, ADH giving SIADH, and Eaton-Lambert. Treatment is <b>chemotherapy and radiation</b>, not surgery.`},
  ad: {t: 'Adenocarcinoma', site: 'periph', col: 0xd6c7ab,
    m: `<b>Peripheral, often arising on a scar, in females and non-smokers.</b> The lecture calls it <b>scar carcinoma</b>. Four microscopic patterns: acinar, papillary, mucinous and solid. Being peripheral, the structure it reaches first is the <b>pleura</b>, not the mediastinum.`},
  ap: {t: 'A tumour at the apex', site: 'apex', col: 0xcdbda0,
    m: `<b>Wherever it starts, a tumour at the apex meets the sympathetic nerve trunk.</b> Infiltrating it gives <b>Horner syndrome</b>: ptosis, miosis, anhidrosis and enophthalmos on that side.`}
};
/* structures the tumour can reach: [x,y,z], radius of influence, label, what it causes */
const STRUCT = [
  {k: 'symp', p: [.52, 1.44, -.52], r: .26, lab: 'Sympathetic trunk', eff: '<b>Horner syndrome</b>: ptosis, miosis, anhidrosis, enophthalmos'},
  {k: 'svc',  p: [.40, 1.08, .34],  r: .26, lab: 'Superior vena cava', eff: '<b>SVC syndrome</b>: distended head and neck veins, plethora, swelling of face and upper limbs'},
  {k: 'rln',  p: [-.10, 1.12, -.20], r: .22, lab: 'Recurrent laryngeal nerve', eff: '<b>Hoarseness of voice</b>'},
  {k: 'oes',  p: [-.08, .70, -.44], r: .22, lab: 'Oesophagus', eff: '<b>Dysphagia</b>, from oesophageal obstruction'},
  {k: 'phr',  p: [.62, .55, .40],  r: .17, lab: 'Phrenic nerve', eff: '<b>Diaphragmatic paralysis</b>'},
  {k: 'node', p: [.60, .52, -.06], r: .30, lab: 'Hilar lymph nodes', eff: '<b>Lymphatic spread</b>: hilar, bronchial, tracheal and mediastinal nodes'},
  {k: 'pleu', p: [2.05, .55, .10], r: .42, lab: 'Pleura', eff: '<b>Spread to the pleura</b>, the route the lecture gives for adenocarcinoma'}
];
IX.tum3d = root => {
  const page = root.closest('.pin') || root.parentElement;
  const cv = $('canvas', root), msg = $('[data-k=msg]', page), labBox = $('[data-k=lab]', root);
  const sz = $('[data-k=sz]', page), out = $('[data-k=szout]', page), eff = $('[data-k=eff]', page);
  let ty = 'sq', amt = .45, dirty = true;
  $$('[data-k=ty] button', page).forEach(b => b.onclick = () => {
    $$('[data-k=ty] button', page).forEach(x => x.classList.toggle('on', x === b));
    ty = b.dataset.v; dirty = true;
  });
  if (sz) sz.oninput = () => { amt = +sz.value / 100; dirty = true; };
  if (!window.THREE){ root.classList.add('fail'); return {tick(){}}; }
  const S = P3.scene3(cv, {yaw: .30, dist: 10.4, spin: .11, camY: .15, look: .12}), T = S.THREE;
  const V3 = (x, y, z) => new T.Vector3(x, y, z);
  /* --- the two lungs, see-through so the mediastinum reads --- */
  const lungMat = new T.MeshStandardMaterial({vertexColors: true, roughness: .6, transparent: true, opacity: .22, depthWrite: false});
  [[1, 1.12], [-1, -1.12]].forEach(([side, dx]) => {
    const g = P3.lungGeo(T, side, {seg: 110});
    P3.shapeLung(g, {amount: 0});
    const m = new T.Mesh(g, lungMat); m.position.x = dx; m.renderOrder = 4; S.pivot.add(m);
  });
  /* --- airway --- */
  const airMat = new T.MeshStandardMaterial({color: 0xe8d9c6, roughness: .55});
  const tube = (pts, r, mat) => { const m = new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(q => V3(q[0], q[1], q[2]))), 26, r, 10, false), mat); S.pivot.add(m); return m; };
  tube([[0, 2.10, -.06], [0, 1.50, -.06], [0, .96, -.05]], .105, airMat);               // trachea
  tube([[0, .96, -.05], [.42, .72, -.04], [.86, .58, -.02], [1.18, .50, .02]], .078, airMat);   // right main
  tube([[0, .96, -.05], [-.44, .80, -.02], [-.92, .68, .02], [-1.26, .60, .04]], .068, airMat); // left main
  [[[1.18, .50, .02], [1.52, .78, .20]], [[1.18, .50, .02], [1.60, .34, .30]], [[1.18, .50, .02], [1.46, .10, -.18]],
   [[-1.26, .60, .04], [-1.62, .86, .22]], [[-1.26, .60, .04], [-1.58, .20, -.12]]].forEach(b => tube(b.map(x => x), .046, airMat));
  /* --- mediastinal structures --- */
  const mk = (col) => new T.MeshStandardMaterial({color: col, roughness: .5, emissive: new T.Color(col).multiplyScalar(0), emissiveIntensity: 1});
  const mats = {};
  const parts = {};
  mats.vein = mk(0x4f74c8); mats.nerve = mk(0xf0e06a); mats.gut = mk(0xc2a089); mats.node = mk(0x9ab89a); mats.art = mk(0xc3484a);
  parts.svc  = tube([[.40, 1.86, .30], [.42, 1.40, .33], [.34, .96, .36], [.26, .66, .36]], .105, mats.vein);
  parts.oes  = tube([[-.06, 2.05, -.44], [-.08, 1.20, -.46], [-.08, .40, -.44], [-.10, -.60, -.40]], .085, mats.gut);
  parts.arch = tube([[.18, 1.00, .34], [.10, 1.42, .10], [-.22, 1.34, -.26], [-.34, .92, -.34]], .105, mats.art);
  parts.rln  = tube([[-.34, .92, -.34], [-.26, 1.00, -.26], [-.14, 1.40, -.24], [-.08, 1.95, -.22]], .030, mats.nerve);
  parts.phr  = tube([[.62, 1.80, .34], [.64, 1.10, .38], [.62, .30, .40], [.58, -.70, .40]], .028, mats.nerve);
  parts.symp = tube([[.52, 1.92, -.54], [.52, 1.52, -.53], [.50, 1.06, -.52], [.48, .40, -.52]], .034, mats.nerve);
  parts.node = (() => { const g = new T.Group();
    [[.58, .62, -.02, .13], [.66, .40, .10, .11], [.46, .44, -.14, .10], [-.66, .56, -.02, .12]].forEach(q => {
      const m = new T.Mesh(new T.SphereGeometry(q[3], 16, 12), mats.node); m.position.set(q[0], q[1], q[2]); g.add(m); });
    S.pivot.add(g); return g; })();
  parts.pleu = null;
  /* --- the tumour --- */
  const tgeo = (() => { const g = new T.SphereGeometry(1, 40, 28), q = g.attributes.position;
    for (let i = 0; i < q.count; i++){ const x = q.getX(i), y = q.getY(i), z = q.getZ(i);
      const k = 1 + P3.fbm(x * 2.4 + 5, y * 2.4 + 2, z * 2.4, 4, .55) * .40; q.setXYZ(i, x * k, y * k, z * k); }
    g.computeVertexNormals(); return g; })();
  const tmat = new T.MeshStandardMaterial({color: 0xc9b89c, roughness: .82, emissive: 0x3a2418, emissiveIntensity: .35});
  const tum = new T.Mesh(tgeo, tmat); tum.renderOrder = 6; S.pivot.add(tum);
  const SITE = {central: [.95, .52, .04], periph: [1.78, .70, .22], apex: [.96, 1.42, -.22]};
  /* --- labels --- */
  const tags = {};
  if (labBox) STRUCT.forEach(st => { const e = document.createElement('i'); e.className = 'l3tag'; e.textContent = st.lab; e.style.opacity = 0; labBox.appendChild(e); tags[st.k] = e; });
  const tmp = {x: 0, y: 0, z: 0}, vtmp = V3(0, 0, 0);
  let hit = [];
  function apply(){
    const d = TUM[ty], c = SITE[d.site];
    const R = .15 + amt * (d.fast ? .70 : .58);
    tum.position.set(c[0], c[1], c[2]);
    tum.scale.setScalar(R);
    tmat.color.setHex(d.col);
    hit = STRUCT.filter(st => {
      if (st.k === 'pleu') return d.site === 'periph' && amt > .22;
      const dx = st.p[0] - c[0], dy = st.p[1] - c[1], dz = st.p[2] - c[2];
      return Math.hypot(dx, dy, dz) < R + st.r;
    });
    const on = new Set(hit.map(h => h.k));
    for (const k in parts){
      const o = parts[k]; if (!o) continue;
      const lit = on.has(k);
      const go = m => { if (!m) return; m.emissive.setHex(lit ? 0xff7a2a : 0x000000); m.emissiveIntensity = lit ? .85 : 0; };
      if (o.material) go(o.material); else o.traverse(x => x.material && go(x.material));
    }
    if (msg && msg.dataset.k2 !== ty){ msg.innerHTML = d.m; msg.dataset.k2 = ty; }
    if (out) out.textContent = Math.round(amt * 100) + '%';
    if (eff){
      const h = hit.length
        ? '<b>Reaching ' + hit.length + ' structure' + (hit.length > 1 ? 's' : '') + '.</b><ul>' + hit.map(x => '<li>' + x.eff + '</li>').join('') + '</ul>'
        : '<b>Still confined.</b> Grow it and watch which structures it reaches, and in which order.';
      if (eff.dataset.k2 !== ty + hit.map(x => x.k).join()){ eff.innerHTML = h; eff.dataset.k2 = ty + hit.map(x => x.k).join(); }
    }
    dirty = false;
  }
  apply();
  return {tick(dt){
    if (dirty) apply();
    if (!S.frame(dt)) return;
    S.pivot.updateMatrixWorld();
    const on = new Set(hit.map(h => h.k));
    const put = [];
    STRUCT.forEach(st => { const e = tags[st.k]; if (!e) return;
      if (!on.has(st.k)){ e.style.opacity = 0; return; }
      vtmp.set(st.p[0], st.p[1], st.p[2]); S.project(vtmp, tmp);
      if (tmp.z >= 1){ e.style.opacity = 0; return; }
      put.push({ e, x: tmp.x, y: tmp.y });
    });
    put.sort((a, b) => a.y - b.y);
    for (let i = 1; i < put.length; i++){ const d = put[i].y - put[i - 1].y; if (d < 26) put[i].y = put[i - 1].y + 26; }
    put.forEach(o => { o.e.style.transform = `translate(${o.x.toFixed(1)}px,${o.y.toFixed(1)}px) translate(-50%,-50%)`; o.e.style.opacity = 1; });
  }, dispose(){ S.dispose(); }};
};
