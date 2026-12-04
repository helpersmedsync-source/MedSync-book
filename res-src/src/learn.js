/* ---------- Learn mode: ask first, explain back ---------- */
const LEARN = {
'mic-l1': {
  blurb: `Four short rounds. Each one asks before it tells, and ends with you explaining the idea in your own words. Nothing here is new material: it is the same lecture, taken in the order the facts actually follow each other.`,
  secs: [
  { id: 'a', t: 'Why anything gets in at all', goal: 'Work out why this tract is infected so often, and where the line between upper and lower is drawn.', pages: [1, 2],
    steps: [
    { q: `You breathe thousands of litres of air a day and it is never sterile. Yet you are not ill most of the time. What does that tell you about the respiratory tract?`,
      o: [`The air reaching the nose is practically free of microbes`, `Microbes arrive constantly, and defenses deal with them all the time`, `The nasopharynx is sterile in health`, `Only an already damaged airway can be colonised`],
      a: 1, hint: `Two of these claim that something is sterile. Is any surface open to the outside air ever sterile?`,
      why: `Microbes arrive with every breath, and the nasopharynx and respiratory tract carry non-pathogenic flora even in health. The host meets the rest with three standing defenses: <b>antibodies</b> that neutralise toxins, <b>phagocytes</b> that destroy bacteria, and <b>complement</b> for direct lysis. Infection is what happens when that balance tips, not when a microbe simply arrives.` },
    { q: `Infections are split into upper and lower. Which one of these belongs to the lower group?`,
      o: [`Otitis media`, `Epiglottitis`, `Bronchiolitis`, `Sinusitis`],
      a: 2, hint: `The dividing landmark is the voice box. Which of these four sits below it?`,
      why: `The larynx is the divider. <b>Below it:</b> pneumonia, bronchitis, bronchiolitis, tuberculosis. <b>Above it:</b> the common cold, otitis media, sinusitis, pharyngitis and tonsillitis, epiglottitis, laryngotracheitis. Epiglottitis sits above the vocal cords, so it counts as upper even though it threatens the airway.` },
    { p: `A child has bacterial sinusitis. A few days later the same child has acute otitis media, caused by the same organism. Work out the route before you read on: how did it get from the sinus to the middle ear?`,
      r: `Through the <b>nasopharynx</b>. The sinuses drain into it, and the Eustachian tube runs from it to the middle ear, so an organism colonising one space has a short path to the other. That is why <b>S. pneumoniae, H. influenzae and M. catarrhalis</b> head the list for sinusitis and for otitis media alike.`,
      ext: `The lecture states that sinusitis pathogens often progress to the middle ear, especially in children. The Eustachian tube route, and the reason children are hit harder (a shorter, more horizontal tube that drains less well), come from standard anatomy rather than from the slide.` },
    { q: `Given all that, which group causes the majority of upper respiratory infections?`,
      o: [`Bacteria`, `Viruses`, `Fungi`, `Anaerobes`],
      a: 1,
      why: `<b>Viruses</b> cause the majority: rhinitis, pharyngitis, sinusitis, bronchitis. Bacteria matter and fungi matter, mostly in the immunocompromised and in diabetics, but they are the minority. Hold on to that proportion, because it decides what treatment is reasonable, which is the next round.` }],
    ex: { q: `In two or three sentences, explain to a classmate who missed the lecture why most colds and sore throats need no antibiotic.`,
      pts: [`Viruses cause most upper respiratory infections`, `Antibiotics act on bacteria, not on viruses`, `The host already has working defenses: antibodies, phagocytes, complement`, `Treatment of the common cold is symptomatic`, `Bacteria are still possible, with S. pneumoniae, H. influenzae and M. catarrhalis at the head of the list`] } },

  { id: 'b', t: 'The cold, and why nothing cures it', goal: 'Derive the whole management of the common cold from two properties of one virus.', pages: [3, 4],
    steps: [
    { q: `A patient had 48 to 72 hours between exposure and symptoms, then nasal discharge and obstruction, sneezing, sore throat and cough. Which single finding would make you doubt an ordinary cold?`,
      o: [`Myalgia`, `Headache`, `A high fever`, `Cough`],
      a: 2, hint: `Three of these are listed as things that may be present. One is listed as rare.`,
      why: `<b>High fever is rare</b> in the common cold; myalgia and headache may be present. That incubation period and that set of symptoms are enough on their own: diagnosis is <b>clinical</b>, and no test is needed.` },
    { p: `Treatment is decongestants, antipyretics, fluids and bed rest. Something you would expect for a common viral illness is missing from that list. Name it, and say why it is missing.`,
      r: `A <b>vaccine</b>. None is commercially available for the common cold. Rhinovirus has <b>over 100 serotypes</b>, so immunity raised against one is close to useless against the next. That is why prevention falls back on hand washing and on restricting activities so you do not infect others.`,
      ext: `The lecture gives "over 100 serotypes" and "no vaccine available" as separate facts. Joining them is the usual explanation, but the slide does not spell it out.` },
    { q: `Rhinovirus grows at 33°C and is acid labile. Which reading fits both properties?`,
      o: [`It thrives in the stomach and spreads by the faecal-oral route`, `It favours the cooler upper airway, and stomach acid destroys it`, `It survives best deep in the lung at core temperature`, `It is easily inactivated by alcohol hand rub`],
      a: 1, hint: `33°C is below core body temperature. Which part of you runs cooler than the rest? And acid labile means it does not survive acid.`,
      why: `33°C is about the temperature of the nasal passages, cooler than the 37°C core, which fits a virus that stays in the upper airway instead of descending. Acid lability rules the stomach out, so unlike its relatives the enteroviruses, rhinovirus does not take the faecal-oral route: it travels by respiratory droplets and by hand to hand or hand to object contact.`,
      ext: `That 33°C matches nasal temperature, and the contrast with the enteroviruses, are the standard reading of the two properties the slide gives.` },
    { q: `Picornaviruses are naked: no envelope. The lecture says they resist alcohol and detergents. What does that change in practice?`,
      o: [`Nothing: alcohol gel acts the same way on every virus`, `Hand washing removes them physically where alcohol gel may not inactivate them`, `They cannot survive on objects`, `They can spread only by droplets`],
      a: 1,
      why: `Alcohol and detergents work mainly by dissolving a lipid envelope. A naked icosahedral capsid has none, so it survives both, and it survives on hands and surfaces. Washing works because it lifts the virus off and rinses it away. That is exactly why the one prevention the lecture names is <b>hand washing</b>.`,
      ext: `The slide gives the resistance and the hand washing separately. The mechanism that links them is standard virology.` }],
    ex: { q: `Explain why hand washing is the prevention of choice for the common cold, and why no vaccine exists.`,
      pts: [`Rhinoviruses are naked: there is no envelope to dissolve`, `Alcohol and detergents act on envelopes, so they are resisted`, `Washing removes the virus physically`, `Over 100 serotypes make a vaccine impractical`, `Spread is by droplets and by hand to hand or hand to object contact`] } },

  { id: 'c', t: 'Three bacteria, told apart by what they are built from', goal: 'Follow one structure, the capsule, through virulence, diagnosis and prevention.', pages: [6, 7],
    steps: [
    { q: `S. pneumoniae carries a polysaccharide capsule, IgA protease, teichoic acid and pneumolysin O. Which is the major virulence factor, and on what grounds?`,
      o: [`Pneumolysin O, because it damages respiratory epithelium`, `The capsule, because it defeats phagocytosis`, `Teichoic acid, because it anchors the cell wall`, `IgA protease, because it cleaves mucosal antibody`],
      a: 1, hint: `Which one stops the host killing the organism at all, rather than merely adding to the damage?`,
      why: `All four contribute, but the <b>capsule</b> is the one that keeps the organism alive against the host's main weapon. Pneumolysin O damages respiratory epithelium and blunts the leukocyte respiratory burst and classical complement fixation; IgA protease gets it past mucosal antibody; the capsule is what makes phagocytosis fail. Watch where the capsule turns up next.` },
    { q: `The Quellung reaction and latex particle agglutination both test the capsule, strains are serotyped by capsule, and both vaccines are made of capsule. What does that tell you about it, beyond virulence?`,
      o: [`It is strongly antigenic and varies between strains, so it serves to identify the organism and to vaccinate against it`, `It is not antigenic, which is precisely why it works`, `It is identical in every strain`, `It appears only in laboratory strains`],
      a: 0,
      why: `Because the capsule is antigenic and differs between strains, antibody against a known type will swell it (<b>Quellung</b>) or agglutinate latex coated with that antibody, and antibody raised by a vaccine will opsonise it. The two vaccines differ only in how much of that variety they cover: <b>PCV13</b> for children, <b>PPV23</b> for adults.` },
    { p: `PCV13 is conjugated to diphtheria toxoid. The adult PPV23 is not conjugated to anything. Before you read on: why would the children's version need that extra protein?`,
      r: `Because a polysaccharide on its own provokes a weak, short-lived antibody response in young children, with no memory. Attaching it to a protein brings <b>T-cell help</b> into the response, which gives stronger antibody and lasting memory, and that is what lets PCV13 prevent invasive disease in infants.`,
      ext: `The slide says PCV13 is conjugated to diphtheria toxoid and prevents invasive disease. Why conjugation is needed in children is immunology from elsewhere in the course.` },
    { q: `On blood agar, H. influenzae grows only as tiny colonies hugging a streak of S. aureus. Why there, and nowhere else on the plate?`,
      o: [`S. aureus secretes an antibiotic that selects for it`, `S. aureus lyses the red cells, releasing the V factor (NAD) that H. influenzae cannot make`, `The two organisms exchange capsular genes`, `S. aureus raises the CO₂ around itself`],
      a: 1, hint: `H. influenzae needs X (hematin) and V (NAD) to grow. Blood agar holds whole red cells. Where exactly is the NAD?`,
      why: `This is the <b>satellite phenomenon</b>. Blood agar supplies X, but V stays locked inside intact red cells; haemolysis by S. aureus releases it, so Haemophilus can grow only in that zone. <b>Chocolate agar</b> is blood agar heated until the cells lyse, which is why it supplies both factors everywhere, with growth better still in 10% CO₂.` },
    { p: `Hib disease is rare in the first two months of life, and rare in a vaccinated child. A single mechanism explains both. What is it?`,
      r: `<b>Anticapsular antibody.</b> In the first two months it is the mother's, crossing the placenta; after vaccination it is the child's own. Between the two there is neither, and that is exactly the age band the lecture gives for Hib meningitis in the unvaccinated: <b>3 months to 2 years</b>. The vaccine is given at 2, 4 and 6 months and again at 12 to 15 months, and may be combined with DPT.` },
    { q: `Moraxella catarrhalis is a gram-negative diplococcus, normal upper respiratory flora, working through endotoxin. Which patient fits bronchopneumonia caused by it?`,
      o: [`A healthy young adult after a cold`, `An elderly patient with COPD`, `A neonate`, `A traveller just back from abroad`],
      a: 1,
      why: `It is normal flora, so it needs an airway that is already damaged. The lecture ties it to otitis media and sinusitis generally, and to bronchitis and bronchopneumonia in <b>elderly patients with COPD</b>. The same logic showed up with H. influenzae: exacerbations of acute bronchitis in smokers with COPD. Treatment is amoxicillin with clavulanate, or a second or third generation cephalosporin.` }],
    ex: { q: `The capsule turned up three separate times in this round. Explain all three roles in your own words.`,
      pts: [`Virulence: it prevents phagocytosis`, `Diagnosis: Quellung swelling and latex agglutination detect capsular antigen`, `Typing: strains are serotyped by capsule (S. pneumoniae, and H. influenzae type b)`, `Prevention: vaccines are made of capsular polysaccharide (PCV13, PPV23, Hib)`, `In young children the polysaccharide is conjugated to a protein to get a lasting response`] } },

  { id: 'd', t: 'Your own flora, turned against you', goal: 'See what has to change before a harmless resident causes disease.', pages: [8, 9],
    steps: [
    { q: `Viridans streptococci are normal mouth flora, transmitted endogenously: nothing arrives from outside. They make dextran. What does dextran let them do?`,
      o: [`Resist penicillin`, `Adhere: onto tooth enamel, and onto each other`, `Produce a toxin`, `Ferment lactose`],
      a: 1,
      why: `Dextran is a <b>biofilm</b>. It glues the organism and the rest of the oral flora onto enamel, which is dental plaque, and that is how S. mutans causes caries. The same adherence onto a damaged heart valve builds a vegetation, and growth inside that vegetation shields the organism from the immune system.` },
    { p: `A patient with a damaged heart valve is given antibiotics before dental work. Build the chain of events that prophylaxis is there to interrupt.`,
      r: `Dental work disturbs plaque and gum, <b>viridans streptococci enter the blood</b>, they reach the damaged valve, dextran-mediated adherence fixes them to it, a vegetation forms, and growth within it hides them from the immune system: <b>subacute infective endocarditis</b>. Antibiotics beforehand cover the bacteraemia. Once it is established, treatment is penicillin G with an aminoglycoside.`,
      ext: `The slide gives the prophylaxis and the disease. Spelling out the bacteraemia step between them is the standard account.` },
    { q: `A patient has a greyish pseudomembrane along the gum margins, gums that bleed easily and foul breath. The stained film shows spiral bacteria and fusiform bacilli. Which statement is right?`,
      o: [`This is diphtheria, and that is the diphtheria pseudomembrane`, `This is Vincent angina: organisms already in the mouth have overgrown`, `This is thrush, and the membrane is Candida`, `This is scarlet fever`],
      a: 1, hint: `Look at which organisms were seen. Are treponemes and fusiform bacilli visitors, or residents?`,
      why: `Acute necrotizing ulcerative gingivitis, called trench mouth or <b>Vincent angina</b>: the treponemes and fusiform bacilli are mouth flora that have overgrown. The spirochaetes are demonstrated by <b>dark field microscopy or a Fontana stain</b> rather than relied on from a routine Gram film. Note the contrast with the diphtheria membrane, which comes from an organism carried in the throat and acting through a toxin; that one is in the next lecture.` },
    { q: `Candida albicans makes pseudohyphae and budding yeasts at 20°C, and germ tubes at 37°C in serum. Thrush is listed in neonates, in patients on steroids, in diabetes and in AIDS. What do those four share?`,
      o: [`All four involve antibiotic use`, `In each, the local or cell-mediated control over a normal coloniser is weakened`, `All four are acquired in hospital`, `In each the Candida came from another person`],
      a: 1,
      why: `Candida is a normal coloniser, and thrush is what happens when the control over it weakens. A neonate's immunity is immature, steroids suppress it, diabetes impairs it and raises mucosal glucose, and in AIDS the cell-mediated arm that holds mucosal Candida in check is lost. Diagnosis is by <b>KOH</b> showing pseudohyphae, true hyphae and budding yeasts, with culture on <b>Sabouraud's dextrose agar with chloramphenicol</b>; treatment is topical or oral imidazole, or nystatin.`,
      ext: `The lecture lists the four risk groups. Naming the thread that runs through them is reasoning, not a statement on the slide.` }],
    ex: { q: `Explain how an organism that lives in you harmlessly ends up causing disease. Use two examples from this round.`,
      pts: [`It is normal flora, acquired endogenously rather than from outside`, `Something has to change: a surface to stick to, a damaged valve, weakened immunity, poor oral hygiene`, `Adherence matters: dextran onto enamel or onto a valve`, `Overgrowth of existing flora gives Vincent angina`, `Loss of immune control lets Candida cause thrush`] } }
  ]
}
};

/* ----- engine ----- */
const LBOX = document.createElement('div'); LBOX.id = 'learn'; LBOX.hidden = true; document.body.appendChild(LBOX);
let LX = null;
const hasLearn = id => !!LEARN[id];
const LD = () => { const d = PX(); d.lrn = d.lrn || {}; return d.lrn; };
const lrec = (b, s) => (LD()[b] || {})[s] || null;
function lsave(b, s, o){ const L = LD(); L[b] = L[b] || {}; L[b][s] = Object.assign({}, L[b][s], o, {t: Date.now()}); Prog.save(); }
const lDone = b => (LEARN[b] ? LEARN[b].secs.filter(s => (lrec(b, s.id) || {}).d).length : 0);
const EXT_NOTE = `<span class="lxext" title="Reasoning that goes beyond the lecture slides">beyond the slides</span>`;

/* learn progress travels with everything else */
(() => {
  const m0 = Prog.merge.bind(Prog);
  Prog.merge = function(R){
    let ch = m0(R); if (!R || !R.lrn) return ch; const L = LD();
    for (const b in R.lrn){ L[b] = L[b] || {};
      for (const s in R.lrn[b]){ const r = R.lrn[b][s], l = L[b][s];
        if (!l || (r.t || 0) > (l.t || 0)){ if (JSON.stringify(l) !== JSON.stringify(r)){ L[b][s] = r; ch = true; } } } }
    if (ch){ try { localStorage.setItem(Prog.key, JSON.stringify(Prog.data)); } catch (e){} }
    return ch;
  };
  const x0 = xpOf;
  xpOf = function(d){ d = d || PX(); const r = x0(d); let n = 0; for (const b in d.lrn || {}) for (const s in d.lrn[b]) if (d.lrn[b][s].d) n++; r.lrn = n; r.xp += 15 * n; return r; };
})();

/* ---- a round has four moves: learn it, work it, say it, hold it ---- */
const LPH = {lesson: 'Learn it', step: 'Work it', ex: 'Say it', mast: 'Hold it'};
const lMast = b => (LEARN[b] ? LEARN[b].secs.filter(s => (lrec(b, s.id) || {}).m).length : 0);
const lShaky = b => { const L = LD()[b] || {}; let n = 0; for (const k in L) n += (L[k].sh || []).length; return n; };
const stepTeach = st => st.o ? st.why : st.r;

function lxState(b, i){
  return {b, si: i, qi: 0, ph: 'lesson', sel: null, tries: 0, r: 0, n: 0, hit: [], txt: '',
    ruled: {}, taught: {}, item: {}, q: [], mi: 0, mt: 0, mdone: [], rv: null, lessonSeen: false};
}
function openLearn(id){
  if (id && !LEARN[id]) return;
  if (typeof Tools !== 'undefined' && Tools.on) closeTool();
  const lb = BOOKS.filter(x => hasLearn(x.id));
  if (!id && lb.length === 1) id = lb[0].id;
  if (!id){ LX = Object.assign(lxState(null, 0), {ph: 'pick'}); paused = true; LBOX.hidden = false; document.body.classList.add('tooling'); lxDraw(); LBOX.scrollTop = 0; return; }
  const secs = LEARN[id].secs; let i = secs.findIndex(s => !(lrec(id, s.id) || {}).d); if (i < 0) i = 0;
  LX = Object.assign(lxState(id, i), {ph: 'map'});
  paused = true; LBOX.hidden = false; document.body.classList.add('tooling'); lxDraw(); LBOX.scrollTop = 0;
}
function closeLearn(){ LX = null; paused = false; LBOX.hidden = true; LBOX.innerHTML = ''; document.body.classList.remove('tooling'); if (!cur) paintLib(); }
function lxBook(p){ const id = LX.b; closeLearn(); at = Math.max(0, (p || 1) - 1); openBook(id, true); }

const lxSec = () => LEARN[LX.b].secs[LX.si];
const lxIdx = () => LX.ph === 'mast' ? LX.q[LX.mi] : LX.qi;
const lxStep = () => lxSec().steps[lxIdx()];

/* ---- explain-back: match what they wrote against the points ---- */
const STOP = new Set(('the a an and or of to in is are it its that this with for on by as at be been from not no than then so does do can may if into their there which what when where who whom how all any both each few more most other some such only own same too very s t just because about over under between during within without through across after before above below up down out off again further once here why while whose whom you your they them we our us he she his her i me my'.split(' ')));
const wordsOf = s => (s || '').toLowerCase().replace(/<[^>]*>/g, ' ').replace(/[^a-z0-9%°μ\s-]/g, ' ').split(/\s+/)
  .map(w => w.replace(/^-+|-+$/g, '')).filter(w => w.length > 2 && !STOP.has(w));
const stemOf = w => w.replace(/(ies)$/, 'y').replace(/(sses|ses|xes|zes|ches|shes)$/, 's').replace(/([^s])s$/, '$1').replace(/(ing|ed|al|ic|ally)$/, '');
function pointHit(point, text){
  const P = [...new Set(wordsOf(point).map(stemOf))], T = new Set(wordsOf(text).map(stemOf));
  if (!P.length) return 0;
  const key = P.filter(w => w.length > 4), hitKey = key.filter(w => T.has(w)).length;
  const hit = P.filter(w => T.has(w)).length;
  const frac = hit / P.length;
  if (key.length && hitKey / key.length >= .5) return 1;
  if (frac >= .55) return 1;
  if (frac >= .3 || (key.length && hitKey >= 1 && key.length <= 2)) return .5;
  return 0;
}
const exMatch = (pts, text) => pts.map(p => pointHit(p, text));

/* ---- which items still need another look ---- */
function lxQueue(){
  const s = lxSec(), q = [];
  s.steps.forEach((st, i) => { const it = LX.item[i] || {}; if (it.wrong || it.taught || it.missed) q.push(i); });
  return q;
}

function lxDraw(){
  if (LX.ph === 'pick'){
    LBOX.innerHTML = `<div class="lx"><header class="exbar"><button class="exb" data-l="close">${ICO.back}<span>${cur ? 'Back to the book' : 'Library'}</span></button><div class="exitem"><b>Learn mode</b><small>Pick a lecture</small></div><span class="sp"></span></header><main class="lxbody">${lxPick()}</main></div>`;
    return;
  }
  const L = LEARN[LX.b], b = byId(LX.b);
  const inRound = LX.ph !== 'map' && LX.ph !== 'secdone';
  const head = `<header class="exbar"><button class="exb" data-l="close">${ICO.back}<span>${cur ? 'Back to the book' : 'Library'}</span></button>
    ${BOOKS.filter(x => hasLearn(x.id)).length > 1 ? `<button class="exb ic" data-l="pick" aria-label="Pick a lecture">${ICO.list}</button>` : ''}
    <div class="exitem"><b>Learn · ${esc(b.title)}</b><small>${esc(b.subj)} · ${esc(b.lec)}</small></div>
    <span class="sp"></span>${inRound ? `<span class="lxph">${['lesson', 'step', 'ex', 'mast'].map(p => `<i class="${p === LX.ph ? 'cur' : ''}">${LPH[p]}</i>`).join('')}</span>` : ''}
    ${LX.ph === 'map' ? '' : `<button class="exb" data-l="map">Rounds</button>`}</header>`;
  let body = '';
  if (LX.ph === 'map') body = lxMap();
  else if (LX.ph === 'lesson') body = lxLesson();
  else if (LX.ph === 'step' || LX.ph === 'mast') body = lxStepHtml();
  else if (LX.ph === 'ex') body = lxExHtml();
  else if (LX.ph === 'secdone') body = lxSecDone();
  LBOX.innerHTML = `<div class="lx">${head}<main class="lxbody" id="lxbody">${body}</main></div>`;
  const ta = LBOX.querySelector('.lxta'); if (ta && matchMedia('(hover:hover)').matches) ta.focus();
}

