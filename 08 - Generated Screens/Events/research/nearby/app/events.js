/* Events tab prototype, round 5, 11 Dec 2026: nearby events on a real map, and every event is a way to go together.
   Round 3 (v3-map/) put nearby events on a map. Round 4 (v4-people/) added people layers and Go together.
   Ahmad, round 5: the people layers (Everyone / My classes / Lincoln / My clubs) are not worth a row. Instead, when a
   parent says they are going, they choose HOW: just our family, invite families they know, or post it in a class or
   club chat. Discovery stays, and every event can pull the community in. Also: a compact date strip, clay map/list
   toggle, a tighter details sheet, and the REAL class chat (Chat/subgroup-chat-compact.html, mounted by build.py
   exactly as the Assist demo does) with the approved carpool ride card style (Tony, 7 Dec) as the event card.

   Review state comes from the URL hash, never from a control in the phone:
   #week #today #sat #water #detail #going #solo #invite-pick #invited #group #chat #posted #going-next #theirs #theirs-chat #invite #list #area #empty */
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
const monthDay = iso => { const t = day(iso); return `${MON[t.getMonth()]} ${t.getDate()}`; };
const shortDay = iso => `${wd(iso).slice(0, 3)}, ${monthDay(iso)}`;
const wd = iso => WD[day(iso).getDay()];
// A repeating plan: every 1 or 2 weeks from start, up to an optional last date, minus skipped weeks.
const onRule = (rule, iso) => !!rule && iso >= rule.start && (!rule.until || iso <= rule.until)
  && Math.round((day(iso) - day(rule.start)) / 6048e5) % (rule.every || 1) === 0 && !rule.skip.includes(iso);
const cadence = (every, iso) => (every === 2 ? 'every other ' : 'every ') + wd(iso);
const TODAY = '2026-07-27';                 // Monday, July 27, 9:41 AM: the same morning as the Daily Brief demo
const DAYS = Array.from({ length:14 }, (_, i) => addDays(TODAY, i));
const WEEK = DAYS.slice(0, 7);
const names = list => list.length < 2 ? list.join('') : list.slice(0, -1).join(', ') + ' and ' + list[list.length - 1];
const artUrl = p => p.startsWith('/') ? p : A + p;
const bg = p => `background-image:url(${artUrl(p)})`;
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
  priya:{ n:'Priya', kid:'Leo', rel:'mom', cls:'taylor', clubs:['soccer'], ph:'priya-face.webp?v=1797493199' },
  aisha:{ n:'Aisha', kid:'Ava', rel:'mom', cls:'taylor', clubs:['art'], ph:'aisha-face.webp?v=1797493199' },
  elena:{ n:'Elena', kid:'Noah', rel:'mom', cls:'poole', clubs:['soccer'], ph:'elena-face.webp?v=1797493199' },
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
  { id:'pilates', t:'Pilates', place:'Zilker Park', c:[30.2654, -97.7713], ph:'party-venues/zilker-park.webp', cat:'sports',
    on:[4], time:'4:00 to 5:00 PM', price:'Free', ages:[18, 99], go:[],
    about:'Outdoor Pilates for adults every Thursday. Bring a mat and water.' },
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
const fresh = () => ({ sel:TODAY, week:true, direct:{}, picked:{}, cat:'all', mi:15, list:false, feed:'ready', saved:new Set(), reply:{}, focus:null, plan:{},
  tog:{ 'creek@2026-08-01':{ host:'aisha', g:'taylor', msg:'We’re doing the creek walk Saturday morning. Come find crawfish with us!', meet:'at the trailhead by the bridge, 8:20', in:['priya', 'mara'] } } });
const miles = c => {
  const r = n => n * Math.PI / 180, a = Math.sin(r(c[0] - HOME[0]) / 2) ** 2 + Math.cos(r(HOME[0])) * Math.cos(r(c[0])) * Math.sin(r(c[1] - HOME[1]) / 2) ** 2;
  return 7917.5 * Math.asin(Math.min(1, Math.sqrt(a)));
};
const onDate = (e, iso) => e.on.some(x => typeof x === 'number' ? x === day(iso).getDay() : x === iso);
const startTxt = e => { const f = e.time.split(' to ')[0]; return /AM|PM/.test(f) ? f : f + ' ' + /AM|PM/.exec(e.time)[0]; };
const startMin = e => { const [, h, m, p] = /(\d+):(\d+) (AM|PM)/.exec(startTxt(e)); return (+h % 12 + (p === 'PM' ? 12 : 0)) * 60 + +m; };
const fits = e => S?.viewer ? [] : (e.kidsFor || KIDS.filter(([, a]) => a >= e.ages[0] && a <= e.ages[1]).map(([n]) => n));
const agesTxt = e => e.ages[0] >= 18 ? 'Adults' : e.ages[0] === 0 && e.ages[1] >= 17 ? 'All ages' : `Ages ${e.ages[0]} to ${e.ages[1]}`;
const byId = id => EVENTS.find(e => e.id === id);
const key = (e, iso = e.iso || S.sel) => e.id + '@' + iso;
const SAY = { pilates:'Pilates', splash:'the splash pad', clay:'the clay class', tinker:'Tinker Tuesday at the Thinkery', camp:'the Pinecrest open house', zoo:'the feeding time tour at the zoo', bash:'the Back to School Bash' };
const say = e => e.invite ? e.t : SAY[e.id] || 'the ' + e.t[0].toLowerCase() + e.t.slice(1);
const planOf = (e, iso = e.iso || S.sel) => invitedPlan(e, iso) || S.plan[key(e, iso)] || (scheduled(e, iso) ? { mode:'solo' } : null);
const togOf = (e, iso = e.iso || S.sel) => S.tog[key(e, iso)];
const going = (e, iso = e.iso || S.sel) => !!planOf(e, iso);
/* Lincoln families going that day (never you): the feed's list, plus a get-together's yeses, plus families who said yes to your invite */
const people = (e, iso = e.iso || S.sel) => { const t = togOf(e, iso), p = planOf(e, iso);
  return [...new Set([...e.go, ...(incoming(e, iso) ? ['tony'] : []), ...(outgoing(e, iso) || []).filter(r => r.prior).map(r => r.to), ...(t ? [...(t.going || []), t.host, ...t.in] : []), ...(p && p.yes ? p.yes : [])])].filter(k => k !== 'me' && k !== recipient); };
const available = (e, iso) => {
  // The distance review uses only faraway locations. My plans always reads the full calendar.
  if (S.distantOnly) return miles(e.c) > 5;
  return S.feed === 'ready' || incoming(e, iso) || e.inv || e.invite || togOf(e, iso) || going(e, iso) || S.cached?.has(e.id);
};
const dayEvents = (iso, radius = S.mi) => EVENTS.filter(e => !e.invite?.cancelled && onDate(e, iso) && available(e, iso) && miles(e.c) <= radius && S.reply[key(e, iso)] !== 'cant');
/* invites first, then what you are going to, then get-togethers, then where more families you know are going */
const rank = e => (incoming(e)?.reply === 'pending' ? 8000 : 0) + (e.inv ? 4000 : 0) + (going(e) ? 2000 : 0) + (togOf(e) ? 1000 : 0) + people(e).filter(known).length * 20 + people(e).length;
// A row owns its date. Only an open sheet or a single-day filter uses S.sel.
const matchesCategory = e => S.cat === 'all' || (S.cat === 'free' ? e.price === 'Free' : e.cat === S.cat);
const shown = iso => dayEvents(iso).filter(matchesCategory)
  .map(e => ({ ...e, iso }))
  .sort((a, b) => rank(b) - rank(a) || startMin(a) - startMin(b) || miles(a.c) - miles(b.c));
function mapEvents(days){
  const activities = new Map();
  for (const { events } of days) for (const e of events){
    if (!activities.has(e.id)) activities.set(e.id, { ...e, dates:[] });
    const item = activities.get(e.id);
    item.dates.push(e.iso);
    if (S.picked[e.id] === e.iso || (!S.picked[e.id] && (incoming(e)?.reply === 'pending' || outgoing(e)))) item.iso = e.iso;
  }
  return [...activities.values()];
}
const mine = iso => EVENTS.some(e => onDate(e, iso) && (going(e, iso) || S.saved.has(key(e, iso))));
const isSaved = e => S.saved.has(key(e));

/* A hosted class invitation has one RSVP per family. It never creates a second
   "join plan" decision. The two review phones share only this local example. */
const classKey = 'sprout.events.class.v1:';
const params = new URLSearchParams(location.search);
const guestId = params.get('guest'), hostId = params.get('host');
const pairedId = guestId || hostId;
// One private invitation per recipient and occurrence. The paired demos have
// separate storage so a restart never removes a family's normal plans.
const familyDemo = ['new','going','change'].includes(params.get('family')) ? params.get('family') : '';
const recipient = !pairedId && Object.hasOwn(FAM, params.get('as')) ? params.get('as') : '';
const directPrefix = 'sprout.events.direct.v1:' + (familyDemo || 'live') + ':';
const familyScope = familyDemo || recipient ? ':direct:' + (familyDemo || 'live') + ':' + (recipient || 'tony') : '';
if (recipient) FAM.tony = { n:'Tony', kid:'Maya', rel:'dad', cls:'taylor', clubs:[], ph:'tony.webp' };
const incoming = (e, iso) => recipient && S.direct[key(e, iso)]?.[0];
const outgoing = (e, iso) => !recipient && S.direct[key(e, iso)];
const invitedPlan = (e, iso) => {
  const rows = outgoing(e, iso);
  return rows && { mode:'invite', invited:rows.map(r => r.to), yes:rows.filter(r => r.reply === 'yes').map(r => r.to) };
};
function readDirect(){
  S.direct = {};
  if (pairedId || S.paired) return;
  try {
    for (const storage of Object.keys(localStorage).filter(k => k.startsWith(directPrefix))){
      const r = JSON.parse(localStorage.getItem(storage));
      if (!r || !byId(r.id) || !Object.hasOwn(FAM,r.to) || (recipient && recipient !== r.to)) continue;
      (S.direct[r.id + '@' + r.iso] ||= []).push({ ...r, storage });
    }
  } catch { return; }
  const link = $('a[href*="review.html?family="]');
  if (link && !recipient && !familyDemo && Object.keys(S.direct).length)
    link.href = '/events/review.html?family=live#plan';
}
// Preserve attendance that existed before Tony's invitation, including
// when he withdraws the invitation. These profiles are isolated from his.
function priorAttendance(e, iso, to){
  const storage = 'sprout.events.attendance.v1:direct:' + (familyDemo || 'live') + ':' + to;
  const data = JSON.parse(localStorage.getItem(storage)) || { once:{}, weekly:{}, activities:[] };
  const rule = data.weekly[seriesKey(e,iso)];
  if (data.once[key(e,iso)] || onRule(rule, iso)) return true;
  if (!e.go.includes(to)) return false;
  data.once[key(e,iso)] = true;
  if (!data.activities.some(item => item.id === e.id))
    data.activities.push({ id:e.id, title:e.t, place:e.place, time:e.time, start:startTxt(e), minutes:startMin(e) });
  localStorage.setItem(storage, JSON.stringify(data));
  return true;
}
function sendDirect(e, iso, picked, note){
  if (recipient) return false;
  const item = { id:e.id, title:e.t, place:e.place, iso, time:e.time, start:startTxt(e), minutes:startMin(e), photo:e.ph, note, sent:Date.now() };
  try {
    for (const to of picked){
      const storage = directPrefix + key(e, iso) + ':' + to;
      const previous = JSON.parse(localStorage.getItem(storage));
      const prior = priorAttendance(e, iso, to);
      const reply = previous?.reply === 'yes' ? 'yes' : 'pending';
      localStorage.setItem(storage, JSON.stringify({ ...item, to, prior, reply }));
    }
  } catch { toast('Couldn’t send the invitation. Try again.'); return false; }
  readDirect();
  return true;
}
function answerDirect(e, reply){
  const r = incoming(e);
  if (!r) return;
  try {
    const latest = JSON.parse(localStorage.getItem(r.storage));
    if (!latest) return boot();
    localStorage.setItem(r.storage, JSON.stringify({ ...latest, reply }));
  } catch { toast('Couldn’t save your reply. Try again.'); return; }
  readDirect();
  refresh();
  toast(reply === 'yes' ? 'You’re going with Tony' : r.prior ? 'You’re still going on your own' : 'Only Tony will see your reply');
}
function directStatus(r){
  if (r.reply === 'yes') return 'Going with Tony';
  if (r.reply === 'no') return r.prior ? 'You’re going on your own' : 'You declined Tony’s invite';
  return r.prior ? 'You’re going · Tony invited you' : 'Tony invited you to go together';
}
function directButtons(r, sheet){
  const primary = sheet ? 'btn' : 'btn dn3go', secondary = sheet ? 'btn ghost' : 'dn3link';
  const button = (cls, attr, title) => `<button type="button" class="${cls}" ${attr}>${title}</button>`;
  if (!sheet && r.reply !== 'pending') return button(primary, `data-open="${r.id}"`, 'Change reply');
  const yes = button(primary, 'data-direct="yes"', r.prior ? 'Join plan' : 'I’m in');
  const no = button(secondary, 'data-direct="no"', r.prior ? (r.reply === 'yes' ? 'Leave plan' : 'No thanks') : 'Can’t make it');
  if (r.reply === 'yes') return no + button(primary, 'data-x', 'Done');
  if (r.reply === 'no') return button(secondary, 'data-x', 'Done') + yes;
  return no + yes;
}
function directInfo(e){
  const r = incoming(e), rows = outgoing(e);
  if (r){
    const title = r.reply === 'pending' && r.prior ? 'You’re already going. Join Tony’s plan?' : directStatus(r);
    return `<div class="ev-togbox">${av('me',36)}<span><b>${title}</b>${r.note ? `<small>“${esc(r.note)}”</small>` : ''}</span></div>
      <p class="ev-fine">${r.prior ? 'Your reply won’t change your attendance.' : 'Only Tony sees your reply.'}</p>`;
  }
  if (!rows) return '';
  return `<div class="dlabel ev-sheetlabel">Your invitations</div>${rows.map(row =>
    `<div class="ev-person">${av(row.to)}<span><b>${FAM[row.to].n}</b><small>${row.reply === 'yes' ? 'Going with you' : row.reply === 'no' ? (row.prior ? 'Going separately' : 'Can’t make it') : 'Awaiting reply'}</small></span></div>`).join('')}`;
}

