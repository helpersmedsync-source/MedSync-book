/* ---------- 3D heart figure for the CVS reading book ----------
   Built on the Live engine and heart model from the team's sample lecture (cvs/demo/mitral-stenosis.html).
   The scene follows the text: reader.js calls el.setV(state) when a paragraph with data-fig="heart" data-v="state"
   reaches the reading line. Drag turns the heart, a tap names a part, double tap resets the view.
   Pure parts (states, geometry) live on H3D so tools/check_heart.mjs can render them without a browser. */
const H3D = (() => {
const {V3, mix, cl, ease, cyc, cat, along} = Live;
const R = k => along(cat(k));
/* blood routes inside the model (from the sample) */
const Lp = R([[1.0,.40,-.10],[.66,.38,-.10],[.46,.38,-.13],[.385,.18,-.06],[.375,-.02,-.05],[.36,-.28,-.09],[.40,-.56,-.10],[.33,-.42,-.06],[.22,-.18,-.04],[.135,.05,.0],[.10,.24,.06],[.0,.50,.10],[-.08,.78,.05],[.0,1.0,-.03],[.18,1.09,-.10],[.40,1.02,-.19],[.54,.78,-.28],[.58,.40,-.40],[.57,-.2,-.47]]);
const Rp = R([[-.43,1.06,-.10],[-.42,.72,-.09],[-.42,.40,-.12],[-.40,.16,-.07],[-.39,-.04,-.06],[-.36,-.26,-.08],[-.20,-.44,-.08],[-.19,-.16,-.02],[-.11,.08,.04],[-.05,.26,.22],[.07,.46,.31],[.20,.67,.27],[.30,.80,.14],[.56,.86,.0],[.90,.83,-.06]]);
/* abnormal flows: [path, colour, speed(c)] */
const OR = [.96,.55,.12], BL = [.30,.36,.80];
const J = {
  mi:  [R([[.375,-.10,-.04],[.385,.05,-.05],[.42,.20,-.09],[.52,.34,-.12],[.62,.42,-.12]]), OR, c => .08 + 1.5 * c.AO],
  ai:  [R([[.13,.20,.05],[.125,.06,.02],[.15,-.08,-.02],[.24,-.26,-.06],[.33,-.44,-.08]]), OR, c => .08 + 1.3 * c.MIT],
  asd: [R([[.30,.40,-.12],[.12,.40,-.12],[0,.40,-.12],[-.12,.40,-.12],[-.30,.38,-.12]]), OR, c => .30],
  vsd: [R([[.22,-.22,-.06],[.08,-.24,-.04],[-.01,-.24,-.03],[-.10,-.25,-.04],[-.26,-.30,-.06]]), OR, c => .08 + 1.3 * c.AO],
  pda: [R([[.42,.98,-.20],[.47,.94,-.15],[.48,.90,-.07],[.49,.87,.0],[.62,.86,-.01],[.88,.83,-.06]]), OR, c => .32],
  tof: [R([[-.26,-.16,-.06],[-.12,-.11,-.04],[-.01,-.10,-.03],[.08,-.02,-.01],[.125,.10,.02],[.10,.26,.06],[.0,.50,.10]]), BL, c => .08 + 1.3 * c.AO],
};
const PDA = cat([[.47,.95,-.19],[.475,.93,-.13],[.48,.90,-.07],[.485,.875,-.02]], 5);
/* conduction system, drawn on the cut face: SA node -> internodal -> AV node -> His -> bundle branches -> Purkinje */
const CS = {
  atr: cat([[-.36,.62,.03],[-.30,.45,.04],[-.20,.26,.04],[-.11,.10,.03]], 8),
  his: cat([[-.11,.10,.03],[-.05,.02,.03],[-.02,-.08,.03]], 6),
  lbb: cat([[-.02,-.08,.03],[.03,-.25,.03],[.06,-.45,.02],[.08,-.65,.0],[.16,-.74,-.02],[.32,-.66,-.02],[.46,-.50,-.02]], 8),
  rbb: cat([[-.02,-.08,.03],[-.05,-.28,.03],[-.07,-.50,.02],[-.12,-.66,.0],[-.26,-.66,-.01],[-.42,-.52,-.01]], 8),
};
const CSA = along(CS.atr), CSH = along(CS.his), CSL = along(CS.lbb), CSR = along(CS.rbb);
const LV = [.31,-.33,-.13], COA = [.55,.74,-.30], COAX = V3.norm(V3.sub([.56,.70,-.31],[.48,.88,-.24]));
const ASD = [0,.40,-.12], VSD = [-.01,-.24,-.04], HVSD = [0,-.10,-.03];
/* states: p = shape, c = camera [target, r, yaw, pitch, roll], l = labels [text, point, offset] */
const H0 = {veg:0,ive:0,inf:0,cond:0,hv:0,s:0,la:0,pv:0,pa:0,rvh:0,rvd:0,ven:0,thr:0,af:0,lung:0,cong:0,mi:0,ast:0,ai:0,lvd:0,lvh:0,asd:0,vsd:0,pda:0,coa:0,ps:0,tga:0,flow:1};
const lab = {
  la:['Left atrium',[.50,.46,-.1],[.42,.36]], lv:['Left ventricle',[.47,-.36,-.1],[.42,-.42]],
  mv:['Mitral valve',[.33,-.04,.04],[.50,.04]], av:['Aortic valve',[.12,.13,.03],[-.40,.30]],
  ra:['Right atrium',[-.45,.40,-.1],[-.40,.36]], rv:['Right ventricle',[-.40,-.36,-.06],[-.40,-.42]],
};
const ST = {
  n:   {p:{}, c:[[.0,.12,0],1.36,.10,.10], l:[lab.la, lab.mv, lab.lv, lab.av]},
  ms:  {p:{s:1,la:.55}, c:[[.30,-.02,0],.92,.14,.16], l:[['Narrow mitral valve',[.34,-.06,.05],[.40,.06]],['Thick leaflets',[.30,-.03,.06],[-.40,.20]],['Dilated left atrium',[.55,.42,-.1],[.30,.40]]]},
  mi:  {p:{mi:1,la:.8,lvd:1,lvh:.5}, jet:'mi', c:[[.32,.02,0],1.05,.14,.14], l:[['Valve fails to close',[.36,-.06,.04],[-.44,.10]],['Blood leaks back',[.50,.30,-.10],[.34,.34]],['Dilated left ventricle',[.50,-.40,-.1],[.36,-.40]]]},
  as:  {p:{ast:1,lvh:1}, c:[[.18,-.02,0],1.05,.30,.16], l:[['Narrow aortic valve',[.12,.13,.03],[-.40,.34]],['Thick left ventricular wall',[.58,-.30,-.04],[.30,-.40]]]},
  ai:  {p:{ai:1,lvd:1,lvh:.6}, jet:'ai', c:[[.18,-.04,0],1.05,.30,.16], l:[['Valve fails to close',[.12,.13,.03],[-.40,.34]],['Blood falls back',[.22,-.22,-.05],[-.34,-.30]],['Dilated left ventricle',[.50,-.40,-.1],[.34,-.42]]]},
  /* effects of mitral stenosis (from the sample) */
  'ms-la':  {p:{s:1,la:1}, c:[[.06,.12,0],1.38,.02,.08], l:[['Dilated left atrium',[.66,.50,-.1],[.36,.40]],['Left ventricle, normal size',[.46,-.45,-.1],[.30,-.46]]]},
  'ms-th':  {p:{s:1,la:1,thr:1,af:1}, c:[[.50,.36,0],.82,.16,.12], l:[['Thrombus',[.66,.50,.02],[.30,.34]]]},
  'ms-lung':{p:{s:1,la:1,pv:1,lung:1,cong:1,thr:.6,af:1}, c:[[.0,.45,-.6],2.75,.04,.06], l:[['Congested lung',[1.35,.75,-.35],[.24,.40]],['Pulmonary veins',[1.10,.43,-.06],[.30,-.36]]]},
  'ms-ph':  {p:{s:1,la:1,pv:1,pa:1,thr:.6,af:1,lung:.45,cong:1}, c:[[.12,.56,0],1.30,-.16,.16], l:[['Wide pulmonary artery',[.12,.58,.42],[-.40,.28]]]},
  'ms-rvh': {p:{s:1,la:1,pv:1,pa:1,rvh:1,thr:.6,af:1}, c:[[-.06,-.14,0],1.36,-.10,.06], l:[['Thick right ventricular wall',[-.56,-.36,0],[-.26,-.44]],['Left ventricle',[.46,-.45,-.1],[.38,-.40]]]},
  'ms-gvc': {p:{s:1,la:1,pv:1,pa:1,rvh:1,rvd:1,ven:1,thr:.6,af:1}, c:[[-.02,.10,0],1.42,-.16,.06], l:[['Superior vena cava',[-.43,.92,.02],[-.36,.24]],['Inferior vena cava',[-.42,-.92,-.25],[-.36,-.12]]]},
  /* congenital */
  asd: {p:{asd:1}, jet:'asd', c:[[0,.38,-.12],.66,1.15,.22], l:[['Atrial septal defect',[0,.40,-.12],[-.34,.36]],['Left atrium',[.40,.42,-.1],[.30,.36]],['Right atrium',[-.40,.40,-.1],[-.36,-.30]]]},
  vsd: {p:{vsd:1}, jet:'vsd', c:[[-.01,-.22,-.05],.66,.40,.12], l:[['Ventricular septal defect',[-.01,-.24,-.03],[-.36,.36]],['Left ventricle',[.40,-.40,-.1],[.30,-.36]],['Right ventricle',[-.40,-.36,-.06],[-.36,-.36]]]},
  l2r: {p:{vsd:1,pa:.9,rvh:.8}, jet:'vsd', c:[[-.04,.08,0],1.42,.06,.08], l:[['Shunt through the VSD',[-.01,-.24,-.03],[.36,-.30]],['Wide pulmonary artery',[.12,.58,.42],[-.40,.28]],['Thick right ventricular wall',[-.56,-.36,0],[-.26,-.44]]]},
  pda: {p:{pda:1}, jet:'pda', c:[[.45,.90,-.10],.62,.55,.9], l:[['Patent ductus arteriosus',[.48,.90,-.08],[.30,.36]],['Aorta',[.30,1.05,-.15],[-.36,.30]],['Pulmonary artery',[.62,.86,0],[.30,-.34]]]},
  coa: {p:{coa:1}, c:[[.46,.78,-.28],.78,2.6,.25], l:[['Narrowing, past the ductus',[.55,.74,-.30],[-.40,.10]],['Aortic arch',[.30,1.12,-.15],[.30,.30]],['Descending aorta',[.57,.30,-.42],[-.34,-.20]]]},
  'tof-vsd': {p:{vsd:1,hv:1,ps:.2}, jet:'tof', c:[[0,-.06,-.05],.70,.35,.12], l:[['1 · High VSD',[0,-.10,-.03],[-.36,.36]]]},
  'tof-ao':  {p:{vsd:1,hv:1,ps:.5,rvh:.5}, jet:'tof', c:[[.05,.10,0],1.05,.30,.12], l:[['2 · Aorta overrides the VSD',[.12,.13,.03],[.34,.34]],['VSD',[0,-.10,-.03],[-.36,-.20]]]},
  'tof-ps':  {p:{vsd:1,hv:1,ps:1,rvh:.5}, jet:'tof', c:[[-.06,.20,.05],1.05,-.20,.14], l:[['3 · Narrow pulmonary outflow',[-.10,.12,.10],[-.38,.30]]]},
  'tof-rvh': {p:{vsd:1,hv:1,ps:1,rvh:1}, jet:'tof', c:[[-.06,-.14,0],1.30,-.10,.06], l:[['4 · Thick right ventricular wall',[-.56,-.36,0],[-.24,-.44]]]},
  tof: {p:{vsd:1,hv:1,ps:1,rvh:1}, jet:'tof', c:[[.0,.0,0],1.40,.30,.10], l:[['High VSD',[0,-.10,-.03],[-.34,.10]],['Aorta overrides',[.12,.13,.03],[.34,.34]],['Pulmonary stenosis',[-.10,.12,.10],[-.38,.36]],['RV hypertrophy',[-.56,-.36,0],[-.26,-.44]]]},
  cond: {p:{cond:1}, rate:2.2, c:[[-.02,-.05,0],1.30,-.18,.06], l:[['SA node',[-.36,.62,.03],[-.34,.30]],['AV node',[-.11,.10,.03],[-.40,.04]],['Bundle of His',[-.05,.02,.03],[.30,.30]],['Bundle branches',[.03,-.25,.03],[.36,-.10]],['Purkinje fibres',[.32,-.66,-.02],[.30,-.36]]]},
  veg: {p:{veg:1}, c:[[.26,.02,0],.62,.20,.30], l:[['Small vegetations on the mitral valve',[.38,-.04,.02],[.30,.30]],['and on the aortic valve',[.12,.16,.05],[-.40,.30]]]},
  ive: {p:{ive:1}, c:[[.26,.02,0],.62,.20,.30], l:[['Large vegetations',[.41,-.06,.02],[.36,.30]]]},
  inf: {p:{inf:1}, c:[[.20,-.20,0],1.20,.20,.10], l:[['Infarct in the left ventricular wall',[.50,-.40,-.1],[.30,-.36]]]},
  tgv: {p:{tga:1}, c:[[.0,.40,.05],1.30,.10,.14], l:[['Aorta: from the right ventricle, blue blood',[-.06,.70,.12],[-.30,.40]],['Pulmonary artery: from the left ventricle, red blood',[.20,.66,.30],[.30,-.20]]]},
};
const NAME = {1:'Left atrium',2:'Left ventricle',3:'Right atrium',4:'Right ventricle',5:'Aorta',6:'Pulmonary artery',7:'Pulmonary vein',8:'Superior vena cava',9:'Inferior vena cava',10:'Mitral valve',11:'Tricuspid valve',12:'Thrombus',13:'Lung'};
/* uniforms for the heart mesh from the shape state */
function deform(S){
  const bc = new Float32Array(12), ba = new Float32Array(12), bx = new Float32Array(12), rt = new Float32Array(8), ho = new Float32Array(8), hs = new Float32Array([1,1,1,0,1,1,1,0]);
  const lv = Math.max(S.lvd, S.lvh);
  if (lv > .01){ bc.set([...LV, .62], 0); ba.set([.06 * S.lvd, .028 * S.lvh, 0, 0], 0); }
  if (S.coa > .01){ bc.set([...COA, .10], 4); ba.set([-.048 * S.coa, 0, 5, 0], 4); bx.set([...COAX, .78], 4); }
  if (S.tga > .5){ rt.set([.30,.36,.80,5, .82,.16,.14,6]); }
  else if (S.inf > .5){ rt.set([.84,.66,.58,2], 0); }
  if (S.asd > .01){ ho.set([...ASD, .075 * S.asd], 0); hs.set([1.7,1,1,0], 0); }
  if (S.vsd > .01){ ho.set([...V3.mix(VSD, HVSD, S.hv), .07 * S.vsd], 4); hs.set([1.8,1,1,0], 4); }
  return {bc, ba, bx, rt, ho, hs};
}
/* parts drawn fresh every frame: valves, chordae, thrombus, ductus */
let H3D_beat = 0;
function build(B, S, c, T, beat = 0){
  H3D_beat = beat;
  B.reset();
  const s = S.s, mo = Math.max(c.MIT, .30 * S.mi), pml = .10 * s;
  B.av([.375,.035,-.04], .139, mo, Math.max(s, .15 * S.mi), [[.20,-.465+pml,-.06],[.53,-.445+pml,-.06]], -.04, 10);
  const n0 = B.D.ni;
  B.av([-.40,.035,-.03], .148, c.MIT, 0, [[-.375,-.38,-.09],[-.24,-.47,-.06]], .08, 11);
  B.tube([[-.40,-.56,-.14],[-.39,-.48,-.12],[-.378,-.40,-.095],[-.375,-.365,-.09]], v => mix(.045,.016,v), [.66,.24,.21,.5], 2, 10);
  const n1 = B.D.ni;
  const sc = [.91,.81,.68,.62], scar = [.95,.89,.70,.42], ac = sc.map((v,i) => mix(v, scar[i], S.ast));
  B.semi([.121,.10,.018], [-.08,.92,.38], .099 * (1 - .10 * S.ast), Math.max(c.AO * (1 - .78 * S.ast), .34 * S.ai), ac);
  const pc = sc.map((v,i) => mix(v, scar[i], S.ps));
  B.semi([-.103,.085,.085], [.16,.65,.74], .092 * (1 + .3 * S.pa) * (1 - .32 * S.ps), c.AO * (1 - .72 * S.ps), pc);
  if (S.thr > .03){ const t = S.thr, w = .008 * Math.sin(T * 2.1); B.blob([.60 + .03 * S.la + w,.50,-.13], [.20*t,.135*t,.13*t], 1.3, [.44,.055,.075,.62], 4); }
  if (S.cond > .02){ const k = S.cond, col = [.98,.80,.22,.75];
    for (const P of [CS.atr, CS.his, CS.lbb, CS.rbb]) B.tube(P, .011 * k, col, 1, 6);
    B.blob([-.36,.62,.03], [.035*k,.035*k,.035*k], 2, [.99,.86,.30,.8], 1, .05); B.blob([-.11,.10,.03], [.03*k,.026*k,.03*k], 3, [.99,.86,.30,.8], 1, .05);
    /* the impulse: SA (beat .38) -> AV (.48), held at the AV node until .58, then down both branches by .68 */
    const b = H3D_beat, imp = b < .38 || b > .70 ? null : b < .48 ? CSA.at((b - .38) / .10) : b < .58 ? [-.11,.10,.03] : b < .61 ? CSH.at((b - .58) / .03) : null;
    const r = .045 * k, ic = [1,.97,.75,.9];
    if (imp) B.blob(imp, [r,r,r], 5, ic, 1, .02);
    else if (b >= .61 && b <= .70){ const u = (b - .61) / .09; B.blob(CSL.at(u), [r,r,r], 5, ic, 1, .02); B.blob(CSR.at(u), [r,r,r], 6, ic, 1, .02); } }
  /* vegetations: rheumatic = a row of small warty beads along the closure line; infective = large friable masses */
  if (S.veg > .02){ const k = S.veg; for (let i = 0; i < 9; i++){ const f = -1.1 + i * .275, r = .019 * k * (1 + .25 * Math.sin(i * 2.7));
      B.blob([.375 + Math.cos(f) * .085, -.035 - .01 * Math.sin(i), -.04 + Math.sin(f) * .085], [r,r,r], 7 + i, [.97,.66,.58,.5], 3, .25);
      B.blob([.121 + Math.cos(i * .7) * .055, .16, .018 + Math.sin(i * .7) * .055], [r*.8,r*.8,r*.8], 20 + i, [.97,.66,.58,.5], 3, .25); } }
  if (S.ive > .02){ const k = S.ive;
    B.blob([.41,-.06,.02], [.065*k,.05*k,.06*k], 3.3, [.70,.48,.36,.4], 4, .35); B.blob([.33,-.08,-.07], [.045*k,.04*k,.045*k], 5.1, [.70,.48,.36,.4], 4, .35);
    B.blob([.15,.17,.05], [.045*k,.04*k,.04*k], 6.2, [.70,.48,.36,.4], 4, .35); }
  if (S.pda > .02) B.tube(PDA, v => .042 * S.pda * (1 - .25 * Math.sin(v * 3.14)), [.80,.22,.19,.70], 1, 12);
  return {n0, n1};
}
return {Lp, Rp, J, H0, ST, NAME, deform, build, CS};
})();