function lxPick(){
  const lb = BOOKS.filter(x => hasLearn(x.id));
  return `<div class="lxin"><div class="lxhero"><small>Learn mode</small><h1>Taught, then held</h1>
    <p>Each lecture is broken into short rounds. A round teaches the idea, works it with you, asks you to say it back in your own words, and then comes back to whatever you had not got yet. Pick where to start.</p></div>
   ${MODULE.subjects.map(sj => { const ls = sj.lectures.map(l => byId(l.id)).filter(x => x && hasLearn(x.id)); if (!ls.length) return '';
     return `<div class="lxgrp"><b style="--c:${sj.color}">${esc(sj.name)}</b>${ls.map(x => { const n = LEARN[x.id].secs.length, g = lDone(x.id), m = lMast(x.id);
       return `<button class="lxsec ${m === n ? 'done' : ''}" data-pick="${x.id}"><span class="n">${m === n ? '✓' : x.lec.replace(/[^0-9]/g, '')}</span>
        <span class="t"><b>${esc(x.title)}</b><small>${esc(x.lec)} · ${n} rounds, ${LEARN[x.id].secs.reduce((a, c) => a + c.steps.length, 0)} ideas</small>
        ${g ? `<em>${m === n ? 'all held' : g + ' of ' + n + ' done' + (m < g ? ', ' + (g - m) + ' still shaky' : '')}</em>` : ''}</span><span class="go">${m === n ? 'Again' : g ? 'Continue' : 'Start'}</span></button>`; }).join('')}</div>`; }).join('')}
   <div class="lxfoot"><p>More lectures are added as they are written. The books themselves cover all 22.</p></div></div>`;
}

function lxMap(){
  const L = LEARN[LX.b], b = byId(LX.b), done = lDone(L && LX.b), mast = lMast(LX.b), shaky = lShaky(LX.b);
  return `<div class="lxin">
   <div class="lxhero"><small>Learn mode</small><h1>${esc(b.title)}</h1><p>${L.blurb}</p>
    ${done ? `<p class="lxp">${done} of ${L.secs.length} rounds done${mast < done ? `, ${done - mast} of them still shaky` : ''}.</p>` : ''}</div>
   ${shaky ? `<button class="lxsec warm" data-l="again"><span class="n">↻</span><span class="t"><b>Bring back what did not stick</b>
     <small>The ${shaky} idea${shaky > 1 ? 's' : ''} you got wrong or had taught to you, from every round of this lecture</small></span><span class="go">Go</span></button>` : ''}
   ${L.secs.map((s, i) => { const r = lrec(LX.b, s.id), open = i === 0 || (lrec(LX.b, L.secs[i - 1].id) || {}).d || (r && r.d);
     return `<button class="lxsec ${r && r.m ? 'done' : r && r.d ? 'part' : ''} ${open ? '' : 'lock'}" ${open ? `data-go="${i}"` : 'disabled'}>
      <span class="n">${r && r.m ? '✓' : r && r.d ? '~' : i + 1}</span>
      <span class="t"><b>${esc(s.t)}</b><small>${esc(s.goal)}</small>
        ${r && r.d ? `<em>${r.s[0]} of ${r.s[1]} right unaided · you said ${r.e[0]} of ${r.e[1]} points${(r.sh || []).length ? ` · ${r.sh.length} still shaky` : ' · held'}</em>` : `<em>Taught, then ${s.steps.length} ideas to work, then say it back</em>`}</span>
      <span class="go">${open ? (r && r.d ? 'Again' : 'Start') : 'Locked'}</span></button>`; }).join('')}
   <div class="lxfoot"><p>This is not a test. Every round teaches first, and nothing is marked wrong against you: what you miss simply comes back until it is yours.</p>
    <div class="lxacts"><button class="btn gh" data-l="book">Open the book instead</button>
    ${done ? `<button class="btn gh" data-l="reset">Start this lecture over</button>` : ''}</div></div></div>`;
}

/* ---- move 1: learn it ---- */
function lxLesson(){
  const s = lxSec();
  const beats = s.steps.map((st, i) => {
    const teach = stepTeach(st);
    return `<li><b>${i + 1}</b><div>${teach}${st.ext ? `<p class="lxextp">${EXT_NOTE} ${st.ext}</p>` : ''}</div></li>`;
  }).join('');
  return `<div class="lxin"><div class="lxtag"><i>${LX.si + 1}</i>${esc(s.t)}<span class="sp"></span><small>Learn it</small></div>
   <div class="lxgoal"><small>What this round is for</small><p>${esc(s.goal)}</p></div>
   <ol class="lxles">${beats}</ol>
   <div class="lxnote"><p>Read it once, then close it and work through the same ideas as questions. If you would rather find out what you already know first, skip straight to the questions: both routes end in the same place.</p></div>
   <div class="lxnav">${s.pages ? `<button class="exb" data-lpage="${s.pages[0]}">Read it in the book</button>` : '<span></span>'}<span class="sp"></span>
    <button class="btn" data-l="work">Work through it ›</button></div></div>`;
}

/* ---- move 2: work it ---- */
function lxStepHtml(){
  const s = lxSec(), i = lxIdx(), st = s.steps[i], mast = LX.ph === 'mast';
  const nth = mast ? `Back again · ${LX.mi + 1} of ${LX.q.length}` : `Idea ${LX.qi + 1} of ${s.steps.length}`;
  const ruled = LX.ruled[i] || {};
  let h = `<div class="lxin"><div class="lxtag"><i>${LX.si + 1}</i>${esc(s.t)}<span class="sp"></span><small>${nth}</small></div>`;
  if (mast && LX.mi === 0 && LX.sel == null && !LX.mt) h += `<div class="lxnote warm"><p>These are the ones that did not stick the first time. Same ideas, asked again; they stop coming back once you have them unaided.</p></div>`;
  if (st.o){
    const shown = LX.sel != null && (LX.sel === st.a || LX.tries >= 2 || (LX.taught[i] && !mast));
    h += `<div class="stem">${st.q}</div><div class="opts">${st.o.map((o, k) => {
      let c = ''; if (ruled[k] && !shown) c += 'out ';
      if (LX.sel === k) c += 'sel ';
      if (shown){ if (k === st.a) c += 'right '; else if (LX.sel === k) c += 'wrong '; }
      else if (LX.tries === 1 && LX.sel === k) c += 'wrong ';
      return `<div class="opt ${c}" data-lo="${k}" role="button" tabindex="0"><span class="l">${LET[k]}</span><span class="t">${o}</span>
        ${shown ? '' : `<button class="lxout" data-lrule="${k}" title="Rule this one out" aria-label="Rule this one out">${ruled[k] ? '↺' : '✕'}</button>`}</div>`; }).join('')}</div>`;
    if (!shown && LX.sel == null && !LX.tries) h += `<p class="lxp sm">Rule out the ones you can argue against first (✕). What is left is usually the answer, and knowing why the others fail is the part that lasts.</p>`;
    if (LX.tries === 1 && !shown) h += `<div class="lxhint"><b>Not that one. Think again:</b> ${st.hint || 'Read the options once more and rule out the ones that claim too much.'}</div>`;
    if (shown) h += `<div class="expl ${LX.sel === st.a ? 'ok' : 'no'}"><div class="vt">${LX.taught[i] && LX.sel !== st.a ? 'Here it is' : LX.sel === st.a ? (LX.tries > 1 ? 'Right, second time' : 'Right') : 'The answer'}</div><p>${st.why}</p>${st.ext ? `<p class="lxextp">${EXT_NOTE} ${st.ext}</p>` : ''}</div>`;
    if (!shown && !mast) h += `<div class="lxteach"><button class="exb" data-l="teachme">I do not know this one — teach it</button></div>`;
  } else {
    h += `<div class="stem">${st.p}</div>`;
    if (LX.sel == null) h += `<div class="lxwait"><p>Work it out in your head, or say it out loud, before you look. The attempt is what makes the answer stick.</p><button class="btn big" data-l="reveal">I have my answer</button></div>`;
    else h += `<div class="expl ${LX.sel === 1 ? 'ok' : ''}"><div class="vt">The answer</div><p>${st.r}</p>${st.ext ? `<p class="lxextp">${EXT_NOTE} ${st.ext}</p>` : ''}</div>
      ${LX.sel === 0 ? `<div class="lxself"><span>Did you have it?</span><button class="btn gh" data-lself="1">I had it</button><button class="btn gh" data-lself="0">Not quite</button></div>` : ''}`;
  }
  const can = st.o ? (LX.sel != null && (LX.sel === st.a || LX.tries >= 2 || LX.taught[i])) : (LX.sel === 1 || LX.sel === 2);
  const last = mast ? LX.mi === LX.q.length - 1 : LX.qi === s.steps.length - 1;
  h += `<div class="lxnav">${!mast && LX.qi ? `<button class="exb" data-l="back">‹ Previous</button>` : '<span></span>'}<span class="sp"></span>
    ${can ? `<button class="btn" data-l="next">${mast ? (last ? 'Done ›' : 'Next ›') : last ? 'Say it back ›' : 'Next ›'}</button>` : ''}</div></div>`;
  return h;
}

/* ---- move 3: say it ---- */
function lxExHtml(){
  const s = lxSec(), ex = s.ex;
  if (LX.rv == null){
    return `<div class="lxin"><div class="lxtag"><i>${LX.si + 1}</i>${esc(s.t)}<span class="sp"></span><small>Say it back</small></div>
     <div class="stem">${ex.q}</div>
     <p class="lxp">Write it as if the other person never saw the lecture. This is the step that tells you whether you know the idea or only recognise the words.</p>
     <textarea class="lxta" placeholder="Start with the thing that has to be true first, then what follows from it…">${esc(LX.txt)}</textarea>
     <div class="lxnav"><button class="exb" data-l="skipex">Skip this</button><span class="sp"></span><button class="btn" data-l="check">Check what I said</button></div></div>`;
  }
  const got = LX.rv.filter(v => v === 1).length, part = LX.rv.filter(v => v === .5).length;
  return `<div class="lxin"><div class="lxtag"><i>${LX.si + 1}</i>${esc(s.t)}<span class="sp"></span><small>What you said</small></div>
   ${LX.txt ? `<div class="lxmine"><small>Your own words</small><p>${esc(LX.txt)}</p></div>` : ''}
   <div class="lxscore"><b>${got} of ${ex.pts.length}</b> points made${part ? `, ${part} touched on` : ''}. Correct any of these if the reading is unfair — you know what you meant.</div>
   <div class="lxck">${ex.pts.map((p, i) => `<label class="t-chk ${LX.rv[i] === 1 ? 'got' : LX.rv[i] === .5 ? 'near' : 'miss'}"><input type="checkbox" data-lp="${i}" ${LX.hit[i] ? 'checked' : ''}><i></i><span>${p}${LX.rv[i] === .5 ? ' <em class="lxnear">touched on</em>' : ''}</span></label>`).join('')}</div>
   <div class="lxnav"><span class="sp"></span><button class="btn" data-l="finish">${lxQueueAfterEx().length ? 'Go over what is missing ›' : 'Finish this round ›'}</button></div></div>`;
}
function lxQueueAfterEx(){
  const q = lxQueue().slice();
  return q;
}

function lxSecDone(){
  const L = LEARN[LX.b], s = lxSec(), r = lrec(LX.b, s.id) || {s: [0, 0], e: [0, 0], sh: []}, nx = L.secs[LX.si + 1];
  const miss = s.ex.pts.filter((p, i) => !LX.hit[i]);
  const sh = (r.sh || []).map(i => s.steps[i]).filter(Boolean);
  const allDone = L.secs.every(x => (lrec(LX.b, x.id) || {}).d);
  const allMast = L.secs.every(x => (lrec(LX.b, x.id) || {}).m);
  return `<div class="lxin"><div class="lxhero"><small>Round ${LX.si + 1} ${r.m ? 'held' : 'done'}</small><h1>${esc(s.t)}</h1>
    <p class="lxp"><b>${r.s[0]} of ${r.s[1]}</b> right unaided · you said <b>${r.e[0]} of ${r.e[1]}</b> points in your own words${r.m ? ' · everything came back right' : ''}.</p></div>
   ${sh.length ? `<div class="lxmiss"><b>Still shaky, so it will come back:</b><ul>${sh.map(st => `<li>${esc(strip(st.o ? st.q : st.p).slice(0, 110))}…</li>`).join('')}</ul>
     <p>Nothing is lost: these sit in <b>Bring back what did not stick</b> on the rounds list, and the lecture is only marked held once they come back right.</p></div>`
    : `<div class="lxmiss ok"><b>Every idea came back right unaided.</b><p>That is the round held, not merely answered.</p></div>`}
   ${miss.length ? `<div class="lxmiss"><b>Points you did not say:</b><ul>${miss.map(p => `<li>${p}</li>`).join('')}</ul><p>Say the whole thing again, out loud, with those in it. ${s.pages ? `The book covers this on ${s.pages.length > 1 ? 'pages ' + s.pages.slice(0, -1).join(', ') + ' and ' + s.pages[s.pages.length - 1] : 'page ' + s.pages[0]}.` : ''}</p>${s.pages ? `<button class="btn gh" data-lpage="${s.pages[0]}">Open that page</button>` : ''}</div>` : ''}
   <div class="lxacts">${nx ? `<button class="btn big" data-go="${LX.si + 1}">Next round: ${esc(nx.t)}</button>` : ''}
    ${lShaky(LX.b) ? `<button class="btn big" data-l="again">Bring back what did not stick</button>` : ''}
    ${allDone ? `<button class="btn ${allMast ? 'big' : 'gh'}" data-l="qb">Test yourself on this lecture</button>` : ''}
    <button class="btn gh" data-l="redo">Do this round again</button><button class="btn gh" data-l="map">All rounds</button><button class="btn gh" data-lpage="1">Read the book</button></div>
   ${allDone ? `<div class="lxfoot"><p>${allMast ? 'The whole lecture is held. The question bank and the flashcards are the next step: you have the ideas, now make them quick.' : 'Every round is done, but some ideas are still shaky. Bring those back before you move to the question bank.'}</p></div>` : ''}</div>`;
}

/* ---- navigation ---- */
function lxGo(i){
  LX = Object.assign(lxState(LX.b, i), {ph: (lrec(LX.b, LEARN[LX.b].secs[i].id) || {}).d ? 'step' : 'lesson'});
  lxDraw(); LBOX.scrollTop = 0;
}
function lxNext(){
  const s = lxSec();
  if (LX.ph === 'mast'){
    if (LX.mi === LX.q.length - 1) return lxFinish();
    LX.mi++; LX.sel = null; LX.tries = 0; lxDraw(); const m0 = $('#lxbody'); if (m0) m0.scrollTop = 0; return;
  }
  if (LX.qi === s.steps.length - 1){ LX.ph = 'ex'; LX.sel = null; LX.tries = 0; lxDraw(); LBOX.scrollTop = 0; return; }
  LX.qi++; LX.sel = null; LX.tries = 0; lxDraw(); const m = $('#lxbody'); if (m) m.scrollTop = 0;
}
/* after saying it back: go over whatever is still shaky, then finish */
function lxToMast(){
  const q = lxQueue();
  if (!q.length) return lxFinish();
  LX.q = q; LX.mi = 0; LX.mt = 0; LX.mdone = []; LX.ph = 'mast'; LX.sel = null; LX.tries = 0; lxDraw(); LBOX.scrollTop = 0;
}
function lxFinish(){
  const s = lxSec(), hit = LX.hit.filter(Boolean).length;
  const sh = s.steps.map((st, i) => i).filter(i => { const it = LX.item[i] || {}; return (it.wrong || it.taught || it.missed) && !it.held; });
  lsave(LX.b, s.id, {d: 1, m: sh.length ? 0 : 1, s: [LX.r, s.steps.length], e: [hit, s.ex.pts.length], x: LX.txt.slice(0, 900), sh});
  LX.ph = 'secdone'; lxDraw(); LBOX.scrollTop = 0;
}
/* lecture-wide: everything still shaky, from every round */
function lxAgain(){
  const L = LEARN[LX.b], D = LD()[LX.b] || {}, list = [];
  L.secs.forEach((s, si) => (D[s.id] || {}).sh && D[s.id].sh.forEach(i => s.steps[i] && list.push([si, i])));
  if (!list.length){ LX.ph = 'map'; lxDraw(); return; }
  LX.ag = shuffle(list.slice()); LX.agi = 0;
  const [si, i] = LX.ag[0];
  LX = Object.assign(lxState(LX.b, si), {ph: 'mast', q: [i], mi: 0, ag: LX.ag, agi: 0, agMode: 1});
  lxDraw(); LBOX.scrollTop = 0;
}
function lxAgainNext(){
  const held = (LX.item[LX.q[0]] || {}).held;
  const prev = lrec(LX.b, lxSec().id) || {sh: []};
  if (held){ const sh = (prev.sh || []).filter(x => x !== LX.q[0]); lsave(LX.b, lxSec().id, {sh, m: sh.length ? 0 : 1}); }
  const ag = LX.ag, i = LX.agi + 1;
  if (i >= ag.length){ LX = Object.assign(lxState(LX.b, LX.si), {ph: 'map'}); lxDraw(); LBOX.scrollTop = 0; return; }
  const [si, qi] = ag[i];
  LX = Object.assign(lxState(LX.b, si), {ph: 'mast', q: [qi], mi: 0, ag, agi: i, agMode: 1});
  lxDraw(); LBOX.scrollTop = 0;
}

LBOX.addEventListener('click', e => {
  const t = e.target;
  const ru = t.closest('[data-lrule]');
  if (ru && (LX.ph === 'step' || LX.ph === 'mast')){
    e.stopPropagation(); const i = lxIdx(), k = +ru.dataset.lrule;
    LX.ruled[i] = LX.ruled[i] || {}; LX.ruled[i][k] = !LX.ruled[i][k]; lxDraw(); return;
  }
  const lo = t.closest('[data-lo]');
  if (lo && (LX.ph === 'step' || LX.ph === 'mast')){
    const i = lxIdx(), st = lxStep();
    if (LX.sel != null && (LX.sel === st.a || LX.tries >= 2 || LX.taught[i])) return;
    const k = +lo.dataset.lo; LX.sel = k; LX.tries++;
    const it = LX.item[i] = LX.item[i] || {};
    if (k === st.a){
      if (LX.tries === 1 && LX.ph === 'step') LX.r++;
      if (LX.ph === 'mast' || LX.tries === 1) it.held = LX.tries === 1 || LX.ph === 'mast' ? 1 : it.held;
      if (LX.tries > 1 && LX.ph === 'step'){ it.wrong = 1; it.held = 0; }
    } else {
      it.wrong = 1; it.held = 0;
      if (LX.ph === 'mast' && LX.tries >= 2) it.held = 0;
    }
    lxDraw(); return;
  }
  const self = t.closest('[data-lself]');
  if (self){
    const i = lxIdx(), it = LX.item[i] = LX.item[i] || {};
    if (self.dataset.lself === '1'){ if (LX.ph === 'step') LX.r++; it.held = 1; } else { it.missed = 1; it.held = 0; }
    LX.sel = 2; lxDraw(); return;
  }
  const pk = t.closest('[data-pick]'); if (pk){ const id = pk.dataset.pick; closeLearn(); return openLearn(id); }
  const go = t.closest('[data-go]'); if (go) return lxGo(+go.dataset.go);
  const pg = t.closest('[data-lpage]'); if (pg) return lxBook(+pg.dataset.lpage);
  const b = t.closest('[data-l]'); if (!b) return;
  const a = b.dataset.l;
  if (a === 'close') return closeLearn();
  if (a === 'map'){ LX = Object.assign(lxState(LX.b, LX.si), {ph: 'map'}); lxDraw(); LBOX.scrollTop = 0; return; }
  if (a === 'pick'){ LX.ph = 'pick'; lxDraw(); LBOX.scrollTop = 0; return; }
  if (a === 'work'){ LX.lessonSeen = true; LX.ph = 'step'; LX.qi = 0; LX.sel = null; LX.tries = 0; lxDraw(); LBOX.scrollTop = 0; return; }
  if (a === 'teachme'){ const i = lxIdx(); LX.taught[i] = 1; (LX.item[i] = LX.item[i] || {}).taught = 1; LX.item[i].held = 0; LX.sel = LX.sel == null ? -1 : LX.sel; lxDraw(); return; }
  if (a === 'next'){ if (LX.ph === 'mast' && LX.agMode) return lxAgainNext(); return lxNext(); }
  if (a === 'back'){ if (LX.qi){ LX.qi--; LX.sel = null; LX.tries = 0; lxDraw(); } return; }
  if (a === 'reveal'){ LX.sel = 0; lxDraw(); return; }
  if (a === 'check'){
    const ta = LBOX.querySelector('.lxta'); LX.txt = ta ? ta.value.trim() : '';
    const pts = lxSec().ex.pts;
    LX.rv = exMatch(pts, LX.txt); LX.hit = LX.rv.map(v => v === 1);
    LX.rv.forEach((v, i) => { if (v < 1) LX.exmiss = true; });
    lxDraw(); LBOX.scrollTop = 0; return;
  }
  if (a === 'skipex'){ const ta = LBOX.querySelector('.lxta'); LX.txt = ta ? ta.value.trim() : ''; LX.rv = lxSec().ex.pts.map(() => 0); LX.hit = LX.rv.map(() => false); return lxToMast(); }
  if (a === 'finish') return lxToMast();
  if (a === 'again') return lxAgain();
  if (a === 'book') return lxBook(1);
  if (a === 'reset'){
    if (b.dataset.sure !== '1'){ b.dataset.sure = '1'; b.textContent = 'Tap again to clear every round of this lecture'; return; }
    const L = LD(); delete L[LX.b]; Prog.save(); LX = Object.assign(lxState(LX.b, 0), {ph: 'map'}); lxDraw(); LBOX.scrollTop = 0; return;
  }
  if (a === 'redo'){ const L = LD(); if (L[LX.b]) delete L[LX.b][lxSec().id]; Prog.save(); return lxGo(LX.si); }
  if (a === 'qb'){ const id = LX.b; closeLearn(); openTool('qb'); QS.off = BOOKS.map(x => x.id).filter(x => x !== id); QS.pool = 'all'; QS.n = Math.min(8, QB.filter(q => q.b === id).length); saveQS(); drawTool(); return; }
});
LBOX.addEventListener('change', e => { const p = e.target.closest('[data-lp]'); if (p){ LX.hit[+p.dataset.lp] = p.checked; } });
document.addEventListener('keydown', e => {
  if (!LX || e.target.tagName === 'TEXTAREA' || e.target.tagName === 'INPUT') return;
  if (e.key === 'Escape') return closeLearn();
  if (LX.ph === 'lesson' && e.key === 'Enter'){ e.preventDefault(); LX.ph = 'step'; LX.qi = 0; lxDraw(); return; }
  if (LX.ph !== 'step' && LX.ph !== 'mast') return;
  const i = lxIdx(), st = lxStep(), shown = st.o ? (LX.sel != null && (LX.sel === st.a || LX.tries >= 2 || LX.taught[i])) : (LX.sel === 1 || LX.sel === 2);
  const k = e.key.toLowerCase();
  if (st.o && !shown && /^[a-d]$/.test(k) && LET.indexOf(k.toUpperCase()) < st.o.length){ LBOX.querySelector(`[data-lo="${LET.indexOf(k.toUpperCase())}"]`).click(); return; }
  if (e.key === 'Enter'){ e.preventDefault(); if (!st.o && LX.sel == null){ LX.sel = 0; lxDraw(); return; } if (shown){ if (LX.ph === 'mast' && LX.agMode) return lxAgainNext(); lxNext(); } }
});
document.addEventListener('click', e => { const b = e.target.closest('[data-learn]'); if (b){ closeOv(); openLearn(b.dataset.learn); } });

