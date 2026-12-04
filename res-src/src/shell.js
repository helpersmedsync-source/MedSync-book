/* ---------- library, progress, sync and the book shell ---------- */
const MODULE = /*MODULE*/null, FB = window.FB_CONFIG || null;
const BOOKS = $$('template[data-book]').map(t => ({id: t.dataset.book, subj: t.dataset.subj, title: t.dataset.title, short: t.dataset.short, lec: t.dataset.lec, tpl: t,
  pages: [...t.content.querySelectorAll('section.page')].map(s => [s.dataset.t, s.dataset.g || ''])}));
const byId = id => BOOKS.find(b => b.id === id);

/* progress: kept on the device, merged with the cloud copy when signed in */
const Prog = {
  key: 'helpers.' + MODULE.id + '.v1', data: {v: 1, t: 0, books: {}}, subs: [],
  load(){ try { const d = JSON.parse(localStorage.getItem(this.key)); if (d && d.books) this.data = d; } catch (e){} },
  save(){ this.data.t = Date.now(); try { localStorage.setItem(this.key, JSON.stringify(this.data)); } catch (e){} this.subs.forEach(f => f()); },
  book(id){ return this.data.books[id] || (this.data.books[id] = {r: [], q: null, last: 0, t: 0}); },
  read(id, i){ const b = this.book(id); if (!b.r.includes(i)){ b.r.push(i); b.t = Date.now(); this.save(); } },
  at(id, i){ const b = this.book(id); if (b.last !== i){ b.last = i; b.t = Date.now(); this.save(); } },
  quiz(id, r, n){ const b = this.book(id); if (!b.q || r > b.q[0]){ b.q = [r, n]; } b.t = Date.now(); this.save(); },
  pct(bk){ const b = this.data.books[bk.id]; return b ? Math.min(1, b.r.length / (bk.pages.length + 1)) : 0; },
  merge(remote){
    let changed = false; const L = this.data.books;
    for (const id in (remote && remote.books) || {}){
      const R = remote.books[id], l = L[id];
      if (!l){ L[id] = R; changed = true; continue; }
      const r = [...new Set([...(l.r || []), ...(R.r || [])])]; if (r.length !== l.r.length){ l.r = r; changed = true; }
      if (R.q && (!l.q || R.q[0] > l.q[0])){ l.q = R.q; changed = true; }
      if ((R.t || 0) > (l.t || 0)){ l.last = R.last; l.t = R.t; changed = true; }
    }
    if (changed){ try { localStorage.setItem(this.key, JSON.stringify(this.data)); } catch (e){} }
    return changed;
  }
};

