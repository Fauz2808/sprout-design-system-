/* Events tab prototype, round 3, 11 Dec 2026.
   Ahmad: keep Events as nearby events, with a day picker, but put a real map on the tab, the way the playdate and
   date night searches in Sprout Assist show places. So: the map IS the tab. Pick a day, see what is on near you,
   swipe the cards or tap a pin. Invitations from your class sit on the same map, so one day reads in one look.

   Parts reused from the live Assist prototype (task-first-assist/app, CSS copied in by build.py):
   the place-search map (OpenStreetMap tiles in .party-map-tiles, .dnlayer, .dnpin photo pins, .dnhome, .dnrecenter,
   .party-map-credit, the same drag), the card carousel (.dncar .card .dnrow .thumb, .dn3cta .dn3link .dn3go),
   the sitter flow's day tiles (.days .dtile), filter chips (.tscroll .chip), the Daily Brief header (.db .dbhead),
   faces (.faces), sheets (.bsheet .bhero .btitle .bsub .fact .pick), toast, tab bar.
   Plans rounds 1 and 2 live in ../plans/ (round 1 in ../plans/v1/).

   Review state comes from the URL hash, never from a control in the phone:
   #today #sat #detail #invite #list #water #area #share #empty */
(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const A = 'assets/';
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WD = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const day = iso => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d); };
const isoOf = t => `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
const addDays = (iso, n) => { const t = day(iso); t.setDate(t.getDate() + n); return isoOf(t); };
const longDay = iso => { const t = day(iso); return `${WD[t.getDay()]}, ${t.toLocaleDateString('en-US', { month:'long' })} ${t.getDate()}`; };
const TODAY = '2026-07-27';                 // Monday, July 27, 9:41 AM: the same morning as the Daily Brief demo
const DAYS = Array.from({ length:14 }, (_, i) => addDays(TODAY, i));
const names = list => list.length < 2 ? list.join('') : list.slice(0, -1).join(', ') + ' and ' + list[list.length - 1];
const cap = s => s[0].toUpperCase() + s.slice(1);

/* the family: South Austin, two kids (ages from the Sprout profile) */
const HOME = [30.20, -97.83];
const KIDS = [['Maya', 7], ['Jake', 5]];
const CLASSES = [['Miss Taylor’s class', 'Maya · 22 families'], ['Miss Poole’s class', 'Jake · 19 families']];

/* ---------- what the discovery feed found (examples at real Austin places) + class invitations ----------
   on: weekdays (0 = Sun) or exact dates. ages: [min, max]. cls: class parents who saved it (faces). */
const EVENTS = [
  { id:'splash', t:'Splash pad mornings', place:'Dick Nichols District Park', c:[30.2063, -97.8545], ph:'playdate/dick-nichols.webp', cat:'water',
    on:[0, 1, 2, 3, 4, 5, 6], time:'9:00 AM to 12:00 PM', price:'Free', ages:[1, 10], cls:['elena'],
    about:'The splash pad runs every summer morning. Shade, restrooms and a big playground right next to it.' },
  { id:'gym', t:'Open gym for little ones', place:'The Little Gym · Austin South', c:[30.20745, -97.81564], ph:'party-venues/little-gym.webp', cat:'indoor',
    on:[1, 3, 5], time:'3:30 to 4:30 PM', price:'$12', ages:[3, 6], cls:[],
    about:'Mats, bars and a ball pit with a coach leading games. Socks on. Parents stay in the room.' },
  { id:'paint', t:'Kids’ painting class', place:'Little Easel Studio', c:[30.2466, -97.7510], ph:'figma/lakeside-art.jpg', cat:'arts',
    on:[1, 3], time:'10:30 AM to 12:00 PM', price:'$18', ages:[5, 10], cls:['aisha'],
    about:'Easels, aprons and a new painter each week. Every kid takes home a finished canvas.' },
  { id:'story', t:'Story time under the oaks', place:'Mary Moore Searight Park', c:[30.1676, -97.7957], ph:'playdate/mary-moore.webp', cat:'out',
    on:[1, 2, 4], time:'10:00 to 10:45 AM', price:'Free', ages:[2, 7], cls:[],
    about:'Picture books and songs on blankets in the shade, then the playground. Bring a blanket.' },
  { id:'clay', t:'Clay for little hands', place:'Mud Pie Pottery', c:[30.2349, -97.7924], ph:'figma/muddy-hands.jpg', cat:'arts',
    on:[2, 6], time:'11:00 AM to 12:30 PM', price:'$25', ages:[4, 9], cls:['priya', 'aisha'],
    about:'Kids pinch and paint a small bowl. The studio fires it and it is ready to pick up a week later.' },
  { id:'tinker', t:'Tinker Tuesday', place:'Thinkery', c:[30.29777, -97.70554], ph:'party-venues/thinkery.webp', cat:'indoor',
    on:[2], time:'9:00 AM to 12:00 PM', price:'$15', ages:[3, 11], cls:[],
    about:'Build stations with motors, ramps and lights. Kids can drop in and out all morning.' },
  { id:'swim', t:'Family swim night', place:'Deep Eddy Pool', c:[30.2775, -97.7732], ph:'figma/barton-swim.jpg', cat:'water',
    on:[3, 5], time:'6:00 to 8:00 PM', price:'$4 per kid', ages:[0, 17], cls:['priya'],
    about:'The shallow end is set aside for families. Lifeguards on duty, floaties welcome.' },
  { id:'climb', t:'Kids’ climbing hour', place:'Bouldering Project · Westgate', c:[30.231, -97.796], ph:'party-venues/westgate.webp', cat:'sports',
    on:[1, 4, 6], time:'4:00 to 5:00 PM', price:'$22', ages:[6, 12], cls:[],
    about:'Staff set easy routes and run climbing games. Climbing shoes are included.' },
  { id:'movie', t:'Movie in the park', place:'Zilker Park', c:[30.26768, -97.76661], ph:'party-venues/zilker-park.webp', cat:'out',
    on:['2026-07-31', '2026-08-07'], time:'8:30 to 10:30 PM', price:'Free', ages:[0, 17], cls:['priya', 'elena'],
    about:'A family movie on the big lawn after sunset. Bring chairs or a blanket. Food trucks from 7 PM.' },
  { id:'creek', t:'Creek explorers walk', place:'Barton Creek Greenbelt', c:[30.2475, -97.7859], ph:'camp/creekside.webp', cat:'out',
    on:[6], time:'8:30 to 10:00 AM', price:'Free', ages:[5, 12], cls:['aisha', 'elena'],
    about:'A guide walks families along the creek to look for crawfish, tadpoles and fossils. Wear shoes that can get wet.' },
  { id:'soccer', t:'Free soccer clinic', place:'Garrison Park', c:[30.2104, -97.8053], ph:'league-photo.webp', cat:'sports',
    on:[6], time:'9:00 to 10:00 AM', price:'Free', ages:[4, 10], cls:['priya'],
    about:'SSC Kids coaches run drills and a short game. Bring water and shin guards if you have them.' },
  { id:'zoo', t:'Feeding time tour', place:'Austin Zoo', c:[30.25782, -97.93688], ph:'party-venues/austin-zoo.webp', cat:'out',
    on:[0, 6], time:'10:00 to 11:00 AM', price:'$14 per kid', ages:[2, 12], cls:[],
    about:'A keeper walks the group around feeding time for the goats, tortoises and big cats.' },
  { id:'camp', t:'Pinecrest Day Camp open house', place:'Pinecrest Day Camp', c:[30.21468, -97.86203], ph:'figma/pinecrest-hero.jpg', cat:'out',
    on:['2026-08-01'], time:'10:00 AM to 12:00 PM', price:'Free', ages:[5, 12], cls:['aisha'],
    about:'Meet the counselors, see the creek trail and try the zip line. Fall break weeks open for sign-up that day.' },
  /* invitations: from the class and the school, not from the feed */
  { id:'bash', inv:true, t:'Back to School Bash', place:'Lincoln Elementary', c:[30.22781, -97.81874], ph:'figma/club-cover-3.jpg', cat:'out',
    on:['2026-08-01'], time:'10:00 AM to 1:00 PM', price:'Free', ages:[4, 11], cls:['priya', 'aisha', 'elena'], from:'From Lincoln Elementary',
    about:'Meet the teachers, find your classroom and drop off supplies. Snow cones on the playground.' },
  { id:'leo', inv:true, t:'Leo’s 8th birthday party', place:'Zilker Park', c:[30.2672, -97.7690], ph:'figma/bday-cover-4.jpg', cat:'out',
    on:['2026-08-02'], time:'2:00 to 4:00 PM', price:'', ages:[7, 8], kidsFor:['Maya'], cls:['aisha'], from:'From Priya, Leo’s mom', notify:'Priya',
    about:'Games under the big oak by the playground, then cake. Drop-off or stay, either is fine. No gifts, please.' },
];
const CATS = [['all', 'All'], ['inv', 'Invites'], ['out', 'Outdoors'], ['water', 'Water'], ['arts', 'Arts'], ['indoor', 'Indoor'], ['sports', 'Sports'], ['free', 'Free']];
const FACE = { priya:['Priya', 'priya.webp'], aisha:['Aisha', 'aisha.webp'], elena:['Elena', 'elena.webp'] };
const RADII = [5, 10, 15, 25];

/* ---------- state ---------- */
let S;
const fresh = () => ({ sel:TODAY, cat:'all', mi:15, list:false, feed:true, saved:new Set(), reply:{}, focus:null });
const miles = c => {
  const r = n => n * Math.PI / 180, a = Math.sin(r(c[0] - HOME[0]) / 2) ** 2 + Math.cos(r(HOME[0])) * Math.cos(r(c[0])) * Math.sin(r(c[1] - HOME[1]) / 2) ** 2;
  return 7917.5 * Math.asin(Math.min(1, Math.sqrt(a)));
};
const onDate = (e, iso) => e.on.some(x => typeof x === 'number' ? x === day(iso).getDay() : x === iso);
const startTxt = e => { const f = e.time.split(' to ')[0]; return /AM|PM/.test(f) ? f : f + ' ' + /AM|PM/.exec(e.time)[0]; };
const startMin = e => { const [, h, m, p] = /(\d+):(\d+) (AM|PM)/.exec(startTxt(e)); return (+h % 12 + (p === 'PM' ? 12 : 0)) * 60 + +m; };
const fits = e => (e.kidsFor || KIDS.filter(([, a]) => a >= e.ages[0] && a <= e.ages[1]).map(([n]) => n));
const agesTxt = e => e.ages[0] === 0 && e.ages[1] >= 17 ? 'All ages' : `Ages ${e.ages[0]} to ${e.ages[1]}`;
const byId = id => EVENTS.find(e => e.id === id);
const dayEvents = iso => EVENTS.filter(e => onDate(e, iso) && (e.inv || S.feed) && miles(e.c) <= S.mi && S.reply[e.id] !== 'cant')
  .sort((a, b) => (b.inv ? 1 : 0) - (a.inv ? 1 : 0) || startMin(a) - startMin(b) || miles(a.c) - miles(b.c));
const shown = () => dayEvents(S.sel).filter(e => S.cat === 'all' ? true : S.cat === 'inv' ? e.inv : S.cat === 'free' ? e.price === 'Free' : e.cat === S.cat);
const mine = iso => EVENTS.some(e => onDate(e, iso) && ((e.inv && S.reply[e.id] !== 'cant') || S.saved.has(e.id + '@' + iso)));
const isSaved = e => S.saved.has(e.id + '@' + S.sel);

/* ---------- parts ---------- */
const bg = p => `background-image:url(${A}${p})`;
const faces = e => e.cls.length ? `<div class="faces"><span>${e.cls.map(k => `<i style="${bg(FACE[k][1])}"></i>`).join('')}</span>${names(e.cls.map(k => FACE[k][0]))} ${e.inv ? (e.cls.length > 1 ? 'are' : 'is') + ' going' : 'saved this'}</div>` : '';
/* invite cards: faces and a count only, so the reply buttons fit on one line */
const goingFaces = e => e.cls.length ? `<div class="faces" aria-label="${names(e.cls.map(k => FACE[k][0]))} going"><span>${e.cls.map(k => `<i style="${bg(FACE[k][1])}"></i>`).join('')}</span>${e.cls.length} going</div>` : '';
const fitTxt = e => { const f = fits(e); return f.length ? `Good for ${names(f)}` : ''; };
const head = () => `<div class="db"><div class="dbhead"><span class="me" aria-hidden="true"></span>
  <div class="mid"><b>Events</b><button type="button" class="ev-area" data-area><i class="ph-fill ph-map-pin"></i>Near South Austin · ${S.mi} mi<i class="ph ph-caret-down"></i></button></div>
  <button type="button" class="round" data-view aria-label="${S.list ? 'Show the map' : 'Show a list'}"><i class="ph ${S.list ? 'ph-map-trifold' : 'ph-list-bullets'}"></i></button></div></div>`;
const strip = () => `<div class="days ev-days" data-strip role="tablist" aria-label="Pick a day">${DAYS.map(iso => { const t = day(iso), n = dayEvents(iso).length;
  return `<button type="button" class="dtile${iso === S.sel ? ' on' : ''}" data-day="${iso}" role="tab" aria-selected="${iso === S.sel}" aria-label="${longDay(iso)}, ${n} events">
  <small>${iso === TODAY ? 'Today' : WD[t.getDay()].slice(0, 3)}</small><b>${t.getDate()}</b><em>${mine(iso) ? '•' : ''}</em></button>`; }).join('')}</div>`;
const chips = () => `<div class="tscroll ev-chips" role="tablist" aria-label="Filter">${CATS.map(([k, l]) =>
  `<button type="button" class="chip${S.cat === k ? ' sel' : ''}" data-cat="${k}" role="tab" aria-selected="${S.cat === k}">${l}</button>`).join('')}</div>`;
function card(e){
  const r = S.reply[e.id], cta = e.inv
    ? (r === 'going' ? `<button type="button" class="btn dn3go ev-done" data-change="${e.id}"><i class="ph-bold ph-check"></i>Going</button>`
      : `<button type="button" class="dn3link" data-cant="${e.id}">Can’t go</button><button type="button" class="btn dn3go" data-going="${e.id}">Going</button>`)
    : (isSaved(e) ? `<button type="button" class="btn dn3go ev-done" data-save="${e.id}"><i class="ph-bold ph-check"></i>Saved</button>`
      : `<button type="button" class="btn dn3go" data-save="${e.id}">Save</button>`);
  return `<article class="card ev-card" data-k="${e.id}">
    <div class="dnrow" data-open="${e.id}" role="button" tabindex="0" aria-label="${e.t}, details">
      <div class="thumb" style="${bg(e.ph)}"></div>
      <div><div class="ev-when">${e.inv ? '<em class="gpill">Invite</em>' : ''}<span>${startTxt(e)}${e.price ? ' · ' + e.price : ''}</span></div>
        <b class="ev-title">${e.t}</b>
        <div class="ev-sub">${e.place} · ${miles(e.c).toFixed(1)} mi</div></div></div>
    <div class="dn3cta">${e.inv ? goingFaces(e) : faces(e) ? faces(e) : `<span class="ev-from">${fitTxt(e)}</span>`}${cta}</div></article>`;
}
function emptyCard(){
  return S.feed ? `<article class="card ev-card ev-none"><div class="bh"><span class="icotile"><i class="ph ph-magnifying-glass"></i></span><b>Nothing ${S.cat === 'all' ? '' : 'like this '}near you on ${WD[day(S.sel).getDay()]}</b></div>
      <p class="bp">Try another day${S.cat === 'all' ? '' : ' or All'}, or look farther out.</p>
      <div class="chips">${S.cat === 'all' ? '' : '<button type="button" class="chip" data-cat="all">Show all</button>'}<button type="button" class="chip" data-area>Look farther</button></div></article>`
    : `<article class="card ev-card ev-none"><div class="bh"><span class="icotile"><i class="ph ph-arrows-clockwise"></i></span><b>No events found near you yet</b></div>
      <p class="bp">Sprout looks again tonight. Invitations from your class still show up here.</p>
      <div class="chips"><button type="button" class="chip" data-day="2026-08-01">See Saturday</button></div></article>`;
}

/* ---------- the map: same tiles, pins, drag and recenter as the Assist place search (sitter-v3.js partyMap) ---------- */
const TILE = 256, ZOOM = 12, WORLD = TILE * 2 ** ZOOM;
const px = ([lat, lng]) => { const s = Math.sin(lat * Math.PI / 180); return { x:WORLD * (lng + 180) / 360, y:WORLD * (.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) }; };
let M = null;
function buildMap(host){
  const pts = [HOME, ...EVENTS.map(e => e.c)].map(px);
  const left = Math.floor(Math.min(...pts.map(p => p.x)) / TILE) - 2, top = Math.floor(Math.min(...pts.map(p => p.y)) / TILE) - 2;
  const width = (Math.floor(Math.max(...pts.map(p => p.x)) / TILE) - left + 3) * TILE, height = (Math.floor(Math.max(...pts.map(p => p.y)) / TILE) - top + 3) * TILE;
  host.innerHTML = `<div class="dnlayer"><div class="party-map-tiles" aria-hidden="true"></div></div>
    <button type="button" class="dnrecenter" aria-label="Recenter map"><i class="ph-bold ph-crosshair"></i></button>
    <a class="party-map-credit" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a>`;
  const layer = $('.dnlayer', host), tiles = $('.party-map-tiles', host), have = new Set(), pins = new Map();
  layer.style.width = width + 'px'; layer.style.height = height + 'px';
  const at = c => { const p = px(c); return { x:p.x - left * TILE, y:p.y - top * TILE }; };
  const home = at(HOME);
  layer.insertAdjacentHTML('beforeend', `<span class="dnhome" aria-label="Home" style="left:${home.x}px;top:${home.y}px"><i class="ph-fill ph-house"></i></span>`);
  EVENTS.forEach(e => { const p = at(e.c), b = document.createElement('button');
    b.type = 'button'; b.className = 'dnpin' + (e.inv ? ' ev-inv' : ''); b.dataset.pin = e.id; b.setAttribute('aria-label', e.t);
    b.style.cssText = `left:${p.x}px;top:${p.y}px;${bg(e.ph)}`; b.hidden = true; layer.append(b); pins.set(e.id, b); });
  let cam = [0, 0];
  const paint = () => {
    const W = host.clientWidth, H = host.clientHeight; if (!W) return;
    for (let tx = Math.floor(-cam[0] / TILE); tx < Math.ceil((W - cam[0]) / TILE); tx++)
      for (let ty = Math.floor(-cam[1] / TILE); ty < Math.ceil((H - cam[1]) / TILE); ty++){
        const k = tx + '/' + ty; if (have.has(k)) continue; have.add(k);
        const img = document.createElement('img'); img.alt = ''; img.draggable = false;
        img.style.cssText = `left:${tx * TILE}px;top:${ty * TILE}px`;
        img.src = `https://tile.openstreetmap.org/${ZOOM}/${tx + left}/${ty + top}.png`; tiles.append(img);
      }
  };
  const move = (x, y, instant) => {
    cam = [Math.min(0, Math.max(host.clientWidth - width, x)), Math.min(0, Math.max(host.clientHeight - height, y))];
    paint(); layer.style.transition = instant ? 'none' : ''; layer.style.transform = `translate(${cam[0]}px,${cam[1]}px)`;
  };
  /* center a point in the part of the map that is not under the header or the cards */
  const look = (p, instant) => { const v = viewBox(host); move(host.clientWidth / 2 - p.x, v.top + (v.bottom - v.top) / 2 - p.y, instant); };
  const pick = (id, instant) => {
    pins.forEach((b, k) => { b.classList.toggle('on', k === id); b.setAttribute('aria-pressed', k === id); $('.lbl', b)?.remove();
      if (k === id) b.insertAdjacentHTML('beforeend', `<span class="lbl">${byId(k).t}</span>`); });
    if (!id) return look(home, instant);
    const p = at(byId(id).c), v = viewBox(host), near = Math.abs(p.x - home.x) < host.clientWidth * .38 && Math.abs(p.y - home.y) < (v.bottom - v.top) * .38;
    look(near ? { x:(p.x + home.x) / 2, y:(p.y + home.y) / 2 } : p, instant);
  };
  /* drag: copied from date-night-map.js drag() */
  let st = null, moved = false;
  host.addEventListener('pointerdown', e => { if (e.target.closest('.dnrecenter, a')) return; st = { x:cam[0], y:cam[1], px:e.clientX, py:e.clientY, id:e.pointerId }; moved = false; });
  host.addEventListener('pointermove', e => { if (!st || e.pointerId !== st.id) return; const dx = e.clientX - st.px, dy = e.clientY - st.py;
    if (!moved && Math.hypot(dx, dy) > 6){ moved = true; host.setPointerCapture(e.pointerId); host.classList.add('dragging'); }
    if (moved) move(st.x + dx, st.y + dy, true); });
  const end = () => { st = null; host.classList.remove('dragging'); };
  host.addEventListener('pointerup', end); host.addEventListener('pointercancel', end);
  host.addEventListener('click', e => { if (moved){ e.stopPropagation(); e.preventDefault(); moved = false; } }, true);
  $('.dnrecenter', host).onclick = () => pick(S.focus, false);
  return {
    show(ids){ pins.forEach((b, k) => b.hidden = !ids.includes(k)); },
    pick,
  };
}
function viewBox(host){
  const cards = $('.ev-cards'), h = host.clientHeight;
  const bottom = cards && !cards.hidden ? cards.getBoundingClientRect().top - host.getBoundingClientRect().top - 8 : h;
  return { top:8, bottom:Math.max(120, bottom) };
}