const sample = {
  id:'class-demo', title:'Friday Picnic', group:'taylor', iso:'2026-07-31', from:960, to:1080,
  venue:'zilker-park', place:'Zilker Park', address:'2100 Barton Springs Rd, Austin, TX',
  coords:[30.26768,-97.76661], cover:'/assets/party-venues/zilker-park.webp',
  note:'Bring a blanket and a snack. Meet us on the lawn by the playground.'
};
const guestOf = record => record.group === 'poole' ? 'elena' : 'priya';
const timeLabel = m => `${Math.floor(m / 60) % 12 || 12}:${String(m % 60).padStart(2, '0')} ${m % 1440 < 720 ? 'AM' : 'PM'}`;
function classEvents(){
  for (let i = EVENTS.length - 1; i >= 0; i--) if (EVENTS[i].invite) EVENTS.splice(i, 1);
  if (familyScope) return;
  const soloReview = pairedId === sample.id || guestId || location.hash === '#hosting';
  let records = [];
  try {
    if (pairedId === sample.id && !localStorage.getItem(classKey + sample.id)){
      localStorage.setItem(classKey + sample.id, JSON.stringify(sample));
    }
    if (soloReview) records = [JSON.parse(localStorage.getItem(classKey + pairedId))];
    else records = Object.keys(localStorage).filter(k => k.startsWith(classKey) && k !== classKey + sample.id)
      .map(k => JSON.parse(localStorage.getItem(k)));
  } catch { if (pairedId === sample.id) records = [sample]; }
  for (const r of records){
    if (!r || !/^class-[a-z0-9]+$/.test(r.id) || !['taylor','poole'].includes(r.group)) continue;
    if (r.cancelled && pairedId !== r.id) continue;
    const guest = guestOf(r);
    if (guestId) S.viewer = guest;
    const cover = /^\/assets\/[\w./-]+$/.test(r.cover) ? r.cover : sample.cover;
    EVENTS.unshift({ id:r.id, invite:r, t:esc(r.title), place:esc(r.place), c:r.coords,
      ph:location.pathname.includes('/events/') ? cover : 'party-venues/zilker-park.webp',
      cat:r.venue === 'zilker-park' ? 'out' : 'indoor', on:[r.iso], ages:[0,99], price:'',
      time:timeLabel(r.from) + ' to ' + timeLabel(r.to) + (r.to >= 1440 ? ' next day' : ''),
      go:r.reply === 'yes' && !guestId ? [guest] : [], inv:!!guestId,
      from:'Tony · ' + GROUPS[r.group].chat, about:esc(r.note || '') });
  }
}
function changeInvite(e, changes){
  try {
    const latest = JSON.parse(localStorage.getItem(classKey + e.id)) || e.invite;
    if (latest.cancelled) return false;
    localStorage.setItem(classKey + e.id, JSON.stringify({ ...latest, ...changes }));
  } catch { toast('Couldn’t save your changes. Try again.'); return false; }
  syncClass(e.id);
  return true;
}
function syncClass(id){
  const opened = $('.bsheet.on[data-event]')?.dataset.event === id;
  classEvents();
  const e = byId(id);
  if (!e) return boot();
  if (opened || CHAT?.k.split('@')[0] === id){
    S.sel = e.invite.iso;
    if (CHAT) CHAT.k = key(e);
  }
  refresh();
  if (opened) detail(id, { instant:true, fromChat:!!CHAT });
  else if (e.invite.cancelled && !CHAT && id === pairedId) openChat(key(e, e.invite.iso));
}
function classStatus(e){
  const r = e.invite;
  if (r.cancelled) return 'Event cancelled';
  if (guestId) return r.reply === 'yes' ? 'You’re going' : r.reply === 'no' ? 'You declined' : 'Tony invited you';
  const name = FAM[guestOf(r)].n;
  return 'You’re hosting' + (r.reply === 'yes' ? ' · ' + name + ' is going' : r.reply === 'no' ? ' · ' + name + ' can’t go' : ' · Waiting for RSVPs');
}
function classButtons(e, chat = false){
  const r = e.invite;
  const btn = (action, title, primary) => `<button type="button" data-class-action="${action}" class="${chat ? (primary ? 'go' : '') : 'btn' + (primary ? '' : ' ghost')}">${title}</button>`;
  if (r.cancelled) return chat ? '' : btn('done', 'Done', true);
  if (!guestId){
    if (chat) return btn('manage', 'Manage event', true);
    const more = Object.keys(FAM).some(k => known(k) && FAM[k].cls !== r.group && !r.extra?.includes(k));
    return (more ? btn('invite', 'Invite others') : '') + btn('edit', 'Edit event', true);
  }
  if (chat && r.reply === 'no') return btn('yes','Going', true);
  return (r.reply === 'no' ? btn('done', 'Done') : btn('no', 'Can’t go')) +
    (r.reply === 'yes' ? btn('done','<i class="ph-bold ph-check"></i>Going',true) : btn('yes', 'Going', true));
}
function bindClass(el, e, close){
  $$('[data-class-action]', el).forEach(b => b.onclick = () => {
    const action = b.dataset.classAction;
    if (action === 'manage') return detail(e.id, { fromChat:true });
    if (action === 'edit') return startEvent(e.id);
    if (action === 'invite') return inviteStep(e, true);
    if (action === 'cancel'){
      const confirm = sheet({ instant:true, cls:CHAT ? 'ev-go ev-chat-detail' : 'ev-go', body:`${mini(e)}<div class="ev-q">Cancel this event?</div>
        <p class="bp">The invitation will show as cancelled in ${GROUPS[e.invite.group].chat}.</p>`,
        foot:'<div class="ev-foot2"><button class="btn ghost" data-keep>Keep event</button><button class="btn" data-confirm>Cancel event</button></div>' });
      $('[data-keep]', confirm.el).onclick = () => detail(e.id, { instant:true, fromChat:!!CHAT });
      $('[data-confirm]', confirm.el).onclick = () => {
        confirm.close();
        if (changeInvite(e, { cancelled:true })) toast('Event cancelled');
      };
      return;
    }
    close?.();
    if (action === 'yes' || action === 'no') changeInvite(e, { reply:action });
  });
}
function startEvent(edit){
  const back = new URL(location.href);
  if (!edit && !S.week && !S.timeline && !pairedId && DAYS.includes(S.sel)){
    back.hash = (S.list ? 'list-' : 'map-') + S.sel;
  }
  const query = new URLSearchParams({ from:'events', return:back.pathname + back.search + back.hash });
  if (!S.week && !S.timeline) query.set('day', S.sel);
  if (edit){ query.set('edit', edit); query.set('review', 'class-event'); }
  location.assign('/create-event/?' + query);
}

/* Personal attendance is separate from the invite or chat for a particular date.
   Keep the weekly rule open-ended. The demo timeline previews eight weeks. */
// The class review phones must never overwrite the main family's schedule.
const attendanceScope = familyScope || (guestId ? ':guest:' + guestId : hostId === sample.id ? ':host:' + hostId : '');
const attendanceKey = 'sprout.events.attendance.v1' + attendanceScope;
const repeatable = e => !e.inv && e.on.some(Number.isInteger);
const seriesKey = (e, iso) => e.id + ':' + day(iso).getDay();
function readAttendance(){
  try {
    const data = JSON.parse(localStorage.getItem(attendanceKey));
    if (data?.weekly && data?.once) return { weekly:data.weekly, once:data.once, joined:data.joined || {} };
  } catch {}
  return { weekly:{}, once:{}, joined:{} };
}
let attendance;
function repeating(e, iso){
  return onRule(attendance.weekly[seriesKey(e, iso)], iso);
}
const everyTxt = (e, iso) => cadence(attendance.weekly[seriesKey(e, iso)]?.every, iso);
const scheduled = (e, iso) => e.invite
  ? !e.invite.cancelled && e.invite.iso === iso && (!guestId || e.invite.reply === 'yes')
  : attendance.once[key(e, iso)] || repeating(e, iso) || incoming(e, iso)?.prior || incoming(e, iso)?.reply === 'yes';
