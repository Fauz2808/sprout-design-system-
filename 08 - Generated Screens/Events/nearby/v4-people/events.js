/* Events tab prototype, round 4, 11 Dec 2026: nearby events on a real map, driven by your community.
   Round 3 (saved in v3-map/) put nearby events on the map. Ahmad + Tony: Sprout's power is the community (schools,
   classes, clubs, subgroups), so the tab answers "where are my people going?" before "what's near me?":
     1 People layers: Everyone / My classes / Lincoln / My clubs. Pins carry a count of your people going, cards show
       their faces, and events rank by how many of your people are going.
     2 Go together: any event becomes a get-together posted in a class or club chat, with an I'm in button.
       Other parents' get-togethers show on your map too, and you join with one tap.

   Parts reused from the live Assist prototype (task-first-assist/app, CSS copied in by build.py):
   the place-search map (OpenStreetMap tiles, .dnlayer, .dnpin, .dnhome, .dnrecenter, .party-map-credit, same drag),
   the card carousel (.dncar .card .dnrow .thumb .dn3cta .dn3link .dn3go), day tiles (.days .dtile), chips, faces,
   sheets (.bsheet .bhero .btitle .bsub .fact .pick .field), toast, tab bar. The class chat and its card are the
   group chat from the carpool ride card (receiver.html .chat .log .m .sys .ride, Tony 7 Dec), copied by build.py.

   Review state comes from the URL hash, never from a control in the phone:
   #today #classes #detail #together #chat #posted #theirs #theirs-chat #clubs #invite #list #filters #area #empty */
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
const shortDay = iso => { const t = day(iso); return `${WD[t.getDay()].slice(0, 3)}, ${MON[t.getMonth()]} ${t.getDate()}`; };
const TODAY = '2026-07-27';                 // Monday, July 27, 9:41 AM: the same morning as the Daily Brief demo
const DAYS = Array.from({ length:14 }, (_, i) => addDays(TODAY, i));
const names = list => list.length < 2 ? list.join('') : list.slice(0, -1).join(', ') + ' and ' + list[list.length - 1];
const bg = p => `background-image:url(${A}${p})`;
const ill = k => `${A}illus/${k}.webp`;

/* ---------- the family and its groups (Tony and Dana at Lincoln Elementary; Maya 7, Jake 5) ---------- */
const HOME = [30.20, -97.83];
const KIDS = [['Maya', 7], ['Jake', 5]];
const SCHOOL = { n:'Lincoln Elementary', on:86 };              // families from the school on Sprout
const GROUPS = {
  taylor:{ n:'Maya’s class', full:'Miss Taylor’s class', size:22, ill:'messages', kind:'class' },
  poole:{ n:'Jake’s class', full:'Miss Poole’s class', size:19, ill:'messages', kind:'class' },
  soccer:{ n:'Lincoln Soccer Club', full:'Club', size:14, ill:'sports', kind:'club' },
  art:{ n:'Art Club', full:'Club', size:9, ill:'club', kind:'club' },
};
/* other Lincoln families (examples). cls = the kid's class if it is one of ours; clubs = shared clubs */
const FAM = {
  priya:{ n:'Priya', kid:'Leo', rel:'mom', cls:'taylor', clubs:['soccer'], ph:'priya.webp' },
  aisha:{ n:'Aisha', kid:'Ava', rel:'mom', cls:'taylor', clubs:['art'], ph:'aisha.webp' },
  elena:{ n:'Elena', kid:'Noah', rel:'mom', cls:'poole', clubs:['soccer'], ph:'elena.webp' },
  mara:{ n:'Mara', kid:'Zoe', rel:'mom', cls:'taylor', clubs:[] },
  nina:{ n:'Nina', kid:'Lily', rel:'mom', cls:'taylor', clubs:['art'] },
  jess:{ n:'Jess', kid:'Owen', rel:'mom', cls:'poole', clubs:['soccer'] },
  dev:{ n:'Dev', kid:'Kai', rel:'dad', cls:'poole', clubs:['soccer'] },
  rosa:{ n:'Rosa', kid:'Mia', rel:'mom', cls:'', clubs:[] },
  omar:{ n:'Omar', kid:'Eli', rel:'dad', cls:'', clubs:[] },
  kim:{ n:'Kim', kid:'Ruby', rel:'mom', cls:'', clubs:[] },
};
const inGroup = (k, g) => FAM[k].cls === g || FAM[k].clubs.includes(g);
const SCOPES = [['all', 'Everyone'], ['classes', 'My classes'], ['school', 'Lincoln'], ['clubs', 'My clubs']];
const inScope = (k, sc) => sc === 'classes' ? !!FAM[k].cls : sc === 'clubs' ? FAM[k].clubs.length > 0 : true;
const groupInScope = (g, sc) => sc === 'all' || sc === 'school' || (g === 'school' ? false : GROUPS[g].kind === (sc === 'classes' ? 'class' : 'club'));
const label = k => { const f = FAM[k]; return `${f.kid}’s ${f.rel}${f.cls ? ' · ' + GROUPS[f.cls].n : f.clubs[0] ? ' · ' + GROUPS[f.clubs[0]].n : ' · Lincoln'}`; };