/* ---------- render ---------- */
function render(){
  const root = $('#ev'), list = shown();
  if (!list.some(e => e.id === S.focus)) S.focus = list[0] ? list[0].id : null;
  const left = $('[data-strip]', root)?.scrollLeft;
  root.innerHTML = `<header class="ev-top">${head()}${strip()}${chips()}</header>
    <div class="dnmap party-map ev-map" role="region" aria-label="Map of events near you" tabindex="0"${S.list ? ' hidden' : ''}></div>
    <div class="ev-cards"${S.list ? ' hidden' : ''}><div class="dncar" data-car role="region" aria-label="Events on ${longDay(S.sel)}">${list.length ? list.map(card).join('') : emptyCard()}</div></div>
    <div class="ev-list"${S.list ? '' : ' hidden'}><div class="dlabel ev-daylabel">${longDay(S.sel)} · ${list.length} ${list.length === 1 ? 'event' : 'events'}</div>${list.length ? list.map(card).join('') : emptyCard()}</div>`;
  root.classList.toggle('ev-listmode', S.list);
  const top = $('.ev-top', root), map = $('.ev-map', root);
  map.style.top = top.offsetHeight + 'px';
  const st = $('[data-strip]', root);
  if (left != null) st.scrollLeft = left; else { const t = $('.dtile.on', st); st.scrollLeft = t.offsetLeft - st.offsetLeft - 16; }
  if (S.list){ $('.ev-list', root).style.paddingTop = top.offsetHeight + 'px'; M = null; return; }
  M = buildMap(map);
  M.show(list.map(e => e.id));
  requestAnimationFrame(() => { M.pick(S.focus, true); markCard(S.focus, false); });
  const car = $('[data-car]', root); let tm;
  car.onscroll = () => { clearTimeout(tm); tm = setTimeout(() => {
    const v = car.getBoundingClientRect(), mid = v.left + v.width / 2, cards = $$('.ev-card[data-k]', car); if (!cards.length) return;
    const near = cards.reduce((a, b) => { const d = c => Math.abs(c.getBoundingClientRect().left + c.offsetWidth / 2 - mid); return d(a) < d(b) ? a : b; });
    if (near.dataset.k !== S.focus){ S.focus = near.dataset.k; M.pick(S.focus); markCard(S.focus, false); }
  }, 110); };
}
function markCard(id, scroll){
  const car = $('[data-car]'); if (!car) return;
  $$('.ev-card', car).forEach(c => c.classList.toggle('on', c.dataset.k === id));
  const c = $(`.ev-card[data-k="${id}"]`, car);
  if (scroll && c) car.scrollTo({ left:car.scrollLeft + c.getBoundingClientRect().left - car.getBoundingClientRect().left - (car.clientWidth - c.offsetWidth) / 2, behavior:'smooth' });
}
const refresh = () => render();

