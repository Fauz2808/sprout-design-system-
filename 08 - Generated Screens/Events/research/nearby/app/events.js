/* Events tab prototype, round 5, 11 Dec 2026: nearby events on a real map, and every event is a way to go together.
   Round 3 (v3-map/) put nearby events on a map. Round 4 (v4-people/) added people layers and Go together.
   Ahmad, round 5: the people layers (Everyone / My classes / Lincoln / My clubs) are not worth a row. Instead, when a
   parent says they are going, they choose HOW: just our family, invite families they know, or post it in a class or
   club chat. Discovery stays, and every event can pull the community in. Also: a compact date strip, clay map/list
   toggle, a tighter details sheet, and the REAL class chat (Chat/subgroup-chat-compact.html, mounted by build.py
   exactly as the Assist demo does) with the approved carpool ride card style (Tony, 7 Dec) as the event card.

   Review state comes from the URL hash, never from a control in the phone:
   #today #sat #water #detail #going #solo #invite-pick #invited #group #chat #posted #going-next #theirs #theirs-chat #invite #list #area #empty */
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
const wd = iso => WD[day(iso).getDay()];
const TODAY = '2026-07-27';                 // Monday, July 27, 9:41 AM: the same morning as the Daily Brief demo
const DAYS = Array.from({ length:14 }, (_, i) => addDays(TODAY, i));
const names = list => list.length < 2 ? list.join('') : list.slice(0, -1).join(', ') + ' and ' + list[list.length - 1];
const bg = p => `background-image:url(${A}${p})`;
const ill = k => `${A}illus/${k}.webp`;
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;' })[c]);

/* ---------- the family and its groups (Tony and Dana at Lincoln Elementary; Maya 7, Jake 5) ---------- */
const HOME = [30.20, -97.83];
const KIDS = [['Maya', 7], ['Jake', 5]];
const GROUPS = {   /* chat = the title the class chat already uses (Miss Taylor's Class, 26 Nov chat template) */
  taylor:{ n:'Maya’s class', chat:'Miss Taylor’s Class', size:22, ill:'messages', photo:null, club:false },
  poole:{ n:'Jake’s class', chat:'Miss Poole’s Class', size:19, ill:'messages', photo:A + 'app-icon-180.png', club:false },
  soccer:{ n:'Lincoln Soccer Club', chat:'Lincoln Soccer Club', size:14, ill:'sports', photo:ill('sports'), club:true },
  art:{ n:'Art Club', chat:'Art Club', size:9, ill:'club', photo:ill('club'), club:true },
};
/* other Lincoln families (examples). cls = the kid's class if it is one of ours; clubs = shared clubs */
const FAM = {
  priya:{ n:'Priya', kid:'Leo', rel:'mom', cls:'taylor', clubs:['soccer'], ph:'priya-face.webp?v=1796988944' },
  aisha:{ n:'Aisha', kid:'Ava', rel:'mom', cls:'taylor', clubs:['art'], ph:'aisha-face.webp?v=1796988944' },
  elena:{ n:'Elena', kid:'Noah', rel:'mom', cls:'poole', clubs:['soccer'], ph:'elena-face.webp?v=1796988944' },
  mara:{ n:'Mara', kid:'Zoe', rel:'mom', cls:'taylor', clubs:[] },
  nina:{ n:'Nina', kid:'Lily', rel:'mom', cls:'taylor', clubs:['art'] },
  jess:{ n:'Jess', kid:'Owen', rel:'mom', cls:'poole', clubs:['soccer'] },
  dev:{ n:'Dev', kid:'Kai', rel:'dad', cls:'poole', clubs:['soccer'] },
  rosa:{ n:'Rosa', kid:'Mia', rel:'mom', cls:'', clubs:[] },
  omar:{ n:'Omar', kid:'Eli', rel:'dad', cls:'', clubs:[] },
  kim:{ n:'Kim', kid:'Ruby', rel:'mom', cls:'', clubs:[] },
};
const inGroup = (k, g) => FAM[k].cls === g || FAM[k].clubs.includes(g);
const known = k => !!FAM[k].cls || FAM[k].clubs.length > 0;            // a family you share a class or club with
const grpOf = k => FAM[k].cls || FAM[k].clubs[0];
const label = k => { const f = FAM[k]; return `${f.kid}’s ${f.rel} · ${grpOf(k) ? GROUPS[grpOf(k)].n : 'Lincoln'}`; };

/* ---------- what is on: the discovery feed (examples at real Austin places) and invitations ----------
   on: weekdays (0 = Sun) or dates. go: Lincoln families already going. */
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
  { id:'bash', inv:true, t:'Back to School Bash', place:'Lincoln Elementary', c:[30.22781, -97.81874], ph:'figma/club-cover-3.jpg', cat:'out',
    on:['2026-08-01'], time:'10:00 AM to 1:00 PM', price:'Free', ages:[4, 11], go:['priya', 'aisha', 'elena', 'mara', 'nina', 'rosa', 'kim', 'omar', 'dev'], from:'From Lincoln Elementary',
    about:'Meet the teachers, find your classroom and drop off supplies. Snow cones on the playground.' },
  /* a birthday invite is answered straight to the host: no "how are you going" choice */
  { id:'leo', inv:true, rsvp:true, t:'Leo’s 8th birthday party', place:'Zilker Park', c:[30.2672, -97.7690], ph:'figma/bday-cover-4.jpg', cat:'out',
    on:['2026-08-02'], time:'2:00 to 4:00 PM', price:'', ages:[7, 8], kidsFor:['Maya'], go:['aisha', 'mara', 'nina'], from:'From Priya, Leo’s mom', notify:'Priya',
    about:'Games under the big oak by the playground, then cake. Drop-off or stay, either is fine. No gifts, please.' },
];
const CATS = [['all', 'Everything'], ['out', 'Outdoors'], ['water', 'Water'], ['arts', 'Arts'], ['indoor', 'Indoor'], ['sports', 'Sports'], ['free', 'Free']];
const RADII = [5, 10, 15, 25];
/* what each chat already says, so a post lands in a real conversation */
const CHAT_BEFORE = {
  taylor:[['aisha', 'Did anyone pick up a green water bottle at pickup? It’s Ava’s.'], ['priya', 'Found it! Leo has it, I’ll bring it Monday.']],
  poole:[['jess', 'Owen keeps talking about the class fish. Does anyone know its name?'], ['elena', 'Bubbles. Noah told us about 40 times.']],
  soccer:[['dev', 'Practice is at 9 on Saturday this week.'], ['priya', 'Got it, thanks Dev!']],
  art:[['nina', 'Lily loved the clay day. Anyone want to do it again?']],
};