/* ----- Microbiology L2 ----- */
Object.assign(LEARN, {
'mic-l2': {
  blurb: `Five rounds. The sore throat looks like one complaint, but the lecture holds four different stories about it. Each round takes one organism and follows it from what it is built of to what you would do about it.`,
  secs: [
  { id: 'a', t: 'One organism, many weapons', goal: 'See why a single organism can give a throat today and a kidney problem next month.', pages: [3],
    steps: [
    { q: `S. pyogenes carries a hyaluronic acid capsule, M protein, streptolysin O and streptolysin S. Only one of these raises an antibody you can measure to prove recent infection. Which, and why?`,
      o: [`Hyaluronic acid, because it is a polysaccharide`, `M protein, because it varies between strains`, `Streptolysin O, because it is immunogenic`, `Streptolysin S, because it is the stronger haemolysin`],
      a: 2, hint: `The lecture marks one of the two streptolysins as immunogenic and the other as not. Only an immunogenic molecule leaves antibody behind.`,
      why: `<b>Streptolysin O is immunogenic</b>, streptolysin S is not, so antibody against O rises after infection: the <b>anti-streptolysin O titre</b> is the serological evidence the lecture asks for. The capsule is the opposite extreme: hyaluronic acid is <b>non-immunogenic</b>, so the host raises nothing against it at all.`,
      ext: `The slide states that the hyaluronic acid capsule is non-immunogenic. That this is because it is identical to the host's own hyaluronic acid is the standard explanation, not something the slide says.` },
    { q: `M protein is antiphagocytic, and the lecture also links it to acute glomerulonephritis and rheumatic fever. What does that pairing tell you about how those two complications arise?`,
      o: [`The organism invades the kidney and the heart directly`, `The response raised against M protein goes on to react with the patient's own tissue`, `M protein is a toxin that poisons kidney and heart`, `The complications come from the antibiotics given`],
      a: 1, hint: `The complications turn up weeks after the throat has settled. Is the organism still there to do the damage?`,
      why: `They are <b>post-streptococcal</b>, not ongoing infection: the immune response raised against the organism cross-reacts with host tissue, which is why they appear after the sore throat rather than during it. This is the reason treating the throat matters, and the reason the lecture insists on culture in children, which is the next round.`,
      ext: `The slide lists M protein as "associated with acute glomerulonephritis, rheumatic fever". The cross-reaction mechanism comes from immunology elsewhere in the course.` },
    { p: `Streptokinase, streptococcal DNAase and hyaluronidase are grouped on the slide as spreading factors. Before you read on: name what each one breaks down, and say why that earns the group its name.`,
      r: `<b>Streptokinase</b> breaks down the fibrin clot. <b>DNAase</b> liquefies pus. <b>Hyaluronidase</b> hydrolyses the ground substance of connective tissue. Those three are exactly what would otherwise wall the infection off, so dissolving them lets the lesion extend: that is what spreading means.` },
    { q: `Exotoxins A to C are phage-coded and the lecture calls them superantigens. Which consequence follows from behaving as a superantigen?`,
      o: [`They kill cells directly by stopping protein synthesis`, `They activate very large numbers of T cells at once, so fever and rash follow`, `They are produced only in the laboratory`, `They glue the organism onto the throat`],
      a: 1,
      why: `A superantigen short-circuits the normal specific route and activates T cells in bulk; the flood of cytokines that follows is the <b>fever and rash of scarlet fever</b>. Phage-coded means only strains carrying the phage can make them, which is why not every group A throat turns into scarlet fever.`,
      ext: `The slide says the exotoxins are superantigens causing the fever and rash of scarlet fever. What a superantigen does, and why only some strains make it, are standard immunology and the meaning of being phage-coded.` },
    { q: `The distinguishing features are: β-haemolytic, bacitracin sensitive, PYR positive. Which organism from the last lecture does the first of those rule out immediately?`,
      o: [`S. pneumoniae, which is α-haemolytic`, `H. influenzae, which will not grow on plain blood agar`, `Moraxella, which is a diplococcus`, `Candida, which is a yeast`],
      a: 0,
      why: `Haemolysis is the first fork in the road: S. pneumoniae and the viridans group are <b>α</b>, S. pyogenes is <b>β</b>. After that, optochin and bile solubility separate pneumococcus from viridans, while <b>bacitracin sensitivity and PYR</b> confirm pyogenes. Treatment is a beta-lactam, or a macrolide if the patient is penicillin-allergic.` }],
    ex: { q: `Explain how one organism gives a sore throat now and a kidney or heart problem weeks later.`,
      pts: [`M protein is antiphagocytic, so the organism survives long enough to establish infection`, `Phage-coded exotoxins act as superantigens, giving the fever and rash`, `Spreading factors (streptokinase, DNAase, hyaluronidase) let the lesion extend`, `The late complications are immune-mediated, not direct infection`, `Streptolysin O is immunogenic, so the ASO titre documents recent infection`] } },

  { id: 'b', t: 'Scarlet fever, and the swab decision', goal: 'Work out why a child gets a throat culture and an adult usually does not.', pages: [4],
    steps: [
    { q: `A child has fever, pharyngitis, vomiting, headache, a rash and a strawberry tongue. Which part of the organism is responsible for the rash?`,
      o: [`M protein`, `The hyaluronic acid capsule`, `The erythrogenic (pyrogenic) exotoxin`, `Streptokinase`],
      a: 2,
      why: `The <b>erythrogenic toxin</b> of S. pyogenes. The lecture's spot diagnosis is the pair: <b>rash and strawberry tongue</b>. It is highly contagious, spread by droplet or direct contact, and common in children.` },
    { q: `The rapid strep test on the throat swab is negative. What does the lecture tell you to do next?`,
      o: [`Nothing: a negative rapid test excludes it`, `Treat with antibiotics anyway`, `Send a throat culture`, `Take blood for an ASO titre instead`],
      a: 2, hint: `A rapid test that is positive is acted on. The question is what a negative one is worth.`,
      why: `A positive rapid test is enough to prescribe. A <b>negative one is not enough to stop</b>, so culture follows: direct Gram film showing gram-positive cocci in chains, and blood agar for identification.` },
    { p: `The lecture then says culture matters in children and teenagers, but after a negative rapid test in an adult it is usually unnecessary. Work out the reason before you read on.`,
      r: `Because of what a missed infection leads to. Children and teenagers can develop <b>rheumatic fever</b> from an untreated infection, so a false negative is costly and culture is worth it. Adults are generally not at that risk, so the same false negative costs much less. The test did not change; what changed is the consequence of being wrong.` },
    { q: `The Shultz-Charlton test is described as injecting antitoxin into the rash. What result confirms the diagnosis?`,
      o: [`The rash spreads from the injection site`, `The red area fades where the antitoxin was injected`, `A blister forms`, `Nothing happens`],
      a: 1,
      why: `The rash <b>blanches where the antitoxin was injected</b>: in vivo toxin neutralisation. It is specific precisely because the antitoxin only neutralises that toxin, so fading proves the toxin was what caused the redness. Serologically, a positive anti-streptolysin O titre supports recent infection.` }],
    ex: { q: `Explain to a classmate why the same negative rapid test is followed by a culture in a child but not in an adult.`,
      pts: [`A positive rapid test is enough to treat`, `A negative rapid test does not exclude infection`, `Untreated infection in children and teenagers can lead to rheumatic fever`, `Adults are generally not at that risk`, `The decision is driven by the cost of a missed case, not by the test itself`] } },

  { id: 'c', t: 'Diphtheria: the phage is the problem', goal: 'Separate what the organism does from what its toxin does.', pages: [5],
    steps: [
    { q: `The lecture says C. diphtheriae is not invasive: it colonises the epithelium of the oropharynx and stays there. Yet patients die of heart and nerve damage. How?`,
      o: [`The organism spreads through the blood to heart and nerve`, `The toxin enters the circulation while the organism stays put`, `The pseudomembrane blocks blood supply to the heart`, `A second organism causes the systemic disease`],
      a: 1,
      why: `The organism stays local; the <b>toxin</b> is what travels. Locally it produces the dirty grey pseudomembrane and, extending into larynx and trachea, airway obstruction. Through the systemic circulation it gives <b>myocarditis and cardiac dysfunction, recurrent laryngeal nerve palsy and lower limb polyneuritis</b>, with renal failure. Bull neck is the local swelling.` },
    { q: `Only strains carrying a β-prophage make the toxin. What does that mean for a strain that has not been lysogenised?`,
      o: [`It is more dangerous, because it is not controlled by the phage`, `It can colonise but cannot produce the toxin, so it cannot cause toxic disease`, `It cannot grow on Loeffler medium`, `It produces twice as much toxin`],
      a: 1, hint: `The genes for the toxin are not the bacterium's own. Where do they sit?`,
      why: `The toxin genes come with the <b>β-corynephage</b>, not with the bacterium. Without the phage there is no toxin and no toxic disease, which is exactly why the lecture says transmission can be <b>of the bacterium or of the phage</b>: a harmless strain can be converted by acquiring it.` },
    { q: `Diphtheria toxin adds ADP-ribose to eEF-2. What does that do to the cell?`,
      o: [`It stops protein synthesis`, `It stops DNA replication`, `It opens ion channels`, `It digests the cell membrane`],
      a: 0,
      why: `eEF-2 is an elongation factor, so ADP-ribosylating it <b>halts protein synthesis</b> and the cell dies. It is an A-B toxin: the B component binds and delivers, the A component does the damage. Keep the mechanism in mind: Pseudomonas exotoxin A, in the pneumonia lecture, does the same thing to the same target.` },
    { q: `A patient has a pseudomembrane and you suspect diphtheria. Treatment is erythromycin and antitoxin. Why is the antibiotic alone not enough?`,
      o: [`The organism is resistant to erythromycin`, `Antibiotic kills the organism but does nothing to toxin already released`, `Antitoxin kills the organism faster`, `Antibiotic is only for contacts`],
      a: 1,
      why: `Killing the organism stops further toxin being made, but the toxin already circulating is untouched by it: only <b>antitoxin</b> neutralises that, and the damage it would otherwise do is to heart and nerve. Prevention is the <b>toxoid</b>, part of DTaP, DTP or Td, with boosters at 10-year intervals. Note what the vaccine is made of: the toxin inactivated, not the organism, because the toxin is the disease.`,
      ext: `The slide gives erythromycin and antitoxin together without saying why both. Circulating toxin being beyond the reach of antibiotic is the standard reasoning.` }],
    ex: { q: `Explain why a bacterium that never leaves the throat can damage the heart, and why the vaccine is made of toxin rather than of the organism.`,
      pts: [`The organism is not invasive: it colonises the oropharynx`, `The toxin enters the circulation and reaches heart and nerve`, `The toxin blocks protein synthesis by ADP-ribosylating eEF-2`, `Toxin genes come from a β-prophage, so only lysogenised strains cause toxic disease`, `A toxoid vaccine neutralises what actually causes the disease`] } },

  { id: 'd', t: 'Whooping cough, read from its toxins', goal: 'Derive the cough, the difficulty of culturing it, and who to treat, from how B. pertussis works.', pages: [6],
    steps: [
    { q: `B. pertussis is called a mucosal surface pathogen: it attaches to ciliated nasopharyngeal epithelium and stays there. Which of its toxins explains the cough most directly?`,
      o: [`Pertussis toxin, by ADP-ribosylating Gi`, `Tracheal cytotoxin, by interfering with ciliary action and killing ciliated cells`, `Adenylate cyclase toxin, by impairing chemotaxis`, `Endotoxin`],
      a: 1, hint: `Which one damages the very cells whose job is to clear the airway?`,
      why: `<b>Tracheal cytotoxin</b> interferes with ciliary action and kills ciliated cells. With the escalator gone, secretions can only be cleared by force, which is the paroxysm, and the <b>inspiratory whoop</b> is the rush of air back in afterwards. The other toxins matter too: adenylate cyclase toxin impairs leukocyte chemotaxis and inhibits phagocytosis with local oedema, and pertussis toxin ADP-ribosylates Gi.`,
      ext: `The slide lists the toxins and the whoop separately. Reading the cough off the loss of ciliated cells is the standard account.` },
    { q: `The lecture calls the organism fastidious and says it is difficult to culture from the middle of the paroxysmal stage onwards. What follows for diagnosis?`,
      o: [`Culture is the only reliable method at any stage`, `Early on, cough plates or nasopharyngeal culture on Regan-Lowe or Bordet-Gengou; later, direct immunofluorescence, PCR or serology`, `Blood culture is preferred`, `Diagnosis is purely clinical and no test exists`],
      a: 1,
      why: `Timing decides the test. Early, when organisms are still present, <b>culture on Regan-Lowe or Bordet-Gengou</b> from a cough plate or nasopharyngeal swab can work. Once the paroxysmal stage is established, numbers fall while the cough continues, so <b>DFA on a nasopharyngeal smear, PCR or serology</b> take over.` },
    { p: `Treatment is erythromycin for 14 days, and the lecture says to give it to all household contacts. The patient is already coughing, so the antibiotic will not shorten that much. Work out what the course is for.`,
      r: `For <b>transmission</b>, not for the cough. By the paroxysmal stage the damage is done and the toxins are acting, so clearing the organism does little for the patient, but it stops them seeding the household. Hospitalisation is reserved for infants under 6 months, who are the ones at real risk.`,
      ext: `The slide gives the treatment and the contacts without stating the reason. That the benefit is mainly in interrupting spread is the standard reading.` },
    { q: `The vaccine is acellular: filamentous haemagglutinin plus pertussis toxoid. Immunity wanes after 5 to 7 years and babies are born with little or no immunity from the mother. What does that combination explain?`,
      o: [`Why the vaccine has been withdrawn`, `Why older children and adults can carry and pass it to unprotected infants`, `Why infants are protected for the first two months`, `Why the organism is a strict anaerobe`],
      a: 1,
      why: `The reservoir the lecture gives is the <b>vaccinated human</b>: immunity fades, so older children and adults can be infected and pass it on, while the newborn, who gets little or no IgA from the mother, has no protection of its own. Contrast this with Hib in the last lecture, where maternal antibody did cover the first two months.` }],
    ex: { q: `Explain the whoop, and explain why the whole household is treated.`,
      pts: [`The organism stays on the mucosal surface and does not invade`, `Tracheal cytotoxin kills ciliated cells, so clearance fails`, `The paroxysm and whoop follow from forcing secretions out`, `By the time the cough is established, antibiotic does little for the patient`, `Treating contacts interrupts spread, which matters most for infants under 6 months`] } },

  { id: 'e', t: 'The viral sore throats', goal: 'Use the blood picture and the age group, not the throat, to name the virus.', pages: [7, 8],
    steps: [
    { q: `EBV binds CD21 on B cells and acts as a B-cell mitogen. The lecture then says up to 70% of the white cell count can be atypical reactive T cells. Why T cells, if the virus infects B cells?`,
      o: [`The virus infects T cells as well`, `The T cells are the response to the proliferating infected B cells`, `The atypical cells are really B cells misnamed`, `The T cells are destroyed, not increased`],
      a: 1, hint: `If something is driving your B cells to multiply, which cells are supposed to deal with that?`,
      why: `The virus drives B cells to proliferate; the <b>atypical reactive T cells (Downey cells)</b> are the host trying to control them. So the blood picture of infectious mononucleosis is mostly the response, not the infection: raised white count, absolute lymphocytosis, monocytosis and atypical lymphocytes. Latency is then established in B cells.` },
    { p: `Heterophile antibodies agglutinate sheep red blood cells, and they are the basis of the Paul Bunnell and monospot tests. Nothing about EBV suggests it should raise antibody against sheep cells. Work out where they come from.`,
      r: `From the B-cell mitogenesis itself. The virus drives B cells to proliferate and produce antibody <b>indiscriminately</b>, not only antibody against EBV, and among that output are antibodies that happen to agglutinate sheep red cells. The test is therefore detecting the consequence of the infection rather than the virus, which is also why it is called heterophile: directed somewhere other than the organism.`,
      ext: `The slide states that EBV-transformed B cells produce heterophile antibodies and that this is the basis of the tests. The link back to indiscriminate B-cell stimulation is standard immunology.` },
    { q: `The same virus is listed behind Burkitt lymphoma, nasopharyngeal carcinoma, hairy oral leukoplakia and lymphoproliferative disease. What do the last two have in common?`,
      o: [`Both occur mainly in immunocompromised patients`, `Both are caused by a different virus`, `Both are benign and need no treatment`, `Both occur only in childhood`],
      a: 0,
      why: `Hairy oral leukoplakia occurs in <b>AIDS</b> patients, and lymphoproliferative disease in the <b>immunocompromised</b>, where T cells can no longer control B-cell growth. That is the same theme as thrush in the first lecture: the organism was always there, and what changed is the control over it. Burkitt lymphoma is the cancer of maxilla, mandible and abdomen seen in Africa with malaria as a cofactor, and nasopharyngeal carcinoma is most common in southern China.` },
    { q: `A child has fever, sore throat, pain on swallowing, and vesicular ulcerated lesions on throat and tongue, with no rash on the hands or feet. Which fits?`,
      o: [`Hand-foot-and-mouth disease`, `Herpangina`, `Infectious mononucleosis`, `Adenoviral pharyngitis`],
      a: 1,
      why: `<b>Herpangina</b>, from coxsackie A: fever, sore throat, pain on swallowing, anorexia, vomiting, and ulcerated vesicles in the throat and on the tongue. It is self-limited and treatment is symptomatic. Add a vesicular rash on hands and feet and it becomes <b>hand-foot-and-mouth disease</b>, the same group of viruses, mainly in children. Adenovirus, by contrast, gives acute respiratory disease with cough, conjunctivitis, fever, pharyngitis and hoarseness, peaking in spring and winter in children, military recruits and college students.` }],
    ex: { q: `A young adult has fever, a sore throat, big lymph nodes and a large spleen. Explain how you would separate this from a streptococcal throat, and what the blood would show.`,
      pts: [`EBV spreads in saliva, and most adults are already seropositive without having been ill`, `Virus infects B cells through CD21 and drives them to proliferate`, `Blood shows a raised white count with lymphocytosis, monocytosis and atypical lymphocytes`, `Heterophile antibodies give a positive Paul Bunnell or monospot test`, `A streptococcal throat would instead show gram-positive cocci in chains and a positive rapid strep test or culture`] } }
  ]
}});