/* ---------- sheets ---------- */
function sheet({ body, foot = '', instant = false }){
  $$('#overlays .bsheet').forEach(x => x.remove());
  const scrim = $('#bscrim'), el = document.createElement('section');
  el.className = 'bsheet'; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
  el.innerHTML = `<div class="grab"></div><div class="bbody">${body}</div>${foot ? `<div class="bfoot stack">${foot}</div>` : ''}`;
  $('#overlays').append(el);
  const open = () => { scrim.classList.add('on'); el.classList.add('on'); };
  if (instant){
    el.style.transition = scrim.style.transition = 'none'; open(); el.offsetHeight;
    requestAnimationFrame(() => { el.style.transition = scrim.style.transition = ''; });
  } else requestAnimationFrame(() => requestAnimationFrame(open));
  const close = () => { el.classList.remove('on'); scrim.classList.remove('on'); setTimeout(() => el.remove(), 400); };
  scrim.onclick = close;
  $$('[data-x]', el).forEach(b => b.onclick = close);
  return { el, close };
}
const maps = e => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(e.place + ', Austin, TX')}`;
function detail(id, { instant = false } = {}){
  const e = byId(id), r = S.reply[id], f = fitTxt(e);
  const foot = e.inv
    ? (r === 'going' ? `<button type="button" class="btn" data-x><i class="ph-bold ph-check"></i>Going with ${names(e.kidsFor || KIDS.map(k => k[0]))}</button><button type="button" class="btn ghost" data-cant="${id}">Can’t go after all</button>`
      : `<button type="button" class="btn" data-going="${id}">Going</button><button type="button" class="btn ghost" data-cant="${id}">Can’t go</button>`)
    : `<button type="button" class="btn" data-save="${id}">${isSaved(e) ? '<i class="ph-bold ph-check"></i>Saved to your Daily Brief' : 'Save'}</button>
       <button type="button" class="btn ghost" data-share="${id}"><i class="ph ph-share-fat"></i>Share with a class</button>`;
  const s = sheet({ instant, foot, body:`<div class="bhero" style="${bg(e.ph)}"></div>
    <div class="btitle">${e.t}</div>
    <div class="bsub">${longDay(S.sel)} · ${e.time}</div>
    <div class="fact"><i class="ph ph-map-pin"></i>${e.place} · ${miles(e.c).toFixed(1)} mi<a class="link" href="${maps(e)}" target="_blank" rel="noopener">Directions</a></div>
    ${e.price ? `<div class="fact"><i class="ph ph-ticket"></i>${e.price}</div>` : ''}
    <div class="fact"><i class="ph ph-baby"></i>${agesTxt(e)}${f ? ' · ' + f : ''}</div>
    ${e.inv ? `<div class="fact"><i class="ph ph-envelope-simple"></i>${e.from}</div>` : ''}
    ${faces(e)}
    <p class="bp">${e.about}</p>
    ${e.inv ? '' : '<p class="ev-fine">Found by Sprout. Times and prices can change, so check with the place before you go.</p>'}` });
  bindIn(s);
}
function shareSheet(id, { instant = false } = {}){
  const e = byId(id);
  const s = sheet({ instant, body:`<div class="bh"><span class="icotile"><i class="ph ph-share-fat"></i></span><b>Share with a class</b></div>
    <p class="bp">${e.t} goes to the class chat with a Save button. Nobody has to reply.</p>
    ${CLASSES.map(([n, d], i) => `<button type="button" class="pick${i === 0 ? ' on' : ''}" data-cls="${i}"><span class="ptx">${n}<small>${d}</small></span><span class="cb"><i class="ph-bold ph-check"></i></span></button>`).join('')}`,
    foot:'<button type="button" class="btn" data-post>Share</button><button type="button" class="btn ghost" data-x>Cancel</button>' });
  $$('[data-cls]', s.el).forEach(b => b.onclick = () => b.classList.toggle('on'));
  $('[data-post]', s.el).onclick = () => { const on = $$('[data-cls].on', s.el).map(b => CLASSES[+b.dataset.cls][0]);
    if (!on.length) return toast('Pick a class first'); s.close(); toast(`Shared in ${names(on)} chat`); };
}
function areaSheet({ instant = false } = {}){
  const s = sheet({ instant, body:`<div class="bh"><span class="icotile"><i class="ph ph-map-pin"></i></span><b>Where to look</b></div>
    <p class="bp">Sprout looks around your home in South Austin. Your address stays private.</p>
    <div class="dlabel ev-sheetlabel">How far</div>
    <div class="chips">${RADII.map(m => `<button type="button" class="chip${m === S.mi ? ' sel' : ''}" data-mi="${m}">${m} mi</button>`).join('')}</div>`,
    foot:'<button type="button" class="btn" data-x>Done</button>' });
  $$('[data-mi]', s.el).forEach(b => b.onclick = () => { S.mi = +b.dataset.mi; $$('[data-mi]', s.el).forEach(x => x.classList.toggle('sel', x === b)); refresh(); });
}
/* buttons inside a sheet run the same actions as on the cards */
function bindIn(s){ $$('[data-save],[data-going],[data-cant],[data-share]', s.el).forEach(b => b.onclick = () => {
  const d = b.dataset; if (!d.share) s.close();
  if (d.save) save(d.save); if (d.going) going(d.going); if (d.cant) cant(d.cant); if (d.share) shareSheet(d.share); }); }

/* ---------- actions ---------- */
function save(id){
  const e = byId(id), k = id + '@' + S.sel;
  if (S.saved.has(k)){ S.saved.delete(k); refresh(); return toast('Removed from your Daily Brief'); }
  S.saved.add(k); refresh(); toast(`Saved. It shows on your Daily Brief ${S.sel === TODAY ? 'today' : 'on ' + WD[day(S.sel).getDay()]}`);
}
function going(id){ const e = byId(id); S.reply[id] = 'going'; refresh(); toast(e.notify ? `${e.notify} will see you’re going` : 'You’re going. It’s on your Daily Brief'); }
function cant(id){ const e = byId(id); S.reply[id] = 'cant'; S.focus = null; refresh(); toast(e.notify ? `${e.notify} will see you can’t make it` : 'Removed from your events'); }

let tt;
function toast(msg){ const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2400); }

$('#phone').addEventListener('click', e => {
  const t = e.target.closest('[data-day],[data-cat],[data-view],[data-area],[data-pin],[data-open],[data-save],[data-going],[data-cant],[data-change]');
  if (!t || t.closest('.bsheet')) return;
  const d = t.dataset;
  if (d.day){ S.sel = d.day; S.focus = null; return refresh(); }
  if (d.cat){ S.cat = d.cat; S.focus = null; return refresh(); }
  if (d.view != null){ S.list = !S.list; return refresh(); }
  if (d.area != null) return areaSheet();
  if (d.pin){ S.focus = d.pin; M.pick(d.pin); return markCard(d.pin, true); }
  if (d.save) return save(d.save);
  if (d.going) return going(d.going);
  if (d.cant) return cant(d.cant);
  if (d.change) return detail(d.change);
  if (d.open){ if (!S.list && d.open !== S.focus){ S.focus = d.open; M.pick(d.open); markCard(d.open, true); } return detail(d.open); }
});
$('#phone').addEventListener('keydown', e => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('[role=button]')){ e.preventDefault(); e.target.click(); }
});

/* notched bar edge: copied from task-first-assist/app/app.js (SSC, same geometry) */
(function(){ const nav = document.querySelector('.nav'), svg = nav.querySelector('.notch');
  function draw(){ const W = nav.clientWidth, H = nav.clientHeight, cx = W / 2, r = 32, gap = 6, f = 10;
    const R = r + gap, d = Math.sqrt((R + f) ** 2 - f * f), k = R / (R + f), lx = cx - d, rx = cx + d, tx = d * k, ty = f * k;
    const top = y => `M0,${y} L${lx},${y} A${f},${f} 0 0 1 ${cx - tx},${ty + y} A${R},${R} 0 0 0 ${cx + tx},${ty + y} A${f},${f} 0 0 1 ${rx},${y} L${W},${y}`;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.querySelector('.notch-fill').setAttribute('d', top(0) + ` L${W},${H} L0,${H} Z`); svg.querySelector('.notch-edge').setAttribute('d', top(.5)); }
  draw(); addEventListener('resize', draw); })();

/* ---------- review state from the hash ---------- */
function boot(){
  const want = location.hash.slice(1) || 'today';
  S = fresh();
  $$('#overlays .bsheet').forEach(x => x.remove()); $('#bscrim').classList.remove('on');
  const SAT = '2026-08-01';
  if (['sat', 'detail', 'invite', 'list', 'share'].includes(want)) S.sel = SAT;
  if (want === 'detail' || want === 'share') S.focus = 'creek';
  if (want === 'invite') S.focus = 'bash';
  if (want === 'list') S.list = true;
  if (want === 'water'){ S.sel = '2026-07-29'; S.cat = 'water'; }
  if (want === 'empty') S.feed = false;
  $('#ev').innerHTML = '';   // a new review state starts the day strip on its selected day
  render();
  if (want === 'detail') detail('creek', { instant:true });
  if (want === 'share') shareSheet('creek', { instant:true });
  if (want === 'area') areaSheet({ instant:true });
}
addEventListener('hashchange', boot);
addEventListener('resize', () => { if (M && S) M.pick(S.focus, true); });
boot();
})();
