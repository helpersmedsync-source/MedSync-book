'use strict';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ease = p => .5 - .5 * Math.cos(Math.PI * Math.max(0, Math.min(1, p)));
const lerp = (a, b, t) => a + (b - a) * t;
const PAGES = [
  ['Contents', ''], ['The respiratory cycle', 'live lungs + sound'], ['Inside the chest', '3D model'], ['Quiet vs forced', 'recall table'],
  ['Respiratory centres', 'tap map'], ['Pneumotaxic signal · ramp', 'slider'], ['Chemical regulation', 'blood gases'], ['Chemoreceptors · higher centres', 'triggers'],
  ['Reflexes', 'build the arc'], ['Quick quiz', '8 questions']];

/* ---------- sound: synthesised breath noise ---------- */
const Snd = {
  on: false, ctx: null, want: 0, insp: true,
  toggle(){
    this.on = !this.on;
    if (this.on && !this.ctx){
      try {
        const C = window.AudioContext || window.webkitAudioContext, c = this.ctx = new C();
        const n = c.sampleRate * 2, buf = c.createBuffer(1, n, c.sampleRate), d = buf.getChannelData(0);
        for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1;
        const src = c.createBufferSource(); src.buffer = buf; src.loop = true;
        this.f = c.createBiquadFilter(); this.f.type = 'bandpass'; this.f.Q.value = .7;
        this.g = c.createGain(); this.g.gain.value = 0;
        src.connect(this.f); this.f.connect(this.g); this.g.connect(c.destination); src.start();
      } catch (e){ this.on = false; }
    }
    if (this.ctx) this.ctx[this.on ? 'resume' : 'suspend']().catch(() => {});
    return this.on;
  },
  ask(level, insp){ if (level > this.want){ this.want = level; this.insp = insp; } },
  flush(){
    if (this.on && this.ctx){
      const t = this.ctx.currentTime;
      this.g.gain.setTargetAtTime(Math.min(1, this.want) * .22, t, .06);
      this.f.frequency.setTargetAtTime(this.insp ? 1150 : 560, t, .08);
    }
    this.want = 0;
  }
};