function calendarDays(){
  const dates = new Set(Object.keys(attendance.once).map(k => k.split('@')[1]));
  if (recipient) for (const [row] of Object.values(S.direct)) dates.add(row.iso);
  for (const e of EVENTS) if (e.invite) dates.add(e.invite.iso);
  for (const rule of Object.values(attendance.weekly)){
    for (let i = 0; i < 8 + rule.skip.length; i++){
      const iso = addDays(rule.start, 7 * (rule.every || 1) * i);
      if (rule.until && iso > rule.until) break;
      dates.add(iso);
    }
  }
  return [...dates].sort().map(iso => ({ iso, events:EVENTS
    .filter(e => scheduled(e, iso) && onDate(e, iso))
    .map(e => ({ ...e, iso })).sort((a, b) => startMin(a) - startMin(b)) }))
    .filter(group => group.events.length);
}
function writeAttendance(){
  // Daily Brief needs display values only. Keep messages and invited families in this tab.
  const ids = new Set([...Object.keys(attendance.once), ...Object.keys(attendance.weekly)].map(k => k.split(/[@:]/)[0]));
  const activities = EVENTS.filter(e => ids.has(e.id)).map(e => ({
    id:e.id, title:e.t, place:e.place, time:e.time, start:startTxt(e), minutes:startMin(e)
  }));
  try { localStorage.setItem(attendanceKey, JSON.stringify({ ...attendance, activities })); }
  catch { return false; }
  return true;
}
function attend(e, choice){
  if (!choice && scheduled(e, S.sel)) return true;
  const { dates, weekly, every = 1, until = null, skip = [] } = choice || { dates:[S.sel] };
  S.sel = dates[0];
  if (weekly){
    // A new answer from the sheet replaces the old rule for this weekday.
    attendance.weekly[seriesKey(e, S.sel)] = { start:S.sel, every, until, skip:[...skip] };
  }
  for (const iso of dates){
    delete S.reply[key(e, iso)];
    const rule = attendance.weekly[seriesKey(e, iso)];
    if (rule) rule.skip = rule.skip.filter(skip => skip !== iso);
    if (!repeating(e, iso)) attendance.once[key(e, iso)] = true;
  }
  if (weekly || choice?.custom){
    showTimeline();
    const list = $('.ev-list');
    if (list) list.scrollTop = 0;
  }
  return writeAttendance();
}
function showTimeline(){
  S.list = true; S.week = false; S.timeline = true; S.cat = 'all';
}
function changeWeekly(e){
  const s = sheet({ instant:true, cls:'ev-go', body:`${mini(e)}
    <div class="ev-q">Change your attendance</div>
    <button class="pick ev-way" data-skip><span class="ptx">Skip ${monthDay(S.sel)}<small>Keep the other ${wd(S.sel)}s.</small></span></button>
    <button class="pick ev-way" data-stop><span class="ptx">Stop going ${everyTxt(e, S.sel)}<small>Remove the whole repeating plan.</small></span></button>`,
    foot:'<button class="btn ghost" data-x>Cancel</button>' });
  $('[data-skip]', s.el).onclick = () => { s.close(); quit(e.id); };
  $('[data-stop]', s.el).onclick = () => {
    const k = seriesKey(e, S.sel);
    for (const entry of Object.keys(S.plan)){
      const [id, iso] = entry.split('@');
      if (id === e.id && seriesKey(e, iso) === k && repeating(e, iso) && !attendance.once[entry]) removePlan(e, iso);
    }
    delete attendance.weekly[k];
    s.close(); refresh(); toast(writeAttendance() ? 'Repeating plan removed' : 'Changes only apply in this tab');
  };
}
/* How often (Ahmad, 14 Dec, direction C of Events/frequency-picker): one week grid for every answer.
   Pick dates starts with the tapped day on and adds others. Every week or every 2 weeks start all on,
   take an end date, and a tap skips a week. The grid shows the next 8 of that weekday. */
function freqSay(c, brief = false){
  const d = c.dates;
  if (!c.weekly) return d.length === 1 ? shortDay(d[0]) + (brief ? '' : ' only.') : d.length + ' ' + wd(d[0]) + 's: ' + d.map(monthDay).join(', ') + (brief ? '' : '.');
  const head = cadence(c.every, d[0]).replace(/^e/, 'E');
  if (brief) return head + ' at ' + startTxt(byId(c.id)) + (c.until ? ' to ' + monthDay(c.until) : '');
  const skip = c.skip.length ? ', skipping ' + c.skip.map(monthDay).join(' and ') : '';
  return head + ' from ' + monthDay(d[0]) + (c.until ? ' to ' + monthDay(c.until) : '') + skip + (c.until ? '.' : '. No end date.');
}
function frequency(e, choice = { dates:[S.sel] }, instant = false){
  const first = choice.first || S.sel, dayName = wd(first);
  const weeks = Array.from({ length:8 }, (_, i) => addDays(first, 7 * i));
  let mode = choice.weekly ? (choice.every === 2 ? 'every2' : 'weekly') : 'dates', open = false;
  let until = choice.until || null;
  const pick = new Set(choice.weekly ? [first] : choice.dates);
  const skip = new Set(choice.weekly ? weeks.filter(d => d < choice.dates[0] || choice.skip.includes(d)) : []);
  const s = sheet({ instant, cls:'ev-go', body:`${mini(e, first)}
    <div class="ev-q">How often are you going?</div><div data-freq></div>
    <p class="ev-fine">Adds your plans to Daily Brief. This doesn’t reserve a spot.</p>`,
    foot:'<p class="ev-ferr" data-err hidden></p><button type="button" class="btn" data-next>Continue</button>' });
  const box = $('[data-freq]', s.el), errEl = $('[data-err]', s.el);
  const every = () => mode === 'every2' ? 2 : 1;
  const repeats = () => weeks.filter((d, i) => i % every() === 0 && (!until || d <= until));
  // Skipping the first weeks just starts the plan later; only skips after the start are stored.
  const result = () => {
    if (mode === 'dates') return { id:e.id, first, dates:weeks.filter(d => pick.has(d)), custom:pick.size > 1 || !pick.has(first) };
    const all = repeats(), dates = all.filter(d => !skip.has(d));
    return { id:e.id, first, weekly:true, every:every(), until, dates, skip:all.filter(d => skip.has(d) && d > dates[0]) };
  };
  const clear = () => { errEl.hidden = true; };
  const chip = (id, t) => `<button type="button" class="chip${mode === id ? ' sel' : ''}" data-mode="${id}" aria-pressed="${mode === id}">${t}</button>`;
  const tile = (d, on, act) => `<button type="button" class="ev-wk${on ? '' : ' is-' + act}" data-${act}="${d}" aria-pressed="${on}" aria-label="${shortDay(d)}">${monthDay(d)}<small>${on ? 'Going' : act === 'skip' ? 'Skip' : 'Add'}</small></button>`;
  function paint(){
    const r = result();
    let html = `<div class="ev-fchips">${chip('dates', 'Pick dates')}${chip('weekly', 'Every week')}${chip('every2', 'Every 2 weeks')}</div>`;
    if (mode === 'dates'){
      html += `<div class="ev-lab">Tap the ${dayName}s you’re going</div>
        <div class="ev-wks">${weeks.map(d => tile(d, pick.has(d), 'pick')).join('')}</div>`;
    } else {
      const ends = ['', ...weeks.filter((d, i) => i > 0 && i % every() === 0)];
      html += `<div class="ev-field"><span>Starts</span><b>${shortDay(first)}</b></div>
        <button type="button" class="ev-field" data-open aria-expanded="${open}"><span>Ends</span><b>${until ? shortDay(until) : 'No end date'}<i class="ph-bold ph-caret-${open ? 'up' : 'down'}"></i></b></button>
        ${open ? `<div class="ev-fchips">${ends.map(d => `<button type="button" class="chip${(until || '') === d ? ' sel' : ''}" data-until="${d}">${d ? monthDay(d) : 'No end date'}</button>`).join('')}</div>` : ''}
        <div class="ev-lab">Tap a week you’ll miss</div>
        <div class="ev-wks">${repeats().map(d => tile(d, !skip.has(d), 'skip')).join('')}</div>`;
    }
    if (r.dates.length) html += `<div class="ev-say">${freqSay(r)}</div>`;
    box.innerHTML = html;
    $$('[data-mode]', box).forEach(b => b.onclick = () => { mode = b.dataset.mode; skip.clear(); until = null; open = false; clear(); paint(); });
    $('[data-open]', box)?.addEventListener('click', () => { open = !open; paint(); });
    $$('[data-until]', box).forEach(b => b.onclick = () => {
      until = b.dataset.until || null; open = false;
      for (const d of [...skip]) if (until && d > until) skip.delete(d);
      paint();
    });
    $$('[data-pick]', box).forEach(b => b.onclick = () => { const d = b.dataset.pick; pick.has(d) ? pick.delete(d) : pick.add(d); clear(); paint(); });
    $$('[data-skip]', box).forEach(b => b.onclick = () => { const d = b.dataset.skip; skip.has(d) ? skip.delete(d) : skip.add(d); clear(); paint(); });
  }
  paint();
  $('[data-next]', s.el).onclick = () => {
    const r = result();
    if (!r.dates.length){
      errEl.textContent = mode === 'dates' ? 'Pick at least one ' + dayName + '.' : 'Every week is skipped. Keep at least one.';
      errEl.hidden = false;
      return;
    }
    goSheet(e.id, { instant:true, choice:r });
  };
}

/* ---------- parts ---------- */
const face = k => k === 'me' ? `<i style="${bg('tony.webp')}"></i>` : FAM[k].ph ? `<i style="${bg(FAM[k].ph)}"></i>` : `<i class="n">${FAM[k].n[0]}</i>`;
const stack = (ks, max = 3) => `<span>${ks.slice(0, max).map(face).join('')}${ks.length > max ? `<i class="n more">+${ks.length - max}</i>` : ''}</span>`;
/* sitter-v3.css .uaph avatars, as on every Assist screen */
const av = (k, size = 32) => k === 'me' ? `<span class="uaph" style="width:${size}px;height:${size}px;${bg('tony.webp')}"></span>`
  : FAM[k].ph ? `<span class="uaph" style="width:${size}px;height:${size}px;${bg(FAM[k].ph)}"></span>` : `<span class="uaph uamono" style="width:${size}px;height:${size}px">${FAM[k].n[0]}</span>`;