/* ----- Microbiology L3 ----- */
Object.assign(LEARN, {
'mic-l3': {
  blurb: `Four rounds. Pneumonia is a long list of organisms until you have the two questions that sort them: how it behaves, and where it was caught. Get those and the list organises itself.`,
  secs: [
  { id: 'a', t: 'Typical or atypical: the division that does the work', goal: 'Learn the one split that lets you predict the rest of the picture.', pages: [1],
    steps: [
    { q: `A patient has a sudden onset, severe symptoms, a productive cough, and dense consolidation on the chest film. Which group is this, and what does it tell you?`,
      o: [`Atypical, so expect Mycoplasma or Legionella`, `Typical, so expect S. pneumoniae, H. influenzae or Klebsiella`, `It cannot be decided without culture`, `Nosocomial by definition`],
      a: 1, hint: `Line up the four features. Which group does the lecture describe as rapid, severe, productive and dense?`,
      why: `All four point the same way: <b>typical</b> pneumonia is rapid in onset, more severe, productive, and dense on the film. The bacterial causes the lecture lists are <b>S. pneumoniae, H. influenzae and Klebsiella pneumoniae</b>, with Pseudomonas and two rarer organisms behind them. Atypical is the mirror image: slower onset, less severe, non-productive cough, and a patchy interstitial pattern.` },
    { p: `The lecture also divides pneumonia anatomically: lobar, bronchopneumonia, interstitial. Before you read on: work out which anatomical pattern goes with the atypical organisms, and why.`,
      r: `<b>Bronchopneumonia with interstitial infection</b> throughout the lung parenchyma. The atypicals spread through the tissue between the alveoli rather than filling one lobe with exudate, which is exactly why the film shows a <b>patchy interstitial pattern</b> rather than dense consolidation, and why the cough is non-productive: there is far less to cough up. Lobar pneumonia, by contrast, is infection of the alveoli of a whole lobe.`,
      ext: `The slide gives the anatomical patterns and the typical/atypical features on separate slides. Reading the cough and the film off the anatomy is the standard explanation.` },
    { q: `Which of these would you expect to be the hardest to see on a routine Gram-stained sputum film?`,
      o: [`Streptococcus pneumoniae`, `Klebsiella pneumoniae`, `Mycoplasma pneumoniae`, `Haemophilus influenzae`],
      a: 2,
      why: `<b>Mycoplasma has no cell wall at all</b>, so it is not seen on a Gram film: the stain depends on the wall. Chlamydiaceae are also not seen on Gram stain, and Legionella stains poorly. That is one honest meaning of the word atypical: the organisms behave atypically in the laboratory too, and that is why the lecture leans on serology, PCR and antigen tests for this group.` },
    { q: `Why does a cell wall that is absent in Mycoplasma matter for treatment as well as for staining?`,
      o: [`It does not: treatment is the same`, `Penicillins and cephalosporins act on the cell wall, so they are useless`, `It makes the organism resistant to all antibiotics`, `It means no antibiotic is needed`],
      a: 1,
      why: `Beta-lactams kill by attacking wall synthesis, so against an organism with no wall there is nothing to attack. The lecture is explicit: treat with <b>erythromycin, azithromycin or clarithromycin</b>, and <b>no cephalosporin or penicillin</b>. The same membrane detail explains the laboratory: the membrane contains cholesterol that the organism cannot make, so culture needs sterol-containing media, where it grows into fried-egg colonies over about 10 days.` }],
    ex: { q: `Explain how the words typical and atypical let you predict the cough, the film and even the choice of antibiotic.`,
      pts: [`Typical: rapid onset, severe, productive cough, dense consolidation`, `Atypical: slower onset, milder, non-productive cough, patchy interstitial pattern`, `Atypical organisms spread through the interstitium rather than filling a lobe`, `Several atypicals cannot be seen on Gram stain`, `Mycoplasma has no cell wall, so beta-lactams do not work and macrolides are used`] } },

  { id: 'b', t: 'Where was it caught?', goal: 'Use one number, 48 hours, to change the whole list of likely organisms.', pages: [2],
    steps: [
    { q: `A patient admitted five days ago for something else now has pneumonia. The lecture calls this nosocomial. What is the defining rule?`,
      o: [`Any pneumonia in a hospitalised patient`, `It began 48 hours or more after admission and was not present on admission`, `Any pneumonia needing intravenous antibiotics`, `Any pneumonia in a patient over 65`],
      a: 1,
      why: `<b>48 hours or more after admission, and not present at the time of admission.</b> The number is doing real work: before it, the patient brought the organism in; after it, the hospital supplied it. Community-acquired means the patient has not been in hospital recently, which the lecture puts at more than 14 days.` },
    { p: `Work out, before reading on, why that single rule changes which organisms you expect.`,
      r: `Because it changes where the organism came from. Community-acquired pneumonia comes from the patient's own flora and the general environment, and its commonest cause is <b>S. pneumoniae</b>. Nosocomial pneumonia comes from the hospital environment and from the flora that colonise patients there: <b>gram-negative bacilli</b> such as E. coli, Klebsiella, Pseudomonas, Serratia marcescens, Acinetobacter and Enterobacter, and <b>gram-positive cocci, especially S. aureus</b>. Same disease, different list, because the source is different.` },
    { q: `Which organism appears on the nosocomial list and is also singled out for cystic fibrosis, neutropenia, diabetic foot osteomyelitis and swimmers' otitis externa?`,
      o: [`Klebsiella pneumoniae`, `Pseudomonas aeruginosa`, `Serratia marcescens`, `Acinetobacter`],
      a: 1,
      why: `<b>Pseudomonas aeruginosa.</b> The thread running through that list is the patient, not the site: neutropenia, chronic granulomatous disease, cystic fibrosis, diabetes. It is ubiquitous in water and soil, so exposure is universal and what decides disease is the host.` },
    { q: `Which single feature of S. pneumoniae ties it to the previous lecture and to the mnemonic for encapsulated organisms?`,
      o: [`Optochin sensitivity`, `The polysaccharide capsule`, `Alpha haemolysis`, `Bile solubility`],
      a: 1,
      why: `The <b>capsule</b> again. The lecture's list of major encapsulated organisms is S. pneumoniae, Klebsiella pneumoniae, H. influenzae type b, Pseudomonas aeruginosa, Neisseria meningitidis and the yeast Cryptococcus neoformans. They have little else in common; what they share is the structure that defeats phagocytosis, which is why they keep appearing as serious invasive pathogens.` }],
    ex: { q: `Explain why knowing when the pneumonia started matters as much as knowing how ill the patient is.`,
      pts: [`Nosocomial means 48 hours or more after admission and not present on admission`, `Community-acquired means no recent hospital stay (more than 14 days)`, `Community-acquired is most often S. pneumoniae`, `Nosocomial brings gram-negative bacilli and S. aureus`, `The rule works because it identifies where the organism came from`] } },

  { id: 'c', t: 'Two gram-negative rods you must not confuse', goal: 'Tell Klebsiella and Pseudomonas apart from the plate and from the patient.', pages: [4, 5],
    steps: [
    { q: `Mucoid, lactose-fermenting colonies on MacConkey agar, oxidase negative, from a patient coughing thick bloody sputum. Which organism?`,
      o: [`Pseudomonas aeruginosa`, `Klebsiella pneumoniae`, `H. influenzae`, `Legionella pneumophila`],
      a: 1, hint: `Which of the two gram-negative rods in this lecture ferments lactose, and which does not?`,
      why: `<b>Klebsiella.</b> Mucoid because of the <b>large polysaccharide capsule</b>, lactose-fermenting on MacConkey, oxidase negative. The sputum is thick and bloody, the classic <b>currant jelly</b>, and the lecture is careful to add that it is not foul smelling, which separates it from anaerobic aspiration pneumonia.` },
    { p: `Klebsiella is normal flora of the human colon and upper respiratory tract, and the lecture calls its transmission endogenous. Work out how it reaches the lung, and why the lecture names older men with chronic lung disease, alcoholism or diabetes.`,
      r: `By <b>inhalation of respiratory droplets from the patient's own upper respiratory tract</b>: nothing arrives from outside. What those patient groups share is a reduced ability to keep their own flora out of the lower airway. The outcome the lecture stresses is frequent <b>abscesses</b>, which make it hard to treat and give a high fatality rate; treatment is a third-generation cephalosporin.` },
    { q: `The lecture adds a warning after the alcoholism point: Klebsiella is not the commonest cause of pneumonia in alcoholics. Which is?`,
      o: [`Pseudomonas aeruginosa`, `S. pneumoniae`, `Mycoplasma pneumoniae`, `Legionella pneumophila`],
      a: 1,
      why: `<b>S. pneumoniae</b> remains the commonest cause even in that group. The association between Klebsiella and alcoholism is real but it is about which organism is distinctive, not which is most frequent. Exam questions trade on exactly this difference.` },
    { q: `Pseudomonas exotoxin A ADP-ribosylates eEF-2. Where have you met that mechanism before?`,
      o: [`Pertussis toxin`, `Diphtheria toxin`, `Streptolysin O`, `Pneumolysin O`],
      a: 1,
      why: `<b>Diphtheria toxin</b> does the same thing to the same target: ADP-ribosylation of eEF-2, halting protein synthesis. Two organisms with nothing else in common arrived at the same weapon. For Pseudomonas the primary target is the liver. Alongside it: endotoxin for inflammation and gram-negative shock, and a capsule or slime layer that lets pulmonary microcolonies form and resists phagocytosis.` },
    { q: `On the bench, which set belongs to Pseudomonas?`,
      o: [`Oxidase negative, lactose fermenter, no pigment`, `Oxidase positive, non-lactose fermenter, blue-green pyocyanin, grape-like odour`, `Requires X and V factors, grows on chocolate agar`, `No cell wall, fried-egg colonies`],
      a: 1,
      why: `<b>Oxidase positive, aerobic, motile, non-lactose fermenting on MacConkey</b>, with pyocyanin giving the blue-green exopigment, fluorescein, a grape-like odour and biofilm. Treatment is an antipseudomonal penicillin with an aminoglycoside, and the lecture is blunt that susceptibilities matter: resistance is very common, both intrinsic and plasmid-mediated.` }],
    ex: { q: `Two gram-negative rods, both causing severe pneumonia. Explain how you would tell them apart on the plate and in the patient.`,
      pts: [`Klebsiella: capsulate, mucoid, lactose fermenting, oxidase negative`, `Pseudomonas: oxidase positive, non-lactose fermenting, pyocyanin, grape-like odour`, `Klebsiella is endogenous, reaching the lung from the patient's own flora, with abscesses and currant jelly sputum`, `Pseudomonas is environmental and picks its patient: neutropenia, cystic fibrosis, diabetes, burns`, `Pseudomonas exotoxin A blocks protein synthesis like diphtheria toxin, and resistance is common`] } },

  { id: 'd', t: 'The atypicals, and what gives each one away', goal: 'Attach one decisive clue to each atypical organism.', pages: [6, 9],
    steps: [
    { q: `A young adult in a college dormitory has a bad hacking cough but is well enough to be up and about. Which organism, and what is that picture called?`,
      o: [`Legionella, Legionnaires disease`, `Mycoplasma, walking pneumonia`, `Coxiella, Q fever`, `Chlamydophila psittaci, psittacosis`],
      a: 1,
      why: `<b>Mycoplasma pneumoniae</b>, and the lecture's own phrase is <b>walking pneumonia</b>. Transmission is by respiratory droplets in close contact: families, military recruits, medical school classes, college dormitories. It is a surface parasite, not invasive, attaching to respiratory epithelium by the <b>P1 protein</b>, inhibiting ciliary action and producing hydrogen peroxide, superoxide and cytolytic enzymes that damage the epithelium.` },
    { q: `Cold agglutinins are positive in only about 65% of cases of Mycoplasma pneumonia and are non-specific. What does that make the test worth?`,
      o: [`It confirms the diagnosis when positive and excludes it when negative`, `It supports the diagnosis at best, and a negative result means little`, `It is the gold standard`, `It is useless and never performed`],
      a: 1,
      why: `A test that misses a third of cases cannot exclude anything, and one that is non-specific cannot confirm. The lecture puts the weight on <b>clinical diagnosis with PCR or nucleic acid probes</b>, with ELISA and immunofluorescence as the sensitive and specific options. A test is only as useful as the proportion of cases it catches and the number of other things that make it positive.`,
      ext: `The slide gives the 65% and the word non-specific. Spelling out what that does to the test's usefulness is the standard way of reading those two numbers.` },
    { q: `Two members of the Chlamydiaceae cause atypical pneumonia. One of them has an exposure history that names itself. Which, and what?`,
      o: [`C. pneumoniae, exposure to air-conditioning`, `C. psittaci, exposure to parrots`, `C. trachomatis, exposure to swimming pools`, `C. psittaci, exposure to sheep`],
      a: 1,
      why: `<b>Chlamydophila psittaci</b>, from parrots. C. pneumoniae gives atypical pneumonia with intracytoplasmic inclusions in the sputum. As a family they are <b>obligate intracellular</b>, cannot make ATP, have a cell wall lacking muramic acid, alternate between elementary and reticulate bodies, and are not seen on Gram stain. Diagnosis is by PCR and nucleic acid amplification.` },
    { p: `Legionella is acquired from aerosols from contaminated air-conditioning water, and the lecture states there is no human-to-human transmission. Before you read on: say what that single fact changes about how an outbreak behaves and how it is prevented.`,
      r: `It makes the outbreak a <b>point source</b> rather than a chain. Everyone exposed to the same cooling system falls ill at roughly the same time, and it stops there: no secondary cases, nothing to gain from isolating patients. Prevention therefore attacks the source, not the patient, which is why the answer is <b>routine decontamination of air-conditioner cooling tanks</b>.`,
      ext: `The slide says there is no human-to-human transmission and that cooling tanks are routinely decontaminated. The point-source reasoning between the two is standard epidemiology.` },
    { q: `A smoker over 55 with a high alcohol intake has a severe unilateral lobar pneumonia, low sodium, confusion and diarrhoea. Which test does the lecture reach for first?`,
      o: [`Blood culture`, `Urinary antigen test`, `Gram stain of sputum`, `Cold agglutinins`],
      a: 1, hint: `The organism stains poorly and is fastidious to grow. What is left?`,
      why: `The <b>urinary antigen test</b> for serogroup 1, with direct fluorescent antibody on biopsy as the other option. Gram stain is weak because it stains poorly, and culture needs <b>BCYE</b>, buffered charcoal yeast extract with added iron and cysteine. Note the extras in the clinical picture: hyponatraemia, mental confusion and diarrhoea, though there is no Legionella in the gut. Treatment is a fluoroquinolone such as levofloxacin, or a macrolide such as azithromycin, with rifampin in the immunocompromised. <b>Pontiac fever</b> is the mild flu-like form with no fatalities.` },
    { q: `Coxiella burnetii is inhaled from dried placental material of sheep and goats and survives in the environment like a spore. Which disease name and which treatment go with it?`,
      o: [`Legionnaires disease, azithromycin`, `Q fever, doxycycline`, `Psittacosis, erythromycin`, `Walking pneumonia, clarithromycin`],
      a: 1,
      why: `<b>Q fever</b>, treated with <b>doxycycline</b>. It is obligate intracellular and lives inside phagolysosomes, and the disease can be atypical pneumonia, hepatitis or endocarditis. Diagnosis is serological: phase II LPS antigen in acute disease, phase I and II in chronic disease.` }],
    ex: { q: `Give the one clue that would make you name each atypical organism: Mycoplasma, the two chlamydiae, Legionella, Coxiella.`,
      pts: [`Mycoplasma: a young adult in close quarters, walking pneumonia, no cell wall`, `C. pneumoniae: atypical pneumonia with intracytoplasmic inclusions in sputum`, `C. psittaci: exposure to parrots`, `Legionella: air-conditioning aerosol, hyponatraemia and confusion, urinary antigen test`, `Coxiella: sheep and goats, Q fever, doxycycline`] } }
  ]
}});

/* ----- Microbiology L4 ----- */
Object.assign(LEARN, {
'mic-l4': {
  blurb: `Four rounds. Three virus families, and one question that runs through all of them: what is the virus made of, and what follows from that for the patient, the test and the vaccine.`,
  secs: [
  { id: 'a', t: 'Why the influenza vaccine changes every year', goal: 'Get drift and shift from one structural fact about the genome.', pages: [3],
    steps: [
    { q: `The influenza genome is negative-sense ssRNA in <b>eight separate segments</b>. What does being segmented make possible that a single-piece genome could not?`,
      o: [`Faster replication`, `Two different strains infecting one cell can swap whole segments`, `Survival outside the body for longer`, `Infection of bacteria as well as humans`],
      a: 1, hint: `Think of the segments as separate cards. If two hands of cards are in the same room, what can happen that could not happen with one sealed deck?`,
      why: `Segments can be <b>reassorted</b>. If one cell is infected by two different influenza A strains, the new particles assembled there can carry a mixture of segments from both. That is <b>antigenic shift</b>: rare, abrupt, and it produces an agent the population has no immunity to, which is why shift causes <b>pandemics</b>.` },
    { q: `Antigenic drift is described as slight changes from mutations in H and/or N, in influenza A and B, causing epidemics. Given that, why does the vaccine need remaking each year rather than every few decades?`,
      o: [`The vaccine wears off after a year inside the body`, `Drift accumulates continuously, so last year's antibody fits this year's H and N less well`, `Only shift matters, and it happens yearly`, `The vaccine is destroyed in storage`],
      a: 1,
      why: `Drift is the slow background process, always running, so the H and N the vaccine was matched to gradually stop matching. Shift is the rare event behind pandemics; <b>drift is the reason for the annual rebuild</b>. The killed vaccine carries two influenza A strains, H3N2 and H1N1 for example, and one influenza B.`,
      ext: `The slide gives drift, shift and the vaccine composition. Tying the annual reformulation to drift rather than to shift is the standard reading.` },
    { q: `Influenza A has reservoirs in birds, pigs and humans; influenza B is in humans only. Which of the two can undergo shift, and why does the reservoir explain it?`,
      o: [`Influenza B, because humans travel`, `Influenza A, because having animal reservoirs makes co-infection with a strain the population has never met possible`, `Both equally`, `Neither: shift is theoretical`],
      a: 1,
      why: `<b>Influenza A only.</b> Shift needs two different strains in one cell, and the animal reservoirs supply strains that human populations have no immunity to. The lecture's two examples are <b>H5N1 in 1997</b>, jumping directly from birds to humans, and <b>H1N1 in 2009</b>, a quadruple reassortment of North American swine, avian, human, and Asian and European swine viruses.`,
      ext: `The slide gives the reservoirs and the two outbreak examples. Connecting the reservoir to the possibility of shift is the standard explanation.` },
    { q: `H and N are the two envelope glycoproteins, and the lecture says they are used to serotype the virus. What does the name H3N2 therefore tell you?`,
      o: [`The year the strain appeared`, `Which versions of the two surface glycoproteins it carries`, `How many segments it has`, `Its mortality rate`],
      a: 1,
      why: `It names the <b>versions of haemagglutinin and neuraminidase</b> on the envelope, nothing else. Because those are the proteins on the outside, they are what antibody sees, which is why they are both the serotype and the thing drift and shift change.` }],
    ex: { q: `Explain the difference between drift and shift, and why one gives epidemics and the other pandemics.`,
      pts: [`The genome is segmented into eight pieces`, `Drift: small mutations in H and/or N, in both A and B, giving epidemics`, `Shift: reassortment of whole segments when two strains infect one cell, influenza A only`, `Shift needs animal reservoirs, which influenza A has and B does not`, `Shift produces an agent with no existing population immunity, hence pandemics`] } },

  { id: 'b', t: 'The influenza patient', goal: 'Know what to expect, what to fear, and what the drugs and vaccine can and cannot do.', pages: [4],
    steps: [
    { q: `A patient has headache, malaise, fever, chills, myalgia, anorexia and cough. The lecture lists pneumonia and secondary bacterial infection as complications. Which organisms from the earlier lectures would you expect in that secondary infection?`,
      o: [`Mycoplasma and Legionella`, `S. pneumoniae, S. aureus and H. influenzae`, `Candida and Aspergillus`, `Coxiella and Chlamydophila`],
      a: 1,
      why: `The virus strips the respiratory epithelium, and the bacteria that are already colonising the upper tract move in: <b>S. pneumoniae, S. aureus, H. influenzae</b>. It is the same theme as Vincent angina and thrush in the first lecture: the organism was there already, and what changed was the defence. In younger children influenza also gives bronchiolitis, croup, otitis media and vomiting.`,
      ext: `The slide lists pneumonia and secondary bacterial infection as complications without naming the organisms. Which bacteria follow influenza is standard microbiology.` },
    { q: `The lecture names two further complications that are not infections at all: Reye syndrome and Guillain-Barré syndrome. What should that tell you about them?`,
      o: [`They are caused by the virus invading brain and nerve directly`, `They follow the infection rather than being part of it`, `They only occur in vaccinated patients`, `They are treated with antivirals`],
      a: 1,
      why: `Both follow the illness rather than being the illness, in the same way that rheumatic fever follows a streptococcal throat. Guillain-Barré is a post-infectious neuropathy; Reye syndrome is the encephalopathy with liver involvement classically linked to <b>aspirin given to a child</b> during a viral illness, which is why aspirin is avoided in children.`,
      ext: `The slide names both complications. The aspirin association in Reye syndrome, and the post-infectious nature of Guillain-Barré, come from standard teaching rather than from the slide.` },
    { q: `Diagnosis is given as rapid tests, or clinical symptoms plus season. What is the role of the word season there?`,
      o: [`It is a formality with no real weight`, `The same symptoms mean something different in the middle of an influenza season than out of it`, `It means the test only works in winter`, `It refers to the vaccination season`],
      a: 1,
      why: `Season changes how much the symptoms are worth. In the middle of a season, that symptom set is probably influenza; in July, the same set is probably something else. It is the same logic as the exposure history for psittacosis or Legionella: who else has it, and where you are, carry real diagnostic weight.`,
      ext: `The slide gives "clinical symptoms plus season" without elaborating. Treating prior probability as part of diagnosis is standard clinical reasoning.` },
    { q: `The live attenuated intranasal vaccine is listed with the note that it is no longer recommended, while the killed vaccine is the one in use. What does that tell you about how to read a lecture list?`,
      o: [`Both are equally current`, `A listed item can be there for completeness or for history, and the note is the part that matters`, `The live vaccine is better but unavailable`, `Neither vaccine is used now`],
      a: 1,
      why: `The lecture keeps the live vaccine on the slide and marks it <b>no longer recommended</b>; the composition is similar but it is not what is given. Treatment, separately, is amantadine or rimantadine, and zanamivir or oseltamivir.` }],
    ex: { q: `A patient with influenza gets worse again after a few days of improvement. Explain what you would suspect and why.`,
      pts: [`Secondary bacterial infection, especially pneumonia`, `The virus damages respiratory epithelium and defences`, `The organisms are ones already colonising the upper tract: S. pneumoniae, S. aureus, H. influenzae`, `Antivirals act on the virus, not on the bacterial superinfection`, `Prevention is the killed vaccine, remade each year`] } },

  { id: 'c', t: 'CMV: the virus that waits', goal: 'Understand why one virus is harmless for most of a lifetime and lethal in one group.', pages: [9],
    steps: [
    { q: `CMV is a herpesvirus and establishes latency in mononuclear cells. In the immunocompetent it may do nothing at all. What follows for a transplant patient?`,
      o: [`They are protected by their immunosuppression`, `Reactivation of a virus already present, or arriving in the transplanted organ, can give severe disease`, `They must acquire it fresh from another person`, `CMV only matters in childhood`],
      a: 1,
      why: `Latency means the virus is already there, held down by cell-mediated immunity. Remove that control, and it <b>reactivates</b>, or arrives in the transplanted organ itself. The lecture's range is wide: from <b>interstitial pneumonitis</b> to severe systemic infection in the transplanted or AIDS patient.` },
    { q: `CMV mononucleosis is described as heterophile-negative. Why is that word there, and what is it contrasting with?`,
      o: [`With EBV mononucleosis, which is heterophile-positive`, `With streptococcal pharyngitis`, `With influenza`, `With adenovirus`],
      a: 0, hint: `Which other virus in these lectures gives a mononucleosis, and which test did it make positive?`,
      why: `With <b>EBV</b>. The clinical picture can be the same, but the monospot or Paul Bunnell test is positive in EBV and negative in CMV, so that one result separates them. The lecture spells it out this way precisely because the bedside picture does not.` },
    { q: `The lecture's diagnostic hallmark is the owl-eye inclusion, with the memory hook "sight-o-megalo-virus". What is actually being described?`,
      o: [`A finding on the retina only`, `A hugely enlarged cell with a basophilic intranuclear inclusion, seen in biopsy material and urine`, `A culture appearance`, `A serological pattern`],
      a: 1,
      why: `A greatly enlarged infected cell carrying a <b>basophilic intranuclear inclusion</b> that looks like an eye, found in biopsy material and in urine. Serology, DNA detection and virus culture are the other routes. Treatment is supportive in the healthy, and <b>ganciclovir or foscarnet, with or without human immunoglobulin</b>, in the immunocompromised.` },
    { p: `Herpesviruses are described as deriving their envelope from the nuclear membrane, and as producing intranuclear inclusion bodies. Before you read on: say what both of those tell you about where in the cell the virus does its work.`,
      r: `In the <b>nucleus</b>. A large double-stranded DNA virus replicates there, which is why the inclusions are intranuclear, and why it can take its envelope from the nuclear membrane on the way out rather than from the cell surface. The two observations are the same fact seen from two angles, which is also the reason the family establishes latency so readily: its genome is already where the cell's own is kept.`,
      ext: `The slide gives the envelope source and the inclusion bodies as separate features. Reading both as consequences of nuclear replication is standard virology.` }],
    ex: { q: `Explain why CMV matters far more after a transplant than before one.`,
      pts: [`It is a herpesvirus and establishes latency in mononuclear cells`, `Cell-mediated immunity normally holds it down`, `Immunosuppression allows reactivation, or the organ itself carries it`, `Disease ranges from interstitial pneumonitis to severe systemic infection`, `Diagnosis by owl-eye intranuclear inclusions; treatment ganciclovir or foscarnet`] } },

  { id: 'd', t: 'One family, four stories', goal: 'Place the common cold, SARS, MERS and COVID-19 on a single family tree.', pages: [5, 6],
    steps: [
    { q: `Coronaviruses are enveloped, helical, positive-sense ssRNA, with hemagglutinin peplomers giving the crown appearance. Which role does the family play in the lectures you have already done?`,
      o: [`They are the commonest cause of the common cold`, `They are the second most common cause of the common cold, with a winter and spring peak`, `They cause only severe disease`, `They cause only animal disease`],
      a: 1,
      why: `Second after the rhinoviruses, with a <b>winter and spring peak</b>. Keep that in view: most of the time this family is a mild upper respiratory illness, and the three severe members are the exceptions that make it famous.` },
    { q: `SARS-CoV, MERS-CoV and SARS-CoV-2 all emerged from animal contact. Which pairing does the lecture give for MERS?`,
      o: [`Birds and small mammals such as cats`, `Bats and camels`, `Rodents`, `Parrots`],
      a: 1,
      why: `<b>Bats and camels</b> for MERS, after which it passes from person to person. SARS-CoV is traced to birds and small mammals including cats. The pattern is the same each time: an animal reservoir, a jump to a human, then human-to-human spread.` },
    { q: `In severe COVID-19 the lecture reports higher interleukin-6 and IL-10 with lower CD4+ and CD8+ T cells, correlated with severity, and calls cytokine release syndrome a vital factor in progression. What does that suggest about what makes severe disease severe?`,
      o: [`The virus multiplying unchecked is the only factor`, `Part of the damage comes from the host's own inflammatory response, not the virus alone`, `The low T cells are irrelevant`, `Severity is unrelated to cytokines`],
      a: 1,
      why: `The response itself contributes to the damage: a flood of cytokines alongside falling T cells. The complications listed follow from it, including respiratory failure, <b>ARDS</b>, sepsis and septic shock, thromboembolism, multiorgan failure. For proportion, the lecture gives roughly 80% recovering without hospital treatment, about 15% needing oxygen and 5% needing intensive care.` },
    { p: `Three kinds of test are listed: PCR, rapid antigen, and antibody. Before you read on: work out which question each one answers, and which you would use to decide whether a patient in front of you is infectious today.`,
      r: `<b>PCR</b> on a nose or throat swab detects the virus itself and is the most commonly used molecular test: it answers "is the virus here now". <b>Rapid antigen</b> tests detect viral proteins from the same kind of swab; they are cheaper and faster but generally less accurate, so they answer the same question with more error. <b>Antibody</b> tests answer a different question entirely: whether someone has been infected in the past, even without symptoms, so they are no use at all for today's decision.` },
    { q: `The vaccines are grouped as mRNA, viral vector and inactivated virus. What is the point of grouping them that way rather than listing brand names?`,
      o: [`Brand names are not examinable`, `The group tells you what is actually delivered, which is the part that determines how it works`, `They were developed in that order`, `The groups have identical dosing`],
      a: 1,
      why: `Each group delivers something different: <b>mRNA</b> (Pfizer, two doses 21 days apart; Moderna, two doses 28 days apart), <b>viral vector</b> (Johnson and Johnson single dose; AstraZeneca two doses 8 to 12 weeks apart; Sputnik V built on adenovirus DNA carrying a segment of the SARS-CoV-2 genome), and <b>inactivated virus</b> (Sinopharm, SinoVac, two doses 3 to 4 weeks apart). The group is the mechanism; the brand is just a name attached to it.` }],
    ex: { q: `Explain how one virus family contains both a cause of the common cold and the cause of a pandemic.`,
      pts: [`Enveloped, helical, positive-sense ssRNA, with the crown of peplomers`, `Ordinary coronaviruses are the second commonest cause of the common cold`, `SARS, MERS and SARS-CoV-2 each crossed from an animal reservoir`, `In severe COVID-19 the host's cytokine response contributes to the damage`, `PCR and antigen tests answer "infected now"; antibody tests answer "infected before"`] } }
  ]
}});