/* ---------- what is on: the discovery feed (examples at real Austin places), invitations, get-togethers ----------
   on: weekdays (0 = Sun) or dates. go: Lincoln families going (they said I'm in or Going). grp: who an invitation is for. */
const EVENTS = [
  { id:'splash', t:'Splash pad mornings', place:'Dick Nichols District Park', c:[30.2063, -97.8545], ph:'playdate/dick-nichols.webp', cat:'water',
    on:[0, 1, 2, 3, 4, 5, 6], time:'9:00 AM to 12:00 PM', price:'Free', ages:[1, 10], go:['elena', 'jess'],
    about:'The splash pad runs every summer morning. Shade, restrooms and a big playground right next to it.' },
  { id:'gym', t:'Open gym for little ones', place:'The Little Gym · Austin South', c:[30.20745, -97.81564], ph:'party-venues/little-gym.webp', cat:'indoor',
    on:[1, 3, 5], time:'3:30 to 4:30 PM', price:'$12', ages:[3, 6], go:['dev'],
    about:'Mats, bars and a ball pit with a coach leading games. Socks on. Parents stay in the room.' },
  { id:'paint', t:'Kids’ painting class', place:'Little Easel Studio', c:[30.2466, -97.7510], ph:'figma/lakeside-art.jpg', cat:'arts',
    on:[1, 3], time:'10:30 AM to 12:00 PM', price:'$18', ages:[5, 10], go:['aisha', 'nina'],
    about:'Easels, aprons and a new painter each week. Every kid takes home a finished canvas.' },
  { id:'story', t:'Story time under the oaks', place:'Mary Moore Searight Park', c:[30.1676, -97.7957], ph:'playdate/mary-moore.webp', cat:'out',
    on:[1, 2, 4], time:'10:00 to 10:45 AM', price:'Free', ages:[2, 7], go:['mara'],
    about:'Picture books and songs on blankets in the shade, then the playground. Bring a blanket.' },
  { id:'clay', t:'Clay for little hands', place:'Mud Pie Pottery', c:[30.2349, -97.7924], ph:'figma/muddy-hands.jpg', cat:'arts',
    on:[2, 6], time:'11:00 AM to 12:30 PM', price:'$25', ages:[4, 9], go:['nina'],
    about:'Kids pinch and paint a small bowl. The studio fires it and it is ready to pick up a week later.' },
  { id:'tinker', t:'Tinker Tuesday', place:'Thinkery', c:[30.29777, -97.70554], ph:'party-venues/thinkery.webp', cat:'indoor',
    on:[2], time:'9:00 AM to 12:00 PM', price:'$15', ages:[3, 11], go:[],
    about:'Build stations with motors, ramps and lights. Kids can drop in and out all morning.' },
  { id:'swim', t:'Family swim night', place:'Deep Eddy Pool', c:[30.2775, -97.7732], ph:'figma/barton-swim.jpg', cat:'water',
    on:[3, 5], time:'6:00 to 8:00 PM', price:'$4 per kid', ages:[0, 17], go:['priya', 'jess', 'omar'],
    about:'The shallow end is set aside for families. Lifeguards on duty, floaties welcome.' },
  { id:'climb', t:'Kids’ climbing hour', place:'Bouldering Project · Westgate', c:[30.231, -97.796], ph:'party-venues/westgate.webp', cat:'sports',
    on:[1, 4, 6], time:'4:00 to 5:00 PM', price:'$22', ages:[6, 12], go:[],
    about:'Staff set easy routes and run climbing games. Climbing shoes are included.' },
  { id:'movie', t:'Movie in the park', place:'Zilker Park', c:[30.26768, -97.76661], ph:'party-venues/zilker-park.webp', cat:'out',
    on:['2026-07-31', '2026-08-07'], time:'8:30 to 10:30 PM', price:'Free', ages:[0, 17], go:['priya', 'mara', 'elena', 'rosa', 'omar', 'kim'],
    about:'A family movie on the big lawn after sunset. Bring chairs or a blanket. Food trucks from 7 PM.' },
  { id:'creek', t:'Creek explorers walk', place:'Barton Creek Greenbelt', c:[30.2475, -97.7859], ph:'camp/creekside.webp', cat:'out',
    on:[6], time:'8:30 to 10:00 AM', price:'Free', ages:[5, 12], go:[],
    about:'A guide walks families along the creek to look for crawfish, tadpoles and fossils. Wear shoes that can get wet.' },
  { id:'soccer', t:'Free soccer clinic', place:'Garrison Park', c:[30.2104, -97.8053], ph:'league-photo.webp', cat:'sports',
    on:[6], time:'9:00 to 10:00 AM', price:'Free', ages:[4, 10], go:['priya', 'elena', 'jess', 'dev'],
    about:'SSC Kids coaches run drills and a short game. Bring water and shin guards if you have them.' },
  { id:'zoo', t:'Feeding time tour', place:'Austin Zoo', c:[30.25782, -97.93688], ph:'party-venues/austin-zoo.webp', cat:'out',
    on:[0, 6], time:'10:00 to 11:00 AM', price:'$14 per kid', ages:[2, 12], go:[],
    about:'A keeper walks the group around feeding time for the goats, tortoises and big cats.' },
  { id:'camp', t:'Pinecrest Day Camp open house', place:'Pinecrest Day Camp', c:[30.21468, -97.86203], ph:'figma/pinecrest-hero.jpg', cat:'out',
    on:['2026-08-01'], time:'10:00 AM to 12:00 PM', price:'Free', ages:[5, 12], go:['rosa'],
    about:'Meet the counselors, see the creek trail and try the zip line. Fall break weeks open for sign-up that day.' },
  { id:'bash', inv:true, grp:'school', t:'Back to School Bash', place:'Lincoln Elementary', c:[30.22781, -97.81874], ph:'figma/club-cover-3.jpg', cat:'out',
    on:['2026-08-01'], time:'10:00 AM to 1:00 PM', price:'Free', ages:[4, 11], go:['priya', 'aisha', 'elena', 'mara', 'nina', 'rosa', 'kim', 'omar', 'dev'], from:'From Lincoln Elementary',
    about:'Meet the teachers, find your classroom and drop off supplies. Snow cones on the playground.' },
  { id:'leo', inv:true, grp:'taylor', t:'Leo’s 8th birthday party', place:'Zilker Park', c:[30.2672, -97.7690], ph:'figma/bday-cover-4.jpg', cat:'out',
    on:['2026-08-02'], time:'2:00 to 4:00 PM', price:'', ages:[7, 8], kidsFor:['Maya'], go:['aisha', 'mara', 'nina'], from:'From Priya, Leo’s mom', notify:'Priya',
    about:'Games under the big oak by the playground, then cake. Drop-off or stay, either is fine. No gifts, please.' },
];
const CATS = [['all', 'Everything'], ['out', 'Outdoors'], ['water', 'Water'], ['arts', 'Arts'], ['indoor', 'Indoor'], ['sports', 'Sports'], ['free', 'Free']];
const RADII = [5, 10, 15, 25];
/* what each chat already says, so the post lands in a real conversation */
const CHAT_BEFORE = {
  taylor:[['aisha', 'Did anyone pick up a green water bottle at pickup? It’s Ava’s.'], ['priya', 'Found it! Leo has it, I’ll bring it Monday.']],
  poole:[['jess', 'Owen keeps talking about the class fish. Does anyone know its name?'], ['elena', 'Bubbles. Noah told us about 40 times.']],
  soccer:[['dev', 'Practice is at 9 on Saturday this week.'], ['priya', 'Got it, thanks Dev!']],
  art:[['nina', 'Lily loved the clay day. Anyone want to do it again?']],
};