/* ---------- scrolling trace ---------- */
function Trace(cv, win, opt = {}){
  const ctx = cv.getContext('2d'); let buf = [], w = 0, h = 0;
  function size(){
    const r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1), W = Math.round(r.width * d), H = Math.round(r.height * d);
    if (W && (cv.width !== W || cv.height !== H)){ cv.width = W; cv.height = H; }
    w = cv.width; h = cv.height;
  }
  return {
    set win(v){ win = v; },
    clear(){ buf = []; },
    push(t, v, tag){ buf.push([t, v, tag]); while (buf.length && buf[0][0] < t - win - 1) buf.shift(); },
    draw(t){
      size(); if (!w) return;
      const X = s => w * .95 - (t - s) / win * w * .92, Y = v => h * (.84 - .68 * v), u = h / 60;
      ctx.clearRect(0, 0, w, h);
      ctx.strokeStyle = '#d5dcee'; ctx.lineWidth = u; ctx.beginPath(); ctx.moveTo(0, Y(opt.mid === undefined ? .5 : opt.mid)); ctx.lineTo(w, Y(opt.mid === undefined ? .5 : opt.mid)); ctx.stroke();
      if (!buf.length) return;
      ctx.lineJoin = 'round'; ctx.lineCap = 'round'; ctx.lineWidth = 2.6 * u; ctx.strokeStyle = opt.color || '#0b1f45';
      ctx.beginPath(); buf.forEach((b, i) => { const x = X(b[0]), y = Y(b[1]); i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.stroke();
      ctx.font = `600 ${9 * u}px Poppins, sans-serif`; ctx.fillStyle = '#8c92a2'; ctx.textAlign = 'center';
      let last = null; for (const b of buf){ if (b[2] && b[2] !== last){ ctx.fillText(b[2], Math.max(24 * u, X(b[0])), 10 * u); } last = b[2] || last; if (!b[2]) last = null; }
      const e = buf[buf.length - 1]; ctx.fillStyle = '#ff5c8a'; ctx.beginPath(); ctx.arc(X(e[0]), Y(e[1]), 4.2 * u, 0, 7); ctx.fill();
    }
  };
}

/* ---------- widgets ---------- */
const IX = {};

IX.cycle = root => {
  const tr = Trace($('[data-k=tr]', root), 9), lg = $('[data-k=lg]', root), dia = $('[data-k=dia]', root), air = $('[data-k=air]', root), rate = $('[data-k=rate]', root);
  let mode = 'quiet', T = 0, clock = 0;
  $$('[data-m]', root).forEach(b => b.onclick = () => { mode = b.dataset.m; $$('[data-m]', root).forEach(x => x.classList.toggle('on', x === b)); T = 0; });
  return dt => {
    const c = mode === 'quiet' ? {ti: 1.3, te: 1.7, tp: .7, a: .62} : {ti: .62, te: .78, tp: 0, a: 1};
    const cyc = c.ti + c.te + c.tp; T = (T + dt) % cyc; clock += dt;
    let ph, p, v;
    if (T < c.ti){ ph = 'in'; p = T / c.ti; v = ease(p); } else if (T < c.ti + c.te){ ph = 'out'; p = (T - c.ti) / c.te; v = 1 - ease(p); } else { ph = 'pause'; p = 0; v = 0; }
    v *= c.a;
    lg.setAttribute('transform', `translate(150 54) scale(${1 + .07 * v} ${1 + .1 * v}) translate(-150 -54)`);
    dia.setAttribute('d', `M36 202Q150 ${172 + 30 * v} 264 202`);
    air.setAttribute('opacity', ph === 'pause' ? 0 : .25 + .75 * Math.sin(Math.PI * p));
    air.setAttribute('transform', ph === 'out' ? 'rotate(180 150 9)' : '');
    $$('[data-ph]', root).forEach(li => li.classList.toggle('on', li.dataset.ph === ph));
    rate.textContent = mode === 'quiet' ? 'one cycle = 1.3 + 1.7 + 0.7 s' : 'no expiratory pause';
    tr.push(clock, v); tr.draw(clock);
    if (ph !== 'pause') Snd.ask(Math.sin(Math.PI * p) * (.5 + .5 * c.a), ph === 'in');
  };
};

IX.recall = root => {
  const cells = $$('td:not(.k)', root), n = $('[data-k=n]', root);
  const upd = () => { n.textContent = cells.filter(c => !c.classList.contains('hid')).length + ' / ' + cells.length + ' revealed'; };
  cells.forEach(c => { c.classList.add('hid'); c.onclick = () => { c.classList.toggle('hid'); upd(); }; });
  $('[data-a=hide]', root).onclick = () => { cells.forEach(c => c.classList.add('hid')); upd(); };
  $('[data-a=show]', root).onclick = () => { cells.forEach(c => c.classList.remove('hid')); upd(); };
  upd();
};

IX.centres = root => {
  const msg = $('[data-k=msg]', root), steps = $('[data-k=steps]', root), capt = $('[data-k=capt]', root);
  const INFO = {
    pn: ['Pneumotaxic centre', 'Upper part of the pons. It <b>turns off inspiration</b>, limits the size of the tidal volume and, secondarily, regulates the respiratory rate. It inhibits the apneustic centre.', ['e2'], []],
    ap: ['Apneustic centre', 'Lower third of the pons. It <b>continuously sends excitatory impulses to the DRG</b>, so it tends to prolong inspiration. It is inhibited by the pneumotaxic centre and by the vagus (lung stretch receptors).', ['e1', 'e2', 'e3'], ['vag']],
    drg: ['Dorsal respiratory group · inspiratory centre', 'Dorsal and medial medulla, bilateral. <b>Inspiratory neurons only.</b> It sets the basic rhythm by setting the frequency of inspiration, and its output reaches the diaphragm through the <b>phrenic nerve</b>.', ['e1', 'e4', 'e5'], ['dia', 'ext']],
    vrg: ['Ventral respiratory group · expiratory centre', 'Medulla, anterior and lateral to the inspiratory neurons. <b>Totally inactive in normal quiet breathing</b> because expiration is passive; active only during forced expiration.', ['e6', 'e7'], ['int', 'acc']]
  };
  const STEPS = [
    ['1 · Inspiration is switched on', 'The apneustic centre sends continuous impulses that stimulate the inspiratory centre.', ['e1'], ['ap', 'drg'], []],
    ['2 · The signal goes down', 'The inspiratory centre sends impulses down the spinal cord to the diaphragm and intercostal muscles.', ['e4', 'e5'], ['drg'], []],
    ['3 · Inspiration is produced', 'The diaphragm and intercostal muscles contract and the lungs inflate.', ['e4', 'e5'], ['drg'], ['dia', 'ext']],
    ['4 · Inspiration is switched off', 'Inhibitory impulses from the pneumotaxic centre switch inspiration off.', ['e2'], ['pn'], []],
    ['5 · Expiration is passive', 'Once inspiration is inhibited, expiration occurs passively. Then the cycle starts again.', [], [], []]
  ];
  let tab = 'explore', st = 0;
  function show(title, text, edges, nodes, mus, sel){
    $$('[data-e]', root).forEach(e => e.classList.toggle('on', edges.includes(e.dataset.e)));
    $$('.nd', root).forEach(n => { n.classList.toggle('on', n.dataset.n === sel); n.classList.toggle('fire', n.dataset.n !== sel && nodes.includes(n.dataset.n)); });
    $$('.mu', root).forEach(m => m.classList.toggle('fire', mus.includes(m.dataset.m)));
    msg.innerHTML = '<b>' + title + '.</b> ' + text;
  }
  function step(){ const s = STEPS[st]; show(s[0], s[1], s[2], s[3], s[4], null); $$('.dots i', root).forEach((d, i) => d.classList.toggle('on', i === st)); }
  function setTab(t){
    tab = t; $$('.cap .seg button', root).forEach(b => b.classList.toggle('on', b.dataset.v === t)); steps.hidden = t !== 'rhythm';
    capt.textContent = t === 'rhythm' ? 'Genesis of rhythmic respiration' : 'Tap a centre';
    if (t === 'rhythm'){ st = 0; step(); } else show('Start here', 'Tap any of the four centres to see where it is, what it does and what it talks to. Green dashes excite (+), red dashes inhibit (−). Bilateral connection: stimulating a centre on one side contracts the respiratory muscles on both sides.', [], [], [], null);
  }
  $$('.cap .seg button', root).forEach(b => b.onclick = () => setTab(b.dataset.v));
  $$('.nd', root).forEach(n => n.onclick = () => { if (tab !== 'explore') setTab('explore'); const i = INFO[n.dataset.n]; show(i[0], i[1], i[2], [], i[3], n.dataset.n); });
  $('[data-a=next]', root).onclick = () => { st = (st + 1) % 5; step(); };
  $('[data-a=back]', root).onclick = () => { st = (st + 4) % 5; step(); };
  setTab('explore');
};

IX.pneumo = root => {
  const tr = Trace($('[data-k=tr]', root), 30), sl = $('[data-k=sl]', root);
  let T = 0, clock = 0;
  return dt => {
    const k = sl.value / 100;                              // 0 weak .. 1 strong
    const ti = lerp(2, .5, k), rr = Math.exp(lerp(Math.log(4), Math.log(35), k)), cyc = 60 / rr, te = Math.min(cyc - ti, Math.max(.6, ti * 1.3));
    T += dt; if (T > cyc) T = 0; clock += dt;
    const amp = lerp(1, .35, k);                           // the pneumotaxic centre limits the tidal volume
    const v = T < ti ? ease(T / ti) : T < ti + te ? 1 - ease((T - ti) / te) : 0;
    tr.push(clock, v * amp); tr.draw(clock);
    $('[data-k=s]', root).textContent = k < .2 ? 'Weak' : k > .8 ? 'Strong' : 'In between';
    $('[data-k=ti]', root).textContent = k < .2 ? 'up to 2 s' : k > .8 ? 'down to 0.5 s' : 'in between';
    $('[data-k=rr]', root).textContent = k < .2 ? '3–5 /min' : k > .8 ? '30–40 /min' : 'in between';
    if (T < ti + te) Snd.ask(Math.sin(Math.PI * (T < ti ? T / ti : (T - ti) / te)) * amp, T < ti);
  };
};

IX.ramp = root => {
  const tr = Trace($('[data-k=tr]', root), 9, {mid: 0, color: '#d64545'}); let T = 0, clock = 0;
  return dt => { T = (T + dt) % 3.7; clock += dt; const on = T < 1.3; tr.push(clock, on ? .12 + .88 * (T / 1.3) : 0, on ? 'ramp' : 'off'); tr.draw(clock); };
};

IX.chem = root => {
  const cv = $('[data-k=cv]', root), ctx = cv.getContext('2d'), o2 = $('[data-k=o2]', root), co2 = $('[data-k=co2]', root), msg = $('[data-k=msg]', root);
  const P = []; for (let i = 0; i < 26; i++) P.push({x: Math.random(), y: Math.random(), s: .5 + Math.random(), k: i % 3 ? 'c' : 'h', ph: Math.random() * 7});
  let clock = 0, lastMsg = '';
  return dt => {
    clock += dt;
    const po2 = +o2.value, c = co2.value / 100, hyp = po2 < 60 ? (60 - po2) / 30 : 0, drive = Math.min(1, .16 + .66 * c + .26 * hyp);
    $('[data-k=o2v]', root).textContent = po2 + ' mmHg'; $('[data-k=co2v]', root).textContent = c < .08 ? 'normal' : c < .5 ? 'raised' : 'high';
    $('[data-k=dr]', root).style.width = Math.round(drive * 100) + '%';
    let m;
    if (c >= .08 && hyp > 0) m = '<b>Both receptors fire.</b> The rise in CO₂ stimulates the respiratory centre more than the drop in O₂ does.';
    else if (c >= .08) m = '<b>Central chemoreceptors.</b> CO₂ enters the CSF, reacts with H₂O to give carbonic acid, which dissociates into HCO₃⁻ and H⁺. The H⁺ in the CSF stimulates the receptors. Blood H⁺ cannot cross the barrier.';
    else if (hyp > 0) m = '<b>Peripheral chemoreceptors.</b> PO₂ is below 60 mmHg, so the carotid and aortic bodies fire and send impulses in the IX and X cranial nerves to the dorsal inspiratory area.';
    else if (po2 < 100) m = '<b>Not yet.</b> The respiratory centre is stimulated only when arterial PO₂ drops below 60 mmHg. A drop in O₂ is a weaker stimulus than a rise in CO₂.';
    else m = '<b>Normal blood gases.</b> Raise the PCO₂ or lower the PO₂ and watch which receptor responds.';
    if (m !== lastMsg){ msg.innerHTML = m; lastMsg = m; }
    const r = cv.getBoundingClientRect(), d = Math.min(2, devicePixelRatio || 1), W = Math.round(r.width * d), H = Math.round(r.height * d);
    if (!W) return; if (cv.width !== W || cv.height !== H){ cv.width = W; cv.height = H; }
    const u = W / 360, f = (s, wt = 600) => `${wt} ${s * u}px Poppins, sans-serif`;
    ctx.clearRect(0, 0, W, H); ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    // central panel: blood | barrier | CSF
    const bx = 8 * u, bw = 78 * u, top = 22 * u, ph = H - 30 * u, wx = bx + bw, ww = 9 * u, cx = wx + ww, cw = 100 * u;
    ctx.fillStyle = '#fde4e4'; ctx.fillRect(bx, top, bw, ph); ctx.fillStyle = '#e4f1ff'; ctx.fillRect(cx, top, cw, ph);
    ctx.fillStyle = '#8a93a8'; for (let y = top; y < top + ph; y += 12 * u) ctx.fillRect(wx, y, ww, 9 * u);
    ctx.font = f(8, 700); ctx.fillStyle = '#a12525'; ctx.fillText('BLOOD', bx + bw / 2, 11 * u); ctx.fillStyle = '#5b6375'; ctx.fillText('BBB', wx + ww / 2, 11 * u); ctx.fillStyle = '#163a73'; ctx.fillText('CSF · MEDULLA', cx + cw / 2, 11 * u);
    const rx = cx + cw - 22 * u, ry = top + ph / 2, glowC = Math.min(1, c * 1.3);
    ctx.fillStyle = `rgba(240,138,36,${.15 + .6 * glowC * (.7 + .3 * Math.sin(clock * 8))})`; ctx.beginPath(); ctx.arc(rx, ry, (18 + 7 * glowC) * u, 0, 7); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.strokeStyle = '#0b1f45'; ctx.lineWidth = 1.5 * u; ctx.beginPath(); ctx.arc(rx, ry, 15 * u, 0, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#0b1f45'; ctx.font = f(6.2, 700); ctx.fillText('central', rx, ry - 3 * u); ctx.fillText('receptor', rx, ry + 4 * u);
    const nC = Math.round(4 + 13 * c);
    let ci = 0;
    for (const p of P){
      if (p.k === 'c'){ if (ci++ >= nC) continue;
        p.x += dt * .16 * p.s * (.5 + c); if (p.x > 1){ p.x = 0; p.y = Math.random(); }
        const x = bx + 6 * u + p.x * (rx - bx - 22 * u), y = top + 8 * u + p.y * (ph - 16 * u) + Math.sin(clock * 2 + p.ph) * 2 * u, inC = x > cx + 14 * u;
        ctx.fillStyle = inC ? '#d64545' : '#5b6375'; ctx.font = f(inC ? 8 : 7, 700); ctx.fillText(inC ? 'H⁺' : 'CO₂', x, y);
      } else {
        const t = (clock * .25 * p.s + p.ph) % 2, xx = t < 1 ? t : 2 - t;           // bounces off the barrier
        const x = bx + 8 * u + xx * (bw - 18 * u), y = top + 8 * u + p.y * (ph - 16 * u);
        ctx.fillStyle = '#c98a8a'; ctx.font = f(7, 700); ctx.fillText('H⁺', x, y);
      }
    }
    // peripheral panel
    const px = 212 * u, pw = W - px - 8 * u; ctx.fillStyle = '#f3f0e4'; ctx.fillRect(px, top, pw, ph);
    ctx.font = f(8, 700); ctx.fillStyle = '#5b6375'; ctx.fillText('CAROTID + AORTIC BODIES', px + pw / 2, 11 * u);
    const qx = px + pw / 2, qy = top + ph * .68, g = hyp;
    ctx.strokeStyle = g > 0 ? '#1e9e62' : '#c3c9d6'; ctx.lineWidth = (g > 0 ? 2.6 : 1.8) * u; ctx.setLineDash(g > 0 ? [5 * u, 6 * u] : []); ctx.lineDashOffset = -clock * 30 * u;
    ctx.beginPath(); ctx.moveTo(qx, qy - 13 * u); ctx.lineTo(qx, top + 26 * u); ctx.stroke(); ctx.setLineDash([]);
    ctx.fillStyle = '#0b1f45'; ctx.font = f(7.5, 700); ctx.fillText('DRG', qx, top + 12 * u + 6 * u); ctx.font = f(6.5); ctx.fillStyle = '#5b6375'; ctx.fillText('IX · X', qx + 20 * u, top + ph * .38);
    ctx.fillStyle = `rgba(240,138,36,${.12 + .7 * g * (.7 + .3 * Math.sin(clock * 8))})`; ctx.beginPath(); ctx.arc(qx, qy, (16 + 8 * g) * u, 0, 7); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.strokeStyle = '#0b1f45'; ctx.lineWidth = 1.5 * u; ctx.beginPath(); ctx.arc(qx, qy, 13 * u, 0, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = po2 < 60 ? '#d64545' : '#0b1f45'; ctx.font = f(7, 700); ctx.fillText('PO₂', qx, qy - 3.5 * u); ctx.fillText(po2, qx, qy + 4.5 * u);
  };
};

IX.higher = root => {
  const tr = Trace($('[data-k=tr]', root), 12), msg = $('[data-k=msg]', root), src = $('[data-k=src]', root);
  const D = {
    rest: ['', 'Resting breathing. Tap a trigger to see how the higher centres change it.', 1, 1],
    hyper: ['Cerebral cortex', '<b>Voluntary hyperventilation</b> washes CO₂ from the alveolar air → respiratory alkalosis, which <b>inhibits the respiratory centre</b>.', 0, 0],
    apnea: ['Cerebral cortex', '<b>Voluntary apnea</b> lets CO₂ accumulate to a high level that stimulates the respiratory centre. That point is the <b>breaking point</b>.', 0, 0],
    mpain: ['Hypothalamus · pain', '<b>Mild pain</b> → sympathetic stimulation → accelerated breathing.', 1.8, 1],
    spain: ['Hypothalamus · pain', '<b>Severe pain</b> → parasympathetic stimulation → slow breathing.', .5, 1],
    temp: ['Hypothalamus · temperature', '<b>Increased temperature</b> stimulates respiration to get rid of excess heat through evaporation of water from the lungs.', 1.7, 1],
    memo: ['Hypothalamus · emotions', '<b>Mild emotions</b> stimulate the sympathetic nervous system and stimulate respiration.', 1.7, 1],
    semo: ['Hypothalamus · emotions', '<b>Severe emotions</b> stimulate the parasympathetic nervous system → inhibition of respiration.', .5, .8]
  };
  let cur = 'rest', ph = 0, clock = 0, since = 0;
  $$('[data-v]', root).forEach(b => b.onclick = () => { cur = b.dataset.v; since = 0; $$('[data-v]', root).forEach(x => x.classList.toggle('on', x === b)); msg.innerHTML = D[cur][1]; src.textContent = D[cur][0]; });
  msg.innerHTML = D.rest[1];
  return dt => {
    clock += dt; since += dt; let f = D[cur][2], a = D[cur][3], tag;
    if (cur === 'hyper'){ if (since < 5){ f = 2.6; a = 1; tag = 'hyperventilating'; } else { f = .45; a = .4; tag = 'centre inhibited'; } }
    if (cur === 'apnea'){ if (since < 5.5){ f = 0; a = 0; tag = 'holding'; } else { f = 2; a = 1; tag = 'breaking point'; } }
    ph += dt * f * 2 * Math.PI / 3.7;
    const v = a * (.5 - .5 * Math.cos(ph)) * .9 + .05;
    tr.push(clock, f ? v : .05, tag); tr.draw(clock);
    if (f) Snd.ask(Math.abs(Math.sin(ph)) * a * .9, Math.sin(ph) > 0);
  };
};

IX.reflex = root => {
  const R = [
    ['Hering–Breuer', 'Respiratory system · inflation reflex', 'Distension of the lungs and airways stimulates mechanoreceptors (stretch receptors) in the airway smooth muscle', 'Vagus; the stretch receptors inhibit the apneustic centre', 'Reflex decrease in breathing rate'],
    ['Sneezing', 'Respiratory system', 'Irritation of the nasal mucosa by foreign material', 'Trigeminal nerve to the respiratory centre', 'Deep inspiration, then forced expiration against an opened glottis, which removes the foreign material'],
    ['Swallowing', 'Respiratory system', 'Swallowing: impulses arise from the pharynx', 'Glossopharyngeal nerve', 'Breathing is inhibited during swallowing'],
    ['Cough', 'Respiratory system', 'Chemical or mechanical irritation of the airway mucosa, from the trachea down to the respiratory bronchioles', 'Not named in the lecture', 'Deep inspiration, then deep forced expiration against a closed glottis which opens suddenly'],
    ['Harrison’s', 'Cardiovascular system', 'Increased venous return stretches receptors in the wall of the right atrium', 'Vagus nerve', 'Stimulation of respiration, to oxygenate the increased venous return'],
    ['Baroreceptors', 'Cardiovascular system', 'Increased arterial blood pressure stimulates baroreceptors in the carotid sinus and aortic arch', 'Not named in the lecture', 'Inhibition of the respiratory centre: decreased rate and depth of breathing'],
    ['Proprioceptors', 'Skeletal muscles', 'Active and passive movement of the joints', 'Proprioceptors in muscles, tendons and joints, through somatic nerves', 'Stimulation of the respiratory centre; helps increase ventilation during exercise'],
    ['Hiccup', 'Viscera', 'Usually irritation of the upper abdominal viscera', 'Not named in the lecture', 'Spasmodic contraction of the diaphragm: a sudden inspiration during which the glottis suddenly closes, giving the sound'],
    ['Yawning', 'Viscera', 'Physiological basis and significance uncertain', 'Not named in the lecture', 'A deep inspiratory act; may stretch and open under-ventilated alveoli and increase venous return']
  ];
  const list = $('[data-k=list]', root), cds = $$('.cd', root), grp = $('[data-k=grp]', root);
  function pick(i){ $$('button', list).forEach((b, j) => b.classList.toggle('on', i === j)); grp.textContent = R[i][1]; cds.forEach((c, j) => { c.classList.add('hid'); $('span', c).textContent = R[i][2 + j]; }); }
  R.forEach((r, i) => { const b = document.createElement('button'); b.className = 'chip sm'; b.textContent = r[0]; b.onclick = () => pick(i); list.appendChild(b); });
  cds.forEach(c => c.onclick = () => c.classList.toggle('hid'));
  pick(0);
};

IX.quiz = root => {
  const Q = [
    ['In the quiet respiratory cycle, inspiration lasts', ['0.7 s', '1.3 s', '1.7 s', '2 s'], 1, 'Inspiration 1.3 s, expiration 1.7 s, expiratory pause about 0.7 s.'],
    ['The diaphragm accounts for about ___ of the increase in chest size', ['25%', '50%', '75%', '90%'], 2, 'It contracts and flattens, increasing the vertical diameter.'],
    ['In forced expiration the intrapulmonary pressure rises to about', ['+1 mmHg', '+30 mmHg', '−1 mmHg', '−20 mmHg'], 1, 'Forced inspiration: about −20 mmHg. Forced expiration: about +30 mmHg.'],
    ['Which centre is totally inactive in normal quiet breathing?', ['Dorsal respiratory group', 'Apneustic centre', 'Ventral respiratory group', 'Pneumotaxic centre'], 2, 'Expiration is passive, so the VRG fires only in forced expiration.'],
    ['A strong pneumotaxic signal gives', ['Inspiration 2 s, rate 3–5/min', 'Inspiration 0.5 s, rate 30–40/min', 'Inspiration 2 s, rate 30–40/min', 'Inspiration 0.5 s, rate 3–5/min'], 1, 'Strong: shorter inspiration, faster rate. Weak: 2 s and 3–5/min.'],
    ['Central chemoreceptors are stimulated by', ['Decreased PO₂ in the blood', 'H⁺ crossing the blood–brain barrier', 'Increased H⁺ in the CSF', 'Stretch of the lungs'], 2, 'H⁺ does not pass the barrier; CO₂ enters the CSF and gives H⁺ there.'],
    ['The main stimulus of the peripheral chemoreceptors is', ['Decreased PO₂', 'Increased CO₂', 'Decreased pH', 'Increased blood pressure'], 0, 'Increased CO₂ and decreased pH are weaker stimuli for them.'],
    ['Forced expiration against a closed glottis which opens suddenly is the', ['Sneezing reflex', 'Hiccup', 'Hering–Breuer reflex', 'Cough reflex'], 3, 'Sneezing is against an opened glottis.']
  ];
  const qs = $('[data-k=qs]', root), sc = $('[data-k=sc]', root), res = Q.map(() => null);
  let cur = 0;
  function draw(){
    const bar = '<div class="qbar">' + Q.map((q, i) => `<i class="${res[i] === null ? (i === cur ? 'cur' : '') : res[i] ? 'ok' : 'no'}"></i>`).join('') + '</div>';
    if (cur >= Q.length){ const r = res.filter(Boolean).length; qs.innerHTML = bar + `<div class="fin"><b>${r} / ${Q.length}</b>${r === Q.length ? 'Perfect. You own this lecture.' : 'Turn back to the pages you missed, then try again.'}</div>`; sc.textContent = ''; return; }
    const q = Q[cur];
    qs.innerHTML = bar + `<div class="q"><p>${cur + 1}. ${q[0]}</p><div class="op">${q[1].map(o => `<button>${o}</button>`).join('')}</div><div class="why">${q[3]}</div></div><div class="row" style="justify-content:flex-end"><button class="btn" data-a="nx" hidden>${cur === Q.length - 1 ? 'See score' : 'Next question'}</button></div>`;
    const d = $('.q', qs), nx = $('[data-a=nx]', qs);
    $$('.op button', d).forEach((b, k) => b.onclick = () => {
      if (d.classList.contains('done')) return; d.classList.add('done'); res[cur] = k === q[2];
      b.classList.add(k === q[2] ? 'ok' : 'no'); $$('.op button', d)[q[2]].classList.add('ok'); nx.hidden = false;
      $$('.qbar i', qs)[cur].className = res[cur] ? 'ok' : 'no';
    });
    nx.onclick = () => { cur++; draw(); };
    sc.textContent = `Question ${cur + 1} of ${Q.length}`;
  }
  $('[data-a=reset]', root).onclick = () => { res.fill(null); cur = 0; draw(); }; draw();
};

/* ---------- book shell ---------- */
let pf = null, flipping = false, ticks = [], disposers = [], mode = '', lastW = 0, lastH = 0, at = 0;
const wrap = $('#bookwrap'), stage = $('#stage');

function dims(){
  const W = stage.clientWidth, H = stage.clientHeight - 20, wide = W >= 900 && H >= 500;
  let pw, ph;
  if (wide){ ph = Math.min(H, 940); pw = ph * .72; const mx = (W - 150) / 2; if (pw > mx){ pw = mx; ph = Math.min(H, pw / .66); } }
  else { pw = Math.min(W - 6, 640); ph = Math.max(H, 260); }
  return {pw: Math.floor(pw), ph: Math.floor(ph), mode: wide ? 'spread' : 'single'};
}
function mount(){
  disposers.forEach(f => { try { f(); } catch (e){} }); disposers = []; ticks = [];
  if (pf){ pf.destroy(); pf = null; }
  const d = dims(); mode = d.mode; lastW = stage.clientWidth; lastH = stage.clientHeight;
  document.body.classList.toggle('single', mode === 'single');
  wrap.innerHTML = '<div class="book" id="book"></div>';
  const book = wrap.firstChild, bw = mode === 'spread' ? d.pw * 2 : d.pw;
  book.appendChild($('#pages').content.cloneNode(true));
  book.style.width = bw + 'px'; book.style.height = d.ph + 'px'; book.style.setProperty('--pw', d.pw + 'px'); book.style.setProperty('--ph', d.ph + 'px'); stage.style.setProperty('--bw', bw + 'px');
  const toc = $('#toc', book);
  PAGES.forEach((p, i) => { if (!i) return; const li = document.createElement('li'); li.innerHTML = `<button data-go="${i}"><b>${i + 1}</b><span>${p[0]}<i class="tag">${p[1]}</i></span></button>`; toc.appendChild(li); });
  toc.onclick = e => { const b = e.target.closest('[data-go]'); if (b) goTo(+b.dataset.go); };
  if (mode === 'single') at = Math.min(at, PAGES.length - 1);
  pf = FlipBook(book, $$('.page', book), {pw: d.pw, ph: d.ph, mode, start: at, time: 600, onflip: i => { at = i; upd(); }, onstate: s => { flipping = s; }});
  at = pf.index;
  $$('[data-ix]', book).forEach(el => { const f = IX[el.dataset.ix]; if (!f) return; const t = f(el); if (typeof t === 'function') ticks.push([el, t]); else if (t && t.tick){ ticks.push([el, t.tick]); if (t.dispose) disposers.push(t.dispose); } });
  flipping = false; upd();
}
function upd(){
  const n = PAGES.length, L = mode === 'spread' ? at - at % 2 : at;
  $('#ind').textContent = mode === 'spread' ? `pp. ${L + 1}–${Math.min(L + 2, n)} of ${n}` : `p. ${at + 1} of ${n}`;
  $('#prog').style.width = Math.round((L + (mode === 'spread' ? 2 : 1)) / n * 100) + '%';
  $('#mmid').textContent = PAGES[at][0] + ' · p. ' + (at + 1);
  $$('[data-act=prev]').forEach(b => b.disabled = L <= 0); $$('[data-act=next]').forEach(b => b.disabled = L + (mode === 'spread' ? 2 : 1) >= n);
}
function goTo(i){ if (!pf) return; closeOv(); const L = mode === 'spread' ? i - i % 2 : i, st = mode === 'spread' ? 2 : 1; if (L === at) return; if (L === at + st) pf.next(); else if (L === at - st) pf.prev(); else pf.jump(L); }
function closeOv(){ $('#ov').hidden = true; }
document.addEventListener('click', e => {
  const b = e.target.closest('[data-act]'); if (!b) return; const a = b.dataset.act;
  if (a === 'next' && pf) pf.next(); else if (a === 'prev' && pf) pf.prev();
  else if (a === 'sound'){ b.classList.toggle('on', Snd.toggle()); }
  else if (a === 'toc'){ const box = $('#ovl'); box.innerHTML = PAGES.map((p, i) => `<li><button data-go="${i}"><b>${i + 1}</b><span>${p[0]}</span><em>${p[1]}</em></button></li>`).join(''); $('#ov').hidden = false; }
  else if (a === 'close') closeOv();
});
$('#ovl').onclick = e => { const b = e.target.closest('[data-go]'); if (b) goTo(+b.dataset.go); };
$('#ov').addEventListener('click', e => { if (e.target.id === 'ov') closeOv(); });
document.addEventListener('keydown', e => { if (!pf || e.target.tagName === 'INPUT') return; if (e.key === 'ArrowRight') pf.next(); if (e.key === 'ArrowLeft') pf.prev(); if (e.key === 'Escape') closeOv(); });
let rsT; window.addEventListener('resize', () => { clearTimeout(rsT); rsT = setTimeout(() => {
  const W = stage.clientWidth, H = stage.clientHeight, d = dims();
  if (d.mode !== mode || Math.abs(W - lastW) > 24 || Math.abs(H - lastH) > lastH * .14) mount();   // a phone's sliding toolbar never rebuilds the page
}, 220); });

let lastT = 0;
function frame(t){
  requestAnimationFrame(frame);
  const dt = Math.min(.05, (t - lastT) / 1000 || 0); lastT = t;
  if (!flipping) for (const [el, f] of ticks){ if (el.offsetParent !== null) f(dt, t / 1000); }   // widgets rest while a page is turning
  Snd.flush();
}
function start(){ mount(); requestAnimationFrame(frame); }
if (document.fonts && document.fonts.ready) Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1200))]).then(start); else start();