// Event attendance is a union. Joining the shared plan never adds a second RSVP.
function eventFamilies(e, iso){
  const others = people(e, iso);
  if (going(e, iso)) others.push('me');
  const families = [...new Set(others.map(id => id === 'me' && S.viewer ? S.viewer : id))];
  // Keep the same people visible in both previews, even when a family joins the plan.
  return S.viewer ? families.sort((a,b) => a.localeCompare(b)) : families;
}
const eventTotal = ids => ids.length + (ids.length === 1 ? ' family going' : ' families going');
const joinedPlan = t => t.host === 'me' || t.in.includes('me');
function planActions(k){
  const [id, iso] = k.split('@');
  const goingAlready = going(byId(id), iso);
  return { join:goingAlready ? 'Join plan' : 'I’m in', pass:goingAlready ? 'No thanks' : 'Can’t this time' };
}
const whoTxt = ks => { const w = ks.map(k => FAM[k].n); return w.length > 3 ? `${w.slice(0, 2).join(', ')} and ${w.length - 2} more are going` : `${names(w)} ${w.length === 1 ? 'is' : 'are'} going`; };
/* one line under the place: what is true for you, else a get-together, else who is going, else who it suits */
function statusLine(e){
  const p = planOf(e), t = togOf(e), ppl = people(e);
  const line = (icon, txt) => `<div class="ev-tog"><i class="ph-fill ${icon}"></i><span>${txt}</span></div>`;
  if (incoming(e)) return line(incoming(e).reply === 'yes' ? 'ph-check-circle' : 'ph-envelope-simple', directStatus(incoming(e)));
  if (outgoing(e) && !p.yes.length && outgoing(e).every(r => r.reply === 'no')) return line('ph-check-circle', 'You’re going · just your family');
  if (e.invite) return line(guestId ? 'ph-envelope-simple' : 'ph-users-three', classStatus(e));
  if (e.rsvp && p) return line('ph-check-circle', 'You’re going');
  if (p && t && !joinedPlan(t)) return line('ph-check-circle', `You’re going · ${FAM[t.host].n} shared a plan`);
  if (p?.mode === 'solo' && repeating(e, e.iso || S.sel)) return line('ph-check-circle', 'Going ' + everyTxt(e, e.iso || S.sel));
  if (p && p.mode === 'solo') return line('ph-check-circle', 'You’re going · just your family');
  if (p && p.mode === 'invite') return line('ph-check-circle', p.yes.length ? `Going with ${names(p.yes.map(k => FAM[k].n))}` : `You invited ${names(p.invited.map(k => FAM[k].n))}`);
  if (p && p.mode === 'group') return line('ph-users-three', `Your get-together · ${t.in.length ? t.in.length + ' in' : 'posted'}`);
  if (p && p.mode === 'joined') return line('ph-check-circle', `You’re in · ${FAM[t.host].n}’s get-together`);
  if (t) return line('ph-users-three', `${FAM[t.host].n}’s get-together · ${GROUPS[t.g].n}`);
  if (ppl.length){
    const who = S.week && ppl.length > 2 ? `${ppl.length} families going` : whoTxt(ppl);
    return `<div class="faces ev-who">${stack(ppl)}<span class="ev-whotxt">${who}</span></div>`;
  }
  return fits(e).length ? `<div class="ev-fit">Good for ${names(fits(e))}</div>` : '';
}
function cta(e){
  if (incoming(e)) return directButtons(incoming(e), false);
  const p = planOf(e), t = togOf(e), k = key(e);
  if (e.invite) return `<button type="button" class="dn3link" data-chat="${k}">Open chat</button><button type="button" class="btn dn3go" data-open="${e.id}">${guestId ? 'View invite' : 'Manage event'}</button>`;
  if (e.rsvp) return going(e) ? `<button type="button" class="btn dn3go ev-done" data-open="${e.id}"><i class="ph-bold ph-check"></i>Going</button>`
    : `<button type="button" class="dn3link" data-cant="${e.id}">Can’t go</button><button type="button" class="btn dn3go" data-rsvp="${e.id}">Going</button>`;
  if (t && p && !joinedPlan(t)) return `<button type="button" class="dn3link" data-chat="${k}">See chat</button><button type="button" class="btn dn3go" data-in="${k}">Join plan</button>`;
  if (p && (p.mode === 'group' || p.mode === 'joined')) return `<button type="button" class="btn dn3go" data-chat="${k}">Open chat</button>`;
  if (p) return `${p.mode === 'solo' && !recipient ? `<button type="button" class="dn3link" data-bring="${e.id}">Invite others</button>` : ''}<button type="button" class="btn dn3go ev-done" data-open="${e.id}"><i class="ph-bold ph-check"></i>Going</button>`;
  if (t) return `<button type="button" class="dn3link" data-chat="${k}">See chat</button><button type="button" class="btn dn3go" data-in="${k}">I’m in</button>`;
  return `${e.inv ? `<button type="button" class="dn3link" data-cant="${e.id}">Can’t go</button>`
    : `<button type="button" class="dn3link" data-save="${e.id}"><i class="ph${isSaved(e) ? '-fill' : ''} ph-bookmark-simple"></i>${isSaved(e) ? 'Saved' : 'Save'}</button>`}
    <button type="button" class="btn dn3go" data-go="${e.id}">I’m going</button>`;
}
/* header: title + area, and a clay map/list toggle (generated 11 Dec to match the class chat's clay tab icons) */
const head = () => `<div class="db"><div class="dbhead"><span class="me" aria-hidden="true"></span>
  <div class="mid"><b>Events</b><button type="button" class="ev-area" data-area><i class="ph-fill ph-map-pin"></i>Near South Austin · ${S.mi} mi<i class="ph ph-caret-down"></i></button></div>
  <button type="button" class="ev-view" data-create aria-label="Create event"><i class="ph-bold ph-plus" aria-hidden="true"></i></button>
  <button type="button" class="ev-view" data-view aria-label="${S.list ? 'Show the map' : 'Show a list'}"><img src="${A}events/${S.list ? 'map' : 'list'}.webp" alt=""></button></div></div>`;
/* compact date strip: one row of pills, weekday over a Playfair numeral, the next month named where it turns over */
function dayPills(dates, selected){
  return dates.map((iso, i) => {
    const t = day(iso), prev = i && day(dates[i - 1]);
    const mon = prev && t.getMonth() !== prev.getMonth() ? `<span class="ev-mon" aria-hidden="true">${MON[t.getMonth()]}</span>` : '';
    return `${mon}<button type="button" class="ev-day${iso === selected ? ' on' : ''}" data-day="${iso}" aria-pressed="${iso === selected}" aria-label="${longDay(iso)}${mine(iso) ? ', you have plans' : ''}">
      <small>${iso === TODAY ? 'Today' : WD[t.getDay()].slice(0, 3)}</small><b>${t.getDate()}</b>${mine(iso) ? '<em></em>' : ''}</button>`;
  }).join('');
}
const strip = () => `<div class="ev-dates" role="group" aria-label="When">
  <button type="button" class="ev-day ev-week${S.week ? ' on' : ''}" data-week aria-pressed="${S.week}" aria-label="All week, ${shortDay(TODAY)} to ${shortDay(WEEK.at(-1))}">All week</button>
  <div class="ev-strip" data-strip>${dayPills(DAYS, S.week ? null : S.sel)}</div></div>`;
const chips = hasPlans => `<div class="tscroll ev-chips" role="tablist" aria-label="Kind of event">${(hasPlans ? [['plans', 'My plans'], ...CATS] : CATS).map(([k, l]) => `<button type="button" class="chip${(S.timeline ? 'plans' : S.cat) === k ? ' sel' : ''}" data-cat="${k}" role="tab" aria-selected="${(S.timeline ? 'plans' : S.cat) === k}">${l}</button>`).join('')}</div>`;
/* Ahmad, 11 Dec: kinds of event stay as chips under the dates, one tap to filter */
function card(e){
  const more = e.dates && e.dates.length - 1;
  const when = S.week && !S.list ? (e.iso === TODAY ? 'Today' : shortDay(e.iso)) + ' · ' : '';
  const invite = e.inv || incoming(e)?.reply === 'pending' ? '<em class="gpill">Invite</em>' : '';
  return `<article class="card ev-card" data-k="${e.id}" data-iso="${e.iso}">
    <div class="dnrow" data-open="${e.id}" role="button" tabindex="0" aria-label="${esc(e.t)}, ${longDay(e.iso)}, ${startTxt(e)}${more ? ', more dates available' : ''}, details">
      <div class="ev-photo"><div class="thumb" style="${bg(e.ph)}"></div>${when ? invite : ''}${more ? `<span>+${more} ${more === 1 ? 'date' : 'dates'}</span>` : ''}</div>
      <div><div class="ev-when">${when ? '' : invite}<span>${when}${startTxt(e)}${e.price ? ' · ' + e.price : ''}</span></div>
        <b class="ev-title">${e.t}</b>
        <div class="ev-sub">${e.place} · ${miles(e.c).toFixed(1)} mi</div>
        ${statusLine(e)}</div></div>
    <div class="dn3cta">${cta(e)}</div></article>`;
}
// Keep local invitations and plans usable while the nearby feed is unavailable.
function feedNotice(hasResults){
  if (S.timeline) return '';
  const loading = S.feed === 'loading', failed = S.feed === 'error';
  const when = S.week ? 'this week' : 'on ' + wd(S.sel);
  const week = !S.week && WEEK.some(iso => shown(iso).length);
  const actions = [];
  let title, copy, art;
  if (loading){
    title = 'Finding events near you…';
    art = A + 'events/map.webp';
  } else if (failed){
    title = hasResults ? 'Couldn’t refresh nearby events' : 'Couldn’t load nearby events';
    copy = 'Check your connection and try again.';
    art = A + 'events/list.webp';
    actions.push(['data-retry', 'Try again']);
  } else if (S.feed === 'preparing'){
    title = 'We’re still finding events ' + (S.week ? 'for this week' : 'for ' + wd(S.sel));
    copy = 'Invitations from your community will appear here as they arrive.';
    art = ill('remind');
  } else if (hasResults) return '';
  else {
    const dates = S.week ? WEEK : [S.sel];
    const otherKinds = S.cat !== 'all' && dates.some(iso => dayEvents(iso).length);
    const farther = S.mi < RADII.at(-1) && dates.some(iso => dayEvents(iso, RADII.at(-1)).some(matchesCategory));
    if (otherKinds || (S.cat !== 'all' && !farther)){
      const category = S.cat === 'out' ? 'outdoor' : CATS.find(([id]) => id === S.cat)[1].toLowerCase();
      title = `No ${category} events ${when}`;
      copy = otherKinds ? 'There are other activities nearby.' : 'Try another day or a different category.';
      art = ill('week');
      actions.push(['data-cat="all"', 'Show everything']);
    } else if (farther){
      title = `No events within ${S.mi} miles`;
      copy = 'There are events a little farther away.';
      art = A + 'events/map.webp';
      actions.push(['data-area', 'Look farther']);
    } else {
      title = 'Nothing planned nearby yet';
      copy = 'Start a plan and invite your class.';
      art = ill('invitations');
      actions.push(['data-create', 'Create an event']);
    }
    if (week) actions.push(['data-week', 'See all week']);
  }
  const image = `<img src="${art}" alt="">`;
  const spinner = '<span class="spinner" aria-hidden="true"></span>';
  const buttons = actions.map(([attr, text], i) => `<button type="button" class="chip${i ? '' : ' sel'}" ${attr}>${text}</button>`).join('');
  if (hasResults || (loading && !S.list))
    return `<div class="status ev-notice" role="status">${loading ? spinner : image}<span>${title}</span>${buttons}</div>`;
  return `<article class="${S.list ? '' : 'card ev-card '}ev-none" role="status">
    <div class="bh">${image}<b>${title}</b></div>
    ${copy ? `<p class="bp">${copy}</p>` : ''}
    ${loading ? spinner : `<div class="chips">${buttons}</div>`}</article>`;
}