/* who is using the site: set on the welcome page, shared by every page */
const Sess = { get(){ try { const s = JSON.parse(localStorage.getItem('helpers.session') || 'null'); return s && s.mode ? s : null; } catch (e){ return null; } }, set(s){ try { s ? localStorage.setItem('helpers.session', JSON.stringify(s)) : localStorage.removeItem('helpers.session'); } catch (e){} } };
/* compare two objects whatever order their keys come back in */
const cmpData = d => stable(Object.assign({}, d || {}, {t: 0}));
const stable = o => JSON.stringify(o, (k, v) => v && typeof v === 'object' && !Array.isArray(v) ? Object.keys(v).sort().reduce((a, x) => (a[x] = v[x], a), {}) : Array.isArray(v) && k === 'r' ? [...v].sort((a, b) => a - b) : v);
/* cloud sync: Google sign-in + one small document per student (Firebase, free plan) */
const Sync = {
  state: FB ? 'out' : 'off', user: null, err: '', _t: 0, _ref: null, _api: null,
  async init(){
    if (!FB) return;
    try {
      const B = 'https://www.gstatic.com/firebasejs/10.12.2/firebase-';
      const [A, U, F] = await Promise.all([import(B + 'app.js'), import(B + 'auth.js'), import(B + 'firestore.js')]);
      const app = A.initializeApp(FB), auth = U.getAuth(app), db = F.getFirestore(app); this._api = {U, F, auth, db};
      U.onAuthStateChanged(auth, u => {
        this.user = u; this.state = u ? 'in' : 'out'; if (this._off){ this._off(); this._off = null; }
        const old = Sess.get() || {};
        if (u) Sess.set({mode: 'user', uid: u.uid, name: u.displayName || '', email: u.email || '', nick: old.uid === u.uid || old.mode === 'guest' ? old.nick || '' : ''});
        else if (old.mode === 'user'){ Sess.set(null); location.href = '../'; return; }
        if (u){
          this._ref = F.doc(db, 'progress', u.uid);
          this._off = F.onSnapshot(this._ref, s => {
            const had = s.exists(), D = had ? s.data() : {}, nk = D.nick, se = Sess.get();
            if (nk && se && se.nick !== nk){ se.nick = nk; Sess.set(se); }
            const ch = had && Prog.merge(D[MODULE.id]); this.doc = D;
            if (ch) Prog.subs.forEach(f => f());
            if (!had || cmpData(D[MODULE.id]) !== cmpData(Prog.data)) this.push(1500);
            this.stamp = Date.now(); paintAcct(); },
            e => { this.err = e.code || String(e); this.state = 'err'; paintAcct(); });
        }
        paintAcct();
      });
    } catch (e){ this.state = 'err'; this.err = 'Could not reach the sync service'; paintAcct(); }
  },
  signIn(){ const {U, auth} = this._api || {}; if (!U) return; const p = new U.GoogleAuthProvider(); U.signInWithPopup(auth, p).catch(e => { if (/popup|operation-not-supported/.test(e.code || '')) U.signInWithRedirect(auth, p); else { this.err = e.code || String(e); paintAcct(); } }); },
  signOut(){ const {U, auth} = this._api || {}; Sess.set(null); if (U) U.signOut(auth).then(() => { location.href = '../'; }, () => { location.href = '../'; }); else location.href = '../'; },
  push(wait = 12000){ if (this.state !== 'in') return; clearTimeout(this._t); this._t = setTimeout(() => this.flush(), wait); },
  flush(){
    if (this.state !== 'in' || !this._ref) return; clearTimeout(this._t); const {F} = this._api;
    const c = this.doc ? Board.calc() : null, data = {[MODULE.id]: Prog.data, name: this.user.displayName || '', email: this.user.email || '', seen: Date.now()};
    if (c){ data.xp = {[MODULE.id]: c.me.xp}; data.wk = {id: c.wk, base: c.base}; }
    F.setDoc(this._ref, data, {merge: true}).then(() => { this.stamp = Date.now(); paintAcct(); Board.write(c); }).catch(e => { this.err = e.code || String(e); paintAcct(); });
  }
};
Prog.subs.push(() => Sync.push());
document.addEventListener('visibilitychange', () => { if (document.hidden) Sync.flush(); });

