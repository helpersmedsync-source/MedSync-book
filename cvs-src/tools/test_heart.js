// Run the 3D heart's frame loop in jsdom with a fake WebGL2 context and the real model, through every state.
const fs = require('fs'), {JSDOM, VirtualConsole} = require('jsdom');
const file = process.argv[2];
let html = fs.readFileSync(file, 'utf8').replace(/<script src="(\.\.\/)+(gate|fb)\.js"><\/script>/g, '');
const errs = [], vc = new VirtualConsole(), calls = {};
for (const ev of ['jsdomError','warn','error']) vc.on(ev, (...a) => errs.push(ev + ' ' + a.map(x => x && (x.detail && x.detail.stack || x.stack) ? (x.detail && x.detail.stack || x.stack).split('\n').slice(0,8).join(' | ') : String(x)).join(' ')));
const model = fs.readFileSync(require('path').join(__dirname,'../../cvs/read/heart.bin'));
const dom = new JSDOM(html, {runScripts: 'dangerously', pretendToBeVisual: true, virtualConsole: vc, url: 'https://example.org/cvs/read/',
  beforeParse(w){
    const c2d = new Proxy({}, {get: (t, k) => k === 'measureText' ? (() => ({width: 10})) : /Gradient|Pattern/.test(k) ? (() => ({addColorStop(){}})) : k === 'getImageData' ? (() => ({data: new Uint8ClampedArray(4)})) : k === 'canvas' ? {width: 720, height: 400} : (k in t ? t[k] : () => {}), set: (t, k, v) => { t[k] = v; return true; }});
    let id = 0; const K = {};
    const gl = new Proxy({}, {get: (t, k) => { if (typeof k !== 'string') return undefined; if (/^[A-Z_0-9]+$/.test(k)) return (K[k] = K[k] || 100 + Object.keys(K).length); return (...a) => { calls[k] = (calls[k] || 0) + 1;
      if (k === 'getShaderParameter') return true; if (k === 'getProgramParameter') return a[1] === K.ACTIVE_UNIFORMS ? 0 : true;
      if (k.startsWith('create')) return {id: ++id}; if (k === 'getUniformLocation') return {}; if (k === 'getExtension') return {}; if (k === 'checkFramebufferStatus') return 1;
      for (const x of a) if (typeof x === 'number' && !isFinite(x)) throw Error('non-finite arg to ' + k);
      if ((k === 'bindVertexArray' || k === 'bindTexture' && a.length > 1 && a[1] === undefined) && a[a.length - 1] === undefined) throw Error(k + ' with nothing to bind');
      if (/^uniform/.test(k)) for (const x of a) if (x && x.length !== undefined) for (const y of x) if (!isFinite(y)) throw Error('non-finite uniform ' + k);
      return undefined; }; }});
    w.HTMLCanvasElement.prototype.getContext = function(t){ return t === 'webgl2' ? gl : c2d; };
    w.Element.prototype.getBoundingClientRect = function(){ return {x:0,y:0,left:0,top:0,width:360,height:300,right:360,bottom:300}; };
    Object.defineProperty(w.HTMLElement.prototype, 'offsetParent', {get(){ return this.closest('[hidden]') ? null : w.document.body; }});
    Object.defineProperty(w.HTMLElement.prototype, 'clientWidth', {get(){ return 360; }});
    Object.defineProperty(w.HTMLElement.prototype, 'clientHeight', {get(){ return 300; }});
    Object.defineProperty(w.HTMLElement.prototype, 'offsetWidth', {get(){ return 80; }});
    Object.defineProperty(w.HTMLElement.prototype, 'offsetHeight', {get(){ return 20; }});
    w.matchMedia = () => ({matches: false, addListener(){}, addEventListener(){}, removeEventListener(){}});
    w.ResizeObserver = class { observe(){} disconnect(){} unobserve(){} };
    w.IntersectionObserver = class { constructor(f){ this.f = f; } observe(){ this.f([{isIntersecting: true}]); } disconnect(){} unobserve(){} };
    Object.defineProperty(w.document, 'fonts', {value: {ready: Promise.resolve()}}); w.scrollTo = () => {}; w.Element.prototype.scrollIntoView = function(){};
    w.Path2D = class { moveTo(){} lineTo(){} arc(){} closePath(){} rect(){} bezierCurveTo(){} quadraticCurveTo(){} ellipse(){} addPath(){} };
    w.Response = Response; w.Blob = Blob; w.DecompressionStream = DecompressionStream; w.TextDecoder = TextDecoder;
    w.fetch = async () => ({arrayBuffer: async () => model.buffer.slice(model.byteOffset, model.byteOffset + model.byteLength)});
  }});
const w = dom.window;
setTimeout(async () => {
  const d = w.document, el = d.querySelector('[data-ix="heart3d"]');
  const fig = el.closest('.fig'); d.querySelectorAll('#stage .fig').forEach(f => f.hidden = f !== fig);
  console.log('ready', el.classList.contains('ready'), 'no3d', el.classList.contains('no3d'));
  const states = Object.keys(w.eval('H3D.ST'));
  for (const k of states){ el.setV(k); await new Promise(r => setTimeout(r, 350)); const labs = el.querySelectorAll('.lay span').length; process.stdout.write(`${k}:${labs} `); }
  console.log('\ndraws', calls.drawElements, 'instanced', calls.drawElementsInstanced, 'uniform4fv', calls.uniform4fv);
  for (const e of errs) console.log('  ' + e.slice(0, 400)); process.exit(0);
}, 2500);