/* ---------- state ---------- */
let S;
const fresh = () => ({ sel:TODAY, scope:'all', cat:'all', mi:15, list:false, feed:true, saved:new Set(), reply:{}, focus:null,
  /* get-togethers, keyed event@date. host 'me' is Tony. Aisha's is already in Maya's class chat. */
  tog:{ 'creek@2026-08-01':{ host:'aisha', g:'taylor', msg:'We’re doing the creek walk Saturday morning. Come find crawfish with us!', meet:'The trailhead by the bridge, 8:20', in:['priya', 'mara'] } } });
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
/* how a parent would say it in a message */
const SAY = { splash:'the splash pad', clay:'the clay class', tinker:'Tinker Tuesday at the Thinkery', camp:'the Pinecrest open house', zoo:'the feeding time tour at the zoo' };
const say = e => SAY[e.id] || 'the ' + e.t[0].toLowerCase() + e.t.slice(1);
const key = (e, iso = S.sel) => e.id + '@' + iso;
const togOf = (e, iso = S.sel) => S.tog[key(e, iso)];
const mineTog = t => t && (t.host === 'me' || t.in.includes('me'));
/* your people going to an event that day, in the current layer (never you) */
const people = (e, sc = S.scope, iso = S.sel) => { const t = togOf(e, iso);
  return [...new Set([...e.go, ...(t ? [t.host, ...t.in] : [])])].filter(k => k !== 'me' && inScope(k, sc)); };
const relevant = (e, iso) => { const t = togOf(e, iso);
  return S.scope === 'all' || people(e, S.scope, iso).length || (e.inv && groupInScope(e.grp, S.scope)) || (t && groupInScope(t.g, S.scope)); };
const dayEvents = iso => EVENTS.filter(e => onDate(e, iso) && (e.inv || S.feed || togOf(e, iso)) && miles(e.c) <= S.mi && S.reply[e.id] !== 'cant' && relevant(e, iso));
const rank = e => (e.inv ? 3000 : 0) + (mineTog(togOf(e)) ? 2000 : togOf(e) ? 1000 : 0) + people(e).length * 10;
const shown = () => dayEvents(S.sel).filter(e => S.cat === 'all' ? true : S.cat === 'free' ? e.price === 'Free' : e.cat === S.cat)
  .sort((a, b) => rank(b) - rank(a) || startMin(a) - startMin(b) || miles(a.c) - miles(b.c));
const mine = iso => EVENTS.some(e => onDate(e, iso) && ((e.inv && S.reply[e.id] === 'going') || S.saved.has(key(e, iso)) || mineTog(togOf(e, iso))));
const isSaved = e => S.saved.has(key(e));