/* ---------- state ----------
   plan[event@date] = how YOUR family is going: { mode:'solo' } | { mode:'invite', invited:[], yes:[] } | { mode:'group' } | { mode:'joined' }
   tog[event@date]  = a get-together posted in a chat: { host, g, msg, meet, in:[] }. Aisha's creek walk is already in Maya's class chat. */
let S;
const fresh = () => ({ sel:TODAY, cat:'all', mi:15, list:false, feed:true, saved:new Set(), reply:{}, focus:null, plan:{},
  tog:{ 'creek@2026-08-01':{ host:'aisha', g:'taylor', msg:'We’re doing the creek walk Saturday morning. Come find crawfish with us!', meet:'at the trailhead by the bridge, 8:20', in:['priya', 'mara'] } } });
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
const key = (e, iso = S.sel) => e.id + '@' + iso;
const SAY = { splash:'the splash pad', clay:'the clay class', tinker:'Tinker Tuesday at the Thinkery', camp:'the Pinecrest open house', zoo:'the feeding time tour at the zoo', bash:'the Back to School Bash' };
const say = e => SAY[e.id] || 'the ' + e.t[0].toLowerCase() + e.t.slice(1);
const planOf = (e, iso = S.sel) => S.plan[key(e, iso)];
const togOf = (e, iso = S.sel) => S.tog[key(e, iso)];
const going = (e, iso = S.sel) => !!planOf(e, iso) || (e.inv && S.reply[e.id] === 'going');
/* Lincoln families going that day (never you): the feed's list, plus a get-together's yeses, plus families who said yes to your invite */
const people = (e, iso = S.sel) => { const t = togOf(e, iso), p = planOf(e, iso);
  return [...new Set([...e.go, ...(t ? [t.host, ...t.in] : []), ...(p && p.yes ? p.yes : [])])].filter(k => k !== 'me'); };
const dayEvents = iso => EVENTS.filter(e => onDate(e, iso) && (e.inv || S.feed || togOf(e, iso)) && miles(e.c) <= S.mi && S.reply[e.id] !== 'cant');
/* invites first, then what you are going to, then get-togethers, then where more families you know are going */
const rank = e => (e.inv ? 4000 : 0) + (going(e) ? 2000 : 0) + (togOf(e) ? 1000 : 0) + people(e).filter(known).length * 20 + people(e).length;
const shown = () => dayEvents(S.sel).filter(e => S.cat === 'all' ? true : S.cat === 'free' ? e.price === 'Free' : e.cat === S.cat)
  .sort((a, b) => rank(b) - rank(a) || startMin(a) - startMin(b) || miles(a.c) - miles(b.c));
const mine = iso => EVENTS.some(e => onDate(e, iso) && (going(e, iso) || S.saved.has(key(e, iso))));
const isSaved = e => S.saved.has(key(e));

/* ---------- parts ---------- */
const face = k => FAM[k].ph ? `<i style="${bg(FAM[k].ph)}"></i>` : `<i class="n">${FAM[k].n[0]}</i>`;
const stack = (ks, max = 3) => `<span>${ks.slice(0, max).map(face).join('')}${ks.length > max ? `<i class="n more">+${ks.length - max}</i>` : ''}</span>`;
/* sitter-v3.css .uaph avatars, as on every Assist screen */
const av = (k, size = 32) => k === 'me' ? `<span class="uaph" style="width:${size}px;height:${size}px;${bg('tony.webp')}"></span>`
  : FAM[k].ph ? `<span class="uaph" style="width:${size}px;height:${size}px;${bg(FAM[k].ph)}"></span>` : `<span class="uaph uamono" style="width:${size}px;height:${size}px">${FAM[k].n[0]}</span>`;