const inApp = /FBAN|FBAV|Instagram|Line\/|MicroMessenger|; wv\)/i.test(navigator.userAgent);
function paintAcct(){
  const b = $('#acct'), u = Sync.user; if (!b) return;
  b.classList.toggle('on', Sync.state === 'in');
  const se = Sess.get() || {}, nick = se.nick || '';
  $('.lb', b).textContent = Sync.state === 'in' ? nick || (u.displayName || 'Signed in').split(' ')[0] : nick || (Sync.state === 'off' ? 'Guest' : 'Sign in');
  const box = $('#acctbox'); if (!box) return;
  let h;
  if (Sync.state === 'off') h = `<p><b>Progress is saved on this device.</b> Sign-in and syncing between your phone and laptop are built in and will be switched on when the book moves to its permanent address.</p>`;
  else if (Sync.state === 'in') h = `<p>Signed in as <b>${u.displayName || u.email}</b>.</p><p>Username: <b>${nick || 'not set'}</b> · <a href="../#settings">Change</a>${Sync.doc && Sync.doc.hide ? ' · hidden from the leaderboard' : ''}</p><p>XP: <b>${xpOf().xp}</b> · <a href="../board/">Leaderboard</a></p><p>Your progress follows you to any device where you sign in with this Google account.${Sync.stamp ? ' Last synced ' + new Date(Sync.stamp).toLocaleTimeString([], {hour: '2-digit', minute: '2-digit'}) + '.' : ''}</p><div class="row"><button class="btn gh" data-act="signout">Sign out</button></div>`;
  else h = `<p><b>Keep your progress on every device.</b> Sign in once with Google on your phone and your laptop, and the pages you read and your quiz scores stay together.</p><p style="font-size:.85em;color:var(--ink-2)">The MedSync team admins can see names and progress to improve the books. The leaderboard shows only your username and XP.</p>${inApp ? '<p class="note">This looks like an in-app browser. Google blocks sign-in here: open the page in Chrome or Safari first.</p>' : ''}<div class="row"><button class="btn" data-act="signin">Continue with Google</button></div><p style="font-size:.85em;color:var(--ink-2)">You are browsing as a guest: progress stays on this device only. <a href="../#settings">Username and settings</a></p>`;
  if (Sync.err) h += `<p style="font-size:.8em;color:var(--red)">Sync problem: ${Sync.err}</p>`;
  box.innerHTML = h;
}

/* ----- library ----- */
const lib = $('#lib'), app = $('#app');
const ring = p => `<svg class="ring" viewBox="0 0 36 36"><circle cx="18" cy="18" r="15" fill="none" stroke="#e3ded0" stroke-width="4"/><circle cx="18" cy="18" r="15" fill="none" stroke="${p >= 1 ? '#1e9e62' : '#2e86de'}" stroke-width="4" stroke-linecap="round" stroke-dasharray="${(p * 94.2).toFixed(1)} 94.2" transform="rotate(-90 18 18)"/>${p >= 1 ? '<path d="M12 18.500l4 4 8-9" fill="none" stroke="#1e9e62" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>' : `<text x="18" y="22" text-anchor="middle">${Math.round(p * 100)}</text>`}</svg>`.replace('18.500', '18.5');
function paintLib(){
  const done = BOOKS.filter(b => Prog.pct(b) >= 1).length, tot = MODULE.subjects.reduce((n, s) => n + s.lectures.length, 0);
  let last = null; for (const b of BOOKS){ const d = Prog.data.books[b.id]; if (d && d.t && (!last || d.t > Prog.data.books[last.id].t)) last = b; }
  let h = `<div class="hero"><div><div class="kick">${MODULE.kicker}</div><h1>${MODULE.title}</h1><p>${BOOKS.length} of ${tot} lectures are ready as interactive books. ${done ? done + ' finished.' : 'Pick one to start.'}</p></div>`;
  if (last){ const d = Prog.data.books[last.id]; h += `<button class="cont" data-open="${last.id}"><small>Continue</small><b>${last.title}</b><span>${last.subj} · page ${Math.min(d.last + 1, last.pages.length + 1)}</span></button>`; }
  h += '</div>' + toolStrip();
  for (const s of MODULE.subjects){
    h += `<section class="subj"><h2><i style="background:${s.color}"></i>${s.name}<span>${s.lectures.filter(l => byId(l.id)).length} / ${s.lectures.length}</span></h2><div class="shelf">`;
    for (const l of s.lectures){
      const b = byId(l.id);
      if (!b){ h += `<div class="bk soon"><div class="sp" style="background:${s.color}"></div><div class="bd"><small>${l.lec}</small><b>${l.title}</b><em>Coming next</em></div></div>`; continue; }
      const p = Prog.pct(b), d = Prog.data.books[b.id], tags = [...new Set(b.pages.map(x => x[1]).filter(Boolean))].slice(0, 3);
      const lrn = hasLearn(b.id), ld = lrn ? lDone(b.id) : 0, lt = lrn ? LEARN[b.id].secs.length : 0;
      h += `<button class="bk" data-open="${b.id}"><div class="sp" style="background:${s.color}"></div><div class="bd"><small>${b.lec}</small><b>${b.title}</b><div class="tg">${lrn ? `<i class="lrn">learn mode${ld ? ` · ${ld}/${lt}` : ''}</i>` : ''}${tags.map(t => `<i>${t}</i>`).join('')}</div><em>${b.pages.length + 1} pages${d && d.q ? ' · quiz ' + d.q[0] + '/' + d.q[1] : ''}</em></div>${ring(p)}</button>`;
    }
    h += '</div></section>';
  }
  h += `<p class="foot">${MODULE.note}</p>`;
  $('#libin').innerHTML = h;
}