/* ---------- parts ---------- */
const face = k => FAM[k].ph ? `<i style="${bg(FAM[k].ph)}"></i>` : `<i class="n">${FAM[k].n[0]}</i>`;
const stack = (ks, max = 3) => `<span>${ks.slice(0, max).map(face).join('')}${ks.length > max ? `<i class="n">+${ks.length - max}</i>` : ''}</span>`;
const scopeWord = () => ({ all:'', classes:' from your classes', school:' from Lincoln', clubs:' from your clubs' })[S.scope];
const togLine = (e, t) => t.host === 'me' ? `Your get-together · ${t.in.length ? t.in.length + ' in' : 'posted'}`
  : `${FAM[t.host].n}’s get-together · ${GROUPS[t.g].n}`;
const head = () => `<div class="db"><div class="dbhead"><span class="me" aria-hidden="true"></span>
  <div class="mid"><b>Events</b><button type="button" class="ev-area" data-area><i class="ph-fill ph-map-pin"></i>Near South Austin · ${S.mi} mi<i class="ph ph-caret-down"></i></button></div>
  <button type="button" class="round" data-view aria-label="${S.list ? 'Show the map' : 'Show a list'}"><i class="ph ${S.list ? 'ph-map-trifold' : 'ph-list-bullets'}"></i></button></div></div>`;
const strip = () => `<div class="days ev-days" data-strip role="tablist" aria-label="Pick a day">${DAYS.map(iso => { const t = day(iso);
  return `<button type="button" class="dtile${iso === S.sel ? ' on' : ''}" data-day="${iso}" role="tab" aria-selected="${iso === S.sel}" aria-label="${longDay(iso)}">
  <small>${iso === TODAY ? 'Today' : WD[t.getDay()].slice(0, 3)}</small><b>${t.getDate()}</b><em>${mine(iso) ? '•' : ''}</em></button>`; }).join('')}</div>`;
const chips = () => `<div class="tscroll ev-chips" role="tablist" aria-label="Whose events">${SCOPES.map(([k, l]) =>
  `<button type="button" class="chip${S.scope === k ? ' sel' : ''}" data-scope="${k}" role="tab" aria-selected="${S.scope === k}">${l}</button>`).join('')}
  <button type="button" class="chip ev-filter${S.cat === 'all' ? '' : ' sel'}" data-filters><i class="ph ph-sliders-horizontal"></i>${S.cat === 'all' ? 'Filters' : CATS.find(c => c[0] === S.cat)[1]}</button></div>`;
function card(e){
  const r = S.reply[e.id], t = togOf(e), ppl = people(e);
  const who = ppl.map(k => FAM[k].n), whoTxt = who.length > 3 ? `${who.slice(0, 2).join(', ')} and ${who.length - 2} more are going` : `${names(who)} ${who.length === 1 ? 'is' : 'are'} going`;
  const line = t ? `<div class="ev-tog"><i class="ph-fill ph-users-three"></i>${togLine(e, t)}</div>`
    : ppl.length ? `<div class="faces ev-who">${stack(ppl)}<span class="ev-whotxt">${whoTxt}</span></div>`
    : fits(e).length ? `<div class="ev-fit">Good for ${names(fits(e))}</div>` : '';
  const cta = e.inv
    ? (r === 'going' ? `<button type="button" class="btn dn3go ev-done" data-open="${e.id}"><i class="ph-bold ph-check"></i>Going</button>`
      : `<button type="button" class="dn3link" data-cant="${e.id}">Can’t go</button><button type="button" class="btn dn3go" data-going="${e.id}">Going</button>`)
    : t ? (t.host === 'me' ? `<button type="button" class="btn dn3go" data-chat="${key(e)}">Open chat</button>`
        : t.in.includes('me') ? `<button type="button" class="btn dn3go ev-done" data-chat="${key(e)}"><i class="ph-bold ph-check"></i>You’re in</button>`
        : `<button type="button" class="dn3link" data-chat="${key(e)}">See chat</button><button type="button" class="btn dn3go" data-in="${key(e)}">I’m in</button>`)
    : `<button type="button" class="dn3link" data-save="${e.id}"><i class="ph${isSaved(e) ? '-fill' : ''} ph-bookmark-simple"></i>${isSaved(e) ? 'Saved' : 'Save'}</button>
       <button type="button" class="btn dn3go" data-together="${e.id}">Go together</button>`;
  return `<article class="card ev-card${t ? ' ev-hasTog' : ''}" data-k="${e.id}">
    <div class="dnrow" data-open="${e.id}" role="button" tabindex="0" aria-label="${e.t}, details">
      <div class="thumb" style="${bg(e.ph)}"></div>
      <div><div class="ev-when">${e.inv ? '<em class="gpill">Invite</em>' : ''}<span>${startTxt(e)}${e.price ? ' · ' + e.price : ''}</span></div>
        <b class="ev-title">${e.t}</b>
        <div class="ev-sub">${e.place} · ${miles(e.c).toFixed(1)} mi</div>
        ${line}</div></div>
    <div class="dn3cta">${cta}</div></article>`;
}
function emptyCard(){
  if (!S.feed) return `<article class="card ev-card ev-none"><div class="bh"><span class="icotile"><i class="ph ph-arrows-clockwise"></i></span><b>No events found near you yet</b></div>
      <p class="bp">Sprout looks again tonight. Invitations and get-togethers from your groups still show up here.</p>
      <div class="chips"><button type="button" class="chip" data-day="2026-08-01">See Saturday</button></div></article>`;
  if (S.scope !== 'all') return `<article class="card ev-card ev-none"><div class="bh"><span class="icotile"><i class="ph ph-users-three"></i></span><b>Nothing yet${scopeWord()} on ${WD[day(S.sel).getDay()]}</b></div>
      <p class="bp">Pick something under Everyone and tap Go together. You could be the first.</p>
      <div class="chips"><button type="button" class="chip" data-scope="all">See Everyone</button></div></article>`;
  return `<article class="card ev-card ev-none"><div class="bh"><span class="icotile"><i class="ph ph-magnifying-glass"></i></span><b>Nothing like this near you on ${WD[day(S.sel).getDay()]}</b></div>
      <p class="bp">Try another day, or look farther out.</p>
      <div class="chips"><button type="button" class="chip" data-cat="all">Show everything</button><button type="button" class="chip" data-area>Look farther</button></div></article>`;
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
    b.type = 'button'; b.className = 'dnpin'; b.dataset.pin = e.id; b.setAttribute('aria-label', e.t);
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
    /* a pin shows how many of your people are going; a get-together or invite gets the brand ring */
    show(list){ pins.forEach((b, k) => { const e = byId(k), on = list.includes(e); b.hidden = !on; $('.ev-n', b)?.remove();
      b.classList.toggle('ev-ring', on && (!!e.inv || !!togOf(e)));
      const n = on ? people(e).length + (mineTog(togOf(e)) ? 1 : 0) : 0;
      if (n) b.insertAdjacentHTML('beforeend', `<span class="ev-n" aria-hidden="true">${n}</span>`); }); },
    pick,
  };
}
function viewBox(host){
  const cards = $('.ev-cards'), h = host.clientHeight;
  const bottom = cards && !cards.hidden ? cards.getBoundingClientRect().top - host.getBoundingClientRect().top - 8 : h;
  return { top:16, bottom:Math.max(120, bottom) };
}

