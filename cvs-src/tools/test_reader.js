// Smoke test: load a built module page in jsdom, open every book, run every figure, click everything.
const fs = require('fs'), {JSDOM, VirtualConsole} = require('jsdom');
const file = process.argv[2], only = process.argv[3];
let html = fs.readFileSync(file, 'utf8').replace(/<script src="(\.\.\/)+(gate|fb)\.js"><\/script>/g, '');
const errs = [], vc = new VirtualConsole();
vc.on('jsdomError', e => errs.push('jsdomError ' + (e.detail && e.detail.stack || e.message).split('\n').slice(0,12).join(' | ')));
vc.on('warn', (...a) => errs.push('warn ' + a.map(x => x && x.stack ? x.stack.split('\n').slice(0,12).join(' | ') : String(x)).join(' ')));
vc.on('error', (...a) => errs.push('error ' + a.map(x => x && x.stack ? x.stack.split('\n').slice(0,12).join(' | ') : String(x)).join(' ')));
const dom = new JSDOM(html, {runScripts: 'dangerously', pretendToBeVisual: true, virtualConsole: vc, url: 'https://example.org/cvs/',
  beforeParse(w){
    const ctx = new Proxy({}, {get: (t, k) => k === 'measureText' ? (() => ({width: 10})) : k === 'createLinearGradient' || k === 'createRadialGradient' || k === 'createPattern' ? (() => ({addColorStop(){}})) : k === 'getImageData' ? (() => ({data: new Uint8ClampedArray(4)})) : k === 'canvas' ? {width: 720, height: 400} : (k in t ? t[k] : () => {}), set: (t, k, v) => { t[k] = v; return true; }});
    w.HTMLCanvasElement.prototype.getContext = () => ctx;
    w.Element.prototype.getBoundingClientRect = function(){ return {x:0,y:0,left:0,top:0,width:360,height:220,right:360,bottom:220}; };
    w.matchMedia = () => ({matches: false, addListener(){}, addEventListener(){}, removeEventListener(){}});
    w.ResizeObserver = class { observe(){} disconnect(){} unobserve(){} };
    w.IntersectionObserver = class { observe(){} disconnect(){} unobserve(){} };
    Object.defineProperty(w.document, 'fonts', {value: {ready: Promise.resolve()}}); w.scrollTo = () => {}; w.Element.prototype.scrollIntoView = function(){};
    w.Path2D = class { constructor(){} moveTo(){} lineTo(){} arc(){} closePath(){} rect(){} bezierCurveTo(){} quadraticCurveTo(){} ellipse(){} addPath(){} };w.AudioContext = undefined; w.speechSynthesis = undefined;
    w.fetch = () => Promise.reject(new Error('no network'));
  }});
const w = dom.window;
setTimeout(() => {
  try { console.log('IX', typeof w.IX, Object.keys(w.eval('IX')).length); } catch(e){ console.log('noIX', e.message); }
  const d = w.document, tr = [...d.querySelectorAll('main [data-fig]')];
  let bad = 0;
  for (const t of tr){ t.dispatchEvent(new w.MouseEvent('click', {bubbles: true}));
    const vis = [...d.querySelectorAll('#stage .fig')].filter(f => !f.hidden).map(f => f.id);
    if (vis.length !== 1 || vis[0] !== 'f-' + t.dataset.fig){ bad++; console.log('mismatch', t.dataset.fig, vis); }
    const hx = d.querySelector(`#f-${t.dataset.fig} [data-ix]`); if (t.dataset.v && hx && hx.getV){ if (hx.getV() !== t.dataset.v){ bad++; console.log('3d state', t.dataset.v, hx.getV()); } continue; }
    if (t.dataset.v){ const on = d.querySelector(`#f-${t.dataset.fig} [data-v="${t.dataset.v}"]`); if (!on || !on.classList.contains('on')) { bad++; console.log('state not on', t.dataset.fig, t.dataset.v); } }
  }
  console.log('triggers', tr.length, 'bad', bad, 'caption:', d.querySelector('.figcap').textContent.slice(0,60));
  for (const e of errs) console.log('  ' + e.slice(0, 300)); process.exit(0);
}, 1500);