/* ----- Pathology L1 ----- */
Object.assign(LEARN, {
'pat-l1': {
  blurb: `Four rounds. Pathology is easier when you follow what the tissue is doing rather than memorising lists: an obstruction, an exudate, a timeline, a cavity. Each round takes one of those and follows it through.`,
  secs: [
  { id: 'a', t: 'Rhinosinusitis: one mechanism, three steps', goal: 'Get the whole condition, including when to give an antibiotic, from a single sequence.', pages: [1, 2],
    steps: [
    { q: `The sinuses are air-filled cavities that drain into the nasal cavity. The lecture's diagram is a three-step loop. What are the steps, in order?`,
      o: [`Infection → obstruction → stasis`, `Obstruction → stasis → infection`, `Stasis → infection → obstruction`, `Infection → stasis → obstruction`],
      a: 1, hint: `Start with what normally keeps a sinus healthy. What has to fail first?`,
      why: `<b>Obstruction → stasis → infection.</b> Drainage into the nasal cavity is blocked, typically by mucus; what cannot drain sits still; and what sits still gets infected. Everything else about the condition follows from that loop, including why a viral cold so often comes first: it is what produces the mucus that blocks the drainage.` },
    { q: `The causes given are viral upper respiratory infection, then viral with secondary bacterial infection: S. pneumoniae 40%, H. influenzae 35%, M. catarrhalis 5%. Where have those three appeared before?`,
      o: [`They are unique to sinusitis`, `They are the same three organisms that head the list for otitis media in the microbiology lecture`, `They are nosocomial organisms`, `They are atypical organisms`],
      a: 1,
      why: `The same three, in the same order. They colonise the nasopharynx, and the sinuses and middle ear are the two spaces that drain into it, so an obstruction in either place hands them the stasis they need. Pathology and microbiology are describing one event from two sides.` },
    { p: `The lecture says antibiotics are generally not indicated for sinusitis unless symptoms have persisted longer than 10 days, and that bacterial infection can be suspected when viral symptoms persist or worsen after 1 to 2 weeks. Work out why time is being used as the test.`,
      r: `Because the bedside findings do not separate the two. Tenderness, a feeling of fullness that can mimic toothache, and rarely earache are there either way; fever and <b>purulent nasal discharge</b> point towards bacteria but are not decisive. A viral sinusitis is <b>self-limiting</b>, so it should be improving by then. Failing to improve, or getting worse, is the discriminator, which is why the rule is written in days rather than in symptoms.`,
      ext: `The slide gives the 10-day rule and the worsening-after-1-to-2-weeks rule. Reading both as a substitute for an unavailable bedside discriminator is the standard explanation.` },
    { q: `Diagnosis is primarily clinical. What does the lecture say a CT scan shows?`,
      o: [`The causative organism`, `Air-fluid levels`, `Mucosal biopsy appearance`, `Nothing useful`],
      a: 1,
      why: `<b>Air-fluid levels</b>: the imaging shows the stasis, which is the middle step of the loop. It is confirmation of the mechanism, not identification of the organism, which is why diagnosis stays clinical and treatment is decided by time rather than by the scan.` }],
    ex: { q: `Explain the whole of rhinosinusitis, from why it happens to when you would reach for an antibiotic.`,
      pts: [`Obstruction of sinus drainage, then stasis, then infection`, `Usually starts as a viral upper respiratory infection`, `Secondary bacteria are S. pneumoniae, H. influenzae and M. catarrhalis`, `Viral sinusitis is self-limiting, so persistence beyond about 10 days suggests bacterial infection`, `Diagnosis is clinical; CT shows air-fluid levels`] } },

  { id: 'b', t: 'The pattern follows the route', goal: 'Predict the gross appearance of a pneumonia from how the organism arrived.', pages: [3, 5],
    steps: [
    { q: `The lecture defines pneumonia as consolidation of lung tissue by an intra-alveolar inflammatory exudate of infective origin. Which word in that definition rules out pulmonary oedema?`,
      o: [`Consolidation`, `Intra-alveolar`, `Of infective origin`, `Exudate`],
      a: 2, hint: `Oedema fluid is also intra-alveolar and can also make the lung solid. What does it lack?`,
      why: `<b>Of infective origin.</b> Oedema fills alveoli too, and the lung can look solid, but there is no organism behind it; and as the next lecture's flashcard shows, the fluid is pale and pink with no leukocytes. Exudate implies inflammatory cells and protein. The definition is doing real work: it separates two things that look alike at the naked eye.` },
    { q: `Bronchopneumonia shows patchy consolidation, multilobar and bilateral, worst at the bases, with suppurative inflammation of bronchi and the alveoli around them. What does that distribution tell you about how the organism arrived?`,
      o: [`Through the blood, seeding randomly`, `Down the airways, so the disease centres on bronchi and spreads outwards`, `Through the pleura`, `Through the lymphatics`],
      a: 1,
      why: `Down the airways. The inflammation sits in the <b>bronchi and bronchioles and the alveoli immediately around them</b>, which is exactly why it is patchy rather than uniform, and why it is basal and bilateral: gravity and the branching pattern take material to both lower lobes. It occurs at the <b>extremes of life</b>, and in children typically complicates measles, whooping cough and gastroenteritis.`,
      ext: `The slide gives the distribution and the microscopic picture. Reading the patchiness off the airway route is the standard explanation.` },
    { q: `Lobar pneumonia is defined as fibrinous inflammation affecting an entire lobe, and the lecture gives four pathological stages. Which order is right?`,
      o: [`Congestion, grey hepatization, red hepatization, resolution`, `Congestion, red hepatization, grey hepatization, resolution`, `Red hepatization, congestion, grey hepatization, resolution`, `Congestion, resolution, red hepatization, grey hepatization`],
      a: 1, hint: `Think about what fills the alveoli first: blood, or the cells that come to clean up?`,
      why: `<b>Congestion, red hepatization, grey hepatization, resolution.</b> Red comes first because congested vessels leak red cells into the alveoli along with fibrin; grey follows as the red cells break down and neutrophils and fibrin dominate; then resolution. The microscopic constant throughout is <b>alveoli filled with fibrin and neutrophils</b>, and the word hepatization is just the lung having the consistency of liver.`,
      ext: `The slide lists the four stages. Why red precedes grey is standard pathology, not stated on the slide.` },
    { q: `Viral pneumonia in early childhood: RSV, adenovirus, influenza A and B, herpes. Gross shows haemorrhagic consolidation of both lungs. Which microscopic feature separates it from bacterial pneumonia?`,
      o: [`Alveoli packed with neutrophils and fibrin`, `Interstitial inflammation with diffuse alveolar damage, and necrotizing bronchitis and bronchiolitis`, `Caseous necrosis`, `Non-caseating granulomas`],
      a: 1,
      why: `The inflammation is <b>interstitial</b> rather than filling the alveoli, with diffuse alveolar damage, and the bronchi and bronchioles are necrotic. That is the same typical-versus-atypical split you met in microbiology, seen under the microscope instead of on a film. The lecture adds the dangerous turn: <b>secondary infection with pyogenic bacteria</b> converts it into severe suppurative bronchopneumonia.` },
    { q: `The complications of bronchopneumonia are lung abscess, spread to pleura or pericardium, healing by fibrosis, and blood spread. Which organ-level consequence does spread to the pleura produce?`,
      o: [`Empyema`, `Chylothorax`, `Pneumothorax`, `Haemothorax`],
      a: 0,
      why: `<b>Empyema</b>, pus in the pleural space; spread to the pericardium gives suppurative pericarditis; blood spread gives pyaemic abscesses in other organs; and healing by fibrosis leaves lung fibrosis behind. Each complication is just the same suppuration arriving somewhere new.` }],
    ex: { q: `Explain how you would tell lobar pneumonia, bronchopneumonia and viral pneumonia apart on the lung and down the microscope.`,
      pts: [`Pneumonia is consolidation by an intra-alveolar exudate of infective origin`, `Lobar: a whole lobe, fibrinous, with congestion, red hepatization, grey hepatization, resolution`, `Lobar microscopy: alveoli filled with fibrin and neutrophils`, `Bronchopneumonia: patchy, bilateral and basal, centred on bronchi, at the extremes of life`, `Viral: haemorrhagic, interstitial inflammation with diffuse alveolar damage and necrotizing bronchiolitis`] } },

  { id: 'c', t: 'Diffuse alveolar damage: a timeline, not a picture', goal: 'Put the three phases on a clock and read the consequences off each one.', pages: [6],
    steps: [
    { q: `Histological sections from a patient with ARDS are most likely to show which of the following? This is one of the lecture's own flashcard questions.`,
      o: [`Angioinvasive infiltrates of pleomorphic lymphoid cells`, `Needle-like crystals from eosinophil membranes`, `Infiltrating malignant cells with intercellular bridges`, `Irregular membranes of oedema, fibrin and dead cells lining the alveoli`],
      a: 3, hint: `The name of the structure is in the description. What is a hyaline membrane made of?`,
      why: `<b>Hyaline membranes</b>: irregular membranes of oedema fluid, fibrin and dead cells, lining alveoli where the epithelium has been stripped away. Diffuse alveolar damage is defined by injury to alveolar lining and endothelial cells, pulmonary oedema, hyaline membrane formation, and later proliferative change in alveolar and bronchiolar lining cells and the interstitium.` },
    { q: `In the exudative phase, days 1 to 7, protein-rich oedema interacts with alveolar surfactant. What is the immediate consequence for the patient?`,
      o: [`Increased pulmonary compliance`, `Decreased pulmonary compliance, so the lung is stiff and hard to inflate`, `Bronchospasm`, `Increased surfactant production`],
      a: 1,
      why: `<b>Compliance falls</b>: surfactant is what lets alveoli open at low pressure, and protein-rich oedema interferes with it, so the lung becomes stiff. The sequence in that first week is neutrophil-mediated inflammation damaging the alveolar-capillary barrier, permeability rising, intra-alveolar haemorrhage and oedema, surfactant inactivated, and hyaline membranes forming where the epithelium is denuded.` },
    { p: `The proliferative phase, weeks 1 to 3, is described as restoration of type II pneumocytes which then differentiate into type I, proliferation of myofibroblasts, and drainage of alveolar oedema by the restored type II cells. Before you read on: say which of those is repair and which is the beginning of a problem.`,
      r: `Restoring type II cells, their differentiation into type I, and the drainage of oedema are <b>repair</b>: the lining is rebuilt and the alveoli are emptied. <b>Myofibroblast proliferation</b> is the one that carries a cost, because myofibroblasts lay down collagen. If the process stops here the lung recovers; if it continues, those same cells produce the fibrotic phase.`,
      ext: `The slide lists the four events of the proliferative phase side by side. Separating repair from the start of fibrosis is the standard reading.` },
    { q: `After three weeks: collagenous fibrosis in alveolar spaces and interstitium, with refractory rigidity of alveoli due to architectural remodelling. What does the word refractory tell you?`,
      o: [`It responds well to steroids`, `It will not reverse: the architecture itself has changed`, `It affects only one lobe`, `It is reversible within days`],
      a: 1,
      why: `It will not come back. In the first week the stiffness came from inactivated surfactant and fluid, both of which can be reversed; after three weeks it comes from <b>collagen and a remodelled architecture</b>, which cannot. The same lung, stiff for two completely different reasons, and the difference decides whether the patient recovers.`,
      ext: `The slide uses the phrase "refractory rigidity due to architectural remodeling". Contrasting that with the reversible stiffness of the early phase is the standard explanation.` }],
    ex: { q: `Explain why ARDS is described as three phases rather than as one picture.`,
      pts: [`Exudative, days 1 to 7: barrier injury, oedema, haemorrhage, hyaline membranes`, `Protein-rich oedema inactivates surfactant, so compliance falls`, `Proliferative, weeks 1 to 3: type II pneumocytes restored and differentiating, oedema drained, myofibroblasts proliferating`, `Fibrotic, after 3 weeks: collagen in alveolar spaces and interstitium`, `Early stiffness is reversible; late stiffness is architectural and is not`] } },

  { id: 'd', t: 'Lung abscess: why the right lower lobe', goal: 'Work out the commonest cause from where the lesion sits.', pages: [7],
    steps: [
    { q: `A lung abscess is a localised collection of pus and necrotic lung. The lecture says the commonest cause tends to involve the right lower lobe. What does that preference point to?`,
      o: [`Blood-borne spread`, `Aspiration, because the right main bronchus is the more direct route down`, `Lymphatic spread`, `Direct spread from the pleura`],
      a: 1, hint: `If something is inhaled by accident while lying down, which way does gravity and the shape of the airway take it?`,
      why: `<b>Aspiration</b>, the commonest cause. Material going down takes the more vertical, wider right main bronchus, and from there reaches the right lower lobe. The infecting organisms fit the route exactly: <b>mixed oral flora</b>, often both anaerobic and aerobic, because that is what was aspirated.`,
      ext: `The slide states that aspiration tends to involve the right lower lobe and carries mixed oral flora. The anatomical reason for the right side is standard anatomy.` },
    { q: `Besides aspiration, the lecture gives two more causes: following pneumonia, and airway obstruction. What does airway obstruction have in common with the rhinosinusitis loop from the first round?`,
      o: [`Nothing: they are unrelated`, `Obstruction leads to stasis, and stasis leads to infection`, `Both are caused by the same organism`, `Both are treated with antibiotics for 10 days`],
      a: 1,
      why: `The same loop, in a different space. A blocked bronchus leaves secretions that cannot clear, and what cannot clear becomes infected. You will meet it a third time in bronchiectasis, where the lecture draws the identical <b>obstruction → stasis → infection</b> arrow.` },
    { q: `Complications of lung abscess are empyema, pulmonary haemorrhage and secondary amyloidosis. Which of those is the odd one out in terms of timing?`,
      o: [`Empyema, which needs weeks`, `Pulmonary haemorrhage, which is immediate`, `Secondary amyloidosis, which needs long-standing chronic suppuration`, `All three occur at the same time`],
      a: 2,
      why: `<b>Secondary amyloidosis</b> is the late one: it follows prolonged chronic inflammation, not a single acute event. That is why it keeps appearing beside chronic suppurative conditions, and why it turns up again as a complication of bronchiectasis in the third lecture. Empyema is spread to the pleura, and haemorrhage is the abscess eroding a vessel.`,
      ext: `The slide lists the three complications without comment. That amyloidosis requires long-standing inflammation is standard pathology.` }],
    ex: { q: `Explain where a lung abscess usually sits, why it sits there, and what it can lead to.`,
      pts: [`It is a localised collection of pus and necrotic lung parenchyma`, `Aspiration is the commonest cause and tends to involve the right lower lobe`, `The organisms are mixed oral flora, aerobic and anaerobic`, `Other causes are pneumonia and airway obstruction, through stasis`, `Complications: empyema, pulmonary haemorrhage, secondary amyloidosis`] } }
  ]
}});