/* ---------- render ---------- */
function render(){
  const root = $('#ev'), list = shown();
  if (!list.some(e => e.id === S.focus)) S.focus = list[0] ? list[0].id : null;
  const left = $('[data-strip]', root)?.scrollLeft, chipLeft = $('.ev-chips', root)?.scrollLeft;
  root.innerHTML = `<header class="ev-top">${head()}${strip()}${chips()}</header>
    <div class="dnmap party-map ev-map" role="region" aria-label="Map of events near you" tabindex="0"${S.list ? ' hidden' : ''}></div>
    <div class="ev-cards"${S.list ? ' hidden' : ''}><div class="dncar" data-car role="region" aria-label="Events on ${longDay(S.sel)}">${list.length ? list.map(card).join('') : emptyCard()}</div></div>
    <div class="ev-list"${S.list ? '' : ' hidden'}><div class="dlabel ev-daylabel">${longDay(S.sel)} · ${list.length} ${list.length === 1 ? 'event' : 'events'}${scopeWord()}</div>${list.length ? list.map(card).join('') : emptyCard()}</div>`;
  root.classList.toggle('ev-listmode', S.list);
  const top = $('.ev-top', root), map = $('.ev-map', root);
  map.style.top = top.offsetHeight + 'px';
  const st = $('[data-strip]', root);
  if (left != null) st.scrollLeft = left; else { const t = $('.dtile.on', st); st.scrollLeft = t.offsetLeft - st.offsetLeft - 16; }
  if (chipLeft) $('.ev-chips', root).scrollLeft = chipLeft;
  if (S.list){ $('.ev-list', root).style.paddingTop = top.offsetHeight + 'px'; M = null; return; }
  M = buildMap(map);
  M.show(list);
  requestAnimationFrame(() => { M.pick(S.focus, true); markCard(S.focus, true, true); });
  const car = $('[data-car]', root); let tm;
  car.onscroll = () => { clearTimeout(tm); tm = setTimeout(() => {
    const v = car.getBoundingClientRect(), mid = v.left + v.width / 2, cards = $$('.ev-card[data-k]', car); if (!cards.length) return;
    const near = cards.reduce((a, b) => { const d = c => Math.abs(c.getBoundingClientRect().left + c.offsetWidth / 2 - mid); return d(a) < d(b) ? a : b; });
    if (near.dataset.k !== S.focus){ S.focus = near.dataset.k; M.pick(S.focus); markCard(S.focus, false); }
  }, 110); };
}
function markCard(id, scroll, instant){
  const car = $('[data-car]'); if (!car) return;
  $$('.ev-card', car).forEach(c => c.classList.toggle('on', c.dataset.k === id));
  const c = $(`.ev-card[data-k="${id}"]`, car);
  if (scroll && c) car.scrollTo({ left:car.scrollLeft + c.getBoundingClientRect().left - car.getBoundingClientRect().left - (car.clientWidth - c.offsetWidth) / 2, behavior:instant ? 'instant' : 'smooth' });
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
/* who is going, one row per family: face, name, kid and the group you share */
const peopleRows = (ks, max = 4) => `<div class="ev-people">${ks.slice(0, max).map(k => `<div class="ev-person">${face(k)}<span><b>${FAM[k].n}</b><small>${label(k)}</small></span></div>`).join('')}
  ${ks.length > max ? `<p class="ev-more">and ${ks.length - max} more from Lincoln</p>` : ''}</div>`;
function detail(id, { instant = false } = {}){
  const e = byId(id), r = S.reply[id], t = togOf(e), f = fits(e), ppl = people(e, 'all');
  const foot = e.inv
    ? (r === 'going' ? `<button type="button" class="btn" data-x><i class="ph-bold ph-check"></i>Going with ${names(e.kidsFor || KIDS.map(k => k[0]))}</button><button type="button" class="btn ghost" data-cant="${id}">Can’t go after all</button>`
      : `<button type="button" class="btn" data-going="${id}">Going</button><button type="button" class="btn ghost" data-cant="${id}">Can’t go</button>`)
    : t ? (mineTog(t) ? `<button type="button" class="btn" data-chat="${key(e)}">Open ${GROUPS[t.g].n} chat</button>`
        : `<button type="button" class="btn" data-in="${key(e)}">I’m in</button><button type="button" class="btn ghost" data-chat="${key(e)}">See it in ${GROUPS[t.g].n} chat</button>`)
    : `<button type="button" class="btn" data-together="${id}"><i class="ph ph-users-three"></i>Go together</button>
       <button type="button" class="btn ghost" data-save="${id}">${isSaved(e) ? '<i class="ph-fill ph-bookmark-simple"></i>Saved to your Daily Brief' : 'Save'}</button>`;
  const s = sheet({ instant, foot, body:`<div class="bhero" style="${bg(e.ph)}"></div>
    <div class="btitle">${e.t}</div>
    <div class="bsub">${longDay(S.sel)} · ${e.time}</div>
    <div class="fact"><i class="ph ph-map-pin"></i>${e.place} · ${miles(e.c).toFixed(1)} mi<a class="link" href="${maps(e)}" target="_blank" rel="noopener">Directions</a></div>
    ${e.price ? `<div class="fact"><i class="ph ph-ticket"></i>${e.price}</div>` : ''}
    <div class="fact"><i class="ph ph-baby"></i>${agesTxt(e)}${f.length ? ' · Good for ' + names(f) : ''}</div>
    ${e.inv ? `<div class="fact"><i class="ph ph-envelope-simple"></i>${e.from}</div>` : ''}
    ${t ? `<div class="dlabel ev-sheetlabel">${t.host === 'me' ? 'Your get-together' : FAM[t.host].n + '’s get-together'} · ${GROUPS[t.g].n}</div>
      <div class="fact"><i class="ph ph-flag"></i>Meet: ${t.meet || 'at the entrance'}</div>` : ''}
    ${ppl.length ? `<div class="dlabel ev-sheetlabel">${ppl.length} Lincoln ${ppl.length === 1 ? 'family is' : 'families are'} going</div>${peopleRows(ppl)}` : ''}
    <p class="bp">${e.about}</p>
    ${e.inv ? '' : '<p class="ev-fine">Found by Sprout. Times and prices can change, so check with the place before you go.</p>'}` });
  bindIn(s);
}
/* Go together: pick the group chat, say it in your own words, add where to meet, post */
function togetherSheet(id, { instant = false } = {}){
  const e = byId(id), all = people(e, 'all');
  const order = Object.keys(GROUPS).sort((a, b) => all.filter(k => inGroup(k, b)).length - all.filter(k => inGroup(k, a)).length);
  let g = order[0];
  const s = sheet({ instant, body:`<div class="bh"><span class="icotile"><img src="${A}clay/two-people.png" alt=""></span><b>Go together</b></div>
    <p class="bp">Post it in a group chat. Anyone can tap I’m in, and you’ll see who’s coming here and on the map.</p>
    <div class="dnrow ev-mini"><div class="thumb" style="${bg(e.ph)}"></div><div><b class="ev-title">${e.t}</b><div class="ev-sub">${shortDay(S.sel)} · ${startTxt(e)} · ${e.place}</div></div></div>
    <div class="dlabel ev-sheetlabel">Post in</div>
    ${order.map(k => { const n = all.filter(p => inGroup(p, k)).length;
      return `<button type="button" class="pick${k === g ? ' on' : ''}" data-g="${k}"><img class="ev-gart" src="${ill(GROUPS[k].ill)}" alt=""><span class="ptx">${GROUPS[k].n}<small>${GROUPS[k].full === 'Club' ? 'Club' : GROUPS[k].full} · ${GROUPS[k].size} families${n ? ` · ${n} already going` : ''}</small></span><span class="cb rd"><i class="ph-bold ph-check"></i></span></button>`; }).join('')}
    <div class="dlabel ev-sheetlabel">Your message</div>
    <label class="field ev-field"><textarea data-msg rows="2">We’re going to ${say(e)} on ${WD[day(S.sel).getDay()]} at ${startTxt(e)}. Who’s in?</textarea></label>
    <div class="dlabel ev-sheetlabel">Where to meet <span class="ev-opt">optional</span></div>
    <label class="field ev-field"><input data-meet placeholder="Like the main gate" value="${id === 'movie' ? 'By the food trucks, 8:00' : ''}"></label>`,
    foot:'<button type="button" class="btn" data-post>Post</button><button type="button" class="btn ghost" data-x>Cancel</button>' });
  $$('[data-g]', s.el).forEach(b => b.onclick = () => { g = b.dataset.g; $$('[data-g]', s.el).forEach(x => x.classList.toggle('on', x === b)); $('[data-post]', s.el).textContent = `Post in ${GROUPS[g].n} chat`; });
  $('[data-post]', s.el).textContent = `Post in ${GROUPS[g].n} chat`;
  $('[data-post]', s.el).onclick = () => {
    const k = key(e);
    S.tog[k] = { host:'me', g, msg:$('[data-msg]', s.el).value.trim(), meet:$('[data-meet]', s.el).value.trim(), in:[] };
    s.close(); S.focus = id; refresh(); toast(`Posted in ${GROUPS[g].n} chat`);
    replies(k);
  };
}
/* in the prototype, two parents from that group answer a few seconds later */
function replies(k){
  const t = S.tog[k], e = byId(k.split('@')[0]);
  const who = Object.keys(FAM).filter(p => inGroup(p, t.g)).sort((a, b) => e.go.includes(b) - e.go.includes(a)).slice(0, 2);
  who.forEach((p, i) => setTimeout(() => { if (S.tog[k] !== t || t.in.includes(p)) return; t.in.push(p); toast(`${FAM[p].n} is in`);
    if ($('.evchat')) openChat(k, { keep:true }); else if (!$('.bsheet.on')) refresh(); }, 2600 + i * 2600));
}
function filtersSheet({ instant = false } = {}){
  const s = sheet({ instant, body:`<div class="bh"><span class="icotile"><i class="ph ph-sliders-horizontal"></i></span><b>Filters</b></div>
    <div class="dlabel ev-sheetlabel">Kind of event</div>
    <div class="chips">${CATS.map(([k, l]) => `<button type="button" class="chip${S.cat === k ? ' sel' : ''}" data-c="${k}">${l}</button>`).join('')}</div>`,
    foot:'<button type="button" class="btn" data-x>Done</button>' });
  $$('[data-c]', s.el).forEach(b => b.onclick = () => { S.cat = b.dataset.c; $$('[data-c]', s.el).forEach(x => x.classList.toggle('sel', x === b)); S.focus = null; refresh(); });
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
function bindIn(s){ $$('[data-save],[data-going],[data-cant],[data-together],[data-in],[data-chat]', s.el).forEach(b => b.onclick = () => {
  const d = b.dataset; s.close();
  if (d.save) save(d.save); if (d.going) going(d.going); if (d.cant) cant(d.cant); if (d.in) join(d.in);
  if (d.together) setTimeout(() => togetherSheet(d.together), 250); if (d.chat) openChat(d.chat); }); }

/* ---------- the group chat: the carpool ride card's chat (receiver.html), with the event as the card ---------- */
function openChat(k, { keep = false, instant = false } = {}){
  const t = S.tog[k], e = byId(k.split('@')[0]), iso = k.split('@')[1], G = GROUPS[t.g];
  const bubble = (p, text) => p === 'me' ? `<div class="m me"><div class="b">${text}</div></div>`
    : `<div class="m"><span class="av" style="${FAM[p].ph ? bg(FAM[p].ph) : ''}">${FAM[p].ph ? '' : FAM[p].n[0]}</span><div class="b"><small>${FAM[p].n} · ${FAM[p].kid}’s ${FAM[p].rel}</small>${text}</div></div>`;
  const inNames = t.in.map(p => p === 'me' ? 'You' : FAM[p].n);
  const going = t.host === 'me' || t.in.includes('me');
  const answer = going ? `<div class="conf"><div class="ch"><i class="ph-fill ph-check-circle"></i>${t.host === 'me' ? `You’re going · ${t.in.length ? t.in.length + ' in so far' : 'posted'}` : 'You’re in'}</div>
      <div class="f"><i class="ph ph-calendar-check"></i>On your Daily Brief ${iso === TODAY ? 'today' : 'on ' + WD[day(iso).getDay()]}</div></div>`
    : t.passed ? `<div class="f wait">You passed. Nobody is told.</div>`
    : `<div class="two"><button type="button" data-pass>Can’t this time</button><button type="button" class="go" data-join>I’m in</button></div>`;
  const html = `<section class="evchat" role="dialog" aria-label="${G.n} chat">
    <div class="top"><button type="button" class="bk" data-back aria-label="Back"><i class="ph ph-caret-left"></i></button><img class="lg" src="${ill(G.ill)}" alt=""><div><b>${G.n}</b><small>${G.full === 'Club' ? 'Club' : G.full} · ${G.size} families</small></div></div>
    <div class="log">
      ${(CHAT_BEFORE[t.g] || []).map(([p, x]) => bubble(p, x)).join('')}
      ${bubble(t.host, t.msg)}
      <div class="ride ev-ride"><div class="h"><img src="${A}${e.ph}" alt=""><div><b>${e.t}</b><small>${shortDay(iso)} · ${e.time}</small></div></div>
        <div class="f"><i class="ph ph-map-pin"></i>${e.place} · ${miles(e.c).toFixed(1)} mi from you</div>
        ${t.meet ? `<div class="f"><i class="ph ph-flag"></i>Meet: ${t.meet}</div>` : ''}
        <div class="f"><i class="ph ph-users-three"></i>${t.in.length ? `${names(inNames)} ${t.in.length === 1 && inNames[0] !== 'You' ? 'is' : 'are'} in` : 'Nobody yet. Answers show here.'}</div>
        ${answer}</div>
      ${t.in.filter(p => p !== 'me').map(p => `<div class="sys"><i class="ph-fill ph-users-three"></i>${FAM[p].n} is in</div>`).join('')}
    </div>
    <div class="ev-compose"><span>Message ${G.n}</span><i class="ph ph-paper-plane-tilt"></i></div></section>`;
  const old = $('.evchat');
  const el = document.createElement('div'); el.innerHTML = html; const view = el.firstElementChild;
  if (old) old.replaceWith(view); else { $('#overlays').append(view); if (!instant && !keep) view.classList.add('in'); }
  $('[data-back]', view).onclick = () => { view.remove(); refresh(); };
  $('[data-join]', view)?.addEventListener('click', () => join(k));
  $('[data-pass]', view)?.addEventListener('click', () => { t.passed = true; openChat(k, { keep:true }); });
}

/* ---------- actions ---------- */
function save(id){
  const k = key(byId(id));
  if (S.saved.has(k)){ S.saved.delete(k); refresh(); return toast('Removed from your Daily Brief'); }
  S.saved.add(k); refresh(); toast(`Saved. It shows on your Daily Brief ${S.sel === TODAY ? 'today' : 'on ' + WD[day(S.sel).getDay()]}`);
}
function join(k){ const t = S.tog[k]; if (!t.in.includes('me')) t.in.push('me');
  if ($('.evchat')) openChat(k, { keep:true }); else refresh();
  toast(`${FAM[t.host].n} will see you’re in`); }
function going(id){ const e = byId(id); S.reply[id] = 'going'; refresh(); toast(e.notify ? `${e.notify} will see you’re going` : 'You’re going. It’s on your Daily Brief'); }
function cant(id){ const e = byId(id); S.reply[id] = 'cant'; S.focus = null; refresh(); toast(e.notify ? `${e.notify} will see you can’t make it` : 'Removed from your events'); }

let tt;
function toast(msg){ const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2400); }

$('#phone').addEventListener('click', e => {
  const t = e.target.closest('[data-day],[data-scope],[data-cat],[data-filters],[data-view],[data-area],[data-pin],[data-open],[data-save],[data-going],[data-cant],[data-together],[data-in],[data-chat]');
  if (!t || t.closest('.bsheet, .evchat')) return;
  const d = t.dataset;
  if (d.day){ S.sel = d.day; S.focus = null; return refresh(); }
  if (d.scope){ S.scope = d.scope; S.focus = null; return refresh(); }
  if (d.cat){ S.cat = d.cat; S.focus = null; return refresh(); }
  if (d.filters != null) return filtersSheet();
  if (d.view != null){ S.list = !S.list; return refresh(); }
  if (d.area != null) return areaSheet();
  if (d.pin){ S.focus = d.pin; M.pick(d.pin); return markCard(d.pin, true); }
  if (d.save) return save(d.save);
  if (d.going) return going(d.going);
  if (d.cant) return cant(d.cant);
  if (d.together) return togetherSheet(d.together);
  if (d.in) return join(d.in);
  if (d.chat) return openChat(d.chat);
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
  $$('#overlays > *').forEach(x => x.remove()); $('#bscrim').classList.remove('on');
  const SAT = '2026-08-01', FRI = '2026-07-31', MOVIE = 'movie@' + FRI;
  if (['classes', 'clubs', 'theirs', 'theirs-chat', 'invite', 'list'].includes(want)) S.sel = SAT;
  if (['detail', 'together', 'chat', 'posted'].includes(want)){ S.sel = FRI; S.focus = 'movie'; }
  if (want === 'classes') S.scope = 'classes';
  if (want === 'clubs') S.scope = 'clubs';
  if (want === 'theirs') S.focus = 'creek';
  if (want === 'invite') S.focus = 'bash';
  if (want === 'list') S.list = true;
  if (want === 'empty') S.feed = false;
  if (want === 'chat' || want === 'posted')
    S.tog[MOVIE] = { host:'me', g:'taylor', msg:'We’re going to the movie in the park on Friday at 8:30 PM. Who’s in?', meet:'By the food trucks, 8:00', in:['priya', 'mara'] };
  $('#ev').innerHTML = '';   // a new review state starts the day strip on its selected day
  render();
  if (want === 'detail') detail('movie', { instant:true });
  if (want === 'together') togetherSheet('movie', { instant:true });
  if (want === 'chat') openChat(MOVIE, { instant:true });
  if (want === 'theirs-chat') openChat('creek@' + SAT, { instant:true });
  if (want === 'filters') filtersSheet({ instant:true });
  if (want === 'area') areaSheet({ instant:true });
}
addEventListener('hashchange', boot);
addEventListener('resize', () => { if (M && S) M.pick(S.focus, true); });
boot();
})();
