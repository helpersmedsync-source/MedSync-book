/* ---------- The Mnemonics tool -------------------------------------------
   Every mnemonic, number and trap written into the 22 books, in one place,
   plus the hooks the student wrote themselves on bank questions.          */

let VS = {kind: 'all', off: [], find: '', own: false};
const VS_KEY = 'helpers.res.vault';
try { const r = JSON.parse(localStorage.getItem(VS_KEY) || 'null'); if (r) VS = Object.assign(VS, r); } catch (e){}
const saveVS = () => { try { localStorage.setItem(VS_KEY, JSON.stringify(VS)); } catch (e){} };

const VKIND = {mnem: 'Mnemonics', num: 'Numbers', trap: 'Traps'};
/* a card's own body is c.b, so the lecture id is carried as bk - spreading
   the card and then setting b would silently overwrite the mnemonic text */
const vFlat = () => {
  const out = [];
  for (const bk in (typeof MNEM !== 'undefined' ? MNEM : {})) (MNEM[bk] || []).forEach((c, i) => out.push({k: c.k, t: c.t, body: c.b, bk, i}));
  return out;
};
function vCounts(){
  const c = {all: 0, mnem: 0, num: 0, trap: 0};
  vFlat().forEach(x => { c.all++; c[x.k]++; });
  return c;
}
function vMatch(list){
  const off = new Set(VS.off);
  const f = strip(VS.find).toLowerCase().trim();
  return list.filter(c => !off.has(c.bk) && (VS.kind === 'all' || c.k === VS.kind)
    && (!f || strip(c.t + ' ' + c.body + ' ' + ((byId(c.bk) || {}).title || '')).toLowerCase().includes(f)));
}
function vaultHtml(){
  const d = PX(), own = Object.keys(d.hk || {});
  const all = vFlat();
  const cnt = vCounts(), off = new Set(VS.off);
  if (VS.own){
    const rows = own.map(id => ({id, q: QM[id], t: d.hk[id]})).filter(r => r.q);
    return vHead(cnt, own.length) + `<section class="t-card wide">
      <h3>Your own hooks<small>${rows.length} written</small></h3>
      ${rows.length ? `<div class="vlist">${rows.map(r => `<div class="vcard own"><small>${esc(byId(r.q.b).subj)} · ${esc(byId(r.q.b).lec)}</small>
          <b>${esc(r.t)}</b><span>${r.q.q}</span>
          <p class="vans"><b>${LET[r.q.a]}:</b> ${r.q.o[r.q.a]}</p>
          <button class="lnk" data-vdel="${r.id}">Remove this hook</button></div>`).join('')}</div>`
        : `<p class="t-hint">None yet. Answer a question in the bank and write your own hook under the explanation &mdash; a cue you invent yourself is remembered better than one you are handed. They all collect here.</p>`}
    </section>`;
  }
  const shown = vMatch(all);
  const bySubj = {};
  shown.forEach(c => { const b = byId(c.bk); (bySubj[b.subj] = bySubj[b.subj] || {})[c.bk] = (bySubj[b.subj][c.bk] || []).concat(c); });
  return vHead(cnt, own.length) + `
  <section class="t-card wide"><h3>Lectures<small>${BOOKS.length - off.size} of ${BOOKS.length} on</small></h3>
    <div class="chips">${BOOKS.map(b => `<button class="chip sm ${off.has(b.id) ? '' : 'on'}" data-vb="${b.id}">${esc(b.subj)} ${esc(b.lec)}</button>`).join('')}</div>
    <div class="t-acts" style="margin-top:.5em"><button class="lnk" data-va="all">All on</button><button class="lnk" data-va="none">All off</button></div>
  </section>
  ${shown.length ? Object.keys(bySubj).map(sj => `<section class="t-card wide"><h3><i style="background:${(MODULE.subjects.find(x => x.name === sj) || {}).color};width:11px;height:11px;border-radius:50%;display:inline-block"></i> ${esc(sj)}</h3>
      ${Object.keys(bySubj[sj]).map(bid => `<h4 class="vlec">${esc(byId(bid).lec)} · ${esc(byId(bid).title)}</h4>
        <div class="vlist">${bySubj[sj][bid].map(c => `<div class="vcard ${c.k}" data-vr><small>${VKIND[c.k].replace(/s$/, '')}</small><b>${c.t}</b><span>${c.body}</span></div>`).join('')}</div>`).join('')}
    </section>`).join('')
    : `<section class="t-card wide"><p class="t-hint">Nothing matches that. Try a different word, or switch some lectures back on.</p></section>`}`;
}
function vHead(cnt, ownN){
  return `<div class="t-head"><div><small>${MODULE.title}</small><h1>Mnemonics</h1>
    <p>Every mnemonic, number and exam trap written into the 22 books, in one place. Tap a card to cover or uncover the answer. These are the same hooks that appear under a question in the bank.</p></div></div>
  <div class="t-card wide vbar">
    <div class="seg wide">${[['all', 'Everything', cnt.all], ['mnem', 'Mnemonics', cnt.mnem], ['num', 'Numbers', cnt.num], ['trap', 'Traps', cnt.trap]]
      .map(([k, l, n]) => `<button data-vk="${k}" class="${!VS.own && VS.kind === k ? 'on' : ''}">${l} <em>${n}</em></button>`).join('')}
      <button data-vk="own" class="${VS.own ? 'on' : ''}">Your own <em>${ownN}</em></button></div>
    ${VS.own ? '' : `<input class="vfind" data-vfind value="${esc(VS.find)}" placeholder="Search the mnemonics…">`}
  </div>`;
}

TBOX.addEventListener('click', e => {
  const r = e.target.closest('[data-vr]'); if (r){ r.classList.toggle('shut'); return; }
  const k = e.target.closest('[data-vk]');
  if (k){ const v = k.dataset.vk; if (v === 'own') VS.own = true; else { VS.own = false; VS.kind = v; } saveVS(); return drawTool(); }
  const b = e.target.closest('[data-vb]');
  if (b){ const id = b.dataset.vb; VS.off = VS.off.includes(id) ? VS.off.filter(x => x !== id) : VS.off.concat(id); saveVS(); return drawTool(); }
  const a = e.target.closest('[data-va]');
  if (a){ VS.off = a.dataset.va === 'none' ? BOOKS.map(x => x.id) : []; saveVS(); return drawTool(); }
  const dl = e.target.closest('[data-vdel]');
  if (dl){ const d = PX(); delete d.hk[dl.dataset.vdel]; Prog.save(); return drawTool(); }
});
let vT = null;
TBOX.addEventListener('input', e => {
  if (e.target.dataset.vfind == null) return;
  VS.find = e.target.value; saveVS();
  clearTimeout(vT); vT = setTimeout(() => {
    const at = document.activeElement === e.target;
    drawTool();
    if (at){ const n = $('[data-vfind]'); if (n){ n.focus(); n.setSelectionRange(n.value.length, n.value.length); } }
  }, 260);
});