/* ----- book ----- */
let paused = false, pf = null, flipping = false, ticks = [], disposers = [], mode = '', lastW = 0, lastH = 0, at = 0, cur = null, PAGES = [];
const wrap = $('#bookwrap'), stage = $('#stage');
function dims(){
  const W = stage.clientWidth, H = stage.clientHeight - 20, wide = W >= 900 && H >= 500;
  let pw, ph;
  if (wide){ ph = Math.min(H, 940); pw = ph * .72; const mx = (W - 150) / 2; if (pw > mx){ pw = mx; ph = Math.min(H, pw / .66); } }
  else { pw = Math.min(W - 6, 640); ph = Math.max(H, 260); }
  return {pw: Math.floor(pw), ph: Math.floor(ph), mode: wide ? 'spread' : 'single'};
}
function unmount(){ disposers.forEach(f => { try { f(); } catch (e){} }); disposers = []; ticks = []; if (pf){ pf.destroy(); pf = null; } wrap.innerHTML = ''; }
function mount(){
  unmount();
  const d = dims(); mode = d.mode; lastW = stage.clientWidth; lastH = stage.clientHeight;
  document.body.classList.toggle('single', mode === 'single');
  wrap.innerHTML = '<div class="book" id="book"></div>';
  const book = wrap.firstChild, bw = mode === 'spread' ? d.pw * 2 : d.pw, secs = [...cur.tpl.content.cloneNode(true).querySelectorAll('section.page')];
  const nx = BOOKS[BOOKS.indexOf(cur) + 1];
  const cover = document.createElement('section'); cover.className = 'page'; cover.dataset.p = cur.subj + ' · ' + cur.lec;
  cover.innerHTML = `<div class="cover"><div class="kick">${MODULE.kicker}</div><h1>${cur.title}</h1><p class="hand">${cur.subj} · ${cur.lec}</p><ul class="toc" id="toc"></ul><div class="note"><b>How to use it.</b> Drag a page corner or swipe to turn. Every blue-labelled box is live: tap, drag or slide it. Turn on <b>Sound</b> to hear the figures that breathe.</div></div>`;
  secs.unshift(cover);
  if (secs.length % 2){ const end = document.createElement('section'); end.className = 'page'; end.dataset.p = 'End of the lecture'; end.innerHTML = `<div class="endp"><div class="kick">End of the lecture</div><h1>Well done.</h1><p>Your place and your quiz score are saved.</p><div class="row" style="justify-content:center">${nx ? `<button class="btn" data-open="${nx.id}">Next: ${nx.title}</button>` : ''}<button class="btn gh" data-act="home">Back to the library</button></div></div>`; secs.push(end); }
  PAGES = secs.map((s, i) => [i ? (s.dataset.t || 'End') : 'Contents', s.dataset.g || '']);
  secs.forEach((s, i) => { s.classList.add(i % 2 ? 'pr' : 'pl'); const pin = document.createElement('div'); pin.className = 'pin'; pin.innerHTML = `<div class="rh"><span>${s.dataset.p || ''}</span><span>${cur.short}</span></div>`; while (s.firstChild) pin.appendChild(s.firstChild); pin.insertAdjacentHTML('beforeend', `<span class="pno">${i + 1}</span>`); s.appendChild(pin); book.appendChild(s); });
  book.style.width = bw + 'px'; book.style.height = d.ph + 'px'; book.style.setProperty('--pw', d.pw + 'px'); book.style.setProperty('--ph', d.ph + 'px'); stage.style.setProperty('--bw', bw + 'px');
  const toc = $('#toc', book), rd = Prog.book(cur.id).r;
  if (PAGES.length > 13) toc.classList.add("tight");
  if (PAGES.length > 18) toc.classList.add("twocol");
  PAGES.forEach((p, i) => { if (!i || !secs[i].dataset.t) return; const li = document.createElement('li'); li.innerHTML = `<button data-go="${i}"><b>${i + 1}</b><span>${p[0]}${p[1] ? `<i class="tag">${p[1]}</i>` : ''}</span>${rd.includes(i) ? '<em>read</em>' : ''}</button>`; toc.appendChild(li); });
  $$('[data-rv]', book).forEach(e => { e.classList.add('hid'); e.onclick = () => e.classList.toggle('hid'); });
  at = Math.min(at, PAGES.length - 1);
  pf = FlipBook(book, $$('.page', book), {pw: d.pw, ph: d.ph, mode, start: at, time: 600, onflip: i => { at = i; upd(); }, onstate: s => { flipping = s; }});
  at = pf.index;
  $$('[data-ix]', book).forEach(el => { const f = IX[el.dataset.ix]; if (!f) return; let t; try { t = f(el); } catch (e){ console.warn('figure failed', el.dataset.ix, e); return; } if (typeof t === 'function') ticks.push([el, t]); else if (t && t.tick){ ticks.push([el, t.tick]); if (t.dispose) disposers.push(t.dispose); } });
  flipping = false; upd();
}
function upd(){
  const n = PAGES.length, L = mode === 'spread' ? at - at % 2 : at, st = mode === 'spread' ? 2 : 1;
  $('#ind').textContent = mode === 'spread' ? `pp. ${L + 1}–${Math.min(L + 2, n)} of ${n}` : `p. ${at + 1} of ${n}`;
  $('#prog').style.width = Math.round((L + st) / n * 100) + '%';
  $('#mmid').textContent = PAGES[at][0] + ' · p. ' + (at + 1);
  $$('[data-act=prev]').forEach(b => b.disabled = L <= 0); $$('[data-act=next]').forEach(b => b.disabled = L + st >= n);
  for (let i = L; i < L + st && i < n; i++) Prog.read(cur.id, i);
  Prog.at(cur.id, L);
}
function goTo(i){ if (!pf) return; closeOv(); const L = mode === 'spread' ? i - i % 2 : i, st = mode === 'spread' ? 2 : 1; if (L === at) return; if (L === at + st) pf.next(); else if (L === at - st) pf.prev(); else pf.jump(L); }
function closeOv(){ $$('.ov').forEach(o => o.hidden = true); }
function paintLearnBtn(){ const b = $('#lrnb'); if (b) b.hidden = !(cur && hasLearn(cur.id)); }
function openBook(id, keep){
  const b = byId(id); if (!b) return home();
  const c = b.tpl.content, need = [];
  if (c.querySelector('[data-ix=chest],[data-3d]') && !window.THREE) need.push('three.min.js');
  if (c.querySelector('[data-gltf]') && !(window.THREE && THREE.GLTFLoader)) need.push('three-loaders.min.js');
  if (need.length && !b._tried){
    b._tried = 1;
    (function next(i){
      if (i >= need.length) return openBook(id, keep);
      const s = document.createElement('script'); s.src = need[i];
      s.onload = s.onerror = () => next(i + 1); document.head.appendChild(s);
    })(0);
    return;
  }
  cur = b; at = keep ? at : (Prog.data.books[id] ? Prog.data.books[id].last || 0 : 0);
  lib.hidden = true; app.hidden = false; $('#bsub').textContent = b.subj + ' · ' + b.lec + ' · ' + b.title;
  try { if (location.hash !== '#' + id) history.replaceState(null, '', '#' + id); } catch (e){}
  paintLearnBtn(); mount();
}
function home(){
  unmount(); cur = null; app.hidden = true; lib.hidden = false; document.body.classList.remove('single'); paintLib();
  try { history.replaceState(null, '', location.pathname + location.search); } catch (e){}
}
document.addEventListener('ixdone', e => { if (cur) Prog.quiz(cur.id, e.detail.r, e.detail.n); });
document.addEventListener('click', e => {
  const o = e.target.closest('[data-open]'); if (o){ closeOv(); at = 0; return openBook(o.dataset.open); }
  const g = e.target.closest('[data-go]'); if (g) return goTo(+g.dataset.go);
  const b = e.target.closest('[data-act]'); if (!b){ if (e.target.classList.contains('ov')) closeOv(); return; }
  const a = b.dataset.act;
  if (a === 'next' && pf) pf.next(); else if (a === 'prev' && pf) pf.prev();
  else if (a === 'sound') b.classList.toggle('on', Snd.toggle());
  else if (a === 'home') { closeOv(); home(); }
  else if (a === 'learn') { closeOv(); if (cur) openLearn(cur.id); }
  else if (a === 'toc'){ $('#ovl').innerHTML = PAGES.map((p, i) => `<li><button data-go="${i}"><b>${i + 1}</b><span>${p[0]}</span><em>${p[1]}</em></button></li>`).join(''); $('#ov').hidden = false; }
  else if (a === 'acct'){ paintAcct(); $('#ovacct').hidden = false; }
  else if (a === 'signin') Sync.signIn(); else if (a === 'signout') Sync.signOut();
  else if (a === 'close') closeOv();
});
document.addEventListener('keydown', e => { if (paused || e.target.tagName === 'INPUT') return; if (e.key === 'Escape') closeOv(); if (!pf) return; if (e.key === 'ArrowRight') pf.next(); if (e.key === 'ArrowLeft') pf.prev(); });
let rsT; window.addEventListener('resize', () => { clearTimeout(rsT); rsT = setTimeout(() => {
  if (!cur) return; const W = stage.clientWidth, H = stage.clientHeight, d = dims();
  if (d.mode !== mode || Math.abs(W - lastW) > 24 || Math.abs(H - lastH) > lastH * .14) mount();   // a phone's sliding toolbar never rebuilds the page
}, 220); });
window.addEventListener('hashchange', () => { const id = location.hash.slice(1); if (id && byId(id)){ if (!cur || cur.id !== id){ at = 0; openBook(id); } } else if (cur) home(); });

let lastT = 0;
function frame(t){
  requestAnimationFrame(frame);
  const dt = Math.min(.05, (t - lastT) / 1000 || 0); lastT = t;
  if (cur && !flipping && !paused) for (const [el, f] of ticks){ if (el.offsetParent !== null) f(dt, t / 1000); }   // figures rest while a page is turning
  Snd.flush();
}
function start(){
  Prog.load(); Prog.subs.push(() => { if (!cur && !paused) paintLib(); }); paintAcct();
  const id = location.hash.slice(1);
  if (id && byId(id)) openBook(id); else home();
  if (['qb', 'mist', 'cards', 'search', 'perf'].includes(id)){ try { history.replaceState(null, '', location.pathname + location.search); } catch (e){} openTool(id); }
  requestAnimationFrame(frame); Sync.init();
}