const whoTxt = ks => { const w = ks.map(k => FAM[k].n); return w.length > 3 ? `${w.slice(0, 2).join(', ')} and ${w.length - 2} more are going` : `${names(w)} ${w.length === 1 ? 'is' : 'are'} going`; };
/* one line under the place: what is true for you, else a get-together, else who is going, else who it suits */
function statusLine(e){
  const p = planOf(e), t = togOf(e), ppl = people(e);
  const line = (icon, txt) => `<div class="ev-tog"><i class="ph-fill ${icon}"></i><span>${txt}</span></div>`;
  if (p && p.mode === 'solo') return line('ph-check-circle', 'You’re going · just your family');
  if (p && p.mode === 'invite') return line('ph-check-circle', p.yes.length ? `Going with ${names(p.yes.map(k => FAM[k].n))}` : `You invited ${names(p.invited.map(k => FAM[k].n))}`);
  if (p && p.mode === 'group') return line('ph-users-three', `Your get-together · ${t.in.length ? t.in.length + ' in' : 'posted'}`);
  if (p && p.mode === 'joined') return line('ph-check-circle', `You’re in · ${FAM[t.host].n}’s get-together`);
  if (e.inv && S.reply[e.id] === 'going') return line('ph-check-circle', 'You’re going');
  if (t) return line('ph-users-three', `${FAM[t.host].n}’s get-together · ${GROUPS[t.g].n}`);
  if (ppl.length) return `<div class="faces ev-who">${stack(ppl)}<span class="ev-whotxt">${whoTxt(ppl)}</span></div>`;
  return fits(e).length ? `<div class="ev-fit">Good for ${names(fits(e))}</div>` : '';
}
function cta(e){
  const p = planOf(e), t = togOf(e), k = key(e);
  if (e.rsvp) return S.reply[e.id] === 'going' ? `<button type="button" class="btn dn3go ev-done" data-open="${e.id}"><i class="ph-bold ph-check"></i>Going</button>`
    : `<button type="button" class="dn3link" data-cant="${e.id}">Can’t go</button><button type="button" class="btn dn3go" data-rsvp="${e.id}">Going</button>`;
  if (p && (p.mode === 'group' || p.mode === 'joined')) return `<button type="button" class="btn dn3go" data-chat="${k}">Open chat</button>`;
  if (p) return `${p.mode === 'solo' ? `<button type="button" class="dn3link" data-bring="${e.id}">Invite others</button>` : ''}<button type="button" class="btn dn3go ev-done" data-open="${e.id}"><i class="ph-bold ph-check"></i>Going</button>`;
  if (t) return `<button type="button" class="dn3link" data-chat="${k}">See chat</button><button type="button" class="btn dn3go" data-in="${k}">I’m in</button>`;
  return `${e.inv ? `<button type="button" class="dn3link" data-cant="${e.id}">Can’t go</button>`
    : `<button type="button" class="dn3link" data-save="${e.id}"><i class="ph${isSaved(e) ? '-fill' : ''} ph-bookmark-simple"></i>${isSaved(e) ? 'Saved' : 'Save'}</button>`}
    <button type="button" class="btn dn3go" data-go="${e.id}">I’m going</button>`;
}
/* header: title + area, and a clay map/list toggle (generated 11 Dec to match the class chat's clay tab icons) */
const head = () => `<div class="db"><div class="dbhead"><span class="me" aria-hidden="true"></span>
  <div class="mid"><b>Events</b><button type="button" class="ev-area" data-area><i class="ph-fill ph-map-pin"></i>Near South Austin · ${S.mi} mi<i class="ph ph-caret-down"></i></button></div>
  <button type="button" class="ev-view" data-view aria-label="${S.list ? 'Show the map' : 'Show a list'}"><img src="${A}events/${S.list ? 'map' : 'list'}.webp" alt=""></button></div></div>`;
/* compact date strip: one row of pills, weekday over a Playfair numeral, the next month named where it turns over */
const strip = () => `<div class="ev-dates"><div class="ev-strip" data-strip role="tablist" aria-label="Pick a day">${DAYS.map((iso, i) => { const t = day(iso);
    const mon = i > 0 && t.getDate() === 1 ? `<span class="ev-mon" aria-hidden="true">${MON[t.getMonth()]}</span>` : '';
    return `${mon}<button type="button" class="ev-day${iso === S.sel ? ' on' : ''}" data-day="${iso}" role="tab" aria-selected="${iso === S.sel}" aria-label="${longDay(iso)}${mine(iso) ? ', you have plans' : ''}">
    <small>${iso === TODAY ? 'Today' : WD[t.getDay()].slice(0, 3)}</small><b>${t.getDate()}</b>${mine(iso) ? '<em></em>' : ''}</button>`; }).join('')}</div></div>`;
const chips = () => `<div class="tscroll ev-chips" role="tablist" aria-label="Kind of event">${CATS.map(([k, l]) => `<button type="button" class="chip${S.cat === k ? ' sel' : ''}" data-cat="${k}" role="tab" aria-selected="${S.cat === k}">${l}</button>`).join('')}</div>`;
/* Ahmad, 11 Dec: kinds of event stay as chips under the dates, one tap to filter */
function card(e){
  return `<article class="card ev-card" data-k="${e.id}">
    <div class="dnrow" data-open="${e.id}" role="button" tabindex="0" aria-label="${esc(e.t)}, details">
      <div class="thumb" style="${bg(e.ph)}"></div>
      <div><div class="ev-when">${e.inv ? '<em class="gpill">Invite</em>' : ''}<span>${startTxt(e)}${e.price ? ' · ' + e.price : ''}</span></div>
        <b class="ev-title">${e.t}</b>
        <div class="ev-sub">${e.place} · ${miles(e.c).toFixed(1)} mi</div>
        ${statusLine(e)}</div></div>
    <div class="dn3cta">${cta(e)}</div></article>`;
}
function emptyCard(){
  if (!S.feed) return `<article class="card ev-card ev-none"><div class="bh"><span class="icotile"><i class="ph ph-arrows-clockwise"></i></span><b>No events found near you yet</b></div>
      <p class="bp">Sprout looks again tonight. Invitations and get-togethers from your classes and clubs still show up here.</p>
      <div class="chips"><button type="button" class="chip" data-day="2026-08-01">See Saturday</button></div></article>`;
  return `<article class="card ev-card ev-none"><div class="bh"><span class="icotile"><i class="ph ph-magnifying-glass"></i></span><b>Nothing like this near you on ${wd(S.sel)}</b></div>
      <p class="bp">Try another day, or look farther out.</p>
      <div class="chips"><button type="button" class="chip" data-cat="all">Show everything</button><button type="button" class="chip" data-area>Look farther</button></div></article>`;
}