/* ----- Pathology L2 ----- */
Object.assign(LEARN, {
'pat-l2': {
  blurb: `Five rounds. Two granulomas that look alike and behave differently, and a chapter on fluid where every cause is the same equation rearranged.`,
  secs: [
  { id: 'a', t: 'Why the macrophage cannot finish the job', goal: 'Trace the primary complex from one property of the organism.', pages: [1, 3],
    steps: [
    { q: `M. tuberculosis has a waxy coat of lipids and a protein part. The lecture assigns a different role to each. Which pairing is right?`,
      o: [`Lipid coat gives immunologic activity; protein gives resistance`, `Lipid coat gives resistance to destruction by macrophages; protein is responsible for the immunologic activity`, `Both are purely structural`, `The protein causes resistance to drying`],
      a: 1, hint: `Which part would a macrophage's enzymes have to get through first?`,
      why: `The <b>waxy lipid coat</b> is why macrophages ingest the organism but cannot kill it, and the <b>protein part</b> is what the immune system responds to. Everything in this lecture follows from the first half of that: a macrophage that has swallowed something it cannot destroy. The organism is aerobic, non-motile, resists drying outside the body, and is killed by sunlight; the human type is caught by inhalation, the bovine type through infected milk.` },
    { p: `A macrophage ingests the organism and cannot kill it. Before you read on: work out what the macrophage then becomes, and why the draining lymph nodes are involved so early in a first infection.`,
      r: `The macrophage transforms into an <b>epithelioid cell</b>, and those cells aggregate into a <b>granuloma</b>. Organism-laden macrophages are then carried along the lymphatics, giving <b>lymphangitis</b>, to the regional nodes, giving <b>lymphadenitis</b>, and the lecture's reason is explicit: <b>immunity has not yet developed</b>. In a first infection there is nothing to contain them, so they travel.` },
    { q: `The primary complex has three parts. Which set is right?`,
      o: [`Granuloma, caseation, cavitation`, `Primary focus (the tubercle), lymphangitis, lymphadenitis`, `Ghon focus, pleural effusion, fibrosis`, `Epithelioid cells, Langhans cells, lymphocytes`],
      a: 1,
      why: `<b>Primary focus, lymphangitis, lymphadenitis</b>: the lesion, the road it travelled, and where it arrived. In primary pulmonary tuberculosis those have names: the <b>Ghon focus</b>, about 1 cm across, the tuberculous lymphangitis of the draining lymphatics, and tuberculous lymphadenitis of the <b>hilar</b> nodes, which become large, matted and caseating.` }],
    ex: { q: `Explain how one property of the organism produces the whole primary complex.`,
      pts: [`The waxy lipid coat resists destruction by macrophages`, `The protein part is responsible for the immunologic activity`, `Macrophages become epithelioid cells and form a granuloma`, `Organism-laden macrophages travel by lymphatics because immunity has not yet developed`, `Primary complex: primary focus, lymphangitis, lymphadenitis`] } },

  { id: 'b', t: 'Caseation is the immune system, not the organism', goal: 'See why the lesion only becomes necrotic after three weeks.', pages: [3],
    steps: [
    { q: `The lecture labels the early lesion "primary" and marks caseation as appearing after about three weeks. What has changed in those three weeks?`,
      o: [`The organism has mutated`, `Cell-mediated immunity has developed, so T cells now act on the infected macrophages`, `The macrophages have finally killed the organism`, `The lesion has been reinfected`],
      a: 1, hint: `The first round said the lymph nodes were involved because immunity had not developed yet. What happens when it does?`,
      why: `Immunity arrives. Antigen-presenting cells introduce the organism to <b>Th cells</b>, which secrete cytokines that make macrophages proliferate and improve their ability to ingest and kill. The Th cells also activate <b>cytotoxic T cells</b>, which kill the organism-laden macrophages at the centre of the granuloma, and the lecture names that as the cause of <b>caseation</b>. The centre of a tubercle dies because the host killed it.` },
    { q: `That makes caseation an example of which hypersensitivity reaction?`,
      o: [`Type I, immediate`, `Type II, cytotoxic antibody`, `Type III, immune complex`, `Type IV, delayed`],
      a: 3,
      why: `<b>Type IV, delayed type hypersensitivity</b>, which is also why it takes weeks rather than minutes: a cell-mediated response has to be generated. Keep this in mind for the next round, because sarcoidosis is also a type IV reaction and yet its granulomas do <b>not</b> caseate.` },
    { q: `Under the microscope, which cell is described as large, with many nuclei arranged in a horseshoe?`,
      o: [`The epithelioid cell`, `The Langhans giant cell`, `The lymphocyte`, `The fibroblast`],
      a: 1,
      why: `The <b>Langhans giant cell</b>. The whole tubercle is: central <b>caseous necrosis</b>, structureless eosinophilic material containing nuclear debris; <b>epithelioid cells</b>, rounded or oval with pale pink cytoplasm and ill-defined borders; a few Langhans giant cells with the horseshoe arrangement of nuclei; and around them lymphocytes and some fibroblasts. The whole thing is rounded or oval.` }],
    ex: { q: `Explain why the centre of a tubercle is dead, and why it takes three weeks to get that way.`,
      pts: [`Macrophages ingest but cannot kill the organism`, `After about three weeks cell-mediated immunity develops`, `Th cells secrete cytokines that proliferate and activate macrophages`, `Cytotoxic T cells kill the organism-laden macrophages at the centre, producing caseation`, `This is type IV delayed hypersensitivity, which is why it is slow`] } },

  { id: 'c', t: 'Primary, secondary, and where it goes', goal: 'Separate two patterns of disease and predict the complications of each.', pages: [2, 4],
    steps: [
    { q: `Primary pulmonary TB is childhood TB; secondary is adulthood TB in someone previously infected. The lecture says most secondary disease is endogenous reinfection. What does that mean has happened?`,
      o: [`A new organism was inhaled from another person`, `An old primary lesion has reactivated because the patient's resistance has fallen`, `The vaccine has failed`, `The organism was swallowed in milk`],
      a: 1,
      why: `An <b>old lesion reactivating</b> when resistance drops: malnutrition, old age, immunosuppression. Exogenous reinfection happens but is the minority. This is the same theme as thrush and Vincent angina in microbiology: the organism was already there, and what changed was the host. It is also why the lecture says incidence rose again with AIDS and with multidrug-resistant strains.` },
    { p: `Cavitary, chronic fibrocaseous TB is introduced with three things written together: resistance low, hypersensitivity high, large dose of bacteria. Before you read on: work out how a cavity actually forms.`,
      r: `Caseation <b>opens into a bronchiole</b>. Once the necrotic centre connects to an airway its contents are coughed out, leaving a space; adjacent cavities then <b>fuse</b> into one large cavity. The three conditions explain why the lesion is so destructive: strong hypersensitivity means vigorous caseation, low resistance means poor containment, and a large bacterial dose drives both.` },
    { q: `Spread is listed as local, lymphatic, blood, and through natural passages. Which route produces miliary tuberculosis?`,
      o: [`Local, tracking through connective tissue`, `Lymphatic, giving lymphangitis and lymphadenitis`, `Blood, when a focus opens into a vein`, `Natural passages, from ureter to bladder`],
      a: 2,
      why: `<b>Blood.</b> A tuberculous focus opens into a vein and the organism is disseminated: miliary TB. Compare the other three: local spread tracks through connective tissue, giving a cold abscess that forms a sinus to the skin, or reaching the pelvicalyceal system in the kidney, the bronchus or pleura in the lung, the meninges in the brain. Lymphatic spread gives lymphangitis and lymphadenitis. Natural passages carry it from ureter to bladder and on through the genitourinary system.` },
    { q: `Besides spread, the general complications are fibrosis, calcification and amyloidosis. Which complication would explain infertility after tuberculous salpingitis?`,
      o: [`Calcification`, `Amyloidosis`, `Fibrosis obliterating the tube`, `Blood spread`],
      a: 2,
      why: `<b>Fibrosis</b>: the lecture's own examples are the fallopian tube obliterated by fibrosis causing infertility, and adhesions between intestinal loops in the peritoneum causing intestinal obstruction. Amyloidosis appears here for the same reason it appeared after lung abscess: long-standing chronic inflammation.` }],
    ex: { q: `Explain the difference between primary and secondary tuberculosis, and how a cavity forms.`,
      pts: [`Primary is childhood TB, a first infection, giving the Ghon focus with hilar lymphadenitis`, `Secondary is adulthood TB, usually endogenous reactivation when resistance falls`, `Cavitation: caseation opens into a bronchiole, contents are expelled, cavities fuse`, `Spread is local, lymphatic, blood (miliary) and through natural passages`, `Later complications: fibrosis, calcification, amyloidosis`] } },

  { id: 'd', t: 'The granuloma that is not tuberculosis', goal: 'Tell sarcoidosis from TB on the slide and in the laboratory.', pages: [5],
    steps: [
    { q: `Sarcoidosis granulomas are described as naked. What does naked mean here?`,
      o: [`They have no epithelioid cells`, `They lack a peripheral rim of lymphocytes, or have very few`, `They contain no giant cells`, `They are not surrounded by fibroblasts`],
      a: 1,
      why: `<b>Devoid of the peripheral rim of lymphocytes</b>, or with very few. The granuloma is otherwise complete: small, well-circumscribed, epithelioid, with Langhans and foreign body giant cells, surrounded peripherally by fibroblasts. The decisive difference from TB is the other one: these granulomas are <b>non-caseating</b>.` },
    { p: `Sarcoidosis is also a type IV cell-mediated reaction, like TB, yet its granulomas do not caseate. Before you read on: say what that tells you about what caseation actually requires.`,
      r: `That a type IV reaction alone is not enough. In TB the cytotoxic T cells are killing macrophages <b>laden with an organism they could not destroy</b>, and it is that destruction of heavily infected cells at the centre that produces caseous necrosis. Sarcoidosis has disordered immune regulation in a genetically predisposed person and <b>no known organism</b>, so the same type of response has nothing to destroy at the centre and the granuloma stays intact.`,
      ext: `The slides state that sarcoid granulomas are non-caseating and that the reaction is type IV, and separately that TB caseation is due to delayed hypersensitivity. Explaining the difference by the presence or absence of an organism is the standard reading.` },
    { q: `The giant cells in sarcoidosis may contain two named inclusions. Which pairing is right?`,
      o: [`Asteroid bodies, eosinophilic and star-shaped; Schaumann bodies, concentric laminations of calcium and iron salts with proteins`, `Asteroid bodies, concentric laminations; Schaumann bodies, star-shaped`, `Both are star-shaped`, `Both are concentric laminations`],
      a: 0,
      why: `<b>Asteroid</b> for the star, <b>Schaumann</b> for the concentric laminations of calcium and iron salts complexed with proteins. Neither is required for the diagnosis, but both are characteristic. In late disease the granuloma is enclosed by, or replaced by, hyalinised fibrous tissue.` },
    { q: `The laboratory findings given are hypercalcaemia, hypercalciuria and raised angiotensin converting enzyme, with lymph node or lung biopsy showing non-caseating granulomas. Which of those is the diagnosis, and which are supporting?`,
      o: [`The raised ACE is the diagnosis`, `The hypercalcaemia is the diagnosis`, `The biopsy is the diagnosis; the blood findings support it`, `All four are equally diagnostic`],
      a: 2,
      why: `The <b>biopsy</b> shows the lesion; the blood findings are consequences of it. The disease is multisystem, of unknown cause, affecting adults between 20 and 40 with no sex predilection and rarely below 10, and it is manifest in the thoracic organs in 90% of cases. The course is unpredictable: <b>65 to 70%</b> recover with minimal or no residual signs, <b>20%</b> are left with permanent lung dysfunction or visual impairment, and <b>10 to 15%</b> develop cor pulmonale.` }],
    ex: { q: `You have two granulomas on two slides, one tuberculous and one sarcoid. Explain how you would tell them apart, and what else you would ask for.`,
      pts: [`TB granulomas caseate; sarcoid granulomas do not`, `Sarcoid granulomas are naked: little or no peripheral lymphocyte rim`, `Sarcoid giant cells may contain asteroid or Schaumann bodies`, `Sarcoidosis is multisystem, of unknown cause, thoracic in 90%, aged 20 to 40`, `Supporting laboratory findings: hypercalcaemia, hypercalciuria, raised ACE`] } },

  { id: 'e', t: 'Oedema: one equation, five ways to break it', goal: 'Derive every cause of pulmonary oedema instead of memorising the list.', pages: [6, 7],
    steps: [
    { q: `Oedema is accumulation of fluid in interstitial tissue, serous cavities or lung alveoli. The lecture gives five causes. Which pairing of mechanism and example is right?`,
      o: [`Decreased osmotic pressure in blood: heart failure`, `Decreased osmotic pressure in blood (low albumin): liver disease, glomerulonephritis, malnutrition`, `Increased hydrostatic pressure: elephantiasis`, `Lymphatic obstruction: acute inflammation`],
      a: 1, hint: `Which three conditions would all leave the blood short of albumin, whether by failing to make it or by losing it?`,
      why: `The five are: <b>decreased osmotic pressure in blood</b> from low albumin, in liver disease, glomerulonephritis and malnutrition; <b>increased osmotic pressure in interstitial tissue</b>; <b>increased hydrostatic pressure</b>, as in congestive venous congestion from heart failure; <b>lymphatic obstruction</b>, as in elephantiasis; and <b>increased capillary permeability</b>, as in acute inflammation. Four forces plus the drain: every cause is one of them going wrong.` },
    { q: `Applying that to the lung: which group do nephrotic syndrome and liver disease fall into?`,
      o: [`Increased hydrostatic pressure`, `Decreased oncotic pressure`, `Increased capillary permeability`, `Lymphatic obstruction`],
      a: 1,
      why: `<b>Decreased oncotic pressure</b>, because both leave the blood short of albumin. The other two groups the lecture gives for the lung are increased hydrostatic pressure, in <b>left-sided heart failure, mitral stenosis, high altitude pulmonary oedema and fluid overload</b>, and increased capillary permeability, from <b>infections, drugs such as bleomycin and heroin, shock and radiation</b>.` },
    { q: `Sections of lung show alveoli filled with pale, non-granular pink fluid, with neither leukocytes nor erythrocytes present. What is the most likely cause? This is one of the lecture's own flashcard questions.`,
      o: [`Bacterial pneumonia`, `Congestive heart failure`, `Lymphatic obstruction by tumour`, `Viral pneumonia`],
      a: 1, hint: `No cells at all. Is this an exudate or a transudate?`,
      why: `<b>Congestive heart failure.</b> Fluid with no cells is a transudate, which is what raised hydrostatic pressure produces, and heart failure is by far the commonest cause of that in the lung. Had there been neutrophils and fibrin, you would have been back in the pneumonia round. Lymphatic obstruction by tumour can cause oedema but is far less common.`,
      ext: `This is the lecture's own flashcard. The transudate-versus-exudate reasoning behind it is standard pathology.` },
    { q: `Grossly the lungs are wet and heavy, usually worse in the lower lobes. Microscopically there is intra-alveolar fluid, engorged capillaries, and haemosiderin-laden macrophages. What are those last cells called, and why are they there?`,
      o: [`Epithelioid cells, from granuloma formation`, `Heart failure cells: macrophages that have ingested red cells leaked into the alveoli, leaving iron behind`, `Langhans cells, from hypersensitivity`, `Type II pneumocytes, from repair`],
      a: 1,
      why: `<b>Heart failure cells.</b> Chronically raised pressure leaks red cells as well as fluid; macrophages clear them and are left holding the iron as haemosiderin. The name records the cause. Worse in the lower lobes is gravity, the same reason bronchopneumonia is basal.`,
      ext: `The slide names the haemosiderin-laden macrophages as heart failure cells. Where the haemosiderin comes from is standard pathology.` },
    { q: `A 42-year-old woman with mitral stenosis, one week after an abdominal hysterectomy and still in bed, develops sudden breathlessness with haemoptysis. She is afebrile, in moderate respiratory distress, with calf tenderness. What is the diagnosis? This is one of the lecture's own flashcard questions.`,
      o: [`Atelectasis`, `Bacterial pneumonia`, `Pulmonary embolus`, `Pulmonary hypertension`],
      a: 2, hint: `Three findings point one way: bed rest after surgery, calf tenderness, and a sudden onset. What travels?`,
      why: `<b>Pulmonary embolus.</b> Immobility after surgery and calf tenderness point to a deep vein thrombosis; sudden breathlessness with haemoptysis in an afebrile patient is the embolus arriving. The mitral stenosis is a distractor pulling you towards pulmonary oedema, and the absence of fever argues against pneumonia.`,
      ext: `This is the lecture's own flashcard. The reasoning that identifies the answer is standard clinical pathology.` }],
    ex: { q: `Explain how one equation accounts for pulmonary oedema in heart failure, in nephrotic syndrome and in sepsis.`,
      pts: [`Oedema is an imbalance of Starling forces or endothelial injury`, `Raised hydrostatic pressure: left heart failure, mitral stenosis, fluid overload, high altitude`, `Reduced oncotic pressure: nephrotic syndrome, liver disease`, `Increased permeability: infection, drugs, shock, radiation`, `Gross: wet heavy lungs, worse at the bases; micro: intra-alveolar fluid, engorged capillaries, heart failure cells`] } }
  ]
}});

/* ----- Pathology L3 ----- */
Object.assign(LEARN, {
'pat-l3': {
  blurb: `Four rounds. Two families of disease, told apart by one question: is air struggling to get out, or is the lung struggling to expand? Everything else in the lecture hangs off that.`,
  secs: [
  { id: 'a', t: 'Out, or in?', goal: 'Sort every disease in the lecture with a single question.', pages: [1],
    steps: [
    { q: `Obstructive disease is defined as increased resistance to airflow from obstruction of the airways; restrictive as decreased lung volume and capacity. Which list is obstructive?`,
      o: [`ARDS, pneumoconiosis, pulmonary fibrosis`, `Asthma, chronic bronchitis, emphysema, bronchiectasis`, `Obesity, kyphoscoliosis, polio`, `Sarcoidosis, tuberculosis`],
      a: 1,
      why: `<b>Asthma, chronic bronchitis, emphysema, bronchiectasis</b>: the chronic obstructive airway diseases. The restrictive side has two halves: <b>chest wall disorders</b> such as obesity, kyphoscoliosis and polio, where the lung is fine but cannot be expanded, and <b>interstitial or infiltrative diseases</b> such as ARDS, pneumoconiosis and pulmonary fibrosis, where the lung itself has stiffened.` },
    { p: `Notice that the restrictive side splits into chest wall problems and lung tissue problems. Before you read on: say why both end up in the same category even though the lung is normal in one of them.`,
      r: `Because the category is defined by the <b>result</b>, not the cause: reduced volume and capacity. A stiff lung cannot expand because of what it is made of; a normal lung inside a rigid or overloaded chest cannot expand because nothing will move the wall. Both give a small lung, and that is what restrictive means.`,
      ext: `The slide lists the two groups under one heading. Spelling out why they belong together is the standard explanation.` },
    { q: `Chronic bronchitis is defined as a persistent cough with copious sputum for at least 3 months in 2 consecutive years, and is 90% associated with smoking. What kind of definition is that?`,
      o: [`Histological`, `Radiological`, `Clinical, made from the history alone`, `Microbiological`],
      a: 2,
      why: `<b>Clinical.</b> No biopsy, no film: the diagnosis is made on duration. Compare it with emphysema in the next round, which is defined structurally by what has happened to the alveoli. Two diseases that overlap in the same patient are defined in two completely different languages, which is worth remembering when a question seems to describe both. Findings are cough, sputum, dyspnoea, frequent infections, hypoxia, cyanosis and weight gain; complications are recurrent infection, secondary pulmonary hypertension leading to <b>cor pulmonale</b>, and lung cancer.` }],
    ex: { q: `Explain the difference between obstructive and restrictive lung disease, with examples of each.`,
      pts: [`Obstructive: increased resistance to airflow from airway obstruction`, `Obstructive examples: asthma, chronic bronchitis, emphysema, bronchiectasis`, `Restrictive: decreased lung volume and capacity`, `Restrictive from the chest wall: obesity, kyphoscoliosis, polio`, `Restrictive from the lung: ARDS, pneumoconiosis, pulmonary fibrosis`] } },

  { id: 'b', t: 'Emphysema: a balance, not an infection', goal: 'Get both causes, and the three anatomical types, from one equation.', pages: [2, 3],
    steps: [
    { q: `Emphysema is destruction of alveolar septa with enlarged air spaces and loss of elastic recoil, caused by an imbalance between protease and antiprotease activity. Which deficiency is the inherited route?`,
      o: [`α1-antitrypsin deficiency`, `Surfactant deficiency`, `Dynein deficiency`, `Immunoglobulin deficiency`],
      a: 0,
      why: `<b>Hereditary α1-antitrypsin deficiency</b>: with no antitrypsin there is nothing to neutralise the elastase released by neutrophils during inflammation, so elastase activity is unopposed and tissue is destroyed. One side of a balance missing from birth.` },
    { p: `Smoking reaches the same end by two separate arrows on the lecture's diagram. Before you read on: work out both of them.`,
      r: `<b>One: inflammation.</b> Particles and chemicals in smoke provoke inflammation, activating neutrophils, which release elastase, so elastase activity rises. <b>Two: oxidants.</b> Reactive oxygen species in smoke inhibit the action of antitrypsin, so antielastase activity falls. One raises the attacker, the other disables the defender, and both arrows end at the same place: tissue destruction.` },
    { q: `Which association between acinar anatomy and type of emphysema is correct? This is one of the lecture's own flashcard questions.`,
      o: [`Destruction of the distal acinus is centrilobular emphysema`, `Destruction of the entire acinus is paraseptal emphysema`, `Destruction of the proximal acinus is centrilobular emphysema`, `Destruction of the proximal acinus is paraseptal emphysema`],
      a: 2, hint: `Centrilobular means the centre of the lobule. Which end of the acinus is that, proximal or distal?`,
      why: `<b>Proximal acinus = centrilobular</b>, which is the smoking-related type. Destruction of the <b>entire</b> acinus is panlobular, the pattern of α1-antitrypsin deficiency, and destruction of the <b>distal</b> acinus is paraseptal. The underlying definition is the same throughout: permanent enlargement of the air spaces distal to the terminal bronchioles, with destruction of their walls.` },
    { q: `The microscopic description includes remnants of ruptured septa hanging within the air spaces. What are they called?`,
      o: [`Hyaline membranes`, `Alveolar spurs`, `Asteroid bodies`, `Heart failure cells`],
      a: 1,
      why: `<b>Alveolar spurs.</b> The full picture: overdistended alveoli of variable size and shape with thin walls, communicating with each other because the inter-alveolar septa have ruptured, leaving spurs behind; large confluent air spaces, the <b>emphysematous bullae</b>; alveolar capillaries compressed, and some arterioles hypertrophied and thickened. Grossly the lung is <b>pale and voluminous</b>, with the lesions typically in the upper lobe.` }],
    ex: { q: `Explain why a smoker and a patient with an inherited enzyme deficiency end up with the same destroyed lung.`,
      pts: [`Emphysema is an imbalance between protease (elastase) and antiprotease (antielastase)`, `α1-antitrypsin deficiency leaves elastase unopposed`, `Smoking causes inflammation, so neutrophils release more elastase`, `Smoke oxidants inhibit antitrypsin, so antielastase activity falls`, `Centrilobular is proximal acinus (smoking); panlobular is the entire acinus; paraseptal is distal`] } },

  { id: 'c', t: 'Reversible, or permanent?', goal: 'Separate a spasm that passes from a dilatation that never does.', pages: [4, 5],
    steps: [
    { q: `Asthma is increased irritability of the tracheobronchial tree to various stimuli, giving paroxysmal contraction of the airways, with expiratory dyspnoea, wheeze and cough. Which pairing describes extrinsic asthma?`,
      o: [`Non-immune, adults, no family history, normal IgE`, `IgE-mediated on exposure to an external antigen, first two decades, positive family history, raised IgE and eosinophils`, `IgE-mediated, adults only, normal IgE`, `Caused by respiratory infection or drugs`],
      a: 1,
      why: `<b>Extrinsic</b> is the immune one: IgE-mediated hypersensitivity on exposure to an external antigen, starting in the first two decades, with a positive family history and raised serum IgE and eosinophils. <b>Intrinsic</b> is non-immune, triggered by things like respiratory infection or drugs, beginning in adults, with no family history and normal IgE.` },
    { q: `Mast cell degranulation is triggered by antigen cross-linking IgE bound to its receptors. The mediators released cause three things. Which set?`,
      o: [`Vasodilatation, bronchospasm, increased mucus secretion`, `Vasoconstriction, bronchodilatation, decreased mucus`, `Fibrosis, calcification, amyloidosis`, `Caseation, cavitation, fibrosis`],
      a: 0,
      why: `<b>Marked vasodilatation of blood vessels, bronchospasm, and increased mucus secretion.</b> Together they narrow the airway three ways at once: the wall swells, the muscle tightens, and the lumen fills. That is why the obstruction is expiratory and why it can be severe without anything being permanently destroyed.` },
    { q: `A 19-year-old woman develops urticaria after taking aspirin for a headache. She has chronic rhinitis, and examination shows nasal polyps. She is at increased risk of which pulmonary disease after taking aspirin? This is one of the lecture's own flashcard questions.`,
      o: [`Asthma`, `Chronic bronchitis`, `Emphysema`, `Interstitial fibrosis`],
      a: 0,
      why: `<b>Asthma.</b> Chronic rhinitis, nasal polyps and aspirin sensitivity form a recognised triad with asthma, and the reaction here is a drug acting as a trigger in a hypersensitive airway. Notice it fits the lecture's own categories: a drug trigger in someone with atopic features.`,
      ext: `This is the lecture's own flashcard. The triad it tests is standard clinical pathology rather than something stated elsewhere on the slides.` },
    { q: `An abnormality stopping the ATPase-containing dynein arms of cilia from working is most likely to produce which disease? This is one of the lecture's own flashcard questions.`,
      o: [`Asthma`, `Bronchiectasis`, `Emphysema`, `Cirrhosis`],
      a: 1, hint: `If cilia cannot beat, what cannot be cleared, and what does the lecture say follows from that?`,
      why: `<b>Bronchiectasis</b>, through <b>Kartagener syndrome</b>, which is primary ciliary dyskinesia. Bronchiectasis is an abnormal <b>permanent</b> airway dilatation caused by chronic necrotizing inflammation, and the lecture's arrow is the same loop you have met twice already: <b>obstruction → stasis → infection</b>. Causes include bronchial obstruction by foreign body, mucus or tumour, necrotizing pneumonias, cystic fibrosis and Kartagener syndrome.` },
    { q: `Grossly the bronchi and bronchioles are dilated right out to the pleura. The complications are abscess, septic emboli, cor pulmonale and secondary amyloidosis. Which of those tells you the condition has been present for years?`,
      o: [`Abscess`, `Septic emboli`, `Secondary amyloidosis`, `All of them`],
      a: 2,
      why: `<b>Secondary amyloidosis</b> again, for the third time in these lectures, and always for the same reason: it is the price of long-standing chronic suppuration. Cor pulmonale is the other slow one, from chronic hypoxia and pulmonary hypertension. Abscess and septic emboli can happen at any point.` }],
    ex: { q: `Explain why asthma can be severe and leave nothing behind, while bronchiectasis is permanent.`,
      pts: [`Asthma is paroxysmal contraction: vasodilatation, bronchospasm and mucus narrow the airway`, `Extrinsic asthma is IgE-mediated; intrinsic is non-immune, from infection or drugs`, `Bronchiectasis is permanent dilatation from chronic necrotizing inflammation`, `Its loop is obstruction, stasis, infection, with causes including Kartagener syndrome and cystic fibrosis`, `Its complications are abscess, septic emboli, cor pulmonale and secondary amyloidosis`] } },

  { id: 'd', t: 'The dust decides', goal: 'Predict which part of the lung is hit from what was inhaled.', pages: [6, 7],
    steps: [
    { q: `Pneumoconioses are fibrosing diseases caused by inhaling an aerosol. The lecture gives three factors that decide the extent of disease. Which is the third, alongside the type of aerosol and the dose and duration?`,
      o: [`The patient's age`, `The size of the particle, with only particles under 10 microns entering the alveolar sac`, `Whether the patient smokes`, `The season of exposure`],
      a: 1,
      why: `<b>Particle size</b>: only particles under 10 microns reach the alveolar sac. Bigger particles are trapped higher up and never get the chance to cause alveolar disease. So the three are what it is, how much and for how long, and whether it is small enough to arrive.` },
    { q: `A sandblaster has fine nodularity in the upper zones and eggshell calcification of the hilar nodes; biopsy shows birefringent particles in macrophages. Which material? This is one of the lecture's own flashcard questions.`,
      o: [`Asbestos`, `Beryllium`, `Carbon`, `Silica`],
      a: 3, hint: `The occupation is in the lecture's own list for one of these. Which dust does a sandblaster breathe?`,
      why: `<b>Silica.</b> The lecture lists silicosis under sandblasters, metal grinders and miners, with <b>dense nodular fibrosis of the upper lobes</b> which may progress to massive fibrosis, and <b>birefringent silica particles seen under polarised light</b>. The upper-zone nodularity and the birefringence are both in the question stem.` },
    { p: `Asbestosis is a diffuse interstitial fibrosis that begins in the <b>lower</b> lobes, while silicosis gives nodular fibrosis of the <b>upper</b> lobes. Before you read on: commit to which one also carries a tumour risk, and which tumours.`,
      r: `<b>Asbestos</b>, and two tumours: <b>lung cancer</b> and <b>malignant mesothelioma</b>, the tumour of pleural mesothelial cells. It also produces <b>parietal pleural plaques</b>, which may lead to adhesions, and the lung disease itself gives slowly progressive dyspnoea that can end in secondary pulmonary hypertension and cor pulmonale. The occupations given are construction and shipyard work.` },
    { q: `Coal worker's pneumoconiosis is due to anthracosis, with carbon pigment accumulating in macrophages along pleural lymphatics and the interstitium. What separates the simple form from the complicated form?`,
      o: [`Simple affects the lower lobes, complicated the upper`, `Simple gives macules and nodules in the upper lobes with little dysfunction; complicated gives progressive massive fibrosis with pulmonary hypertension and cor pulmonale`, `Simple occurs in smokers only`, `Complicated means the patient also has rheumatoid arthritis`],
      a: 1,
      why: `<b>Simple</b>: coal-dust macules and nodules in the upper lobes producing little dysfunction. <b>Complicated</b>: progressive massive fibrosis, secondary pulmonary hypertension and cor pulmonale. The rheumatoid arthritis option is a different term: <b>Caplan syndrome</b> is pneumoconiosis of any type accompanying rheumatoid arthritis.` },
    { q: `Idiopathic pulmonary fibrosis shows patchy interstitial fibrosis and inflammation, with dilated cystic spaces lined by type II pneumocytes. What is that appearance called, and what does it signify?`,
      o: [`Hyaline membranes, signifying early injury`, `Honeycomb fibrosis, consistent with end-stage lung`, `Caseation, signifying tuberculosis`, `Anthracosis, signifying coal exposure`],
      a: 1,
      why: `<b>Honeycomb fibrosis</b>, which the lecture calls consistent with end-stage lung; IPF itself is described as a fatal disease. Compare it with the fibrotic phase of diffuse alveolar damage in the first lecture: collagen in alveolar spaces and interstitium, architecture remodelled, and no way back. Different routes in, same destination.` }],
    ex: { q: `Explain how the material inhaled determines where in the lung the disease appears and what it leads to.`,
      pts: [`Extent depends on the type of aerosol, the dose and duration, and particle size under 10 microns`, `Silica: sandblasters and miners, nodular fibrosis of the upper lobes, birefringent particles`, `Asbestos: construction and shipyards, interstitial fibrosis of the lower lobes, pleural plaques`, `Asbestos also carries risk of lung cancer and malignant mesothelioma`, `Coal: simple is upper lobe macules with little dysfunction; complicated is progressive massive fibrosis and cor pulmonale`] } }
  ]
}});