// The prototype has a local catalogue. Simulate a response without changing the current selection.
let feedTimer;
function loadNearby(delay){
  clearTimeout(feedTimer);
  S.feed = 'loading';
  feedTimer = setTimeout(() => { S.feed = 'ready'; render(); }, delay);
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
  // The week can have two activities at one park. Leave the selected location
  // anchored and separate overlapping photo buttons so both can be tapped.
  function spacePins(id){
    const points = [...pins.values()].filter(b => !b.hidden).map(b => ({
      b, ...at(byId(b.dataset.pin).c), active:b.dataset.pin === id
    }));
    for (let i = 0; i < points.length; i++){
      const a = points[i];
      for (const b of points.slice(i + 1)){
        const distance = Math.hypot(a.x - b.x, a.y - b.y);
        const overlap = (a.active || b.active ? 56 : 46) - distance;
        if (overlap <= 0) continue;
        const dx = distance ? (a.x - b.x) / distance : 1, dy = distance ? (a.y - b.y) / distance : 0;
        const shift = a.active || b.active ? overlap : overlap / 2;
        if (!a.active){ a.x += dx * shift; a.y += dy * shift; }
        if (!b.active){ b.x -= dx * shift; b.y -= dy * shift; }
      }
    }
    for (const { b, x, y } of points){ b.style.left = x + 'px'; b.style.top = y + 'px'; }
  }
  const pick = (id, instant) => {
    pins.forEach((b, k) => { b.classList.toggle('on', k === id); b.setAttribute('aria-pressed', k === id); $('.lbl', b)?.remove();
      if (k === id) b.insertAdjacentHTML('beforeend', `<span class="lbl">${byId(k).t}</span>`); });
    if (!id) return look(home, instant);
    if (S.week) spacePins(id);
    const p = at(byId(id).c), v = viewBox(host), near = Math.abs(p.x - home.x) < host.clientWidth * .38 && Math.abs(p.y - home.y) < (v.bottom - v.top) * .38;
    if (S.week && near) return look(home, instant);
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
    show(list){ pins.forEach((b, k) => { const e = list.find(item => item.id === k), on = !!e; b.hidden = !on; $('.ev-n', b)?.remove();
      b.classList.toggle('ev-ring', on && (!!e.inv || !!togOf(e) || going(e)));
      if (on) b.setAttribute('aria-label', `${e.t}, ${shortDay(e.iso)}`);
      const n = on ? people(e).length + (going(e) ? 1 : 0) : 0;
      if (n) b.insertAdjacentHTML('beforeend', `<span class="ev-n" aria-hidden="true">${n}</span>`); }); },
    pick,
  };
}
function viewBox(host){
  const cards = $('.ev-cards'), h = host.clientHeight;
  const bottom = cards && !cards.hidden ? cards.getBoundingClientRect().top - host.getBoundingClientRect().top - 8 : h;
  const top = S.week || !S.focus ? $('.dnrecenter', host).getBoundingClientRect().bottom - host.getBoundingClientRect().top : 16;
  return { top, bottom:Math.max(120, bottom) };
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
function listGroup({ iso, events }){
  const heading = iso === TODAY ? 'Today' : iso === DAYS[1] ? 'Tomorrow' : wd(iso);
  const date = S.week ? heading + ', ' + monthDay(iso) : longDay(iso);
  if (S.week) events.sort((a, b) => startMin(a) - startMin(b));
  return `<section class="ev-group"><div class="dlabel ev-daylabel" data-date="${iso}">${date} · ${events.length} ${events.length === 1 ? 'event' : 'events'}</div>${events.map(card).join('')}</section>`;
}
function render({ reset = false } = {}){
  const root = $('#ev');
  const plans = calendarDays();
  if (S.timeline && !plans.length){ S.week = true; S.timeline = false; }
  const days = S.timeline ? plans : (S.week ? WEEK : [S.sel]).map(iso => ({ iso, events:shown(iso) })).filter(group => group.events.length);
  const list = mapEvents(days);
  const notice = feedNotice(!!days.length);
  const inline = list.length || S.feed === 'loading';
  if (!list.some(e => e.id === S.focus)) S.focus = list[0]?.id || null;
  const left = $('[data-strip]', root)?.scrollLeft, chipsLeft = $('.ev-chips', root)?.scrollLeft;
  const scroll = reset ? 0 : $('.ev-list', root)?.scrollTop || 0;
  const label = S.timeline ? 'My plans' : S.week ? 'Events this week' : 'Events on ' + longDay(S.sel);
  root.innerHTML = `<header class="ev-top">${head()}${S.timeline ? '' : strip()}</header>${chips(plans.length)}
    ${S.list ? `<div class="ev-list" aria-label="${label}">${notice}${days.map(listGroup).join('')}</div>`
      : `<div class="dnmap party-map ev-map" role="region" aria-label="Map of events near you" tabindex="0"></div>
         <div class="ev-cards">${inline ? notice : ''}<div class="dncar" data-car role="region" aria-label="${label}">${inline ? list.map(card).join('') : notice}</div></div>`}`;
  const top = $('.ev-top'), map = $('.ev-map'), filters = $('.ev-chips');
  root.classList.toggle('ev-weekmode', S.week || S.timeline);
  root.classList.toggle('ev-listmode', S.list);
  filters.style.top = top.offsetHeight + 10 + 'px';
  filters.scrollLeft = S.timeline ? 0 : chipsLeft || 0;
  const selected = $('.chip.sel', filters);
  if (selected && (selected.offsetLeft < filters.scrollLeft || selected.offsetLeft + selected.offsetWidth > filters.scrollLeft + filters.clientWidth))
    filters.scrollLeft = Math.max(0, selected.offsetLeft - (filters.clientWidth - selected.offsetWidth) / 2);
  $$('[data-create]', root).forEach(button => button.onclick = () => startEvent());
  const retry = $('[data-retry]', root);
  if (retry) retry.onclick = () => { loadNearby(1100); render(); };
  if ((guestId || recipient) && S.viewer){
    const avatar = $('.dbhead .me', root);
    if (FAM[S.viewer].ph) avatar.style.cssText = bg(FAM[S.viewer].ph);
    else { avatar.style.backgroundImage = 'none'; avatar.textContent = FAM[S.viewer].n[0]; }
  }
  const briefLink = $('a.tab:has(.ph-sun-horizon)');
  if (briefLink && (pairedId || familyScope)) briefLink.search = location.search;
  if (briefLink && briefLink.origin === location.origin) briefLink.hash = recipient ? (Object.values(S.direct).some(([row]) => row.reply === 'pending') ? 'brief-invitations' : '') : plans.length ? 'brief-events-title' : '';
  const st = $('[data-strip]', root);
  if (st) st.scrollLeft = left || 0;
  const active = st && $('.ev-day.on', st);
  if (active){
    const x = active.offsetLeft - st.offsetLeft;
    st.scrollLeft = Math.min(x, Math.max(st.scrollLeft, x + active.offsetWidth - st.clientWidth));
  }
  if (S.list){
    M = null;
    const feed = $('.ev-list');
    feed.style.top = top.offsetHeight + 54 + 'px';
    feed.scrollTop = scroll;
    return;
  }
  map.style.top = top.offsetHeight + 'px';
  M = buildMap(map);
  M.show(list);
  M.pick(S.focus, true); markCard(S.focus, true, true);
  const car = $('[data-car]', root); let tm;
  car.onscroll = () => { clearTimeout(tm); tm = setTimeout(() => {
    if (!car.isConnected) return;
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
  const close = () => {
    el.classList.remove('on'); scrim.classList.remove('on');
    if (el.classList.contains('ev-chat-detail') && CHAT) $('[data-invite-detail]', CHAT.log)?.focus({ preventScroll:true });
    setTimeout(() => el.remove(), 400);
  };
  el.onkeydown = event => { if (event.key === 'Escape') close(); };
  scrim.onclick = close;
  $$('[data-x]', el).forEach(b => b.onclick = close);
  return { el, close };
}
const maps = e => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(e.invite?.address || e.place + ', Austin, TX')}`;
const peopleRows = ks => `<div class="ev-people">${ks.map(k => `<div class="ev-person">${av(k, 32)}<span><b>${FAM[k].n}</b><small>${label(k)}</small></span></div>`).join('')}</div>`;
/* the event at a glance: photo, title, three fact tiles, who it suits, who is going (tap for the list), then the words */
function detail(id, { instant = false, fromChat = false } = {}){
  const e = byId(id), t = togOf(e), p = planOf(e), f = fits(e), ppl = people(e).sort((a, b) => known(b) - known(a));
  const direct = incoming(e), sent = outgoing(e);
  const k = key(e), families = t || direct || sent ? eventFamilies(e, S.sel) : ppl;
  const actions = t && planActions(k);
  const foot = direct && !fromChat ? directButtons(direct, true) : e.invite ? classButtons(e) : fromChat
    ? (joinedPlan(t) || t.passed ? '<button type="button" class="btn" data-x>Done</button>'
      : `<button type="button" class="btn ghost" data-pass>${actions.pass}</button><button type="button" class="btn" data-in="${k}">${actions.join}</button>`)
    : t && p && !joinedPlan(t) ? `<button type="button" class="btn ghost" data-chat="${k}">See chat</button><button type="button" class="btn" data-in="${k}">Join plan</button>`
    : e.rsvp
    ? (going(e) ? `<button type="button" class="btn ghost" data-cant="${id}">Can’t go after all</button><button type="button" class="btn" data-x><i class="ph-bold ph-check"></i>Going</button>`
      : `<button type="button" class="btn ghost" data-cant="${id}">Can’t go</button><button type="button" class="btn" data-rsvp="${id}">Going</button>`)
    : p ? (p.mode === 'group' || p.mode === 'joined' ? `<button type="button" class="btn" data-chat="${key(e)}">Open ${GROUPS[t.g].chat}</button>`
        : `${recipient ? '' : `<button type="button" class="btn ghost" data-bring="${id}">Invite others</button>`}<button type="button" class="btn" data-x><i class="ph-bold ph-check"></i>Going</button>`)
    : t ? `<button type="button" class="btn ghost" data-chat="${key(e)}">See chat</button><button type="button" class="btn" data-in="${key(e)}">I’m in</button>`
    : `<button type="button" class="btn ghost ev-icon" data-save="${id}" aria-label="${isSaved(e) ? 'Saved' : 'Save'}"><i class="ph${isSaved(e) ? '-fill' : ''} ph-bookmark-simple"></i></button>
       ${e.inv ? `<button type="button" class="btn ghost" data-cant="${id}">Can’t go</button>` : ''}<button type="button" class="btn" data-go="${id}">I’m going</button>`;
  const knownGo = ppl.filter(known);
  const goingNames = [...((t || direct || sent) && going(e) ? ['You'] : []), ...knownGo.map(id => FAM[id].n)];
  const d = day(S.sel);
  const dates = !fromChat && S.week ? WEEK.filter(iso => dayEvents(iso).includes(e)) : [];
  const s = sheet({ instant, cls:fromChat || e.invite || direct || sent ? 'ev-detail ev-chat-detail' : 'ev-detail', foot:`${e.invite ? (!guestId && !e.invite.cancelled ? '<button type="button" class="ev-cantlink" data-class-action="cancel">Cancel event</button>' : '') : !fromChat && going(e) && !e.rsvp && !direct ? `<button type="button" class="ev-cantlink" data-quit="${id}">${repeating(e, S.sel) ? 'Change weekly plan' : 'Can’t go anymore'}</button>` : ''}<div class="ev-foot2">${foot}</div>`, body:`<div class="bhero ev-hero" style="${bg(e.ph)}">${e.inv || direct ? '<em class="gpill">Invite</em>' : ''}</div>
    <div class="ev-dhead"><div class="ev-leaf" aria-hidden="true"><small>${MON[d.getMonth()]}</small><b>${d.getDate()}</b><span>${WD[d.getDay()].slice(0, 3)}</span></div>
      <div><div class="btitle">${e.t}</div><div class="ev-dtime">${wd(S.sel)} · ${e.time}</div>${e.invite ? `<div class="ev-dtime">${classStatus(e)}</div>` : e.inv ? `<div class="ev-dtime">${e.from}</div>` : ''}</div></div>
    ${dates.length > 1 ? `<div class="ev-strip ev-repeat" role="group" aria-label="Choose an event date">${dayPills(dates, S.sel)}</div>` : ''}
    ${!fromChat ? directInfo(e) : ''}
    <div class="ev-meta">
      <a class="ev-mrow" href="${maps(e)}" target="_blank" rel="noopener"><i class="ph ph-map-pin"></i><span><b>${e.place}</b><small>${miles(e.c).toFixed(1)} mi from home · Directions</small></span><i class="ph ph-arrow-up-right"></i></a>
      ${e.invite ? `<div class="ev-mrow"><i class="ph ph-users"></i><span><b>${GROUPS[e.invite.group].chat}</b><small>${guestId ? 'Hosted by Tony' : 'Invited the class' + (e.invite.extra?.length ? ' and ' + names(e.invite.extra.map(k => FAM[k].n)) : '')}</small></span></div>` : `<div class="ev-mrow"><i class="ph ph-ticket"></i><span><b>${e.price || 'Free'}</b><small>${agesTxt(e)}${f.length ? ' · good for ' + names(f) : ''}</small></span></div>`}</div>
    ${going(e) && !fromChat && !e.invite && !direct && !sent ? nextSteps(e) : ''}
    ${t ? `<div class="ev-togbox">${av(t.host === 'me' && S.viewer ? S.viewer : t.host, 36)}<span><b>${t.host === 'me' ? 'Your plan' : FAM[t.host].n + '’s plan'} · ${t.in.length} joined</b>
      <small>${t.meet ? 'Meet ' + t.meet : GROUPS[t.g].chat}</small></span></div>` : ''}
    ${families.length ? `<button type="button" class="ev-gowho" data-more aria-expanded="false"><span class="faces" aria-hidden="true">${stack(families, 4)}</span><span><b>${e.invite ? 'Going (' + families.length + ')' : t ? eventTotal(families) + ' to the event' : families.length + ' Lincoln ' + (families.length === 1 ? 'family' : 'families') + ' going'}</b>
      <small>${goingNames.length ? names(goingNames.slice(0,3)) + (goingNames.length > 3 ? ` +${goingNames.length - 3}` : '') : 'From your school'}</small></span><i class="ph ph-caret-down"></i></button>
      <div class="ev-peoplebox" hidden>${(t || direct || sent) && going(e) ? `<div class="ev-person">${av(S.viewer || 'me')}<b>You</b></div>` : ''}${peopleRows(ppl)}</div>` : ''}
    <p class="bp ev-about">${e.about}</p>
    ${e.inv || e.invite ? '' : '<p class="ev-fine">Found by Sprout. Times and prices can change, so check with the place before you go.</p>'}` });
  s.el.dataset.event = id;
  $$('[data-direct]', s.el).forEach(b => b.onclick = () => { s.close(); answerDirect(e, b.dataset.direct); });
  if (e.invite){
    s.el.setAttribute('aria-label', e.invite.title);
    bindClass(s.el, e, s.close);
  }
  const repeat = $('.ev-repeat', s.el);
  if (repeat){
    const selected = $('.on', repeat);
    repeat.scrollLeft = Math.max(0, selected.offsetLeft - repeat.offsetLeft - repeat.clientWidth + selected.offsetWidth);
    $$('[data-day]', repeat).forEach(b => b.onclick = () => {
      S.sel = S.picked[id] = b.dataset.day;
      render();
      detail(id, { instant:true });
    });
  }
  const more = $('[data-more]', s.el);
  if (more) more.onclick = () => { const box = $('.ev-peoplebox', s.el); box.hidden = !box.hidden; more.setAttribute('aria-expanded', !box.hidden); };
  if (fromChat){
    const pass = $('[data-pass]', s.el);
    if (pass) pass.onclick = () => { s.close(); passPlan(k); };
    s.el.setAttribute('aria-label', e.t);
    s.el.tabIndex = -1;
    s.el.focus({ preventScroll:true });
  }
  bindIn(s);
}

/* ---------- after Going (Ahmad, 11 Dec: "what will happen? we need to think holistically") ----------
   Anything you are going to: on the Daily Brief that day, a reminder an hour before (with the meet point), a clear
   line on who knows. Can't go anymore tells only the people going with you. */
function remindAt(e){ const m = Math.max(0, startMin(e) - 60), h = Math.floor(m / 60); return `${(h + 11) % 12 + 1}:${String(m % 60).padStart(2, '0')} ${h < 12 ? 'AM' : 'PM'}`; }
function nextSteps(e){
  const p = planOf(e), t = togOf(e), when = repeating(e, S.sel) ? everyTxt(e, S.sel) : S.sel === TODAY ? 'today' : 'for ' + wd(S.sel);
  const row = (icon, b, small) => `<div class="ev-nrow"><i class="ph-fill ${icon}"></i><span><b>${b}</b><small>${small}</small></span></div>`;
  const others = t ? t.in.filter(k => k !== 'me').length + (t.host === 'me' ? 0 : 1) : 0;
  const who = e.rsvp || !p ? row('ph-envelope-simple', `${e.notify || 'Lincoln Elementary'} knows you’re coming`, 'Your answer goes only to the host')
    : p.mode === 'solo' ? row('ph-house-line', 'Just your family', 'Dana sees it too. Invite others any time.')
    : p.mode === 'invite' ? row('ph-user-plus', p.yes.length ? `${names(p.yes.map(k => FAM[k].n))} ${p.yes.length === 1 ? 'is' : 'are'} coming` : `You invited ${names(p.invited.map(k => FAM[k].n))}`, 'You’ll hear when anyone else says yes')
    : row('ph-chat-circle-dots', `${others} ${others === 1 ? 'family' : 'families'} going with you`, `In ${GROUPS[t.g].n} chat, and on its Calendar tab`);
  return `<div class="dlabel ev-sheetlabel">What happens next</div><div class="ev-next">
    ${row('ph-sun-horizon', `On your Daily Brief ${when}`, 'With the time, the place and who’s coming')}
    ${row('ph-bell-ringing', `Reminder at ${remindAt(e)}`, t && joinedPlan(t) && t.meet ? 'With where to meet: ' + t.meet : 'An hour before, with directions')}
    ${who}</div>`;
}
/* changing your mind: who hears depends on how you were going. Nobody else is told. */
function quit(id, decline = false){
  const e = byId(id), weekly = repeating(e, S.sel);
  let msg = removePlan(e, S.sel);
  if (weekly) attendance.weekly[seriesKey(e, S.sel)].skip.push(S.sel);
  delete attendance.once[key(e)];
  if (decline){
    S.reply[key(e)] = 'cant';
    S.focus = null;
    msg = e.notify ? e.notify + ' will see you can’t make it' : 'Removed from your events';
  }
  const saved = writeAttendance();
  refresh();
  toast(!saved ? 'Changes only apply in this tab' : weekly ? 'Skipped ' + monthDay(S.sel) : msg);
}
function removePlan(e, iso){
  const k = key(e, iso), p = planOf(e, iso), t = S.tog[k];
  if (outgoing(e, iso)){
    for (const r of outgoing(e, iso)) localStorage.removeItem(r.storage);
    delete S.direct[k];
  }
  let msg = 'Removed from your Daily Brief';
  if (p && p.mode === 'invite') msg = p.yes.length ? `${names(p.yes.map(x => FAM[x].n))} will see you can’t make it` : 'Your invite is withdrawn';
  if (p && p.mode === 'group' && t){ const ins = t.in.filter(x => x !== 'me'); msg = ins.length ? `${names(ins.map(x => FAM[x].n))} will see you can’t make it` : `Your post in ${GROUPS[t.g].n} chat is closed`; delete S.tog[k]; }
  if (p && p.mode === 'joined' && t){ t.in = t.in.filter(x => x !== 'me'); msg = `${FAM[t.host].n} will see you can’t make it`; }
  delete attendance.joined[k];
  delete S.plan[k]; return msg;
}

/* ---------- I'm going: how? Just our family / invite families you know / post in a class or club chat ---------- */
const mini = (e, iso = S.sel) => `<div class="dnrow ev-mini"><div class="thumb" style="${bg(e.ph)}"></div><div><b class="ev-title">${e.t}</b><div class="ev-sub">${shortDay(iso)} · ${startTxt(e)} · ${e.place}</div></div></div>`;
function goSheet(id, { step = 'how', instant = false, choice } = {}){
  const e = byId(id), iso = choice?.dates[0] || S.sel, mineK = people(e, iso).filter(known);
  if (step === 'how' && repeatable(e) && !choice && !going(e)) return frequency(e);
  const multiple = choice?.weekly || choice?.dates.length > 1;
  const summary = choice?.weekly ? freqSay(choice, true) : choice?.dates.map(monthDay).join(', ');
  if (step === 'invite') return inviteStep(e, instant, choice);
  if (step === 'group') return groupStep(e, instant, choice);
  const opt = (k, art, t, sub) => `<button type="button" class="pick ev-way" data-way="${k}"><img class="ev-wayart" src="${A}${art}" alt=""><span class="ptx">${t}<small>${sub}</small></span><i class="ph ph-caret-right"></i></button>`;
  const s = sheet({ instant, cls:'ev-go', body:`${choice ? `<button type="button" class="ev-back" data-change><i class="ph ph-caret-left"></i>${summary}</button>` : ''}${mini(e, iso)}
    <div class="ev-q">How are you going?</div>
    ${mineK.length ? `<div class="faces ev-who ev-proof">${stack(mineK)}<span class="ev-whotxt">${whoTxt(mineK)}</span></div>` : ''}
    ${opt('solo', 'clay/calendar-check.png', 'Just our family', multiple ? 'Add all dates to your Daily Brief' : `It goes on your Daily Brief for ${wd(iso)}`)}
    ${recipient ? '' : opt('invite', 'clay/person-plus.png', 'Invite families', multiple ? 'Invite them for ' + monthDay(iso) + ' only' : mineK.length ? `Like ${names(mineK.slice(0, 2).map(k => FAM[k].n))}, who are going too` : 'Pick families from your classes and clubs')}
    ${opt('group', 'illus/messages.webp', 'Post in a group chat', multiple ? 'Share ' + monthDay(iso) + ' only' : 'Your class or club can tap I’m in')}`,
    foot:'<button type="button" class="btn ghost" data-x>Not now</button>' });
  if (choice) $('[data-change]', s.el).onclick = () => frequency(e, choice, true);
  $$('[data-way]', s.el).forEach(b => b.onclick = () => {
    const w = b.dataset.way;
    if (w === 'solo'){
      const saved = attend(e, choice);
      s.close(); S.focus = id; refresh();
      return toast(!saved ? 'Changes only apply in this tab' : multiple ? 'Added to your timeline and Daily Brief' : `You’re going. It’s on your Daily Brief ${S.sel === TODAY ? 'today' : 'for ' + wd(S.sel)}`);
    }
    goSheet(id, { step:w, instant:true, choice });
  });
}
function inviteStep(e, instant, choice){
  const iso = choice?.dates[0] || S.sel;
  const go = people(e, iso), fams = Object.keys(FAM).filter(k => k !== recipient && known(k) && (!e.invite || (FAM[k].cls !== e.invite.group && !e.invite.extra?.includes(k)))).sort((a, b) => go.includes(b) - go.includes(a) || inGroup(b, 'taylor') - inGroup(a, 'taylor'));
  const picked = new Set();
  const s = sheet({ instant, cls:CHAT ? 'ev-go ev-chat-detail' : 'ev-go', body:`<button type="button" class="ev-back" data-back><i class="ph ph-caret-left"></i>${e.invite ? 'Manage event' : 'How are you going?'}</button>
    ${mini(e, iso)}
    <div class="ev-q">${e.invite ? 'Invite more families' : 'Who do you want to bring?'}</div>
    <div class="ev-fams">${fams.map(k => `<button type="button" class="ev-fam" data-f="${k}" aria-pressed="false">${av(k, 44)}<b>${FAM[k].n}</b><small>${go.includes(k) ? 'Going' : FAM[k].kid + '’s ' + FAM[k].rel}</small><span class="ck"><i class="ph-bold ph-check"></i></span></button>`).join('')}</div>
    <div class="dlabel ev-sheetlabel">Your note</div>
    <label class="field ev-field"><textarea data-msg rows="2">Want to come to ${say(e)} with us on ${choice ? shortDay(iso) : wd(iso)}? We’ll be there at ${startTxt(e)}.</textarea></label>
    <p class="ev-fine">${e.invite ? 'The class already has the invitation. These families will receive it directly.' : 'Each family gets a private invitation in their Daily Brief. Only you see their reply.'}</p>`,
    foot:'<button type="button" class="btn" data-send disabled>Pick families to invite</button>' });
  const send = $('[data-send]', s.el);
  $$('[data-f]', s.el).forEach(b => b.onclick = () => { const k = b.dataset.f; picked.has(k) ? picked.delete(k) : picked.add(k);
    b.classList.toggle('on', picked.has(k)); b.setAttribute('aria-pressed', picked.has(k));
    send.disabled = !picked.size; send.textContent = picked.size ? `Invite ${picked.size === 1 ? FAM[[...picked][0]].n : picked.size + ' families'}` : 'Pick families to invite'; });
  $('[data-back]', s.el).onclick = () => e.invite ? detail(e.id, { instant:true, fromChat:!!CHAT }) : goSheet(e.id, { instant:true, choice });
  send.onclick = () => {
    if (e.invite){
      s.close();
      const extra = [...(e.invite.extra || []), ...picked];
      if (changeInvite(e, { extra, extraNote:$('[data-msg]', s.el).value.trim() })) toast('Invited ' + names([...picked].map(k => FAM[k].n)));
      return;
    }
    if (!sendDirect(e, iso, picked, $('[data-msg]', s.el).value.trim())) return;
    const saved = attend(e, choice);
    s.close(); S.focus = e.id; refresh();
    if (familyDemo) detail(e.id);
    toast(!saved ? 'Changes only apply in this tab' : 'Invited ' + names([...picked].map(x => FAM[x].n)));
  };
}
function groupStep(e, instant, choice){
  const iso = choice?.dates[0] || S.sel;
  const all = people(e, iso);
  const order = Object.keys(GROUPS).sort((a, b) => all.filter(k => inGroup(k, b)).length - all.filter(k => inGroup(k, a)).length);
  let g = order[0];
  const s = sheet({ instant, cls:'ev-go', body:`<button type="button" class="ev-back" data-back><i class="ph ph-caret-left"></i>How are you going?</button>
    ${mini(e, iso)}
    <div class="ev-q">Post it in</div>
    <div class="ev-groups">${order.map(k => { const n = all.filter(p => inGroup(p, k)).length;
      return `<button type="button" class="ev-grp${k === g ? ' on' : ''}" data-g="${k}" aria-pressed="${k === g}"><img src="${ill(GROUPS[k].ill)}" alt=""><b>${GROUPS[k].n}</b><small>${n ? n + ' going' : GROUPS[k].size + ' families'}</small></button>`; }).join('')}</div>
    <div class="dlabel ev-sheetlabel">Your message</div>
    <label class="field ev-field"><textarea data-msg rows="2">We’re going to ${say(e)} on ${choice ? shortDay(iso) : wd(iso)} at ${startTxt(e)}. Who’s in?</textarea></label>
    <label class="field ev-field ev-meet"><i class="ph ph-flag"></i><input data-meet placeholder="Where to meet (optional)" value="${e.id === 'movie' ? 'by the food trucks, 8:00' : ''}"></label>`,
    foot:'<button type="button" class="btn" data-post></button>' });
  const post = $('[data-post]', s.el), lbl = () => post.textContent = `Post in ${GROUPS[g].n}${GROUPS[g].club ? '' : ' chat'}`;
  lbl();
  $$('[data-g]', s.el).forEach(b => b.onclick = () => { g = b.dataset.g; $$('[data-g]', s.el).forEach(x => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); }); lbl(); });
  $('[data-back]', s.el).onclick = () => goSheet(e.id, { instant:true, choice });
  post.onclick = () => {
    const saved = attend(e, choice);
    const k = key(e);
    S.tog[k] = { host:'me', g, msg:$('[data-msg]', s.el).value.trim(), meet:$('[data-meet]', s.el).value.trim(), in:[] };
    S.plan[k] = { mode:'group' };
    s.close(); S.focus = e.id; render(); openChat(k); toast(!saved ? 'Changes only apply in this tab' : `Posted in ${GROUPS[g].n}${GROUPS[g].club ? '' : ' chat'}`);
    replies(k);
  };
}
/* in the prototype, two parents from that group answer a few seconds later */
function replies(k){
  const t = S.tog[k], e = byId(k.split('@')[0]);
  const who = Object.keys(FAM).filter(p => inGroup(p, t.g)).sort((a, b) => e.go.includes(b) - e.go.includes(a)).slice(0, 2);
  who.forEach((p, i) => setTimeout(() => { if (S.tog[k] !== t || t.in.includes(p)) return; t.in.push(p); toast(`${FAM[p].n} joined your plan`); if (!$('.bsheet.on')) refresh(); }, 2600 + i * 2600));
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
  if (d.quit && repeating(byId(d.quit), S.sel)) return changeWeekly(byId(d.quit));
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
  S.sel = k.split('@')[1];
  const invite = byId(k.split('@')[0]).invite;
  const G = GROUPS[invite?.group || S.tog[k].g];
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
function planUpdate(t){
  if (!t.in.length) return '';
  const ids = [...new Set(t.in)].sort((a,b) => (b === 'me') - (a === 'me'));
  const labels = ids.slice(0, 2).map(id => id === 'me' ? 'You' : FAM[id].n);
  const who = ids.length > 2 ? ids.length + ' families' : names(labels);
  const plan = t.host === 'me' ? 'your plan' : FAM[t.host].n + '’s plan';
  return `<div class="faces ev-attendance"><span aria-hidden="true">${stack(ids.map(id => id === 'me' && S.viewer ? S.viewer : id),2)}</span><span>${who} joined ${plan}</span></div>`;
}
function passPlan(k){
  const t = S.tog[k];
  if (!t || joinedPlan(t)) return;
  t.passed = true;
  paintChat();
}
function classChat(e, log){
  const r = e.invite, guest = guestOf(r);
  const author = guestId ? `<div class="jc-msg">${av('me', 40)}<div class="jc-content"><small>Tony</small><p class="jc-bubble">${e.about || 'Join us for ' + e.t + '!'}</p></div></div>`
    : msgRow('me', r.note || 'Join us for ' + r.title + '!');
  const status = guestId && !r.cancelled && !r.reply ? 'Class invitation · RSVP to Tony' : classStatus(e);
  const atEnd = log.scrollHeight - log.scrollTop - log.clientHeight < 48;
  log.innerHTML = `${(CHAT_BEFORE[r.group] || []).map(([p,x]) => msgRow(p === S.viewer ? 'me' : p, x)).join('')}
    ${author}
    <div class="ride ev-ride${guestId ? '' : ' mine'}">
      <div data-invite-detail role="button" tabindex="0" aria-label="${e.t}, ${longDay(r.iso)}, details">
        <div class="h"><img src="${artUrl(e.ph)}" alt=""><div><b>${e.t}</b><small>${shortDay(r.iso)} · ${e.time}</small></div><i class="ph ph-caret-right" aria-hidden="true"></i></div>
        <div class="dnmap wide party-map ev-minimap" data-mini role="img" aria-label="Map of ${e.place}"></div>
        <div class="f"><i class="ph ph-map-pin"></i>${e.place}</div>
      </div>
      ${r.reply === 'yes' && !r.cancelled
        ? `<div class="faces ev-attendance"><span aria-hidden="true">${stack([guest])}</span><span>${guestId ? 'You’re going · Added to Daily Brief' : FAM[guest].n + ' is going'}</span></div>`
        : `<div class="state"><span class="dot"></span>${status}</div>`}
      ${r.cancelled ? '' : `<div class="two">${guestId && r.reply === 'yes'
        ? '<button type="button" data-class-action="manage">Change RSVP</button>' : classButtons(e, true)}</div>`}
    </div>
    ${CHAT.typed.map(x => msgRow('me', x)).join('')}`;
  miniMap($('[data-mini]', log), e);
  $('[data-invite-detail]', log).onclick = ev => { if (!ev.target.closest('a')) detail(e.id, { fromChat:true }); };
  bindClass(log, e);
  if (atEnd) log.scrollTop = log.scrollHeight;
}
function paintChat(){
  if (!CHAT) return;
  const { k, log } = CHAT, e = byId(k.split('@')[0]), iso = k.split('@')[1];
  if (e.invite) return classChat(e, log);
  const t = S.tog[k], G = GROUPS[t.g];
  const attending = eventFamilies(e,iso), host = t.host === 'me', joined = joinedPlan(t);
  const already = !joined && going(e,iso), actions = planActions(k);
  const state = text => `<div class="state"><span class="dot"></span>${text}</div>`;
  const answer = joined ? `<div class="ev-inrow"><i class="ph-fill ph-check-circle"></i><span><b>${host ? 'You’re going' : 'You’re in'}</b><small>On your Daily Brief ${iso === TODAY ? 'today' : 'for ' + wd(iso)}</small></span></div>`
    : t.passed ? state(already ? 'You’re still going. Your pass is private.' : 'You passed. Nobody is told.')
    : state(already ? 'You’re already going to this event' : `Open · anyone in ${G.club ? 'the club' : 'the class'} can join`)
      + `<div class="two"><button type="button" data-pass>${actions.pass}</button><button type="button" class="go" data-join>${actions.join}</button></div>`;
  const atEnd = log.scrollHeight - log.scrollTop - log.clientHeight < 40;
  log.innerHTML = `${(CHAT_BEFORE[t.g] || []).map(([p, x]) => msgRow(p === S.viewer ? 'me' : p, x)).join('')}
    ${msgRow(t.host, t.msg)}
    <div class="ride ev-ride${t.host === 'me' ? ' mine' : ''}">
      <div data-invite-detail role="button" tabindex="0" aria-label="${esc(e.t)}, ${longDay(iso)}, details">
        <div class="h"><img src="${A}${e.ph}" alt=""><div><b>${e.t}</b><small>${shortDay(iso)} · ${e.time}</small></div><i class="ph ph-caret-right" aria-hidden="true"></i></div>
        <div class="dnmap wide party-map ev-minimap" data-mini role="img" aria-label="Map of ${esc(e.place)}"></div>
        <div class="f"><i class="ph ph-map-pin"></i>${e.place} · ${miles(e.c).toFixed(1)} mi from you</div>
        ${t.meet ? `<div class="f"><i class="ph ph-flag"></i>Meet ${t.meet}</div>` : ''}
        <div class="faces ev-attendance"><span aria-hidden="true">${stack(attending,3)}</span><span>${eventTotal(attending)} to the event</span></div>
      </div>
      ${answer}</div>
    ${planUpdate(t)}
    ${CHAT.typed.map(x => msgRow('me', x)).join('')}`;
  miniMap($('[data-mini]', log), e);
  $('[data-invite-detail]', log).onclick = ev => {
    if (!ev.target.closest('a')) detail(e.id, { fromChat:true });
  };
  $('[data-join]', log)?.addEventListener('click', () => join(k));
  $('[data-pass]', log)?.addEventListener('click', () => passPlan(k));
  if (atEnd) log.scrollTop = log.scrollHeight;
}

/* ---------- actions ---------- */
function save(id){
  const k = key(byId(id));
  if (S.saved.has(k)){ S.saved.delete(k); refresh(); return toast('Removed from your Daily Brief'); }
  S.saved.add(k); refresh(); toast(`Saved. It shows on your Daily Brief ${S.sel === TODAY ? 'today' : 'on ' + wd(S.sel)}`);
}
// Membership in a shared plan and attendance at the event are distinct.
function markJoined(k){
  const t = S.tog[k];
  if (!t.in.includes('me')) t.in.push('me');
  t.passed = false;
  S.plan[k] = { ...S.plan[k], mode:'joined' };
}
function restoreJoins(){
  for (const k of Object.keys(S.tog)){
    const [id, iso] = k.split('@');
    if (attendance.joined[k] && scheduled(byId(id), iso)) markJoined(k);
  }
}
function join(k){
  const t = S.tog[k];
  if (!t || joinedPlan(t)) return;
  const [id, iso] = k.split('@');
  markJoined(k);
  attendance.joined[k] = true;
  const saved = attend(byId(id), { dates:[iso] });
  refresh();
  if (!saved) toast('Changes only apply in this tab');
  else if (!CHAT) toast(`You joined ${FAM[t.host].n}’s plan`);
  if (S.viewer === 'priya' && k === reviewWalk && window.frameElement)
    window.frameElement.dispatchEvent(new Event('plan-joined'));
}
function rsvp(id){
  const e = byId(id), saved = attend(e);
  refresh();
  toast(!saved ? 'Changes only apply in this tab' : e.notify ? `${e.notify} will see you’re going` : 'You’re going. It’s on your Daily Brief');
}
function cant(id){ quit(id, true); }

let tt;
function toast(msg){ const t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2400); }

$('#phone').addEventListener('click', e => {
  const t = e.target.closest('[data-direct],[data-week],[data-day],[data-cat],[data-view],[data-area],[data-pin],[data-open],[data-save],[data-go],[data-bring],[data-rsvp],[data-cant],[data-in],[data-chat]');
  if (!t || t.closest('.bsheet, .jc-screen')) return;
  const d = t.dataset;
  if (d.week != null || d.day){
    S.week = d.week != null;
    S.sel = d.day || TODAY;
    S.focus = null;
    if (S.week) $('[data-strip]').scrollLeft = 0;
    return render({ reset:true });
  }
  const row = t.closest('[data-iso]');
  if (row){
    S.sel = row.dataset.iso;
    S.focus = row.dataset.k;
    if (WEEK.includes(S.sel)) S.picked[S.focus] = S.sel;
  }
  if (d.cat === 'plans'){ showTimeline(); return render({ reset:true }); }
  if (S.timeline && (d.cat || d.view != null)){ S.timeline = false; S.week = true; S.sel = TODAY; }
  if (d.cat){ S.cat = d.cat; S.focus = null; return render({ reset:true }); }
  if (d.view != null){ S.list = !S.list; return refresh(); }
  if (d.area != null) return areaSheet();
  if (d.pin){ S.focus = d.pin; M.pick(d.pin); return markCard(d.pin, true); }
  if (d.direct) return answerDirect(byId(row.dataset.k), d.direct);
  if (d.save) return save(d.save);
  if (d.go) return goSheet(d.go);
  if (d.bring) return goSheet(d.bring, { step:'invite' });
  if (d.rsvp) return rsvp(d.rsvp);
  if (d.cant) return cant(d.cant);
  if (d.in) return join(d.in);
  if (d.chat) return openChat(d.chat);
  if (d.open){ if (!S.list && !t.closest('.ev-card.on')){ M.pick(d.open); markCard(d.open, true); } return detail(d.open); }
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
const reviewWalk = 'creek@2026-08-01';
// Only the two embedded phones on the plan review board exchange local demo replies.
window.frameElement?.addEventListener('priya-joined', () => {
  const t = S.tog[reviewWalk];
  if (S.viewer !== 'aisha' || !t || t.in.includes('priya')) return;
  t.in.push('priya');
  refresh();
  if ($('.ev-chat-detail.on') && CHAT?.k === reviewWalk) detail('creek', { instant:true, fromChat:true });
});
// The paired review uses the same dated invitation from Aisha and Priya’s perspectives.
function reviewPlan(want){
  const sender = want === 'plan-host' || want === 'plan-host-joined';
  const joined = want.endsWith('-joined');
  S.viewer = sender ? 'aisha' : 'priya';
  const t = S.tog[reviewWalk];
  t.host = sender ? 'me' : 'aisha';
  t.going = sender ? ['priya','nina'] : ['nina'];
  t.in = ['mara'];
  if (joined) t.in.push(sender ? 'priya' : 'me');
  S.plan[reviewWalk] = { mode:sender ? 'group' : joined ? 'joined' : 'solo' };
  S.sel = reviewWalk.split('@')[1];
  S.focus = 'creek';
}
function boot(){
  clearTimeout(feedTimer);
  const want = location.hash.slice(1) || 'week';
  S = fresh(); closeChat();
  attendance = readAttendance();
  classEvents();
  const [, eventId, eventDate] = /^event=([\w-]+)@(\d{4}-\d\d-\d\d)$/.exec(want) || [];
  const review = want === 'pilates' ? byId('pilates') : byId(eventId);
  const date = eventDate || '2026-07-30';
  S.week = ['week', 'list'].includes(want);
  $$('#overlays > *').forEach(x => x.remove()); $('#bscrim').classList.remove('on');
  const SAT = '2026-08-01', FRI = '2026-07-31', MOVIE = 'movie@' + FRI;
  if (['sat', 'theirs', 'theirs-chat', 'invite', 'water'].includes(want)) S.sel = SAT;
  const paired = ['plan-host','plan-host-joined','already-going','already-going-joined'].includes(want);
  S.paired = paired;
  if (recipient) S.viewer = recipient;
  readDirect();
  if (paired) reviewPlan(want);
  else restoreJoins();
  if (want === 'water') S.cat = 'water';
  if (['detail', 'going', 'solo', 'invite-pick', 'invited', 'group', 'chat', 'posted', 'going-next'].includes(want)){ S.sel = FRI; S.focus = 'movie'; }
  if (want === 'theirs' || want === 'theirs-chat') S.focus = 'creek';
  if (want === 'invite') S.focus = 'bash';
  if (want === 'list') S.list = true;
  const restored = /^(map|list)-(.+)$/.exec(want);
  if (restored && DAYS.includes(restored[2])){ S.sel = restored[2]; S.list = restored[1] === 'list'; }
  const hosted = pairedId && byId(pairedId);
  if (hosted?.invite){
    S.sel = hosted.invite.iso; S.focus = hosted.id; S.list = true;
    if (hostId && !hosted.invite.cancelled) showTimeline();
  }
  if (want === 'timeline' || (review && scheduled(review, date))) showTimeline();
  if (review && onDate(review, date)){ S.sel = date; S.focus = review.id; S.list = true; }
  const state = /^(loading|filtered|nearby|community|preparing|error|empty)(-list)?$/.exec(want);
  if (state){
    const mode = state[1];
    S.list = !!state[2];
    S.week = ['nearby','community','preparing'].includes(mode);
    if (mode === 'filtered'){ S.sel = '2026-07-30'; S.cat = 'arts'; }
    if (mode === 'nearby'){ S.mi = 5; S.distantOnly = true; }
    if (mode === 'community' || mode === 'empty') S.feed = 'community';
    if (mode === 'preparing') S.feed = 'preparing';
    if (mode === 'error'){
      S.feed = 'error'; S.sel = '2026-07-28';
      S.cached = new Set(['movie', 'zoo']);
    }
    if (mode === 'loading'){
      if (new URLSearchParams(location.search).has('still')) S.feed = 'loading';
      else loadNearby(2200);
    }
  } else if (!location.hash && !pairedId) loadNearby(850);
  if (familyDemo && !recipient && (want === 'family' || want === 'compose')){
    S.sel = FRI; S.focus = 'movie'; S.list = true;
    if (want === 'compose' && familyDemo === 'going') priorAttendance(byId('movie'), FRI, 'priya');
    if (want === 'family' && !S.direct[MOVIE] && !attendance.once[MOVIE]){
      const movie = byId('movie');
      if (sendDirect(movie, FRI, [familyDemo === 'going' ? 'priya' : 'aisha'],
        'Want to come to the movie with us on Friday? We’ll be there at 8:30 PM.')) attend(movie);
    }
    if (want === 'family' && scheduled(byId('movie'), FRI)) showTimeline();
  }
  if (want === 'solo') S.plan[MOVIE] = { mode:'solo' };
  if (want === 'invited' && !outgoing(byId('movie'), FRI)) S.plan[MOVIE] = { mode:'invite', invited:['priya', 'aisha'], yes:['priya'] };
  if (want === 'chat' || want === 'posted' || want === 'going-next'){
    S.tog[MOVIE] = { host:'me', g:'taylor', msg:'We’re going to the movie in the park on Friday at 8:30 PM. Who’s in?', meet:'by the food trucks, 8:00', in:['priya', 'mara'] };
    S.plan[MOVIE] = { mode:'group' };
  }
  $('#ev').innerHTML = '';   // a new review state starts the day strip on its selected day
  render();
  if (review && onDate(review, date)) detail(review.id, { instant:true });
  if (hosted?.invite){
    if (want === 'invitation' || (want === 'hosting' && hosted.invite.cancelled)) openChat(key(hosted));
    else if (want === 'hosting') detail(hosted.id, { instant:true });
    if ((want === 'sent' || want === 'updated') && !hosted.invite.cancelled){
      $('.ev-list [data-k="' + hosted.id + '"]')?.scrollIntoView({ block:'nearest' });
      toast(want === 'sent' ? 'Invited ' + GROUPS[hosted.invite.group].chat : 'Event updated');
      history.replaceState(null, '', location.pathname + location.search + '#timeline');
    }
  }
  const compare = $('a[href*="review.html?picnic="]');
  const newest = hosted || EVENTS.find(e => e.invite && !e.invite.cancelled);
  if (compare && newest) compare.href = '/events/review.html?picnic=' + newest.id + '#plan';
  if (familyDemo && !recipient && want === 'family' && S.direct[MOVIE]) detail('movie', { instant:true });
  if (familyDemo && !recipient && want === 'compose'){
    goSheet('movie', { step:'invite', instant:true });
    $('.bsheet [data-f="' + (familyDemo === 'going' ? 'priya' : 'aisha') + '"]').click();
  }
  if (want === 'detail') detail('movie', { instant:true });
  if (want === 'going') goSheet('movie', { instant:true });
  if (want === 'invite-pick') goSheet('movie', { step:'invite', instant:true });
  if (want === 'group') goSheet('movie', { step:'group', instant:true });
  if (want === 'chat') openChat(MOVIE);
  if (want === 'theirs-chat' || paired) openChat(reviewWalk);
  if (want === 'going-next') detail('movie', { instant:true });
  if (want === 'area') areaSheet({ instant:true });
}
// An RSVP in another tab should update the current list or conversation in place.
function syncAttendance(){
  const open = $('.ev-detail.on')?.dataset.event;
  const previouslyGoing = Object.keys(S.plan).filter(k => {
    const [id, iso] = k.split('@');
    return scheduled(byId(id), iso);
  });
  attendance = readAttendance();
  for (const k of previouslyGoing){
    const [id, iso] = k.split('@');
    if (!scheduled(byId(id), iso)) removePlan(byId(id), iso);
  }
  for (const k of Object.keys(S.reply)) if (attendance.once[k]) delete S.reply[k];
  restoreJoins();
  if (CHAT && !S.tog[CHAT.k] && !byId(CHAT.k.split('@')[0])?.invite) closeChat();
  refresh();
  if (open) detail(open, { instant:true, fromChat:!!CHAT });
}
addEventListener('hashchange', boot);
addEventListener('pageshow', event => { if (event.persisted) boot(); });
addEventListener('storage', event => {
  // The paired review passes the receiver's reply to the sender directly above.
  if (event.key === null) return boot();
  if (event.key?.startsWith(directPrefix)){
    const open = $('.ev-detail.on')?.dataset.event;
    readDirect(); render();
    if (open) detail(open, { instant:true });
    return;
  }
  if (event.key === attendanceKey && (!S.paired || S.viewer !== 'aisha')) syncAttendance();
  if (event.key?.startsWith(classKey)){
    const id = event.key.slice(classKey.length);
    if (id === pairedId || (!guestId && id !== sample.id && !hostId)) syncClass(id);
  }
});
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