/* ---------- the map: same tiles, pins, drag and recenter as the Assist place search (sitter-v3.js partyMap) ---------- */
const TILE = 256, ZOOM = 12;
const px = ([lat, lng], z = ZOOM) => { const W = TILE * 2 ** z, s = Math.sin(lat * Math.PI / 180); return { x:W * (lng + 180) / 360, y:W * (.5 - Math.log((1 + s) / (1 - s)) / (4 * Math.PI)) }; };
let M = null;
function buildMap(host){
  const pts = [HOME, ...EVENTS.map(e => e.c)].map(c => px(c));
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
    /* a pin shows how many Lincoln families are going; going, invites and get-togethers get the brand ring */
    show(list){ pins.forEach((b, k) => { const e = byId(k), on = list.includes(e); b.hidden = !on; $('.ev-n', b)?.remove();
      b.classList.toggle('ev-ring', on && (!!e.inv || !!togOf(e) || going(e)));
      const n = on ? people(e).length + (going(e) ? 1 : 0) : 0;
      if (n) b.insertAdjacentHTML('beforeend', `<span class="ev-n" aria-hidden="true">${n}</span>`); }); },
    pick,
  };
}
function viewBox(host){
  const cards = $('.ev-cards'), h = host.clientHeight;
  const bottom = cards && !cards.hidden ? cards.getBoundingClientRect().top - host.getBoundingClientRect().top - 8 : h;
  return { top:16, bottom:Math.max(120, bottom) };
}
/* the small map on the chat card: the ride card's map (party-map) with the place pin, and your home when it fits */
function miniMap(host, e){
  const W = host.clientWidth, H = host.clientHeight; if (!W) return;
  const c = px(e.c, 13), hm = px(HOME, 13), both = Math.abs(c.x - hm.x) < W * .75 && Math.abs(c.y - hm.y) < H * .7;
  const cx = both ? (c.x + hm.x) / 2 : c.x, cy = both ? (c.y + hm.y) / 2 : c.y, ox = cx - W / 2, oy = cy - H / 2;
  let img = '';
  for (let tx = Math.floor(ox / TILE); tx <= Math.floor((ox + W) / TILE); tx++)
    for (let ty = Math.floor(oy / TILE); ty <= Math.floor((oy + H) / TILE); ty++)
      img += `<img alt="" draggable="false" style="left:${tx * TILE - ox}px;top:${ty * TILE - oy}px" src="https://tile.openstreetmap.org/13/${tx}/${ty}.png">`;
  host.innerHTML = `<div class="dnlayer"><div class="party-map-tiles" aria-hidden="true">${img}</div>
    ${both ? `<span class="dnhome" style="left:${hm.x - ox}px;top:${hm.y - oy}px"><i class="ph-fill ph-house"></i></span>` : ''}
    <span class="dnpin on" style="left:${c.x - ox}px;top:${c.y - oy}px;${bg(e.ph)}"></span></div>
    <a class="party-map-credit" href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">© OpenStreetMap</a>`;
}