/* ---------- the live figure ---------- */
IX.heart3d = el => {
  const {V3, mix, cl, ease, cyc} = Live, {Lp, Rp, J, H0, ST, NAME} = H3D;
  /* a page can add its own views in a JSON script with class "states" inside the figure: {"name":{p,c,l,jet,h,rate}} */
  const own = el.querySelector('script.states'); if (own){ try { Object.assign(ST, JSON.parse(own.textContent.replace(/([\[,:\s-])\.(\d)/g, '$10.$2'))); } catch (e){ console.warn('heart states', e); } }
  const cv = el.querySelector('canvas'), lay = el.querySelector('.lay'), svg = el.querySelector('.ln'), tp = el.querySelector('.tip'), hint = el.querySelector('.h3hint');
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  let stage = null, B, K, M, cur = el.dataset.start || 'n', S = {...H0}, cam = null, usr = {y:0, p:0}, drag = null, beat = 0, last = 0, T = 0, hi = 0, hiA = 0, hiT = 0, labs = [], slow = 0, fast = 0, vis = true, maxS = 1;
  const NC = 150, NJ = 44, cells = [], jets = [];
  for (let i = 0; i < NC; i++){ const L = i < 90; cells.push({L, u:(i*.61803)%1, a:i*2.39996, r:.25+.75*((i*.7548)%1), w:.7+.6*((i*.5698)%1), q:(i*.3247)%1}); }
  for (let i = 0; i < NJ; i++) jets.push({u:(i*.61803)%1, a:i*2.39996, r:.2+.8*((i*.7548)%1), w:.75+.5*((i*.5698)%1)});
  const tip = (t, x, y) => { tp.textContent = t; tp.style.opacity = t ? 1 : 0; if (t){ const w = el.clientWidth; tp.style.transform = `translate(${cl(x,70,w-70)}px,${Math.max(8,y-46)}px) translateX(-50%)`; } };
  function setLabels(k){ lay.replaceChildren(); svg.replaceChildren(); labs = (ST[k].l || []).map(([t,a,o]) => { const d = document.createElement('span'); d.textContent = t; lay.append(d); const g = document.createElementNS('http://www.w3.org/2000/svg','g'); g.innerHTML = '<path class="h"/><path class="k"/><circle class="h" r="6.5"/><circle class="k" r="4"/>'; svg.append(g); return {d, g, a, o, t0:T + .55}; }); }
  function setV(k){ if (!ST[k]) return; if (k === cur && labs.length) return; cur = k; usr.hold = false; tip(''); if (stage) setLabels(k); }
  el.setV = setV; el.getV = () => cur;
  /* turn, tap */
  cv.addEventListener('pointerdown', e => { drag = {x:e.clientX, y:e.clientY, m:0}; cv.setPointerCapture(e.pointerId); });
  cv.addEventListener('pointermove', e => { if (!drag) return; const dx = e.clientX - drag.x, dy = e.clientY - drag.y; drag.m += Math.abs(dx) + Math.abs(dy); drag.x = e.clientX; drag.y = e.clientY; if (drag.m > 5){ usr.y -= dx * .0085; usr.p = cl(usr.p + dy * .006, -1.2, 1.2); usr.hold = true; if (hint) hint.classList.add('off'); tip(''); } });
  const up = e => { if (drag && drag.m <= 6 && e.type === 'pointerup' && stage){ const r = cv.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top, q = stage.pick(x, y); if (NAME[q]){ hi = q; hiT = T + 2.2; tip(NAME[q], x, y); } else tip(''); } drag = null; };
  cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up); cv.addEventListener('dblclick', () => { usr.hold = false; });
  const near = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
  function frame(now){
    requestAnimationFrame(frame);
    let dt = (now - last) / 1000; last = now;
    if (!vis || document.hidden || el.offsetParent === null) return;
    if (dt < .2){ slow = near(slow, dt, 1.5, dt); if (T > 2 && slow > .030 && stage.scale > .62){ stage.scale -= .12; slow = .02; } else if (T > 2 && slow < .0175 && stage.scale < maxS && (fast += dt) > 3){ stage.scale = Math.min(maxS, stage.scale + .1); fast = 0; } }
    dt = Math.min(dt, .05); T += dt;
    const st = ST[cur], g = {...H0, ...st.p};
    for (const k in g) S[k] = near(S[k], g[k], k === 'lung' ? 2.6 : 2.1, dt);
    if (!still) beat = (beat + dt / (st.rate || 1.25)) % 1;
    const c = cyc(beat), as = c.AS * (1 - S.af) + S.af * (.10 + .10 * Math.sin(T * 41) + .06 * Math.sin(T * 27));
    const W = el.clientWidth, Hh = el.clientHeight, dpr = Math.min(devicePixelRatio || 1, 2); stage.size(W, Hh, dpr); const asp = W / Hh;
    /* camera */
    if (!usr.hold && !drag){ usr.y = near(Math.atan2(Math.sin(usr.y), Math.cos(usr.y)), 0, 2.2, dt); usr.p = near(usr.p, 0, 2.2, dt); }
    const [ct, cr, cy, cp, co = 0] = st.c;
    if (!cam) cam = {t:[...ct], r:cr, y:cy, p:cp, o:co};
    cam.t = cam.t.map((v,i) => near(v, ct[i], 2.4, dt)); cam.r = near(cam.r, cr, 2.4, dt); cam.y = near(cam.y, cy, 2.4, dt); cam.p = near(cam.p, cp, 2.4, dt); cam.o = near(cam.o, co, 2.4, dt);
    const fit = Math.min(1, asp / .84), D = cam.r / Math.tan(.31) / fit + .15, sway = still ? 0 : 1;
    stage.sr = Math.max(1.5, cam.r * 1.35);
    stage.camera(cam.t, D, cam.y + usr.y + sway * .07 * Math.sin(T * .5), cl(cam.p + usr.p + sway * .02 * Math.sin(T * .37), -1.45, 1.45), 0, 0, asp, cam.o);
    const {n0, n1} = H3D.build(B, S, c, T, beat);
    /* blood cells: the normal route, then the abnormal flow of this state in orange (or blue) */
    let n = 0; const s = S.s, put = (q, rad, col) => { const o = n * 8; K.d[o] = q[0]; K.d[o+1] = q[1]; K.d[o+2] = q[2]; K.d[o+3] = rad; K.d[o+4] = col[0]; K.d[o+5] = col[1]; K.d[o+6] = col[2]; K.d[o+7] = 1; n++; };
    for (const b of cells){
      const P = b.L ? Lp : Rp, A = [.20,.30,.50], u = b.u; let v;
      if (b.L){ const jam = 1 - .80 * s; v = u < A[0] ? .10 + .50 * c.MIT * jam : u < A[1] ? (.02 + .62 * c.MIT) * mix(1, .9, s) : u < A[2] ? .05 + .42 * c.MIT * jam + .9 * c.VS : .06 + .85 * c.AO + .10; if (s > .3 && u < A[0] && u > A[0] - .05 && b.q < s * .72) v = 0; }
      else v = u < A[0] ? .10 + .45 * c.MIT : u < A[1] ? .05 + .5 * c.MIT : u < A[2] ? .05 + .35 * c.MIT + .8 * c.VS : .08 + .75 * c.AO;
      b.u += dt * v * .42 * b.w; if (b.u >= 1){ b.u = 0; b.q = (b.q + .618) % 1; }
      const p = P.at(b.u); let rad;
      if (b.L) rad = u < A[0] ? mix(.05, mix(.12, .22, S.la), ease((u - .04) / .10)) : u < A[1] ? mix(.075, .018, s) : u < A[2] ? .085 : .055;
      else rad = u < A[0] ? mix(.05, .14, ease((u - .08) / .12)) : u < A[1] ? .085 : .085;
      b.rad = b.rad === undefined ? rad : near(b.rad, rad, 5, dt);
      const an = b.a + T * (b.L && u < A[0] && s > .3 ? .9 : .15), q = [p[0] + Math.cos(an) * b.rad * b.r, p[1] + Math.sin(an) * b.rad * b.r * .8, Math.min(p[2] + Math.sin(an * 1.7 + b.a) * b.rad * b.r * .5, u > A[2] + .04 ? .4 : 0)];
      const f = Math.min(1, b.u * 16, (1 - b.u) * 16);
      /* transposition: the aorta carries blue blood, the pulmonary artery red */
      const swap = S.tga > .5 && u > A[2] + .02, col = b.L ? (swap ? [.30,.36,.80] : [.86,.13,.12]) : (swap ? [.86,.13,.12] : [.30,.36,.80]);
      put(q, .0225 * f * cl(cam.r * 1.1, .5, 1), col);
    }
    const jt = st.jet && J[st.jet];
    for (const j of jets){
      if (!jt){ j.u = (j.u + dt * .3) % 1; continue; }
      const [P, col, sp] = jt; j.u += dt * sp(c) * .55 * j.w; if (j.u >= 1) j.u -= 1;
      const p = P.at(j.u), an = j.a + T * .4, rr = .028 * j.r, f = Math.min(1, j.u * 10, (1 - j.u) * 10);
      put([p[0] + Math.cos(an) * rr, p[1] + Math.sin(an) * rr, p[2] + Math.sin(an * 1.3) * rr], .021 * f, col);
    }
    K.c = n;
    if (T >= hiT && st.h){ hi = st.h; hiA = near(hiA, .55 + .1 * Math.sin(T * 3), 4, dt); }
    else { hiA = near(hiA, T < hiT ? 1 : 0, 7, dt); if (T > hiT + .6 && hiA < .02) hi = 0; }
    if (T > hiT) tip('');
    const w = {VS:c.VS, AS:as, LA:Math.max(S.la, .0), PVN:S.pv, PASZ:S.pa - .7 * S.ps, RVW:S.rvh, RVC:S.rvd, VEN:S.ven, SHORT:S.s};
    const dfm = H3D.deform(S);
    const L = [{g:M.heart, w, det:1, mix:S.rvh, ...dfm}, {g:stage.D, dyn:1, det:.55, from:0, to:n0}, {g:stage.D, dyn:1, det:.55, from:n0, to:n1}, {g:stage.D, dyn:1, det:.8, from:n1, to:stage.D.ni}, {g:K, cells:1, det:0}];
    if (S.lung > .01){ const br = 1 + .012 * Math.sin(T * 1.5); L.push({g:M.lungs, m:[0,.30,-1.25,1.86*br], mix:S.cong, fade:1 - S.lung * .92, det:1, nohi:hi !== 13}); }
    stage.draw(L, {time:T, hi, hiA});
    /* labels */
    const u = Math.min(W, Hh);
    for (const l of labs){
      const a = stage.proj(l.a, W, Hh); l.in = near(l.in ?? 1, a[1] > Hh - 30 || a[1] < 0 ? 0 : 1, 9, dt);
      const k = ease((T - l.t0) / .5) * (Math.abs(usr.y) > 1.05 ? 0 : 1) * l.in;
      if (!l.w){ l.w = l.d.offsetWidth; l.h = l.d.offsetHeight; }
      let x = a[0] + l.o[0] * u * .62, y = a[1] - l.o[1] * u * .62;
      x = cl(x, l.w / 2 + 8, W - l.w / 2 - 8); y = cl(y, l.h / 2 + 8, Hh - l.h / 2 - 34);
      l.d.style.transform = `translate(${x - l.w/2}px,${y - l.h/2}px)`; l.d.style.opacity = k;
      const vx = a[0] - x, vy = a[1] - y, f = Math.min((l.w/2 + 5) / (Math.abs(vx) + 1e-6), (l.h/2 + 3) / (Math.abs(vy) + 1e-6), 1), x0 = x + vx * f, y0 = y + vy * f, d = `M${x0.toFixed(1)} ${y0.toFixed(1)}L${mix(x0, a[0], k).toFixed(1)} ${mix(y0, a[1], k).toFixed(1)}`;
      for (const e of l.g.children){ if (e.tagName === 'path') e.setAttribute('d', d); else { e.setAttribute('cx', a[0]); e.setAttribute('cy', a[1]); } }
      l.g.style.opacity = k;
    }
  }
  (async () => {
    try {
      if (!document.createElement('canvas').getContext('webgl2')) throw Error('no webgl2');
      /* the model: inline (a page that carries it as base64) or the shared heart.bin next to the page */
      const inl = document.getElementById('heart-model'); let gz;
      if (inl && inl.textContent.trim().length > 100){ const t = atob(inl.textContent.trim()); gz = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) gz[i] = t.charCodeAt(i); }
      else { const url = el.dataset.model || 'heart.bin', r = await fetch(url);
        if (/\.txt$/.test(url)){ const t = atob((await r.text()).trim()); gz = new Uint8Array(t.length); for (let i = 0; i < t.length; i++) gz[i] = t.charCodeAt(i); }   /* base64 copy, for hosts that won't serve .bin */
        else gz = await r.arrayBuffer(); }
      stage = new Live.Stage(cv, await Live.load(gz), [.984,.988,.992]); M = stage.S;   /* the GPU meshes, not the raw model */
      B = new Live.Build(stage.D); K = stage.cells(NC + NJ);
      maxS = (devicePixelRatio || 1) >= 2 ? 1 : (devicePixelRatio || 1) > 1.3 ? 1.25 : 1.5; stage.scale = maxS;
      el.classList.add('ready'); setLabels(cur);
      new IntersectionObserver(e => { vis = e[0].isIntersecting; }).observe(el);
      requestAnimationFrame(t => { last = t; frame(t); });
    } catch (e){ console.warn('3D heart unavailable', e); el.classList.add('no3d'); }
  })();
};