/* ----- Pathology L4 ----- */
Object.assign(LEARN, {
'pat-l4': {
  blurb: `Four rounds. A tumour is easier to hold on to when you know where it sits, who it happens to, and what it damages on its way out. The pleural half of the lecture then runs on one question: what is in the space that should be empty?`,
  secs: [
  { id: 'a', t: 'Three carcinomas, placed by person and position', goal: 'Name the tumour from where it sits and who it happened to.', pages: [1, 2],
    steps: [
    { q: `A peripheral lung tumour, arising on top of a scar, in a woman who has never smoked. Which type?`,
      o: [`Squamous cell carcinoma`, `Adenocarcinoma`, `Small cell carcinoma`, `Metastatic carcinoma`],
      a: 1,
      why: `<b>Adenocarcinoma</b>, which the lecture calls scar carcinoma: females, non-smokers, usually arising on a scar, <b>peripheral</b> in location. Microscopically it has four patterns: acinar, papillary, mucinous and solid. Hold on to the pairing of peripheral with adenocarcinoma, because it explains why this is the one that spreads to the pleura.` },
    { q: `Squamous cell carcinoma is central, related to the bronchus, and strongly related to smoking. The lecture gives its development as a sequence. Which?`,
      o: [`Dysplasia → metaplasia → carcinoma in situ → invasive carcinoma`, `Metaplasia → dysplasia → carcinoma in situ → invasive carcinoma`, `Carcinoma in situ → metaplasia → dysplasia → invasive carcinoma`, `Metaplasia → carcinoma in situ → dysplasia → invasive carcinoma`],
      a: 1, hint: `Start with the airway's own response to chronic irritation, before any cell has become abnormal.`,
      why: `<b>Metaplasia → dysplasia → carcinoma in situ → invasive carcinoma.</b> Chronic smoke irritation first converts the respiratory epithelium to squamous, which is adaptation, not cancer; then the cells become disordered; then malignant but confined; then invasive. Grossly it is a <b>grey-white bronchial mass, centrally located</b>; microscopically, malignant squamous epithelium with <b>cell nest formation</b>.` },
    { q: `Small cell carcinoma: male predominance, smoking-related, central grey-white masses, small round or polygonal cells in clusters. Which two features matter most clinically?`,
      o: [`It is slow-growing and rarely spreads`, `It is aggressive and rapidly disseminating, and is commonly associated with paraneoplastic syndromes`, `It arises peripherally on scars`, `It is treated with surgery`],
      a: 1,
      why: `<b>Aggressive and rapidly disseminating</b>, and the one <b>commonly associated with paraneoplastic syndromes</b>, which is the next round but one. Both facts feed straight into treatment: non-small cell lung cancer is treated with <b>surgery</b>, small cell with <b>chemotherapy and radiation</b>, because by the time it is found it has usually spread beyond what surgery can reach. Overall 5-year survival is <b>16%</b>.` },
    { q: `The risk factors are male predominance, ages 50 to 80, cigarette smoking, occupational exposure, passive smoking and air pollution, with mutations in MYCL, KRAS, TP53 and RB1. Which pairing of gene and tumour does the lecture give?`,
      o: [`MYCL with adenocarcinomas, KRAS with small cell`, `MYCL with small cell carcinomas, KRAS with adenocarcinomas`, `TP53 with small cell only`, `RB1 with squamous only`],
      a: 1,
      why: `<b>MYCL in small cell carcinomas, KRAS in adenocarcinomas</b>: those two are oncogenes. <b>TP53 and RB1</b> are the tumour suppressor genes, given without being tied to one type. One of the occupational exposures listed is asbestos, which links this lecture straight back to asbestosis in the last one.` }],
    ex: { q: `Describe the three primary lung carcinomas so a classmate could tell them apart.`,
      pts: [`Adenocarcinoma: peripheral, on a scar, females and non-smokers`, `Squamous: central and bronchial, strongly smoking-related, metaplasia to dysplasia to carcinoma in situ to invasive`, `Squamous microscopy: malignant squamous epithelium with cell nests`, `Small cell: central, smoking-related, aggressive, rapidly disseminating, paraneoplastic syndromes`, `Treatment: surgery for non-small cell, chemotherapy and radiation for small cell`] } },

  { id: 'b', t: 'Local spread writes the symptoms', goal: 'Read a tumour’s position off the patient’s complaint.', pages: [3],
    steps: [
    { q: `A patient has a drooping eyelid, a constricted pupil, loss of sweating on that side of the face and a sunken eye. Where is the tumour, and what is this called?`,
      o: [`Central, obstructing the bronchus; post-obstructive pneumonia`, `At the apex of the lung, infiltrating the sympathetic nerve trunk; Horner syndrome`, `In the mediastinum, compressing the oesophagus`, `In the pleura; mesothelioma`],
      a: 1, hint: `Four findings on one side of the face and eye. Which nerve supply would produce all four at once, and where could a lung tumour reach it?`,
      why: `<b>Horner syndrome</b>, from a tumour at the <b>apex</b> infiltrating the sympathetic nerve trunk: ptosis, miosis, anhidrosis and enophthalmos. The lesson of this round is that each symptom names a structure, and each structure names a position.` },
    { q: `Another patient has distended head and neck veins, plethora, and swelling of the face and upper arms. What has the tumour done?`,
      o: [`Obstructed the superior vena cava`, `Infiltrated the recurrent laryngeal nerve`, `Invaded the pleura`, `Blocked the oesophagus`],
      a: 0,
      why: `<b>Superior vena cava syndrome.</b> Everything that drains through the SVC backs up: head, neck and upper limbs. The other three local effects on the lecture's list are <b>oesophageal obstruction</b> causing dysphagia, <b>recurrent laryngeal nerve</b> involvement causing hoarseness, and <b>phrenic nerve</b> damage causing diaphragmatic paralysis.` },
    { p: `Adenocarcinoma is the one the lecture names for local spread to the pleura. Before you read on: say why that follows from the first round.`,
      r: `Because adenocarcinoma is the <b>peripheral</b> tumour. It arises out at the edge of the lung, often on a scar, so the pleura is the nearest structure for it to reach. The central tumours, squamous and small cell, are instead placed where the bronchus, the great vessels, the oesophagus and those nerves are, which is why their local effects are the ones in the previous two questions.`,
      ext: `The slides give the locations and the local spread separately. Connecting the two is the standard reading.` },
    { q: `Lymphatic spread goes to hilar, bronchial, tracheal and mediastinal nodes. Blood spread is given with the mnemonic LLBBRR. What does it stand for?`,
      o: [`The six lobes of the lungs`, `Liver, lung, bone, brain, and the other common blood-borne sites`, `The stages of tumour development`, `The six risk factors`],
      a: 1,
      why: `It is the lecture's memory hook for the <b>organs reached by blood spread</b>: liver, lung, bone, brain and the rest of the paired letters. Set that beside the opposite direction of travel: <b>metastatic carcinoma is the commonest malignant neoplasm in the lung</b>, typically multiple, bilateral, scattered nodules, with common primaries in breast, stomach, pancreas and colon. Multiple scattered nodules means think secondary; a single mass means think primary.` }],
    ex: { q: `Explain how a patient's symptoms tell you where the tumour is.`,
      pts: [`Apex with sympathetic trunk involvement gives Horner syndrome`, `Superior vena cava obstruction gives distended neck veins and facial and arm oedema`, `Recurrent laryngeal nerve gives hoarseness; phrenic nerve gives diaphragmatic paralysis`, `Oesophageal obstruction gives dysphagia`, `Peripheral adenocarcinoma reaches the pleura; lymphatic spread goes to hilar and mediastinal nodes`] } },

  { id: 'c', t: 'The tumour as an endocrine organ', goal: 'Match each paraneoplastic syndrome to the substance behind it.', pages: [4],
    steps: [
    { q: `A patient with lung cancer develops Cushing syndrome. What is the tumour producing?`,
      o: [`ADH`, `ACTH`, `PTH`, `Insulin-like growth factor`],
      a: 1,
      why: `<b>ACTH</b>. The principle for this whole round: the tumour makes a hormone, and the patient gets the disease that hormone normally causes. So ACTH gives Cushing syndrome, <b>ADH gives SIADH</b>, and <b>PTH gives hypercalcaemia</b>, which the lecture attributes specifically to <b>squamous cell carcinoma</b>.` },
    { q: `Eaton-Lambert syndrome is caused by autoantibodies to the presynaptic membrane, and the lecture contrasts it with myasthenia gravis. What is the contrast?`,
      o: [`Myasthenia gravis is postsynaptic`, `Myasthenia gravis is also presynaptic`, `Myasthenia gravis is caused by a hormone`, `Myasthenia gravis is caused by the tumour directly invading nerve`],
      a: 0,
      why: `<b>Myasthenia gravis is postsynaptic</b>; Eaton-Lambert is <b>presynaptic</b>. Two conditions on either side of the same junction, which is exactly the kind of pairing examiners like. Note also that this one is not a hormone at all: it is autoantibody, a different mechanism of paraneoplastic disease.` },
    { q: `Acanthosis nigricans is attributed to insulin-like growth factor and other growth factors. What kind of paraneoplastic mechanism does that make it?`,
      o: [`Hormonal, like ACTH and ADH`, `Autoimmune, like Eaton-Lambert`, `A growth factor effect on skin`, `Direct invasion of the skin`],
      a: 2,
      why: `A <b>growth factor</b> effect: the tumour secretes factors that make skin thicken and darken, with no hormone and no antibody involved. So the lecture gives three distinct mechanisms in one list: hormones (ACTH, ADH, PTH), autoantibody (Eaton-Lambert), and growth factors (acanthosis nigricans). Sorting them that way is easier than memorising six names.`,
      ext: `The slide lists the syndromes with their causes. Grouping them into three mechanisms is a way of organising them, not a statement on the slide.` },
    { p: `Small cell carcinoma is the type most commonly associated with paraneoplastic syndromes, and it is also the one treated with chemotherapy and radiation rather than surgery. Before you read on: say what connects those two facts.`,
      r: `Both follow from it being <b>aggressive and rapidly disseminating</b>. A tumour that grows and spreads fast produces a large burden of cells secreting whatever it secretes, which is what makes systemic syndromes likely; and by the time it is detected it has usually spread too widely for surgery, which is why treatment is systemic. The exception in the syndrome list is hypercalcaemia from PTH, which the lecture ties to squamous cell carcinoma instead.`,
      ext: `The slides give the aggressiveness, the paraneoplastic association and the treatment separately. Reading all three as consequences of rapid dissemination is the standard explanation.` }],
    ex: { q: `Explain what a paraneoplastic syndrome is, with three examples from this lecture.`,
      pts: [`Effects caused by what the tumour secretes, away from where the tumour sits`, `ACTH production gives Cushing syndrome`, `ADH production gives SIADH`, `PTH production gives hypercalcaemia, in squamous cell carcinoma`, `Eaton-Lambert is presynaptic autoantibody, against myasthenia gravis which is postsynaptic`] } },

  { id: 'd', t: 'When the lung will not stay open', goal: 'Sort collapse by mechanism, and the pleural space by what is in it.', pages: [5, 6, 7],
    steps: [
    { q: `Atelectasis is collapsed or non-expanded lung, and the lecture stresses that it is reversible but predisposes to infection. Why would a collapsed area become infected?`,
      o: [`Because the blood supply is cut off`, `Because mucociliary clearance is decreased`, `Because surfactant is toxic`, `Because it fills with blood`],
      a: 1,
      why: `<b>Decreased mucociliary clearance.</b> It is the same loop a fourth time: something cannot clear, so it stands still, so it is infected. Rhinosinusitis, lung abscess, bronchiectasis, and now collapse, all running on the same arrow.` },
    { q: `Collapse of lung due to resorption of air distal to an obstruction, as after aspirating a foreign body or after surgery. Which type?`,
      o: [`Compression atelectasis`, `Obstruction or resorption atelectasis`, `Contraction atelectasis`, `Patchy atelectasis`],
      a: 1,
      why: `<b>Obstruction or resorption atelectasis</b>: the air beyond the blockage is absorbed and nothing replaces it. The other three are each named by their mechanism too: <b>compression</b> from fluid, air, blood or tumour in the pleural space; <b>contraction</b>, or scar, from fibrosis of the lung; and <b>patchy</b>, from lack of surfactant, as in hyaline membrane disease of the newborn and in ARDS.` },
    { p: `Four of the pleural conditions are named purely by their content: pleural effusion, empyema, chylothorax, haemothorax, and pneumothorax. Before you read on: name what is in each, and which one gets its own emergency variant.`,
      r: `<b>Pleural effusion</b> is fluid, <b>empyema</b> is pus, <b>chylothorax</b> is chylous fluid, from obstruction of the thoracic duct usually by tumour, <b>haemothorax</b> is blood, commonly from trauma, and <b>pneumothorax</b> is air, from penetrating chest wall injury or spontaneous. The emergency variant is <b>tension pneumothorax</b>, used when there is a life-threatening shift of the thoracic organs across the midline.` },
    { q: `A patient has recurrent pleural effusions, dyspnoea and chest pain. The tumour grossly encases and compresses the lung, and microscopy shows both carcinomatous and sarcomatous elements. What is it, and what in the history would you look for?`,
      o: [`Adenocarcinoma; a smoking history`, `Malignant mesothelioma; occupational asbestos exposure`, `Metastatic carcinoma; a breast primary`, `Small cell carcinoma; a smoking history`],
      a: 1,
      why: `<b>Malignant mesothelioma</b>, rare and highly malignant, with <b>occupational asbestos exposure in 90% of cases</b>. The two elements together are the <b>biphasic pattern</b>, and encasing rather than forming a single mass is characteristic. The prognosis is poor. This is where the asbestos thread from the previous lecture ends up.` }],
    ex: { q: `Explain the four types of atelectasis by mechanism, and say what can occupy the pleural space.`,
      pts: [`Obstruction or resorption: air absorbed beyond a blockage`, `Compression: fluid, air, blood or tumour in the pleural space`, `Contraction: fibrosis and scarring; patchy: lack of surfactant`, `Pleural space contents: fluid, pus (empyema), chyle, blood, air`, `Tension pneumothorax is a life-threatening shift of thoracic organs across the midline`] } }
  ]
}});

