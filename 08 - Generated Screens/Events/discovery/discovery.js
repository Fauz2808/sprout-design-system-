/* Discovery (Tony, 29 Dec 2026): the Events tab becomes Discovery. Parents look up events, babysitters, tutors, plumbers,
   roofers, electricians, lawn care and renovation; they add businesses they have used, write comments, and everyone in
   their neighborhood sees it.

   Three ways in, one shared core (list, business, comment, add, ask, sitter intro, report, join):
   ?d=a  Two tabs: Events | Services     ?d=b  Tiles first     ?d=c  Neighbor feed
   Review state comes from ?s=, never from a control in the phone. */
window.DISC = (() => {
const q = new URLSearchParams(location.search), DIR = 'abc'.includes(q.get('d') || '-') ? q.get('d') : 'b';
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const ART = 'assets/disc/', HOOD = 'Circle C Ranch';
let X, view = DIR === 'a' ? 'events' : 'home', kind = 'all', query = '', joined = true, back = 'home', chat = null;

/* one = the word in a sentence. person = someone who works in your home with your kids: never a public number. */
const KINDS = {
  events:{ n:'Events', art:'week' },
  sitter:{ n:'Babysitters', one:'babysitter', art:'sitter', person:true },
  tutor:{ n:'Tutors', one:'tutor', art:'tutoring' },
  plumber:{ n:'Plumbers', one:'plumber', art:'plumber' },
  electrician:{ n:'Electricians', one:'electrician', art:'electrician' },
  roofer:{ n:'Roofers', one:'roofer', art:'roofer' },
  lawn:{ n:'Lawn care', one:'lawn service', art:'lawn' },
  reno:{ n:'Renovation', one:'contractor', art:'renovation' },
  other:{ n:'Something else', one:'local business', art:'neighborhood' },
};
const an = w => (/^[aeiou]/.test(w) ? 'an ' : 'a ') + w;
/* Example businesses, 555-01xx numbers. c = comments: [who, text, would hire again, date]. Newest first. */
const SEED = [
  { id:'heron', n:'Blue Heron Plumbing', k:'plumber', ph:'(512) 555-0142', c:[
    ['priya', 'Came the same day for a burst pipe under the sink. Cleaned up after himself too.', true, 'Jul 24'],
    ['omar', 'Fair price on a new water heater. He walked me through the options first.', true, 'Jun 30'],
    ['rosa', 'Fixed our slow drain in 20 minutes.', true, 'May 11'],
    ['kim', 'Good work, but he came two hours late. Call ahead.', false, 'Apr 2']] },
  { id:'porch', n:'Porchlight Plumbing', k:'plumber', ph:'(512) 555-0117', c:[['mara', 'Replaced two faucets on a Saturday. No weekend fee.', true, 'Jul 6']] },
  { id:'wire', n:'Bright Wire Electric', k:'electrician', ph:'(512) 555-0163', c:[
    ['elena', 'Put in our car charger. Handled the permit for us.', true, 'Jul 19'], ['dev', 'Quick to answer texts and on time.', true, 'Mar 8']] },
  { id:'acre', n:'Green Acre Lawn Care', k:'lawn', ph:'(512) 555-0128', c:[
    ['nina', 'Every other Friday, and they always close the gate for the dog.', true, 'Jul 21'],
    ['jess', 'They saved our yard after the freeze.', true, 'Jun 14'], ['rosa', 'Easy to pause when we travel.', true, 'May 29']] },
  { id:'oaks', n:'Two Oaks Remodeling', k:'reno', ph:'(512) 555-0185', c:[
    ['aisha', 'Did our kids’ bathroom in three weeks. Stayed on budget.', true, 'Jul 12'], ['kim', 'Built our mudroom lockers. Lovely work.', true, 'Feb 20']] },
  { id:'carter', n:'Ms. Carter Tutoring', k:'tutor', ph:'(512) 555-0151', c:[
    ['mara', 'Zoe asks when Ms. Carter is coming back. Math finally makes sense to her.', true, 'Jul 17'],
    ['aisha', 'Patient with reading. She sends a short note after every lesson.', true, 'Jun 3']] },
  { id:'taylor', n:'Taylor', k:'sitter', c:[['priya', 'Great with bedtime. Leo asks for her by name.', true, 'Jul 22'], ['nina', 'Always early, and the kitchen is clean when we get home.', true, 'May 5']] },
  { id:'jamie', n:'Jamie', k:'sitter', c:[['aisha', 'Good with babies and older kids. Has her own car.', true, 'Jul 2']] },
];
/* What a business lookup would return while a parent types (Google Places, same source as the neighborhood list). */
const PLACES = [['Summit Ridge Roofing', 'roofer', '(512) 555-0176'], ['Sunny Side Roofing', 'roofer', '(512) 555-0104'], ['Steady Hand Handyman', 'other', '(512) 555-0139'],
  ['Clear Creek Pool Care', 'other', '(512) 555-0198'], ['Little Scholars Tutoring', 'tutor', '(512) 555-0110']];
const HOODS = [['Circle C Ranch', '214 families · 0.3 miles away'], ['Meridian', '38 families · 1.1 miles away'], ['Avana', '52 families · 1.4 miles away'], ['Legend Oaks', '27 families · 1.9 miles away']];
let BIZ = [], hidden = new Set(), asked = new Set(), hood = HOOD;

const members = () => HOODS.find(h => h[0] === hood)[1].split(' ')[0] + ' members';
const digitsOf = v => v.replace(/\D/g, '').replace(/^1(?=\d{10}$)/, '');
const byId = id => BIZ.find(b => b.id === id);
const art = (k, sm) => `<span class="dc-art${sm ? ' sm' : ''}"><img src="${ART}${KINDS[k].art}.webp" alt=""></span>`;
const recs = b => b.c.filter(c => c[2]).map(c => c[0]);
const who = k => k === 'me' ? 'You' : X.FAM[k].n;
const list = k => BIZ.filter(b => k === 'all' || b.k === k).sort((a, b) => recs(b).length - recs(a).length);
const recTxt = b => { const r = recs(b); if (!r.length) return 'No recommendations yet'; const me = r.includes('me');
  if (r.length === 1) return me ? 'You recommend them' : `${who(r[0])} recommends them`;
  return me ? `You and ${r.length - 1} ${r.length === 2 ? 'neighbor' : 'neighbors'} recommend them` : `${r.length} neighbors recommend them`; };
const faces = b => { const r = recs(b); return r.length ? `<div class="faces"><span aria-hidden="true">${r.slice(0, 3).map(k => X.av(k, 24)).join('')}</span><span>${recTxt(b)}</span></div>` : ''; };
const tel = b => 'tel:+1' + b.ph.replace(/\D/g, ''), sms = b => `sms:+1${b.ph.replace(/\D/g, '')}?&body=${encodeURIComponent(`Hi, my neighbor in ${hood} recommended you.`)}`;
const visible = b => b.c.filter(c => !hidden.has(b.id + c[0]));

/* ---------- header parts the Events page asks for ---------- */
const lead = () => DIR === 'a' ? '<span class="me" aria-hidden="true"></span>' : '<button type="button" class="dc-back" data-dc="home" aria-label="Back to Discovery"><i class="ph ph-caret-left"></i></button>';
const title = () => DIR === 'a' ? 'Discovery' : 'Events';
const tabs = on => DIR !== 'a' ? '' : `<div class="dc-tabs" role="tablist">${[['events', 'Events', 'week'], ['services', 'Services', 'plumber']].map(([k, n, i]) =>
  `<button type="button" role="tab" data-dc="${k}" class="${on === k ? 'on' : ''}" aria-selected="${on === k}"><img src="${ART}${i}.webp" alt="">${n}</button>`).join('')}</div>`;
const header = ({ t = 'Discovery', sub = joined ? hood : 'Near South Austin', backTo } = {}) => `<div class="db"><div class="dbhead">
  ${backTo ? `<button type="button" class="dc-back" data-dc="${backTo}" aria-label="Back"><i class="ph ph-caret-left"></i></button>` : '<span class="me" aria-hidden="true"></span>'}
  <div class="mid"><b>${t}</b><small>${sub}</small></div>
  <button type="button" class="ev-view" data-plus aria-label="Add"><i class="ph-bold ph-plus"></i></button></div></div>`;
const search = ph => `<label class="ct-search dc-search"><i class="ph ph-magnifying-glass"></i><input data-q value="${X.esc(query)}" placeholder="${ph}" aria-label="Search Discovery" autocomplete="off">${query ? '<button type="button" data-clear aria-label="Clear search"><i class="ph ph-x"></i></button>' : ''}</label>`;
const chips = (withEvents) => `<div class="tscroll dc-chips" role="tablist" aria-label="Kind">${[['all', 'Everything'], ...Object.entries(KINDS).filter(([k]) => (withEvents || k !== 'events') && (k !== 'other' || list('other').length)).map(([k, v]) => [k, v.n])]
  .map(([k, n]) => `<button type="button" class="chip${kind === k ? ' sel' : ''}" role="tab" aria-selected="${kind === k}" data-kind="${k}">${n}</button>`).join('')}</div>`;

/* ---------- cards ---------- */
function bizCard(b){
  const top = visible(b).find(c => c[1]), p = KINDS[b.k].person;
  const cta = p ? (asked.has(b.id) ? `<button type="button" class="btn dn3go ghost" data-biz="${b.id}">Asked ${who(introOf(b))}</button>` : recs(b)[0] === 'me' ? '' : `<button type="button" class="btn dn3go" data-intro="${b.id}">Ask for an intro</button>`)
    : `<a class="dn3link" href="${sms(b)}"><i class="ph ph-chat-circle"></i>Text</a><a class="btn dn3go" href="${tel(b)}">Call</a>`;
  return `<article class="card dc-card" data-biz="${b.id}" role="button" tabindex="0" aria-label="${X.esc(b.n)}, details">
    <div class="dc-row">${art(b.k)}<div><b class="ev-title">${X.esc(b.n)}</b><div class="ev-sub">${b.k === 'other' ? 'Local business' : KINDS[b.k].n.replace(/s$/, '')}</div></div></div>${faces(b)}
    ${top ? `<p class="dc-quote"><b>${who(top[0])}:</b> ${X.esc(top[1])}</p>` : ''}
    ${cta ? `<div class="dn3cta">${cta}</div>` : ''}</article>`;
}
const introOf = b => recs(b).find(k => k !== 'me') || b.c[0][0];
const emptyKind = k => { const K = KINDS[k], nm = k === 'other' ? 'local businesses' : K.n.toLowerCase(); return `<article class="card dc-empty"><img src="${ART}${K.art}.webp" alt=""><b>No ${nm} yet</b>
  <p class="bp">Nobody in ${hood} has added one. Ask your neighbors, or add someone you’ve used.</p>
  <button type="button" class="btn" data-ask="${k}">Ask ${hood}</button><button type="button" class="btn ghost" data-add="${k}">Add ${an(K.one)}</button></article>`; };
const joinCard = () => `<article class="card dc-empty"><img src="${ART}neighborhood.webp" alt=""><b>See who your neighbors use</b>
  <p class="bp">Join your neighborhood to see the plumbers, tutors and sitters families near you recommend.</p><button type="button" class="btn" data-join>Find my neighborhood</button></article>`;
function results(){
  const w = query.trim().toLowerCase(), hit = s => s.toLowerCase().includes(w);
  const ks = Object.entries(KINDS).filter(([k, v]) => k !== 'other' && (hit(v.n) || (v.one && hit(v.one)))).map(([k]) => k);
  const bs = joined ? BIZ.filter(b => hit(b.n) || ks.includes(b.k) || visible(b).some(c => hit(c[1]))) : [];
  const es = X.events.filter(e => !e.inv && !e.invite && (hit(e.t) || hit(e.place)) && X.dates(e).length);
  const empty = ks.filter(k => k !== 'events' && !list(k).length);
  if (!joined && ks.some(k => k !== 'events')) return joinCard();
  if (!bs.length && !es.length && empty.length) return emptyKind(empty[0]);
  if (!bs.length && !es.length) return `<article class="card dc-empty"><img src="${ART}messages.webp" alt=""><b>Nothing for “${X.esc(query.trim())}” yet</b><p class="bp">${joined ? 'A neighbor may know someone.' : 'Try another word.'}</p>
    ${joined ? `<button type="button" class="btn" data-ask="other">Ask ${hood}</button><button type="button" class="btn ghost" data-add="other">Add a business</button>` : ''}</article>`;
  return (bs.length ? `<div class="dc-h"><b>From your neighbors</b></div>${bs.map(bizCard).join('')}` : '') + (es.length ? `<div class="dc-h"><b>Events</b></div>${es.map(eventRow).join('')}` : '');
}
const eventRow = e => { const iso = X.dates(e)[0]; return `<article class="card dc-card" data-event="${e.id}" data-on="${iso}" role="button" tabindex="0" aria-label="${X.esc(e.t)}, details"><div class="dnrow"><div class="thumb" style="background-image:url('assets/${e.ph}')"></div>
  <div><div class="ev-when">${X.shortDay(iso)} · ${X.startTxt(e)}</div><b class="ev-title">${e.t}</b><div class="ev-sub">${e.place}</div></div></div></article>`; };

/* ---------- pages ---------- */
function home(){
  const tile = ([k, v]) => { const n = k === 'events' ? X.week() : list(k).length;
    return `<button type="button" class="tile" data-tile="${k}"><span class="clay"><img src="${ART}${v.art}.webp" alt=""></span><b>${v.n}</b><small>${k === 'events' ? n + ' this week' : !joined ? 'From neighbors' : n ? `${n} recommended` : 'None yet'}</small></button>`; };
  const newest = BIZ.slice().sort((a, b) => (b.at || 0) - (a.at || 0) || new Date(b.c[0][3] + ' 2026') - new Date(a.c[0][3] + ' 2026')).slice(0, 3);
  return `<div class="dc-top">${header()}${search('Search plumber, tutor, splash pad')}</div>${query ? results() : `
    <div class="tiles">${Object.entries(KINDS).filter(([k]) => k !== 'other').map(tile).join('')}</div>
    ${!joined ? `<div class="dc-h"><b>Your neighborhood</b></div>${joinCard()}` : BIZ.length ? `<div class="dc-h"><b>New from neighbors</b><button type="button" data-tile="all">See all ${BIZ.length}</button></div>${newest.map(bizCard).join('')}`
      : `<div class="dc-h"><b>New from neighbors</b></div><article class="card dc-empty"><img src="${ART}neighborhood.webp" alt=""><b>Be the first in ${hood}</b><p class="bp">Add a plumber, tutor or sitter you’ve used and liked. Your neighbors see it here.</p><button type="button" class="btn" data-add="">Add a business</button></article>`}`}`;
}
function kindPage(){
  const rows = list(kind), K = KINDS[kind];
  return `<div class="dc-top">${header({ t:K ? (kind === 'other' ? 'Local businesses' : K.n) : 'From neighbors', backTo:'home', sub:K ? `Recommended in ${hood}` : hood })}${kind === 'all' ? chips() : ''}</div>
    ${rows.length ? rows.map(bizCard).join('') : emptyKind(kind)}
    ${kind === 'sitter' ? sitterLink() : ''}${rows.length && K && !K.person ? `<div class="dc-h"><span class="dc-sub">Not seeing the right one?</span><button type="button" data-ask="${kind}">Ask ${hood}</button></div>` : ''}`;
}
const sitterLink = () => `<a class="cardrow" style="text-decoration:none;color:inherit;background:#fff" href="https://sprout-assist-tasks.vercel.app/?open=assist"><img src="assets/assist-clover-knit.png" alt="" width="28" height="28"><span>Already have sitters?<small>Sprout Assist texts them in your order</small></span><i class="ph ph-caret-right"></i></a>`;
const services = () => `<div class="dc-top">${header()}${tabs('services')}<div style="height:10px"></div>${search('Search plumber, tutor, roofer')}${query ? '' : chips()}</div>
  ${!joined ? joinCard() : query ? results() : list(kind).length ? list(kind).map(bizCard).join('') + (kind === 'sitter' ? sitterLink() : '') : emptyKind(kind === 'all' ? 'other' : kind)}`;
function feed(){
  const ask = `<button type="button" class="card dc-ask" data-ask="other">${X.av('me', 36)}<span>Ask ${hood} for a recommendation</span><i class="ph ph-paper-plane-tilt"></i></button>`;
  const rec = b => { const c = visible(b)[0]; return c ? `<article class="card"><div class="dc-who">${X.av(c[0], 36)}<span><b>${who(c[0])}</b> ${c[2] ? (c[0] === 'me' ? 'recommend' : 'recommends') : 'commented on'} ${KINDS[b.k].person ? 'a babysitter' : an(KINDS[b.k].one)}<small>${c[3]}</small></span></div>
    ${c[1] ? `<p class="bp" style="margin-bottom:10px">${X.esc(c[1])}</p>` : ''}<button type="button" class="dc-mini" data-biz="${b.id}">${art(b.k, 1)}<span><b>${X.esc(b.n)}</b><small>${recTxt(b)}</small></span><i class="ph ph-caret-right"></i></button></article>` : ''; };
  const roof = list('roofer').length ? '' : `<article class="card"><div class="dc-who">${X.av('omar', 36)}<span><b>Omar</b> is looking for a roofer<small>Today</small></span></div><p class="bp" style="margin-bottom:0">We found a leak over the garage. Who did yours after the hail?</p>
    <div class="dn3cta"><span class="ev-from">No answers yet</span><button type="button" class="btn dn3go" data-add="roofer">Recommend one</button></div></article>`;
  const movie = X.events.find(e => e.id === 'movie');
  const items = kind === 'all' ? [roof, ...list('all').sort((a, b) => new Date(b.c[0][3] + ' 2026') - new Date(a.c[0][3] + ' 2026')).map(rec)] : kind === 'roofer' ? [roof, ...list(kind).map(rec)] : list(kind).map(rec);
  if (kind === 'all') items.splice(2, 0, eventRow(movie));
  return `<div class="dc-top">${header()}${chips(true)}</div>${!joined ? joinCard() : `${ask}<div style="height:10px"></div>${items.join('') || emptyKind(kind)}`}`;
}
function paint(){
  const d = $('#disc'), ev = view === 'events', at = d.scrollTop, cx = $('.dc-chips', d)?.scrollLeft || 0;
  d.hidden = ev; $('#ev').classList.toggle('dc-off', !ev); if (ev) return;
  d.innerHTML = view === 'services' ? services() : view === 'kind' ? kindPage() : DIR === 'c' ? feed() : home();
  d.scrollTop = at; const c = $('.dc-chips', d); if (c){ c.scrollLeft = cx; const s = $('.sel', c); if (s.offsetLeft + s.offsetWidth > c.scrollLeft + c.clientWidth || s.offsetLeft < c.scrollLeft) c.scrollLeft = s.offsetLeft - 60; }
}
function go(v, k = 'all'){ view = v; kind = k; query = ''; $('#disc').scrollTop = 0; paint(); if (v === 'events') X.render(); $('#disc').scrollTop = 0; }

/* ---------- sheets ---------- */
function bizSheet(id, instant){
  const b = byId(id), mine = b.c.find(c => c[0] === 'me'), p = KINDS[b.k].person, cs = visible(b), from = introOf(b);
  const s = X.sheet({ instant, body:`<div class="dc-bhead">${art(b.k)}<div><div class="btitle">${X.esc(b.n)}</div><small>${b.k === 'other' ? 'Local business' : KINDS[b.k].n.replace(/s$/, '')} · ${recTxt(b)}</small></div></div>
    ${p ? `<div class="ev-meta"><div class="ev-mrow"><i class="ph ph-lock-simple"></i><span><b>${asked.has(id) ? `You asked ${who(from)}` : 'Number is private'}</b><small style="white-space:normal">${asked.has(id) ? `You get ${X.esc(b.n)}’s number once they say yes.` : `${X.esc(b.n)} says yes before anyone gets it.`}</small></span></div></div>`
      : `<div class="ev-meta"><a class="ev-mrow" href="${tel(b)}"><i class="ph ph-phone"></i><span><b>${b.ph}</b><small>Call</small></span><i class="ph ph-caret-right"></i></a><a class="ev-mrow" href="${sms(b)}"><i class="ph ph-chat-circle"></i><span><b>Send a text</b><small>Opens Messages</small></span><i class="ph ph-caret-right"></i></a></div>`}
    <div class="dlabel ev-sheetlabel">${cs.length} ${cs.length === 1 ? 'comment' : 'comments'} from ${hood}</div>
    ${cs.map(c => `<div class="dc-com">${X.av(c[0], 36)}<div><b>${who(c[0])}</b> <small>${c[0] === 'me' ? '' : `${X.FAM[c[0]].kid}’s ${X.FAM[c[0]].rel} · `}${c[3]}</small>${c[1] ? `<p>${X.esc(c[1])}</p>` : ''}${c[2] ? '<span class="dc-rec"><i class="ph-fill ph-check-circle"></i>Would hire again</span>' : ''}</div>
      <button type="button" data-more="${c[0]}" aria-label="${c[0] === 'me' ? 'Edit your comment' : `More about ${who(c[0])}’s comment`}"><i class="ph ph-${c[0] === 'me' ? 'pencil-simple' : 'dots-three'}"></i></button></div>`).join('')}`,
    foot:`<button type="button" class="btn ghost" data-com>${mine ? 'Edit comment' : 'Add a comment'}</button>${p ? (from === 'me' || !recs(b).some(k => k !== 'me') ? '' : asked.has(id) ? '<button type="button" class="btn" data-x>Done</button>' : '<button type="button" class="btn" data-in2>Ask for an intro</button>') : `<a class="btn" href="${tel(b)}">Call</a>`}` });
  $('[data-com]', s.el).onclick = () => commentSheet(id);
  $('[data-in2]', s.el)?.addEventListener('click', () => introSheet(id));
  $$('[data-more]', s.el).forEach(x => x.onclick = () => x.dataset.more === 'me' ? commentSheet(id) : reportSheet(id, x.dataset.more));
}
const againRow = on => `<button type="button" class="pick${on ? ' on' : ''}" data-again aria-pressed="${on}" style="margin-top:8px"><span class="ptx">I’d hire them again<small>Counts as a recommendation</small></span><span class="cb"><i class="ph-bold ph-check"></i></span></button>`;
const bindAgain = el => { const r = $('[data-again]', el); r.onclick = () => { const on = r.classList.toggle('on'); r.setAttribute('aria-pressed', on); r.dispatchEvent(new Event('change', { bubbles:true })); }; return () => r.classList.contains('on'); };
const fine = `<p class="ev-fine">Everyone in ${HOOD} sees this with your name.</p>`;
function commentSheet(id){
  const b = byId(id), mine = b.c.find(c => c[0] === 'me');
  const s = X.sheet({ instant:true, body:`<div class="bh">${art(b.k, 1)}<b>${mine ? 'Edit your comment' : `How was ${X.esc(b.n)}?`}</b></div>
    <textarea class="edt" rows="4" maxlength="400" aria-label="Your comment" placeholder="What did they do, and how did it go?">${mine ? X.esc(mine[1]) : ''}</textarea>${againRow(mine ? mine[2] : false)}${fine.replace(HOOD, hood)}`,
    foot:`${mine ? '<button type="button" class="btn ghost" data-del>Delete</button>' : '<button type="button" class="btn ghost" data-cancel>Cancel</button>'}<button type="button" class="btn" data-save2 disabled>${mine ? 'Save' : 'Post'}</button>` });
  const t = $('textarea', s.el), again = bindAgain(s.el), ok = $('[data-save2]', s.el), check = () => ok.disabled = !t.value.trim() && !again();
  t.oninput = check; s.el.addEventListener('change', check); check();
  ok.onclick = () => { b.c = [['me', t.value.trim(), again(), 'Just now'], ...b.c.filter(c => c[0] !== 'me')]; paint(); bizSheet(id, true); X.toast(mine ? 'Comment saved' : `${hood} can see your comment`); };
  $('[data-cancel]', s.el)?.addEventListener('click', () => bizSheet(id, true));
  $('[data-del]', s.el)?.addEventListener('click', () => { b.c = b.c.filter(c => c[0] !== 'me');
    if (!b.c.length){ BIZ = BIZ.filter(x => x !== b); s.close(); } else bizSheet(id, true); paint(); X.toast('Comment deleted'); });
}
function reportSheet(id, k){
  const s = X.sheet({ instant:true, body:`<div class="bh"><span class="icotile"><i class="ph ph-flag"></i></span><b>Report ${who(k)}’s comment</b></div><p class="bp">${who(k)} won’t know it was you.</p>
    ${['It isn’t true', 'It’s rude or unsafe', 'It’s an ad', 'It shares private details'].map(t => `<button type="button" class="pick" data-r aria-pressed="false"><span class="ptx">${t}</span><span class="cb rd"><i class="ph-bold ph-check"></i></span></button>`).join('')}`,
    foot:'<button type="button" class="btn ghost" data-cancel>Cancel</button><button type="button" class="btn" data-send disabled>Report</button>' });
  $$('[data-r]', s.el).forEach(r => r.onclick = () => { $$('[data-r]', s.el).forEach(x => { x.classList.toggle('on', x === r); x.setAttribute('aria-pressed', x === r); }); $('[data-send]', s.el).disabled = false; });
  $('[data-cancel]', s.el).onclick = () => bizSheet(id, true);
  $('[data-send]', s.el).onclick = () => { hidden.add(id + k); paint(); bizSheet(id, true); X.toast('Reported. You won’t see it anymore'); };
}
function introSheet(id){
  const b = byId(id), from = introOf(b);
  const s = X.sheet({ body:`<div class="dc-bhead">${X.av(from, 56)}<div><div class="btitle">Ask ${who(from)} about ${X.esc(b.n)}</div></div></div>
    <div class="ev-next">${[['ph-chat-circle-dots', `${who(from)} gets your message`, 'In your direct messages'], ['ph-check-circle', `${X.esc(b.n)} says yes first`, 'Sitters choose who gets their number'], ['ph-bell-ringing', 'You get a notification', `With ${X.esc(b.n)}’s number, ready to text`]].map(([i, t, m]) => `<div class="ev-nrow"><i class="ph-fill ${i}"></i><span><b>${t}</b><small>${m}</small></span></div>`).join('')}</div>
    <div class="dlabel ev-sheetlabel">Your message</div><textarea class="edt" rows="3" aria-label="Your message">Hi ${who(from)}, we’re looking for a sitter for Maya and Jake. Could you ask ${X.esc(b.n)} if it’s okay to share their number?</textarea>`,
    foot:`<button type="button" class="btn" data-send>Ask ${who(from)}</button>` });
  $('[data-send]', s.el).onclick = () => { asked.add(id); s.close(); paint(); X.toast(`${who(from)} has your message`); };
}
function addSheet(k0 = '', name0 = ''){
  let pick = null, k = k0 && k0 !== 'other' ? k0 : '';
  const s = X.sheet({ body:`<div class="bh">${art(k || 'other', 1)}<b>Add someone you’ve used</b></div>
    <div class="fields" style="margin-top:0"><label class="field in"><div style="width:100%"><div class="l">Name</div><input data-n value="${X.esc(name0)}" placeholder="Business or person" autocomplete="off"></div></label></div><div class="dc-res" data-res></div>
    <div class="dlabel ev-sheetlabel">What do they do?</div><div class="chips dc-kinds">${Object.entries(KINDS).filter(([x]) => x !== 'events').map(([x, v]) => `<button type="button" class="chip${x === k ? ' sel' : ''}" data-kd="${x}" aria-pressed="${x === k}">${x === 'other' ? v.n : v.one[0].toUpperCase() + v.one.slice(1)}</button>`).join('')}</div>
    <div class="fields" data-phone><label class="field in"><div style="width:100%"><div class="l">Phone</div><input data-ph inputmode="tel" placeholder="(512) 555-0100" autocomplete="off"></div></label></div>
    <p class="ev-fine" data-priv hidden>Neighbors won’t see a number. They ask you for an intro, and the sitter says yes first.</p>
    <div class="dlabel ev-sheetlabel">How was it?</div><textarea class="edt" rows="3" maxlength="400" aria-label="Your comment" placeholder="What did they do, and how did it go?"></textarea>${againRow(true)}${fine.replace(HOOD, hood)}`,
    foot:`<button type="button" class="btn" data-share disabled>Share with ${hood}</button>` });
  const n = $('[data-n]', s.el), ph = $('[data-ph]', s.el), res = $('[data-res]', s.el), ok = $('[data-share]', s.el), again = bindAgain(s.el);
  const digits = () => digitsOf(ph.value).length, person = () => !!k && !!KINDS[k].person;
  const check = () => { $('[data-phone]', s.el).hidden = person(); $('[data-priv]', s.el).hidden = !person(); ok.disabled = !n.value.trim() || !k || (!person() && digits() !== 10); };
  const setKind = x => { k = x; $$('[data-kd]', s.el).forEach(c => { c.classList.toggle('sel', c.dataset.kd === x); c.setAttribute('aria-pressed', c.dataset.kd === x); }); $('.bh img', s.el).src = `${ART}${KINDS[x].art}.webp`; check(); };
  const look = () => { const w = n.value.trim().toLowerCase(); pick = null;
    const here = w.length > 1 ? BIZ.filter(b => b.n.toLowerCase().includes(w)) : [], near = w.length > 1 ? PLACES.filter(p => p[0].toLowerCase().includes(w) && !BIZ.some(b => b.n === p[0])) : [];
    res.innerHTML = here.map(b => `<button type="button" class="ct-row" data-here="${b.id}">${art(b.k, 1)}<span><b>${X.esc(b.n)}</b><small>Already here. Add your comment</small></span><i class="ph ph-caret-right"></i></button>`).join('')
      + near.map(p => `<button type="button" class="ct-row" data-near="${PLACES.indexOf(p)}">${art(p[1], 1)}<span><b>${p[0]}</b><small>${p[2]}</small></span></button>`).join('');
    $$('[data-here]', res).forEach(b => b.onclick = () => commentSheet(b.dataset.here));
    $$('[data-near]', res).forEach(b => b.onclick = () => { const p = PLACES[b.dataset.near]; n.value = p[0]; ph.value = p[2]; res.innerHTML = ''; setKind(p[1]); });
    check(); };
  n.oninput = look; ph.oninput = check; $$('[data-kd]', s.el).forEach(c => c.onclick = () => setKind(c.dataset.kd)); if (name0) look(); check();
  ok.onclick = () => {
    const same = BIZ.find(b => b.n.toLowerCase() === n.value.trim().toLowerCase() && b.k === k), row = ['me', $('textarea', s.el).value.trim(), again(), 'Just now'];
    if (same) same.c = [row, ...same.c.filter(c => c[0] !== 'me')];
    else { const d = digitsOf(ph.value); BIZ.push({ id:'n' + Date.now(), n:n.value.trim(), k, ph:person() ? '' : `(${d.slice(0, 3)}) ${d.slice(3, 6)}-${d.slice(6)}`, at:Date.now(), c:[row] }); }
    s.close(); if (chat) closeChat(); if (view === 'events' || DIR !== 'b') { view = DIR === 'a' ? 'services' : 'home'; kind = 'all'; } else if (view === 'kind' && kind !== 'all') kind = k;
    query = ''; paint(); X.toast(`${hood} can see it now`); };
}
function plusSheet(){
  const row = (d, i, t, m) => `<button type="button" class="pick ev-way" ${d}><img class="ev-wayart" src="${i}" alt=""><span class="ptx">${t}<small>${m}</small></span><i class="ph ph-caret-right"></i></button>`;
  const s = X.sheet({ body:`<div class="btitle" style="margin-bottom:12px">Add to Discovery</div>${row('data-1', ART + 'neighborhood.webp', 'Someone you’ve used', 'A plumber, tutor, sitter or any local business')}${row('data-2', ART + 'messages.webp', `Ask ${hood}`, 'Post in your neighborhood chat')}${row('data-3', ART + 'week.webp', 'An event', 'Invite a class, a club or families you know')}` });
  $('[data-1]', s.el).onclick = () => addSheet(KINDS[kind] ? kind : ''); $('[data-2]', s.el).onclick = () => askSheet(KINDS[kind] ? kind : 'other');
  $('[data-3]', s.el).onclick = () => location.assign('https://sprout-assist-tasks.vercel.app/create-event/?from=events&return=' + encodeURIComponent('/events/'));
}
function askSheet(k){
  const word = k === 'other' ? (query.trim() || '') : KINDS[k].one;
  const s = X.sheet({ body:`<div class="dc-bhead"><img src="${ART}neighborhood-avatar.webp" width="56" height="56" alt=""><div><div class="btitle">Ask ${hood}</div><small>Posts in your neighborhood chat · ${members()}</small></div></div>
    <textarea class="edt" rows="3" aria-label="Your question" placeholder="Who are you looking for?">${word ? `Does anyone have ${an(X.esc(word))} they like?` : ''}</textarea>`, foot:'<button type="button" class="btn" data-post>Post in chat</button>' });
  const t = $('textarea', s.el), b = $('[data-post]', s.el), c = () => b.disabled = !t.value.trim(); t.oninput = c; c();
  b.onclick = () => { s.close(); openChat(t.value.trim(), k); };
}
function joinSheet(){
  const s = X.sheet({ body:`<div class="btitle">Let’s find your people</div><p class="bp">4 neighborhoods near 78739. Tap yours.</p>${HOODS.map(([n, m]) => `<button type="button" class="dc-place" data-h="${n}"><span><b>${n}</b><small>${m}</small></span><i class="ph ph-caret-right"></i></button>`).join('')}` });
  $$('[data-h]', s.el).forEach(b => b.onclick = () => { hood = b.dataset.h; joined = true; if (hood !== HOOD) BIZ = []; s.close(); paint(); X.toast(`You joined ${hood}`); });
}

/* ---------- the neighborhood chat: the real Sprout class chat, with the one neighborhood icon ---------- */
function openChat(text, k){
  closeChat();
  const screen = document.createElement('section'), log = document.createElement('div');
  screen.className = 'jc-screen ev-thread'; screen.setAttribute('aria-label', hood + ' chat'); log.className = 'jc-log'; log.setAttribute('role', 'log');
  const msgs = hood === HOOD ? [X.msgRow('jess', 'Lost a blue scooter at the park on La Crosse. Anyone see it?'), X.msgRow('dev', 'Pool opens Saturday at 10.')] : [];
  const draw = () => { log.innerHTML = msgs.join(''); log.scrollTop = log.scrollHeight; $$('[data-biz]', log).forEach(b => b.onclick = () => bizSheet(b.dataset.biz)); };
  chat = { screen }; const me = chat;
  window.mountSproutThread(screen, log, { title:hood, subtitle:members(), photo:ART + 'neighborhood-avatar.webp', back:() => { closeChat(); paint(); }, send:x => { msgs.push(X.msgRow('me', x)); draw(); } });
  $('#phone').append(screen); if (text) msgs.push(X.msgRow('me', text)); draw();
  if (k === 'roofer' && hood === HOOD && !list('roofer').length){
    setTimeout(() => { if (chat !== me) return; msgs.push(X.msgRow('rosa', 'We used Summit Ridge after the hail in May. Adding them to Discovery now.')); draw(); }, 1700);
    setTimeout(() => { if (chat !== me || list('roofer').length) return;
      BIZ.push({ id:'summit', n:'Summit Ridge Roofing', k:'roofer', ph:'(512) 555-0176', at:Date.now(), c:[['rosa', 'New roof in two days after the hail. They dealt with the insurance.', true, 'Just now']] });
      msgs.push(`<div class="jc-msg">${X.av('rosa', 40)}<div class="jc-content" style="width:270px"><small>Rosa added to Discovery</small><button type="button" class="dc-mini" data-biz="summit" style="background:#fff">${art('roofer', 1)}<span><b>Summit Ridge Roofing</b><small>Rosa recommends them</small></span><i class="ph ph-caret-right"></i></button></div></div>`); draw(); }, 3900);
  }
}
function closeChat(){ chat?.screen.remove(); chat = null; }

/* ---------- taps ---------- */
function tap(e){
  const t = e.target.closest('[data-dc],[data-tile],[data-kind],[data-plus],[data-ask],[data-add],[data-intro],[data-join],[data-clear],[data-event],a[href],[data-biz]');
  if (!t || t.closest('.bsheet, .jc-screen') || (!t.closest('#disc') && !t.dataset.dc)) return;
  const d = t.dataset;
  if (t.matches('a[href]')) return;
  if (d.dc) return go(d.dc);
  if (d.tile || d.kind){ const k = d.tile || d.kind; if (k === 'events') return go('events');
    if (!joined) return joinSheet(); if (d.kind){ kind = k; $('#disc').scrollTop = 0; return paint(); } return go('kind', k); }
  if (d.plus != null) return joined ? plusSheet() : joinSheet();
  if (d.ask) return askSheet(d.ask);
  if (d.add != null) return addSheet(d.add, d.add === 'other' ? query.trim() : '');
  if (d.intro) return introSheet(d.intro);
  if (d.join != null) return joinSheet();
  if (d.clear != null){ query = ''; paint(); return $('[data-q]')?.focus(); }
  if (d.event){ go('events'); return X.open(d.event, d.on); }
  if (d.biz) return bizSheet(d.biz);
}
function start(api){
  X = api; BIZ = SEED.map(b => ({ ...b, c:b.c.slice() }));
  $('#phone').addEventListener('click', tap);
  $('#disc').addEventListener('input', e => { if (!e.target.matches('[data-q]')) return; query = e.target.value; const p = e.target.selectionStart; paint(); const i = $('[data-q]'); i.focus(); i.setSelectionRange(p, p); });
  const s = q.get('s') || '', svc = () => { view = DIR === 'a' ? 'services' : DIR === 'b' ? 'kind' : 'home'; };
  if (s === 'services') svc();
  if (s === 'events') view = 'events';
  if (KINDS[s] && s !== 'events'){ svc(); kind = s; }
  if (s === 'nojoin'){ joined = false; if (DIR === 'a') view = 'services'; }
  if (s === 'new'){ BIZ = []; if (DIR === 'a') view = 'services'; }
  if (s === 'search'){ query = 'pipe'; if (DIR === 'a') view = 'services'; }
  if (['biz', 'comment', 'add', 'ask', 'chat', 'intro', 'plus', 'join', 'report'].includes(s) && DIR === 'a') view = 'services';
  if (s === 'join') joined = false;
  paint();
  ({ biz:() => bizSheet('heron', true), comment:() => commentSheet('heron'), add:() => addSheet(), ask:() => askSheet('roofer'), chat:() => openChat('Does anyone have a roofer they like?', 'roofer'),
    intro:() => introSheet('taylor'), plus:plusSheet, join:joinSheet, report:() => reportSheet('heron', 'kim') })[s]?.();
}
return { lead, title, tabs, start };
})();