/* ---------- render ---------- */
function render(){
  const root = $('#ev'), list = shown();
  if (!list.some(e => e.id === S.focus)) S.focus = list[0] ? list[0].id : null;
  const left = $('[data-strip]', root)?.scrollLeft;
  root.innerHTML = `<header class="ev-top">${head()}${strip()}</header>${chips()}
    <div class="dnmap party-map ev-map" role="region" aria-label="Map of events near you" tabindex="0"${S.list ? ' hidden' : ''}></div>
    <div class="ev-cards"${S.list ? ' hidden' : ''}><div class="dncar" data-car role="region" aria-label="Events on ${longDay(S.sel)}">${list.length ? list.map(card).join('') : emptyCard()}</div></div>
    <div class="ev-list"${S.list ? '' : ' hidden'}><div class="dlabel ev-daylabel">${longDay(S.sel)} · ${list.length} ${list.length === 1 ? 'event' : 'events'}</div>${list.length ? list.map(card).join('') : emptyCard()}</div>`;
  root.classList.toggle('ev-listmode', S.list);
  const top = $('.ev-top', root), map = $('.ev-map', root);
  map.style.top = top.offsetHeight + 'px'; $('.ev-chips', root).style.top = top.offsetHeight + 10 + 'px';
  const st = $('[data-strip]', root);
  if (left != null) st.scrollLeft = left; else { const t = $('.ev-day.on', st); st.scrollLeft = Math.max(0, t.offsetLeft - st.offsetLeft - 8); }
  if (S.list){ $('.ev-list', root).style.paddingTop = top.offsetHeight + 54 + 'px'; M = null; return; }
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
let CHAT = null;
const refresh = () => { if (CHAT) paintChat(); render(); };

/* ---------- sheets ---------- */
function sheet({ body, foot = '', instant = false, cls = '' }){
  $$('#overlays .bsheet').forEach(x => x.remove());
  const scrim = $('#bscrim'), el = document.createElement('section');
  el.className = 'bsheet ' + cls; el.setAttribute('role', 'dialog'); el.setAttribute('aria-modal', 'true');
  el.innerHTML = `<div class="grab"></div><div class="bbody">${body}</div>${foot ? `<div class="bfoot">${foot}</div>` : ''}`;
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
const peopleRows = ks => `<div class="ev-people">${ks.map(k => `<div class="ev-person">${av(k, 32)}<span><b>${FAM[k].n}</b><small>${label(k)}</small></span></div>`).join('')}</div>`;
/* the event at a glance: photo, title, three fact tiles, who it suits, who is going (tap for the list), then the words */
function detail(id, { instant = false } = {}){
  const e = byId(id), t = togOf(e), p = planOf(e), f = fits(e), ppl = people(e).sort((a, b) => known(b) - known(a));
  const foot = e.rsvp
    ? (S.reply[id] === 'going' ? `<button type="button" class="btn ghost" data-cant="${id}">Can’t go after all</button><button type="button" class="btn" data-x><i class="ph-bold ph-check"></i>Going</button>`
      : `<button type="button" class="btn ghost" data-cant="${id}">Can’t go</button><button type="button" class="btn" data-rsvp="${id}">Going</button>`)
    : p ? (p.mode === 'group' || p.mode === 'joined' ? `<button type="button" class="btn" data-chat="${key(e)}">Open ${GROUPS[t.g].chat}</button>`
        : `<button type="button" class="btn ghost" data-bring="${id}">Invite others</button><button type="button" class="btn" data-x><i class="ph-bold ph-check"></i>Going</button>`)
    : t ? `<button type="button" class="btn ghost" data-chat="${key(e)}">See chat</button><button type="button" class="btn" data-in="${key(e)}">I’m in</button>`
    : `<button type="button" class="btn ghost ev-icon" data-save="${id}" aria-label="${isSaved(e) ? 'Saved' : 'Save'}"><i class="ph${isSaved(e) ? '-fill' : ''} ph-bookmark-simple"></i></button>
       ${e.inv ? `<button type="button" class="btn ghost" data-cant="${id}">Can’t go</button>` : ''}<button type="button" class="btn" data-go="${id}">I’m going</button>`;
  const knownGo = ppl.filter(known);
  const d = day(S.sel);
  const s = sheet({ instant, cls:'ev-detail', foot:`${going(e) && !e.rsvp ? `<button type="button" class="ev-cantlink" data-quit="${id}">Can’t go anymore</button>` : ''}<div class="ev-foot2">${foot}</div>`, body:`<div class="bhero ev-hero" style="${bg(e.ph)}">${e.inv ? '<em class="gpill">Invite</em>' : ''}</div>
    <div class="ev-dhead"><div class="ev-leaf" aria-hidden="true"><small>${MON[d.getMonth()]}</small><b>${d.getDate()}</b><span>${WD[d.getDay()].slice(0, 3)}</span></div>
      <div><div class="btitle">${e.t}</div><div class="ev-dtime">${wd(S.sel)} · ${e.time}</div>${e.inv ? `<div class="ev-dtime">${e.from}</div>` : ''}</div></div>
    <div class="ev-meta">
      <a class="ev-mrow" href="${maps(e)}" target="_blank" rel="noopener"><i class="ph ph-map-pin"></i><span><b>${e.place}</b><small>${miles(e.c).toFixed(1)} mi from home · Directions</small></span><i class="ph ph-arrow-up-right"></i></a>
      <div class="ev-mrow"><i class="ph ph-ticket"></i><span><b>${e.price || 'Free'}</b><small>${agesTxt(e)}${f.length ? ' · good for ' + names(f) : ''}</small></span></div></div>
    ${going(e) ? nextSteps(e) : ''}
    ${t ? `<div class="ev-togbox">${av(t.host, 36)}<span><b>${t.host === 'me' ? 'Your get-together' : FAM[t.host].n + '’s get-together'}</b>
      <small>${GROUPS[t.g].n} · meet ${t.meet || 'at the entrance'} · ${t.in.length} in</small></span></div>` : ''}
    ${ppl.length ? `<button type="button" class="ev-gowho" data-more aria-expanded="false"><span class="faces">${stack(ppl, 4)}</span><span><b>${ppl.length} Lincoln ${ppl.length === 1 ? 'family' : 'families'} going</b>
      <small>${knownGo.length ? names(knownGo.slice(0, 3).map(k => FAM[k].n)) + (knownGo.length > 3 ? ` +${knownGo.length - 3}` : '') : 'From your school'}</small></span><i class="ph ph-caret-down"></i></button>
      <div class="ev-peoplebox" hidden>${peopleRows(ppl)}</div>` : ''}
    <p class="bp ev-about">${e.about}</p>
    ${e.inv ? '' : '<p class="ev-fine">Found by Sprout. Times and prices can change, so check with the place before you go.</p>'}` });
  const more = $('[data-more]', s.el);
  if (more) more.onclick = () => { const box = $('.ev-peoplebox', s.el); box.hidden = !box.hidden; more.setAttribute('aria-expanded', !box.hidden); };
  bindIn(s);
}

/* ---------- after Going (Ahmad, 11 Dec: "what will happen? we need to think holistically") ----------
   Anything you are going to: on the Daily Brief that day, a reminder an hour before (with the meet point), a clear
   line on who knows. Can't go anymore tells only the people going with you. */
function remindAt(e){ const m = Math.max(0, startMin(e) - 60), h = Math.floor(m / 60); return `${(h + 11) % 12 + 1}:${String(m % 60).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`; }
function nextSteps(e){
  const p = planOf(e), t = togOf(e), when = S.sel === TODAY ? 'today' : 'for ' + wd(S.sel);
  const row = (icon, b, small) => `<div class="ev-nrow"><i class="ph-fill ${icon}"></i><span><b>${b}</b><small>${small}</small></span></div>`;
  const others = t ? t.in.filter(k => k !== 'me').length + (t.host === 'me' ? 0 : 1) : 0;
  const who = !p ? row('ph-envelope-simple', `${e.notify || 'Lincoln Elementary'} knows you’re coming`, 'Your answer goes only to the host')
    : p.mode === 'solo' ? row('ph-house-line', 'Just your family', 'Dana sees it too. Invite others any time.')
    : p.mode === 'invite' ? row('ph-user-plus', p.yes.length ? `${names(p.yes.map(k => FAM[k].n))} ${p.yes.length === 1 ? 'is' : 'are'} coming` : `You invited ${names(p.invited.map(k => FAM[k].n))}`, 'You’ll hear when anyone else says yes')
    : row('ph-chat-circle-dots', `${others} ${others === 1 ? 'family' : 'families'} going with you`, `In ${GROUPS[t.g].n} chat, and on its Calendar tab`);
  return `<div class="dlabel ev-sheetlabel">What happens next</div><div class="ev-next">
    ${row('ph-sun-horizon', `On your Daily Brief ${when}`, 'With the time, the place and who’s coming')}
    ${row('ph-bell-ringing', `Reminder at ${remindAt(e)}`, t && t.meet ? 'With where to meet: ' + t.meet : 'An hour before, with directions')}
    ${who}</div>`;
}
/* changing your mind: who hears depends on how you were going. Nobody else is told. */
function quit(id){
  const e = byId(id), k = key(e), p = S.plan[k], t = S.tog[k];
  let msg = 'Removed from your Daily Brief';
  if (p && p.mode === 'invite') msg = p.yes.length ? `${names(p.yes.map(x => FAM[x].n))} will see you can’t make it` : 'Your invite is withdrawn';
  if (p && p.mode === 'group' && t){ const ins = t.in.filter(x => x !== 'me'); msg = ins.length ? `${names(ins.map(x => FAM[x].n))} will see you can’t make it` : `Your post in ${GROUPS[t.g].n} chat is closed`; delete S.tog[k]; }
  if (p && p.mode === 'joined' && t){ t.in = t.in.filter(x => x !== 'me'); msg = `${FAM[t.host].n} will see you can’t make it`; }
  if (!p && e.inv) delete S.reply[id];
  delete S.plan[k]; refresh(); toast(msg);
}

/* ---------- I'm going: how? Just our family / invite families you know / post in a class or club chat ---------- */
const mini = e => `<div class="dnrow ev-mini"><div class="thumb" style="${bg(e.ph)}"></div><div><b class="ev-title">${e.t}</b><div class="ev-sub">${shortDay(S.sel)} · ${startTxt(e)} · ${e.place}</div></div></div>`;
function goSheet(id, { step = 'how', instant = false } = {}){
  const e = byId(id), mineK = people(e).filter(known);
  if (step === 'invite') return inviteStep(e, instant);
  if (step === 'group') return groupStep(e, instant);
  const opt = (k, art, t, sub) => `<button type="button" class="pick ev-way" data-way="${k}"><img class="ev-wayart" src="${A}${art}" alt=""><span class="ptx">${t}<small>${sub}</small></span><i class="ph ph-caret-right"></i></button>`;
  const s = sheet({ instant, cls:'ev-go', body:`${mini(e)}
    <div class="ev-q">How are you going?</div>
    ${mineK.length ? `<div class="faces ev-who ev-proof">${stack(mineK)}<span class="ev-whotxt">${whoTxt(mineK)}</span></div>` : ''}
    ${opt('solo', 'clay/calendar-check.png', 'Just our family', `It goes on your Daily Brief for ${wd(S.sel)}`)}
    ${opt('invite', 'clay/person-plus.png', 'Invite families', mineK.length ? `Like ${names(mineK.slice(0, 2).map(k => FAM[k].n))}, who are going too` : 'Pick families from your classes and clubs')}
    ${opt('group', 'illus/messages.webp', 'Post in a group chat', 'Your class or club can tap I’m in')}`,
    foot:'<button type="button" class="btn ghost" data-x>Not now</button>' });
  $$('[data-way]', s.el).forEach(b => b.onclick = () => {
    const w = b.dataset.way;
    if (w === 'solo'){ S.plan[key(e)] = { mode:'solo' }; s.close(); S.focus = id; refresh(); return toast(`You’re going. It’s on your Daily Brief ${S.sel === TODAY ? 'today' : 'for ' + wd(S.sel)}`); }
    goSheet(id, { step:w, instant:true });
  });
}
function inviteStep(e, instant){
  const go = people(e), fams = Object.keys(FAM).filter(known).sort((a, b) => go.includes(b) - go.includes(a) || inGroup(b, 'taylor') - inGroup(a, 'taylor'));
  const picked = new Set();
  const s = sheet({ instant, cls:'ev-go', body:`<button type="button" class="ev-back" data-back><i class="ph ph-caret-left"></i>How are you going?</button>
    ${mini(e)}
    <div class="ev-q">Who do you want to bring?</div>
    <div class="ev-fams">${fams.map(k => `<button type="button" class="ev-fam" data-f="${k}" aria-pressed="false">${av(k, 44)}<b>${FAM[k].n}</b><small>${go.includes(k) ? 'Going' : FAM[k].kid + '’s ' + FAM[k].rel}</small><span class="ck"><i class="ph-bold ph-check"></i></span></button>`).join('')}</div>
    <div class="dlabel ev-sheetlabel">Your note</div>
    <label class="field ev-field"><textarea data-msg rows="2">Want to come to ${say(e)} with us on ${wd(S.sel)}? We’ll be there at ${startTxt(e)}.</textarea></label>
    <p class="ev-fine">They get it from you in Sprout, with I’m in and Can’t make it. You see who says yes. Nobody sees who didn’t answer.</p>`,
    foot:'<button type="button" class="btn" data-send disabled>Pick families to invite</button>' });
  const send = $('[data-send]', s.el);
  $$('[data-f]', s.el).forEach(b => b.onclick = () => { const k = b.dataset.f; picked.has(k) ? picked.delete(k) : picked.add(k);
    b.classList.toggle('on', picked.has(k)); b.setAttribute('aria-pressed', picked.has(k));
    send.disabled = !picked.size; send.textContent = picked.size ? `Invite ${picked.size === 1 ? FAM[[...picked][0]].n : picked.size + ' families'}` : 'Pick families to invite'; });
  $('[data-back]', s.el).onclick = () => goSheet(e.id, { instant:true });
  send.onclick = () => {
    const k = key(e), p = { mode:'invite', invited:[...picked], yes:[] };
    S.plan[k] = p; s.close(); S.focus = e.id; refresh(); toast(`Invited ${names(p.invited.map(x => FAM[x].n))}`);
    /* in the prototype the first family says yes a few seconds later */
    setTimeout(() => { if (S.plan[k] !== p) return; p.yes.push(p.invited[0]); toast(`${FAM[p.invited[0]].n} is coming too`); if (!$('.bsheet.on')) refresh(); }, 2600);
  };
}
function groupStep(e, instant){
  const all = people(e);
  const order = Object.keys(GROUPS).sort((a, b) => all.filter(k => inGroup(k, b)).length - all.filter(k => inGroup(k, a)).length);
  let g = order[0];
  const s = sheet({ instant, cls:'ev-go', body:`<button type="button" class="ev-back" data-back><i class="ph ph-caret-left"></i>How are you going?</button>
    ${mini(e)}
    <div class="ev-q">Post it in</div>
    <div class="ev-groups">${order.map(k => { const n = all.filter(p => inGroup(p, k)).length;
      return `<button type="button" class="ev-grp${k === g ? ' on' : ''}" data-g="${k}" aria-pressed="${k === g}"><img src="${ill(GROUPS[k].ill)}" alt=""><b>${GROUPS[k].n}</b><small>${n ? n + ' going' : GROUPS[k].size + ' families'}</small></button>`; }).join('')}</div>
    <div class="dlabel ev-sheetlabel">Your message</div>
    <label class="field ev-field"><textarea data-msg rows="2">We’re going to ${say(e)} on ${wd(S.sel)} at ${startTxt(e)}. Who’s in?</textarea></label>
    <label class="field ev-field ev-meet"><i class="ph ph-flag"></i><input data-meet placeholder="Where to meet (optional)" value="${e.id === 'movie' ? 'by the food trucks, 8:00' : ''}"></label>`,
    foot:'<button type="button" class="btn" data-post></button>' });
  const post = $('[data-post]', s.el), lbl = () => post.textContent = `Post in ${GROUPS[g].n}${GROUPS[g].club ? '' : ' chat'}`;
  lbl();
  $$('[data-g]', s.el).forEach(b => b.onclick = () => { g = b.dataset.g; $$('[data-g]', s.el).forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); lbl(); });
  $('[data-back]', s.el).onclick = () => goSheet(e.id, { instant:true });
  post.onclick = () => {
    const k = key(e);
    S.tog[k] = { host:'me', g, msg:$('[data-msg]', s.el).value.trim(), meet:$('[data-meet]', s.el).value.trim(), in:[] };
    S.plan[k] = { mode:'group' };
    s.close(); S.focus = e.id; render(); openChat(k); toast(`Posted in ${GROUPS[g].n}${GROUPS[g].club ? '' : ' chat'}`);
    replies(k);
  };
}
/* in the prototype, two parents from that group answer a few seconds later */
function replies(k){
  const t = S.tog[k], e = byId(k.split('@')[0]);
  const who = Object.keys(FAM).filter(p => inGroup(p, t.g)).sort((a, b) => e.go.includes(b) - e.go.includes(a)).slice(0, 2);
  who.forEach((p, i) => setTimeout(() => { if (S.tog[k] !== t || t.in.includes(p)) return; t.in.push(p); toast(`${FAM[p].n} is in`); if (!$('.bsheet.on')) refresh(); }, 2600 + i * 2600));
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
function bindIn(s){ $$('[data-quit],[data-save],[data-go],[data-bring],[data-rsvp],[data-cant],[data-in],[data-chat]', s.el).forEach(b => b.onclick = () => {
  const d = b.dataset;
  if (d.save){ save(d.save); return detail(d.save, { instant:true }); }
  s.close();
  if (d.quit) quit(d.quit); if (d.rsvp) rsvp(d.rsvp); if (d.cant) cant(d.cant); if (d.in) join(d.in); if (d.chat) openChat(d.chat);
  if (d.go) setTimeout(() => goSheet(d.go), 250);
  if (d.bring) setTimeout(() => goSheet(d.bring, { step:'invite' }), 250); }); }

/* ---------- the class chat: the REAL Sprout class chat (Chat/subgroup-chat-compact.html, mounted with
   window.mountSproutThread, which build.py copies in exactly as the Assist build does). Messages use its .jc-msg parts;
   the event is the approved carpool ride card (ride-card-concepts.html, Tony 7 Dec) with the place on its map. ---------- */
const msgRow = (k, text) => k === 'me'
  ? `<div class="jc-msg own"><div class="jc-content"><p class="jc-bubble">${esc(text)}</p></div></div>`
  : `<div class="jc-msg">${av(k, 40)}<div class="jc-content"><small>${FAM[k].n}</small><p class="jc-bubble">${esc(text)}</p></div></div>`;
function openChat(k){
  closeChat();
  const t = S.tog[k], G = GROUPS[t.g];
  const screen = document.createElement('section'); screen.className = 'jc-screen ev-thread'; screen.setAttribute('aria-label', G.chat);
  const log = document.createElement('div'); log.className = 'jc-log'; log.setAttribute('role', 'log');
  CHAT = { k, screen, log, typed:[] };
  window.mountSproutThread(screen, log, { title:G.chat, subtitle:`${G.size} members`, photo:G.photo,
    back:() => { closeChat(); refresh(); },
    send:text => { CHAT.typed.push(text); paintChat(); } });
  $('#phone').append(screen);
  paintChat();
  log.scrollTop = log.scrollHeight;
}
function closeChat(){ CHAT?.screen.remove(); CHAT = null; }
function paintChat(){
  if (!CHAT) return;
  const { k, log } = CHAT, t = S.tog[k], e = byId(k.split('@')[0]), iso = k.split('@')[1], G = GROUPS[t.g];
  const inNames = t.in.map(p => p === 'me' ? 'You' : FAM[p].n);
  const mineNow = t.host === 'me' || t.in.includes('me');
  const answer = mineNow ? `<div class="ev-inrow"><i class="ph-fill ph-check-circle"></i><span><b>${t.host === 'me' ? 'You’re going' : 'You’re in'}</b><small>On your Daily Brief ${iso === TODAY ? 'today' : 'for ' + wd(iso)}</small></span></div>`
    : t.passed ? `<div class="state"><span class="dot"></span>You passed. Nobody is told.</div>`
    : `<div class="two"><button type="button" data-pass>Can’t this time</button><button type="button" class="go" data-join>I’m in</button></div>`;
  const atEnd = log.scrollHeight - log.scrollTop - log.clientHeight < 40;
  log.innerHTML = `${(CHAT_BEFORE[t.g] || []).map(([p, x]) => msgRow(p, x)).join('')}
    ${msgRow(t.host, t.msg)}
    <div class="ride ev-ride${t.host === 'me' ? ' mine' : ''}">
      <div class="h"><img src="${A}${e.ph}" alt=""><div><b>${e.t}</b><small>${shortDay(iso)} · ${e.time}</small></div></div>
      <div class="dnmap wide party-map ev-minimap" data-mini role="img" aria-label="Map of ${esc(e.place)}"></div>
      <div class="f"><i class="ph ph-map-pin"></i>${e.place} · ${miles(e.c).toFixed(1)} mi from you</div>
      ${t.meet ? `<div class="f"><i class="ph ph-flag"></i>Meet ${t.meet}</div>` : ''}
      <div class="f"><i class="ph ph-users-three"></i>${t.in.length ? `${names(inNames)} ${t.in.length === 1 && inNames[0] !== 'You' ? 'is' : 'are'} in` : 'Nobody yet. Yeses show here.'}</div>
      ${!mineNow && !t.passed ? `<div class="state"><span class="dot"></span>Open · anyone in ${G.club ? 'the club' : 'the class'} can join</div>` : ''}
      ${answer}</div>
    ${t.in.filter(p => p !== 'me').map(p => `<p class="jc-shared jc-sys"><i class="ph-fill ph-users-three"></i><span>${FAM[p].n} is in</span></p>`).join('')}
    ${CHAT.typed.map(x => msgRow('me', x)).join('')}`;
  miniMap($('[data-mini]', log), e);
  $('[data-join]', log)?.addEventListener('click', () => join(k));
  $('[data-pass]', log)?.addEventListener('click', () => { t.passed = true; paintChat(); });
  if (atEnd) log.scrollTop = log.scrollHeight;
}

/* ---------- actions ---------- */
function save(id){
  const k = key(byId(id));
  if (S.saved.has(k)){ S.saved.delete(k); refresh(); return toast('Removed from your Daily Brief'); }
  S.saved.add(k); refresh(); toast(`Saved. It shows on your Daily Brief ${S.sel === TODAY ? 'today' : 'on ' + wd(S.sel)}`);
}
function join(k){ const t = S.tog[k]; if (!t.in.includes('me')) t.in.push('me'); S.plan[k] = { mode:'joined' };
  refresh(); toast(`${FAM[t.host].n} will see you’re in`); }
function rsvp(id){ const e = byId(id); S.reply[id] = 'going'; refresh(); toast(e.notify ? `${e.notify} will see you’re going` : 'You’re going. It’s on your Daily Brief'); }
function cant(id){ const e = byId(id); S.reply[id] = 'cant'; delete S.plan[key(e)]; S.focus = null; refresh(); toast(e.notify ? `${e.notify} will see you can’t make it` : 'Removed from your events'); }

let tt;
function toast(msg){ const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2400); }

$('#phone').addEventListener('click', e => {
  const t = e.target.closest('[data-day],[data-cat],[data-view],[data-area],[data-pin],[data-open],[data-save],[data-go],[data-bring],[data-rsvp],[data-cant],[data-in],[data-chat]');
  if (!t || t.closest('.bsheet, .jc-screen')) return;
  const d = t.dataset;
  if (d.day){ S.sel = d.day; S.focus = null; return refresh(); }
  if (d.cat){ S.cat = d.cat; S.focus = null; return refresh(); }
  if (d.view != null){ S.list = !S.list; return refresh(); }
  if (d.area != null) return areaSheet();
  if (d.pin){ S.focus = d.pin; M.pick(d.pin); return markCard(d.pin, true); }
  if (d.save) return save(d.save);
  if (d.go) return goSheet(d.go);
  if (d.bring) return goSheet(d.bring, { step:'invite' });
  if (d.rsvp) return rsvp(d.rsvp);
  if (d.cant) return cant(d.cant);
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
  S = fresh(); closeChat();
  $$('#overlays > *').forEach(x => x.remove()); $('#bscrim').classList.remove('on');
  const SAT = '2026-08-01', FRI = '2026-07-31', MOVIE = 'movie@' + FRI;
  if (['sat', 'theirs', 'theirs-chat', 'invite', 'list', 'water'].includes(want)) S.sel = SAT;
  if (want === 'water') S.cat = 'water';
  if (['detail', 'going', 'solo', 'invite-pick', 'invited', 'group', 'chat', 'posted', 'going-next'].includes(want)){ S.sel = FRI; S.focus = 'movie'; }
  if (want === 'theirs') S.focus = 'creek';
  if (want === 'invite') S.focus = 'bash';
  if (want === 'list') S.list = true;
  if (want === 'empty') S.feed = false;
  if (want === 'solo') S.plan[MOVIE] = { mode:'solo' };
  if (want === 'invited') S.plan[MOVIE] = { mode:'invite', invited:['priya', 'aisha'], yes:['priya'] };
  if (want === 'chat' || want === 'posted' || want === 'going-next'){
    S.tog[MOVIE] = { host:'me', g:'taylor', msg:'We’re going to the movie in the park on Friday at 8:30 PM. Who’s in?', meet:'by the food trucks, 8:00', in:['priya', 'mara'] };
    S.plan[MOVIE] = { mode:'group' };
  }
  $('#ev').innerHTML = '';   // a new review state starts the day strip on its selected day
  render();
  if (want === 'detail') detail('movie', { instant:true });
  if (want === 'going') goSheet('movie', { instant:true });
  if (want === 'invite-pick') goSheet('movie', { step:'invite', instant:true });
  if (want === 'group') goSheet('movie', { step:'group', instant:true });
  if (want === 'chat') openChat(MOVIE);
  if (want === 'theirs-chat') openChat('creek@' + SAT);
  if (want === 'going-next') detail('movie', { instant:true });
  if (want === 'area') areaSheet({ instant:true });
}
addEventListener('hashchange', boot);
addEventListener('resize', () => { if (M && S) M.pick(S.focus, true); });
boot();
})();

/* desktop review: shrink the phone to fit short screens, the same fit as the live prototype's Daily Brief
   (task-first-assist/app/app.js), so switching tabs keeps one phone size. Board iframes size their own phones. */
if (!document.documentElement.classList.contains('framed')){
  const fit = () => { const ph = document.getElementById('phone'); if (innerWidth < 600) { ph.style.transform = ''; ph.style.margin = ''; return; }
    const k = Math.min(1, (innerHeight - 48) / 874); ph.style.transform = k < 1 ? `scale(${k})` : ''; ph.style.margin = k < 1 ? `${-(1 - k) * 852 / 2}px ${-(1 - k) * 393 / 2}px` : ''; };
  addEventListener('resize', fit); fit();
}
