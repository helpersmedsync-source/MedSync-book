// Render-free check of the 3D heart states: node tools/check_heart.mjs <model.gz> <state> <out.bin> [beat] [page.html with its own states]
// Applies morphs, bulges, tints and holes the way the shaders do, adds the per-frame parts, and writes
// a mesh for tools/render_heart.py (numpy rasterizer). Also prints label anchors and the camera.
import fs from 'fs';
const dir = new URL('../reader/', import.meta.url).pathname;
globalThis.IX = {};
eval(fs.readFileSync(dir + 'live.js', 'utf8') + '\n;globalThis.Live=Live;');
eval(fs.readFileSync(dir + 'heart3d.js', 'utf8') + '\n;globalThis.H3D=H3D;');
const [,, model, k, out, beatArg, page] = process.argv;
if (page){ const m = fs.readFileSync(page, 'utf8').match(/<script type="application\/json" class="states">([\s\S]*?)<\/script>/); if (m) Object.assign(H3D.ST, JSON.parse(m[1].replace(/([\[,:\s-])\.(\d)/g, '$10.$2'))); }
const M = await Live.load(fs.readFileSync(model));
const st = H3D.ST[k]; if (!st) { console.error('no state', k); process.exit(1); }
const S = {...H3D.H0, ...st.p}, c = Live.cyc(+(beatArg ?? .75));
const g = M.heart, n = g.n, P = new Float32Array(g.P), N = new Float32Array(n * 3);
const w = {VS:c.VS, AS:c.AS, LA:S.la, PVN:S.pv, PASZ:S.pa - .7 * S.ps, RVW:S.rvh, RVC:S.rvd, VEN:S.ven, SHORT:S.s};
g.keys.forEach((key, j) => { const ww = w[key] || 0; if (Math.abs(ww) < .002) return; const o = j * g.rows * 2048 * 4;
  for (let i = 0; i < n; i++) for (let q = 0; q < 3; q++) P[i*3+q] += g.X[o+i*4+q] * (g.S[j]*ww/2047); });
const reg = new Uint8Array(n); for (let i = 0; i < n; i++) reg[i] = g.T[i*4+2];
// normals from triangles
const I = g.I;
for (let t = 0; t < I.length; t += 3){ const a = I[t]*3, b = I[t+1]*3, d = I[t+2]*3;
  const u = [P[b]-P[a],P[b+1]-P[a+1],P[b+2]-P[a+2]], v = [P[d]-P[a],P[d+1]-P[a+1],P[d+2]-P[a+2]], x = Live.V3.cross(u, v);
  for (const e of [a,b,d]) for (let q = 0; q < 3; q++) N[e+q] += x[q]; }
for (let i = 0; i < n; i++){ const l = Math.hypot(N[i*3],N[i*3+1],N[i*3+2]) || 1; for (let q = 0; q < 3; q++) N[i*3+q] /= l; }
const D = H3D.deform(S), sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t*t*(3-2*t); };
const A0 = new Float32Array(g.P);
for (let i = 0; i < n; i++) for (let b = 0; b < 3; b++){ const c4 = D.bc.slice(b*4,b*4+4), a4 = D.ba.slice(b*4,b*4+4), x4 = D.bx.slice(b*4,b*4+4); if (c4[3] < .001) continue; if (a4[2] > .5 && Math.abs(reg[i] - a4[2]) > .5) continue;
  const d = [A0[i*3]-c4[0], A0[i*3+1]-c4[1], A0[i*3+2]-c4[2]]; let ds, dir;
  if (x4[3] > .5){ const ax = d[0]*x4[0]+d[1]*x4[1]+d[2]*x4[2]; dir = [d[0]-x4[0]*ax, d[1]-x4[1]*ax, d[2]-x4[2]*ax]; ds = Math.abs(ax); } else { dir = d; ds = Math.hypot(...d); }
  let f = 1 - sm(c4[3]*.35, c4[3], ds); if (x4[3] > .5) f *= 1 - sm(x4[3]-.5, x4[3]-.4, Math.hypot(...dir));
  const nd = Live.V3.norm(dir); for (let q = 0; q < 3; q++) P[i*3+q] += nd[q]*a4[0]*f + N[i*3+q]*a4[1]*f; }