/* ----- Microbiology L5 (fungal) and L6 (tuberculosis) ----- */
Object.assign(LEARN, {
'mic-l6': {
  blurb: `Four rounds. Six fungi is a long list until you see that five of them do the same thing, and only the details of where they live and what they look like separate them.`,
  secs: [
  { id: 'a', t: 'What all of them have in common', goal: 'Learn the shared pattern once, so each organism is only its differences.', pages: [2, 3],
    steps: [
    { q: `The general features of these fungi are: transmitted by inhalation of spores, dimorphic, granuloma forming, disseminating in the immunocompromised, and not transmitted between people. Which of those explains why an outbreak never spreads through a ward?`,
      o: [`They are dimorphic`, `They form granulomas`, `There is no human-to-human transmission`, `They disseminate in the immunocompromised`],
      a: 2,
      why: `<b>No human-to-human transmission.</b> Everyone who falls ill breathed in spores from the same environment, so the source is a place, not a person. That is the same point-source logic as Legionella from an air conditioner, and it means isolating a patient achieves nothing here.`,
      ext: `The slide states that these fungi are not transmitted from human to human. Spelling out what that means for an outbreak is the standard reading.` },
    { p: `Dimorphic means two forms. Before you read on: say which form exists where, and what decides it.`,
      r: `<b>Temperature.</b> In the soil or on the culture plate at around 25°C they grow as a <b>mould</b>, with hyphae or spores; at human body temperature, <b>37°C</b>, they become a <b>yeast</b> or a tissue form. That is why the laboratory grows the same specimen at two temperatures and gets two completely different pictures from it, and why Histoplasma is cultured on Sabouraud's at 22°C for the hyphae and on glucose cysteine agar at 37°C for the yeast.` },
    { q: `All of them form granulomas and all disseminate in the immunocompromised. What single mechanism connects those two facts?`,
      o: [`The fungus changes its genes in immunosuppression`, `The granuloma is cell-mediated containment, so losing that immunity lets the organism spread`, `Granulomas cause the dissemination`, `Antifungal drugs cause dissemination`],
      a: 1,
      why: `The granuloma is what <b>cell-mediated immunity</b> builds to wall the organism in. Lose it and there is nothing holding the fungus in the lung, so it disseminates. The fungus has not changed; the containment has. That is exactly the same sentence you could write about tuberculosis, which is why histoplasmosis is described as resembling it.`,
      ext: `The slides give granuloma formation and dissemination in the immunocompromised as separate general features. Linking them through cell-mediated immunity is standard immunology.` }],
    ex: { q: `Explain the pattern that all these fungi share, before any of their individual names.`,
      pts: [`Infection is by inhalation of spores`, `They are dimorphic: mould at about 25°C, yeast or tissue form at 37°C`, `They form granulomas, which is cell-mediated containment`, `They disseminate when that immunity is lost`, `There is no human-to-human transmission, so the source is environmental`] } },

  { id: 'b', t: 'The two opportunists', goal: 'Separate a capsule from a hypha, and know what each does to the lung.', pages: [4, 5],
    steps: [
    { q: `Cryptococcus neoformans is found in soil contaminated with the excreta of birds, especially pigeons and chickens. It causes pneumonia, then spreads. Where does it go, and why does that matter for the laboratory?`,
      o: [`To the liver, so test blood`, `To the meninges, causing meningitis, so the CSF is tested`, `To the kidney, so test urine`, `It does not spread`],
      a: 1,
      why: `To the <b>meninges</b>. That is why the lecture says <b>latex agglutination is particularly valuable for CSF</b>, where it is more sensitive than the direct India ink test. The lung is where it starts; the meninges are where it is found.` },
    { q: `India ink is used to demonstrate the organism. What does the ink actually show?`,
      o: [`The yeast cell staining black`, `A clear halo around the yeast: the gelatinous polysaccharide capsule excluding the ink`, `The hyphae`, `The spores`],
      a: 1, hint: `Ink is a suspension of particles. What happens where particles cannot get in?`,
      why: `The ink cannot penetrate the thick <b>gelatinous polysaccharide capsule</b>, so the capsule appears as a clear halo around a budding yeast. It is a negative stain: you are seeing the shape of what the ink is kept out of. Culture on Sabouraud's dextrose agar or blood agar gives <b>mucoid colonies in 1 to 2 days</b>, mucoid for the same reason.`,
      ext: `The slide names the India ink test and the capsule. That the ink works by exclusion, and that the mucoid colony reflects the same capsule, is standard mycology.` },
    { q: `Aspergillus is a filamentous mould, not a yeast. Which Aspergillus condition is the most common type?`,
      o: [`Aspergilloma`, `Allergic aspergillosis, a type I hypersensitivity`, `Invasive aspergillosis`, `Chronic pulmonary aspergillosis`],
      a: 1,
      why: `<b>Allergic aspergillosis</b>, a <b>type I hypersensitivity</b>, is the commonest. The others are: <b>aspergilloma</b>, the fungus ball, which grows in a pre-existing space, classically a <b>tuberculosis cavity</b>, in the immunocompromised; invasive aspergillosis; and chronic pulmonary aspergillosis. Localised disease, sinusitis, keratitis and otomycosis, is attributed to A. niger, while systemic disease is A. fumigatus.` },
    { p: `The laboratory report says: septate hyphae with a characteristic aspergillus head on a lactophenol cotton blue smear, and on Sabouraud's a green velvety surface with a cream reverse. Before you read on: say why both the surface and the reverse colour are reported.`,
      r: `Because they are two different features of the same colony and both are used for identification. The <b>surface</b> colour comes from the spores on top, green and velvety or powdery; the <b>reverse</b> is the colony seen from underneath through the agar, cream or tan. Reporting only one would leave the identification incomplete, which is why the slide prints them as a pair. The head itself is the conidia, the conidiophore and the vesicle.`,
      ext: `The slide gives surface and reverse colours as a pair. Why a laboratory records both is standard mycology.` }],
    ex: { q: `Explain how you would tell Cryptococcus from Aspergillus in the laboratory, and what each does to the lung.`,
      pts: [`Cryptococcus is a capsulate budding yeast; Aspergillus is a septate filamentous mould`, `Cryptococcus: India ink shows the capsule, latex agglutination on CSF, mucoid colonies in 1 to 2 days`, `Cryptococcus comes from bird droppings and spreads to the meninges`, `Aspergillus: lactophenol cotton blue shows septate hyphae and the aspergillus head`, `Aspergillus gives allergic disease most often, and an aspergilloma in an existing cavity`] } },

  { id: 'c', t: 'The dimorphic three, placed by soil and geography', goal: 'Attach one decisive clue to each of the three endemic fungi.', pages: [6, 7, 8],
    steps: [
    { q: `Coccidioides immitis grows as a mycelium producing chains of arthroconidia, and becomes a spherule in tissue. The lecture adds a warning about the arthroconidia. What is it?`,
      o: [`They are destroyed by culture`, `They are highly infectious and a serious danger to laboratory personnel`, `They are not visible microscopically`, `They cannot be cultured`],
      a: 1,
      why: `<b>Highly infectious, and a serious danger to laboratory staff.</b> They are the infective stage in nature as well, inhaled from the soil. Culture is on SDA at 25 to 30°C, where those dangerous arthroconidia are exactly what grows, which is the reason for the warning.` },
    { q: `In tissue the inhaled arthroconidium becomes a spherule. What does the spherule then do?`,
      o: [`It buds like a yeast`, `It enlarges, generates many endospores by multiple divisions, then ruptures and releases them into the tissue`, `It forms hyphae`, `It remains unchanged`],
      a: 1,
      why: `It enlarges, divides internally into a large number of <b>endospores</b>, then <b>ruptures</b> and releases them into the surrounding tissue, where each can form a new spherule. That is why microscopy of sputum or biopsy showing <b>spherules and endospores</b> is the characteristic finding. Most cases are asymptomatic, some give the flu-like <b>valley fever</b>, and pneumonia or dissemination is uncommon in the immunocompetent. The best diagnostic test the lecture names is <b>latex agglutination</b>.` },
    { q: `Histoplasma capsulatum carries a misleading name. What is misleading about it?`,
      o: [`It is not a fungus`, `It is not capsulated`, `It does not cause histoplasmosis`, `It is not dimorphic`],
      a: 1, hint: `Compare it with Cryptococcus, where the capsule was the whole diagnostic story.`,
      why: `<b>It is not capsulated</b>, despite the species name. It is the <b>commonest fungal systemic disease</b> of humans, prevalent in the eastern United States along the Ohio and Mississippi river valleys, from moist nitrogen-rich soil, especially the droppings of <b>bats and chickens</b>. With strong cell-mediated immunity it forms a granuloma and stays asymptomatic; with weak immunity it disseminates and <b>resembles tuberculosis</b>.` },
    { p: `The histoplasmin skin test exists, and the lecture is explicit that it is not used for diagnosis. Before you read on: say what it is used for, and why it cannot diagnose.`,
      r: `For <b>epidemiological surveys</b>: measuring how much of a population has been exposed. It cannot diagnose because a positive result means exposure at some point, not disease now, and in an endemic area along those river valleys a large share of healthy people would test positive. The same limitation applies to the tuberculin test, which is why that one is also listed as a way to measure prevalence in an area.`,
      ext: `The slide says the skin test is not used for diagnosis but in epidemiological surveys. Why exposure and disease come apart in an endemic area is standard epidemiology.` },
    { q: `Blastomyces dermatitidis: dimorphic, from soil rich in organic material, more common in men, middle and eastern North America, no association with birds or mammals, and a lollipop spore. Which microscopic finding confirms it?`,
      o: [`Spherules containing endospores`, `Double-walled yeast cells with a large broad-based bud`, `A capsule excluding India ink`, `Septate hyphae with a conidial head`],
      a: 1,
      why: `A KOH mount showing <b>double-walled yeast cells with a large broad-based bud</b>: the bud attaches to the parent by a broad base, which is the point of the description. High-risk people are <b>hunters and forestry workers</b>, which fits a soil fungus with no animal reservoir. Culture is mould at 25°C converting to yeast at 37°C, and serology is by complement fixation, immunodiffusion or EIA.` }],
    ex: { q: `Give the one clue that would make you name each of the three: Coccidioides, Histoplasma, Blastomyces.`,
      pts: [`Coccidioides: southwest USA and northern Mexico, arthroconidia, spherules with endospores, dangerous to lab staff`, `Histoplasma: Ohio and Mississippi valleys, bat and bird droppings, not capsulated despite the name`, `Histoplasma: two culture temperatures, and the skin test is for surveys only`, `Blastomyces: middle and eastern North America, no bird association, lollipop spore`, `Blastomyces: broad-based budding, double-walled yeast on KOH`] } },

  { id: 'd', t: 'Put a specimen in front of yourself', goal: 'Name the organism from one laboratory line.', pages: [9],
    steps: [
    { q: `CSF from an immunosuppressed patient. A negative stain shows budding yeasts each inside a clear halo. Which organism, and which test would you add?`,
      o: [`Aspergillus; galactomannan`, `Cryptococcus neoformans; latex agglutination on the CSF`, `Histoplasma; a skin test`, `Coccidioides; culture at 25°C`],
      a: 1,
      why: `<b>Cryptococcus neoformans.</b> The halo is the capsule excluding India ink, and the lecture singles out <b>latex agglutination</b> for CSF as more sensitive than direct India ink in meningitis.` },
    { q: `Sputum from a patient in Arizona shows a large round structure packed with endospores. Which organism?`,
      o: [`Blastomyces`, `Coccidioides immitis`, `Histoplasma`, `Cryptococcus`],
      a: 1,
      why: `<b>Coccidioides immitis</b>: the spherule with endospores is unique to it, and the geography fits the southwest United States. Warn the laboratory, because culture will grow the arthroconidia that are dangerous to handle.` },
    { q: `A forestry worker in the eastern United States has a KOH mount showing thick double-walled yeasts with broad-based buds. Which organism?`,
      o: [`Histoplasma capsulatum`, `Blastomyces dermatitidis`, `Aspergillus fumigatus`, `Coccidioides immitis`],
      a: 1,
      why: `<b>Blastomyces dermatitidis.</b> Broad-based budding is the finding, and the occupation and region both fit a soil fungus of middle and eastern North America with no bird or mammal association.` },
    { p: `A patient with an old tuberculous cavity now has a mass growing inside it. Before you read on: name the condition, the organism, and the stain that would show it.`,
      r: `An <b>aspergilloma</b>, the fungus ball, caused by <b>Aspergillus fumigatus</b> growing in the pre-existing cavity. The specimen is bronchial lavage, sputum or a biopsy of the ball, and a <b>lactophenol cotton blue</b> smear shows <b>septate hyphae with the characteristic aspergillus head</b>. The chest film shows the fungal ball, and PCR is available.` }],
    ex: { q: `Write the one-line summary you would want in front of you in an exam: each fungus and its single decisive feature.`,
      pts: [`Cryptococcus: capsule on India ink, from bird droppings, goes to the meninges`, `Aspergillus: septate hyphae and conidial head, fungus ball in a cavity, allergic disease commonest`, `Coccidioides: spherules with endospores, southwest USA, arthroconidia dangerous in the lab`, `Histoplasma: commonest systemic mycosis, river valleys, bat and bird droppings, not capsulated`, `Blastomyces: broad-based budding double-walled yeast, lollipop spore, no animal reservoir`] } }
  ]
},

'mic-l5': {
  blurb: `Five rounds. Almost everything about this organism, from why it will not take a Gram stain to why a patient needs a room with twelve air changes an hour, comes out of one thing: a wall made of wax.`,
  secs: [
  { id: 'a', t: 'An organism built of wax', goal: 'Derive the stain, the culture and the virulence from the cell wall.', pages: [2, 4],
    steps: [
    { q: `The cell wall is lipid, mycolic acid and peptidoglycan, with a high lipid content. Why can M. tuberculosis not be classified as Gram-positive or Gram-negative?`,
      o: [`It has no cell wall at all`, `The waxy mycolic acid layer makes it impermeable to most stains`, `It is too small to see`, `It grows too slowly to stain`],
      a: 1, hint: `The Gram stain has to get into the wall to work. What is in the way?`,
      why: `The <b>waxy layer of mycolic acids</b> makes the wall impermeable to most stains, so the organism takes neither Gram result. The answer is the <b>Ziehl–Neelsen</b> stain, which forces carbol fuchsin in with heat and then resists decolourisation: <b>acid-fast and alcohol-fast</b>. Note the contrast with Mycoplasma in lecture 3, which also fails the Gram stain, but for the opposite reason: no wall at all.` },
    { q: `The same mycolic acid is listed as a virulence factor. What does it do there?`,
      o: [`It produces an exotoxin`, `It reduces the killing effect, and makes the organism resistant to antibiotics, complement killing and drying`, `It speeds up growth`, `It allows spore formation`],
      a: 1,
      why: `It <b>reduces the killing effect</b> and underlies the organism's resistance to antibiotics, killing by complement, drying and the Gram stain itself. The lecture is explicit that there are <b>no exotoxins and no endotoxins</b>: there is polysaccharide but no lipid A. The damage comes from persistence and from the host's response, not from a toxin.` },
    { q: `Sulfolipids are the other major virulence factor. What do they do?`,
      o: [`They hook the bacilli into serpentine cords`, `They prevent fusion of the phagosome with the lysosome`, `They form the waxy coat`, `They inactivate antibiotics`],
      a: 1,
      why: `<b>Sulfolipids prevent phagosome–lysosome fusion</b>, so a macrophage can swallow the organism and still fail to kill it: it is a <b>facultative intracellular organism</b>. The <b>cord factor</b> is the separate one that hooks bacilli together into serpentine cords in fluid media, and <b>ESAT-6</b> is the protein you will meet again in the QuantiFERON test.` },
    { p: `The organism is slow growing, 2 to 8 weeks, and the lecture insists on a selective medium such as Löwenstein–Jensen. Before you read on: give both reasons.`,
      r: `<b>One:</b> the specimen is contaminated with many other organisms. <b>Two:</b> rapid growers would consume all the nutrients in the medium long before a 2 to 8 week organism had finished. A selective medium suppresses the competition so the slow one can be read at the end. Growth is enhanced by <b>6 to 8% CO₂</b> and is faster in broth containing <b>palmitic acid</b>, which is the same compound the BACTEC system uses to detect it.` },
    { q: `Typical mycobacteria against saprophytic or non-tuberculous ones: which row is right?`,
      o: [`Typical are rapid growers and pigmented`, `Typical are slow growers, non-pigmented, acid-fast and alcohol-fast; the others are rapid growers, pigmented, acid-fast but not alcohol-fast`, `Both groups are identical in the laboratory`, `Saprophytes are slow growers and non-pigmented`],
      a: 1,
      why: `Three columns separate them: <b>growth rate, pigment, and whether they are alcohol-fast as well as acid-fast</b>. The non-tuberculous mycobacteria, <b>M. avium, M. kansasii, M. intracellulare</b>, are opportunists causing chronic lung disease that simulates tuberculosis in the immunosuppressed, with <b>no human-to-human transmission</b> and <b>resistance to antituberculosis drugs</b>. Saprophytes like M. smegmatis cause no human illness.` }],
    ex: { q: `Explain how one feature of the cell wall accounts for the stain, the culture and the resistance.`,
      pts: [`The wall is lipid, mycolic acid and peptidoglycan, and the waxy mycolic acid blocks most stains`, `Hence Ziehl-Neelsen: acid-fast and alcohol-fast`, `Mycolic acid also resists antibiotics, complement killing and drying`, `Sulfolipids prevent phagosome-lysosome fusion, so it survives inside macrophages`, `Slow growth plus contaminated specimens mean a selective medium such as Löwenstein-Jensen`] } },

  { id: 'b', t: 'Primary, latent, secondary', goal: 'Follow one infection through six steps and two possible futures.', pages: [6, 8],
    steps: [
    { q: `In primary tuberculosis the bacilli are engulfed by alveolar macrophages and replicate intracellularly. The lecture then puts a time on the next event. What happens, and when?`,
      o: [`Caseation within 48 hours`, `Delayed hypersensitivity develops after about 6 weeks`, `Antibody appears within 1 week`, `Cavitation within 2 weeks`],
      a: 1,
      why: `<b>Delayed hypersensitivity develops after about six weeks</b>, and only then do tubercles form, made of epithelioid cells, lymphocytes and giant cells. Before that the organism is multiplying inside macrophages with nothing to stop it. That six-week gap is the same reason a tuberculin test is negative in very recent infection.` },
    { q: `The pulmonary lesion is the Ghon focus. What makes it a Ghon complex?`,
      o: [`Cavitation`, `The Ghon focus together with the enlarged lymph nodes`, `Fibrosis of the focus`, `Two separate foci`],
      a: 1,
      why: `<b>Ghon focus plus the enlarged draining lymph nodes.</b> Hold the pathology lecture beside this one: there it is called the primary complex, made of the primary focus, lymphangitis and lymphadenitis. Same thing, two vocabularies.` },
    { p: `After primary infection the lecture splits the outcome: about 90% one way, about 10% the other. Before you read on: say what each number is, and what decides which way a patient goes.`,
      r: `About <b>90% latent infection</b>, where some organisms stay viable in a dormant form, and about <b>10% reactivation</b> to active secondary disease. The causes of reactivation given are <b>exogenous reinfection</b> and <b>immunosuppression</b>, and the site is the <b>apex</b>. So the split is not decided at the time of infection at all: it is decided later, by whether the host's control holds.` },
    { q: `A patient has a positive tuberculin test and a positive QuantiFERON, but is asymptomatic with a negative sputum smear and culture. What is this, and what follows?`,
      o: [`Active tuberculosis; full combination treatment and isolation`, `Latent tuberculosis; not contagious, no treatment or monotherapy`, `Non-tuberculous mycobacterial disease`, `A false positive, so no action`],
      a: 1,
      why: `<b>Latent tuberculosis.</b> The immune tests are positive because the person has met the organism; the smear and culture are negative because nothing is being shed. The lecture's consequences are exactly that: <b>not contagious</b>, asymptomatic, and <b>no treatment or monotherapy</b>. Active or reactivated disease is the mirror image: fever, night sweats, weight loss, weakness, cough, fatigue, positive smear and culture, and transmissible.` }],
    ex: { q: `Explain what happens after someone first inhales the organism, and what decides whether they ever become ill.`,
      pts: [`Bacilli are engulfed by alveolar macrophages and replicate inside them`, `Delayed hypersensitivity develops after about six weeks and tubercles form`, `The lesion is the Ghon focus; with the lymph nodes it is the Ghon complex`, `About 90% become latent, about 10% reactivate`, `Reactivation follows immunosuppression or exogenous reinfection, at the apex`] } },

  { id: 'c', t: 'The immunity that saves you and fails you', goal: 'See why the same response both contains the organism and cannot clear it.', pages: [9],
    steps: [
    { q: `Neutrophils are attracted to the bacilli but fail to kill them. The lecture gives a specific reason. What is it?`,
      o: [`They cannot reach the lung`, `They lack the lipase enzyme`, `They are too few`, `They are killed by an exotoxin`],
      a: 1, hint: `The organism's defence is a wall of lipid. What would a cell need in order to get through that?`,
      why: `They <b>lack lipase</b>. Against an organism whose armour is lipid, a phagocyte with no enzyme for lipid is disarmed. The macrophage fails for the other reason you already know: <b>sulfolipids prevent phagosome–lysosome fusion</b>. Both arms of innate immunity are defeated by the same wall.`,
      ext: `The slide gives the lack of lipase and the sulfolipids as two separate innate failures. Reading both as consequences of the lipid wall is the standard explanation.` },
    { q: `Cell-mediated immunity then takes over. Put it in order: antigen presentation, proliferation of clones of T cells, granuloma formation. What does the granuloma achieve?`,
      o: [`It kills every organism`, `It prevents the spread of the bacteria`, `It produces antibody`, `It clears the lung completely`],
      a: 1,
      why: `It <b>prevents spread</b>, which is containment, not cure. That is the whole shape of tuberculosis: the host can wall the organism in but not finish it, so the organism stays viable in a dormant form and the balance can tip later.` },
    { q: `In the lymph node, the antigen-presenting cell meets a specific T helper cell. Which cytokine drives it towards Th1, and which does the effector Th1 then produce?`,
      o: [`IL-4 drives it; the Th1 produces IL-5`, `IL-12 drives it; the Th1 produces IL-2, interferon gamma and TNF-β`, `IL-10 drives it; the Th1 produces IL-4`, `TNF-α drives it; the Th1 produces IL-12`],
      a: 1,
      why: `<b>IL-12</b> drives the Th1 response, and the effector Th1 produces <b>IL-2, interferon gamma and TNF-β</b>. IL-2 stimulates proliferation of clones of T cells; interferon gamma is what repeatedly reactivates the macrophage. Alongside them, <b>cytotoxic CD8+ T cells kill directly</b>, and memory cells are generated. Those same cytokines are what the QuantiFERON test measures.` },
    { p: `Bacilli can reach the brain, bone and kidney through the bloodstream. Before you read on: name that pattern and say when it can occur.`,
      r: `<b>Miliary tuberculosis</b>, tuberculosis in all organs, giving meningitis, renal tuberculosis and bone infection. The lecture is careful on the timing: it is seen at <b>any age</b> and can occur at <b>any stage after the primary infection</b>, not only early. Compare the rabbit on the earlier page, where M. bovis produced exactly this pattern because it invaded lymphatics and blood easily.` }],
    ex: { q: `Explain why tuberculosis is contained rather than cured by the immune system.`,
      pts: [`Neutrophils fail because they lack lipase; macrophages fail because sulfolipids block phagolysosome fusion`, `Antigen presentation leads to Th1 under IL-12`, `Th1 produces IL-2, interferon gamma and TNF-β, and CD8 cells kill directly`, `The granuloma prevents spread but does not clear the organism`, `Organisms stay dormant and viable, so reactivation remains possible`] } },

  { id: 'd', t: 'Proving it', goal: 'Match each test to the question it actually answers.', pages: [11, 13],
    steps: [
    { q: `For sputum, the lecture gives several rules. Which one is about getting enough chances rather than a better single sample?`,
      o: [`Use a sterile, dry, wide-necked, leak-proof container`, `Collect early morning samples`, `Collect morning samples on three consecutive days`, `Avoid contaminating the rim`],
      a: 2,
      why: `<b>Three consecutive mornings.</b> Shedding is intermittent, so one negative sample proves little; three raise the chance of catching it. The other rules improve a single sample: a proper container, avoiding the rim and outside, early morning collection, and coaching the patient to cough phlegm up from deep in the chest. <b>5% glycerin</b> favours M. tuberculosis but not M. bovis.`,
      ext: `The slide lists the collection rules together. Separating "more samples" from "a better sample" is a way of organising them, not a statement on the slide.` },
    { q: `The BACTEC system uses radiolabelled palmitic acid. What is actually measured?`,
      o: [`The colour of the colony`, `Radioactive CO₂ released as the growing bacteria use the palmitic acid`, `Antibody in the patient's serum`, `Interferon gamma`],
      a: 1,
      why: `<b>Radioactive CO₂</b>: growth is detected by metabolism rather than by waiting for a visible colony, which is the whole point for a 2 to 8 week organism. The <b>mycobacteria indicator tube</b> does the same job differently: a fluorescence sensor in the fluid medium responds when the organisms consume oxygen, read under UV. <b>PCR</b> detects the DNA directly.` },
    { p: `QuantiFERON mixes the patient's blood with ESAT-6, CFP-10 and TB7.7 and measures interferon gamma by ELISA. Before you read on: say why it is not affected by BCG, and what that makes it the gold standard for.`,
      r: `Because those antigens are <b>specific to the tubercle bacillus</b> and are not shared with BCG or with non-tuberculous mycobacteria, so a vaccinated person does not react. That removes the main cause of a false positive tuberculin test, which is why the lecture calls it <b>more specific</b> and the <b>gold standard in latent tuberculosis</b>. Its other advantages: a result within <b>24 hours</b>, and only <b>one visit</b> needed instead of coming back to have a skin test read.` },
    { q: `The tuberculin test: 0.1 ml of PPD, intradermally in the forearm, read at 48 to 72 hours. What counts as positive?`,
      o: [`Any redness`, `Red induration of not less than 9 mm`, `A blister`, `Induration of 5 mm or more`],
      a: 1,
      why: `<b>Red induration measuring not less than 9 mm.</b> Induration, not redness: the swelling is the accumulation of antigen-specific T lymphocytes that are activated and release mediators attracting macrophages and polymorphs. It is a <b>delayed hypersensitivity</b> reaction, which is why it takes 48 to 72 hours to read.` },
    { q: `Which of these would give a false NEGATIVE tuberculin test?`,
      o: [`Previous BCG vaccination`, `Cross-reaction with another mycobacterium`, `Steroid use or AIDS, because the patient is anergic`, `Active tuberculosis`],
      a: 2,
      why: `<b>Anergy</b>: a patient on steroids or with AIDS lacks a normal immune response, so the test cannot work even though the infection is there. The other false negatives are <b>subcutaneous instead of intradermal administration, poor quality tuberculin, and viral infection</b>. False <b>positives</b> are the opposite list: BCG vaccination, and cross-reaction with other mycobacteria. True positives are active disease and latent infection.` }],
    ex: { q: `Explain which question each test answers: sputum smear and culture, QuantiFERON, tuberculin test.`,
      pts: [`Smear and culture answer "is the organism being shed now": positive in active disease, negative in latent`, `Three consecutive morning samples, because shedding is intermittent`, `QuantiFERON measures interferon gamma released against TB-specific antigens`, `QuantiFERON is unaffected by BCG, so it is the gold standard in latent infection`, `The tuberculin test is delayed hypersensitivity: 0.1 ml PPD intradermally, read at 48 to 72 hours, positive at 9 mm induration`] } },

  { id: 'e', t: 'Keeping it from spreading', goal: 'Work out why the room matters more than the patient.', pages: [16, 17],
    steps: [
    { q: `BCG is a living attenuated vaccine. Attenuated from what?`,
      o: [`M. tuberculosis`, `M. bovis`, `M. leprae`, `M. avium`],
      a: 1,
      why: `From <b>M. bovis</b>: bacillus Calmette–Guérin. It is given as a single dose of <b>0.1 ml intradermally in the deltoid</b>, and is <b>compulsory in Egypt for infants below one year</b>. The exception is an unvaccinated infant of 3 to 6 months, who has a tuberculin test first, with only the negative ones vaccinated. A recombinant BCG vaccine is the newer option.` },
    { p: `Transmission is airborne, and the lecture calls isolation obligate. Before you read on: say what an airborne infection isolation room has to do, in three points.`,
      r: `<b>Six to twelve air changes per hour</b>; air <b>exhausted directly outside</b>, or passed through <b>HEPA filters</b> and recirculated; and the <b>door kept closed</b> except for entry and exit. Notice all three are about the air, not about the patient: against an airborne organism the room is the intervention.` },
    { q: `No isolation room is available. The patient is given a surgical mask and the staff wear fit-tested N95 masks. Why the different masks?`,
      o: [`They are the same thing under different names`, `The surgical mask stops the patient's droplets leaving; the N95 filters airborne particles reaching the staff member`, `The N95 is for the patient and the surgical mask for staff`, `The surgical mask is more protective`],
      a: 1,
      why: `They solve two different problems. A <b>surgical mask</b> on the patient catches droplets at the source; an <b>N95</b>, <b>fit-tested</b>, protects the person breathing air the patient has already contaminated. Giving the patient the N95 and the staff the surgical mask would get both wrong.`,
      ext: `The slide lists both masks without explaining the difference. Source control versus respiratory protection is standard infection control.` },
    { q: `After such a patient leaves the room, the lecture says the room should stay vacant for one hour. Why?`,
      o: [`To let the surfaces dry`, `To allow a full exchange of the air`, `To allow the staff to rest`, `Because the organism dies in one hour`],
      a: 1,
      why: `To allow a <b>full exchange of air</b>. The hazard is suspended in the air, so it leaves at the rate the air is replaced, not when the patient walks out. The rest of the improvised arrangement follows the same logic: an air-conditioned single room, a suction fan directing airflow towards an outside window, a toilet next to the room, and the patient instructed in respiratory hygiene and cough etiquette.` }],
    ex: { q: `Explain how tuberculosis is prevented, both before exposure and in the hospital.`,
      pts: [`BCG is a live attenuated M. bovis vaccine, 0.1 ml intradermally in the deltoid`, `Compulsory in Egypt below one year; unvaccinated infants of 3 to 6 months are tuberculin tested first`, `Transmission is airborne, so isolation is obligate`, `An isolation room needs 6 to 12 air changes an hour, direct exhaust or HEPA, and a closed door`, `Surgical mask on the patient for source control, fit-tested N95 on staff, room vacant one hour afterwards`] } }
  ]
}});