const C = new Uint8Array(g.C);
for (let i = 0; i < n; i++) for (let r = 0; r < 2; r++){ const t = D.rt.slice(r*4, r*4+4); if (t[3] > .5 && reg[i] === t[3]) for (let q = 0; q < 3; q++) C[i*4+q] = C[i*4+q]*.22 + t[q]*255*.78; }
const keep = []; for (let t = 0; t < I.length; t += 3){ let cut = false;
  for (let h = 0; h < 2; h++){ const o = D.ho.slice(h*4,h*4+4), s = D.hs.slice(h*4,h*4+4); if (o[3] < .001) continue;
    const cx = (P[I[t]*3]+P[I[t+1]*3]+P[I[t+2]*3])/3, cy = (P[I[t]*3+1]+P[I[t+1]*3+1]+P[I[t+2]*3+1])/3, cz = (P[I[t]*3+2]+P[I[t+1]*3+2]+P[I[t+2]*3+2])/3;
    const d = [(cx-o[0])/s[0], (cy-o[1])/s[1], (cz-o[2])/s[2]]; if (d[0]*d[0]+d[1]*d[1]+d[2]*d[2] < o[3]*o[3]) cut = true; }
  if (!cut) keep.push(I[t], I[t+1], I[t+2]); }
// per-frame parts
const Dy = {f:new Float32Array(16000*13), ix:new Uint32Array(60000), st:13, nv:0, ni:0}, B = new Live.Build(Dy);
H3D.build(B, S, c, 1, +(beatArg ?? .75));
const nv2 = Dy.nv, P2 = new Float32Array(nv2*3), C2 = new Uint8Array(nv2*4), R2 = new Uint8Array(nv2);
for (let i = 0; i < nv2; i++){ for (let q = 0; q < 3; q++) P2[i*3+q] = Dy.f[i*13+q]; for (let q = 0; q < 3; q++) C2[i*4+q] = Math.min(255, Dy.f[i*13+6+q]*255); C2[i*4+3] = 255; R2[i] = Dy.f[i*13+12]; }
const I2 = Dy.ix.slice(0, Dy.ni).map(x => x + n);
// jet path as dots: small tetra-ish triangles
const extra = []; const jt = st.jet && H3D.J[st.jet];
const PP = [...P, ...P2], CC = [...C, ...C2], RR = [...reg, ...R2], II = [...keep, ...I2];
if (jt){ for (let u = 0; u <= 1; u += .04){ const p = jt[0].at(u), b0 = PP.length/3; const r = .018;
  for (const o of [[r,0,0],[-r,0,0],[0,r,0],[0,-r,0],[0,0,r],[0,0,-r]]){ PP.push(p[0]+o[0],p[1]+o[1],p[2]+o[2]); CC.push(...jt[1].map(x=>x*255),255); RR.push(0); }
  for (const f of [[0,2,4],[2,1,4],[1,3,4],[3,0,4],[2,0,5],[1,2,5],[3,1,5],[0,3,5]]) II.push(...f.map(x=>x+b0)); } }
const NV = PP.length/3, head = Buffer.from(JSON.stringify({n:NV, t:II.length/3})), len = Buffer.alloc(4); len.writeUInt32LE(head.length);
fs.writeFileSync(out, Buffer.concat([len, head, Buffer.from(new Float32Array(PP).buffer), Buffer.from(new Uint8Array(RR).buffer), Buffer.from(new Uint8Array(CC).buffer), Buffer.from(new Uint32Array(II).buffer)]));
console.log(JSON.stringify({cam:st.c, labels:st.l, removed:(I.length-keep.length)/3}));
