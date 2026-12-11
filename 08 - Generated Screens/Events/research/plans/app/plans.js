/* Plans tab prototype (the Events slot), round 2, 11 Dec 2026.
   Ahmad on round 1: one long list you scroll top to bottom, it doesn't show that playdates, sitters, carpools,
   birthdays, camps and tutoring are all plans, and it doesn't say why the tab exists. Round 2 is three structures
   on the same family data, so the pick is about structure, not content:
     A  Week    time first: a day strip, tap a day, see that day. "Needs you" pinned above.
     B  Kinds   kind first: one tile per kind of plan, the same kinds as the Sprout Assist home.
     C  Status  state first: Needs you / In progress / All set, one at a time.

   Parts reused from the live Assist prototype (task-first-assist/app, CSS copied in by build.py):
   Daily Brief header (.db .dbhead), Assist home plan rows (.status.grow .uill .gpill, with .attn and .soon),
   section labels (.uhead .dlabel), tiles (.ugrid .ut-m .ubadge), the sitter flow's day tiles (.days .dtile),
   filter chips (.tscroll .chip), Upcoming events rows (.brief-event-row .brief-date-tile), the brief-end invite
   card (.brief-invite-card .bi-*), the invitation card (.card.event-invite .fact), sheets, picks, toast, tab bar.
   Copy for sports chips (Register / Not this season) and the sitter order (Sam, then Casey) comes from the Assist flows.

   Review state comes from the URL hash, never from a control in the phone:
   #a #a-sat #a-fri (an open day: Fri Aug 7) #a-needs  #b #b-kind  #c #c-wip #c-set  #reply #host #guest #empty */
(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const A = 'assets/';
const ASSIST = 'https://sprout-assist-tasks.vercel.app';
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WD = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const day = iso => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d); };
const isoOf = t => `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
const addDays = (iso, n) => { const t = day(iso); t.setDate(t.getDate() + n); return isoOf(t); };
const longDay = iso => { const t = day(iso); return `${WD[t.getDay()]}, ${t.toLocaleDateString('en-US', { month:'long' })} ${t.getDate()}`; };
const shortDay = iso => { const t = day(iso); return `${WD[t.getDay()].slice(0, 3)}, ${MON[t.getMonth()]} ${t.getDate()}`; };
const TODAY = '2026-07-27';          // Monday, July 27, 9:41 AM: the same morning as the Daily Brief demo
const NOW = 581;                      // 9:41 AM in minutes
const weekOf = iso => Math.floor((day(iso) - day(TODAY)) / 864e5 / 7);
const WEEKS = ['This week', 'Next week', 'Week of Aug 10'];
const names = list => list.length < 2 ? list.join('') : list.slice(0, -1).join(', ') + ' and ' + list[list.length - 1];
const ill = k => `${A}illus/${k}.webp`;

/* ---------- kinds: the Sprout Assist home tiles, plus school dates from email ---------- */
const KINDS = {
  playdate:{ t:'Playdates', ill:'club', go:'/playdate/', start:'Plan a playdate' },
  sitter:{ t:'Babysitter', ill:'sitter', go:'/book-a-sitter/', start:'Book a sitter' },
  carpool:{ t:'Carpool', ill:'carpool', go:'/carpool/', start:'Set up a carpool' },
  date:{ t:'Date night', ill:'date-night', go:'/date-night/', start:'Plan a date night' },
  party:{ t:'Birthdays', ill:'event', go:'/birthdays/', start:'Plan a birthday party' },
  camps:{ t:'Camps', ill:'camps', go:'/summer-camps/', start:'Find a summer camp' },
  tutoring:{ t:'Tutoring', ill:'tutoring', go:'/tutoring/', start:'Find a tutor' },
  sports:{ t:'Sports', ill:'sports', go:'/sports/', start:'Sign Jake up for sports' },
  after:{ t:'After school', ill:'afterschool', go:'/after-school/', start:'Find an after-school program' },
  school:{ t:'School', ill:'week', go:null, start:'' },
};
const PLAN_KINDS = ['playdate', 'sitter', 'carpool', 'date', 'party'];
const KID_KINDS = ['sports', 'after', 'camps', 'tutoring'];

/* ---------- the family's plans (Tony and Dana; Maya, Miss Taylor's class; Jake, Miss Poole's class) ----------
   st: you = needs you, wip = in progress (Sprout or someone else is on it), set = all set.
   rep: a plan that repeats; C shows it once under "Every week". end: a plan that spans days. */
const KIDS = { Maya:A + 'maya.webp', Jake:A + 'jake.webp' };
const KID_ORDER = Object.keys(KIDS);
const REP = {
  carpool:{ kind:'carpool', title:'Carpool to camp', every:'Mon and Wed this week', line:'Mon and Wed this week · 8:40 AM · You and Elena take turns' },
  tutor:{ kind:'tutoring', title:'Reading with Ms. Rivera', every:'Every Monday', line:'Every Monday · 4:00 PM · Maya, at home' },
};
const PLANS = [
  { id:'camp', kind:'camps', iso:'2026-07-27', end:'2026-07-31', m:540, time:'9:00 AM to 3:00 PM', title:'Pinecrest Day Camp', line:'Jake, all week', st:'set', src:'assist' },
  { id:'car1', kind:'carpool', iso:'2026-07-27', m:520, time:'8:40 AM', title:'Carpool to camp', line:'You drive Jake and Noah', st:'set', src:'assist', rep:'carpool' },
  { id:'tut1', kind:'tutoring', iso:'2026-07-27', m:960, time:'4:00 PM', title:'Reading with Ms. Rivera', line:'Maya, at home', st:'set', src:'assist', rep:'tutor' },
  { id:'leo-pd', kind:'playdate', iso:'2026-07-28', m:930, time:'3:30 to 5:30 PM', title:'Playdate with Leo', line:'Maya, at our place', st:'set', src:'assist' },
  { id:'car2', kind:'carpool', iso:'2026-07-29', m:520, time:'8:40 AM', title:'Carpool to camp', line:'Elena drives Jake and Noah', st:'set', src:'assist', rep:'carpool' },
  { id:'ava', kind:'playdate', iso:'2026-07-30', m:930, time:'3:30 PM', title:'Playdate at Ava’s', line:'Waiting for Aisha', st:'wip', src:'assist',
    why:'Sprout asked Aisha on Sunday. You’ll get a push when she answers.' },
  { id:'bash', kind:'school', iso:'2026-08-01', m:600, time:'10:00 AM to 1:00 PM', title:'Back to School Bash', line:'From Lincoln Elementary', st:'you', invite:'bash' },
  { id:'sit', kind:'sitter', iso:'2026-08-01', m:1110, time:'6:30 to 10:30 PM', title:'Sam’s babysitting', line:'Sprout asked Sam · Casey is next', st:'wip', src:'assist',
    why:'Sprout texted Sam at 9:12 AM. If Sam can’t, it asks Casey. The first yes is booked.' },
  { id:'date', kind:'date', iso:'2026-08-01', m:1140, time:'7:00 PM', title:'Date night at Odd Duck', line:'Table for 2', st:'set', src:'assist' },
  { id:'leo', kind:'party', iso:'2026-08-02', m:840, time:'2:00 to 4:00 PM', title:'Leo’s 8th birthday party', line:'From Priya, Leo’s mom', st:'you', invite:'leo' },
  { id:'tut2', kind:'tutoring', iso:'2026-08-03', m:960, time:'4:00 PM', title:'Reading with Ms. Rivera', line:'Maya, at home', st:'set', src:'assist', rep:'tutor' },
  { id:'host', kind:'party', iso:'2026-08-08', m:840, time:'2:00 to 4:00 PM', title:'Maya’s 8th birthday party', line:'16 coming · 3 haven’t replied', st:'wip', src:'host' },
  { id:'tut3', kind:'tutoring', iso:'2026-08-10', m:960, time:'4:00 PM', title:'Reading with Ms. Rivera', line:'Maya, at home', st:'set', src:'assist', rep:'tutor' },
  { id:'meet', kind:'school', iso:'2026-08-11', m:960, time:'4:00 to 6:00 PM', title:'Meet the teacher', line:'Maya and Jake · Lincoln Elementary', st:'set', src:'email' },
  { id:'first', kind:'school', iso:'2026-08-13', m:0, time:'All day', title:'First day of school', line:'Lincoln Elementary', st:'set', src:'email' },
  { id:'soccer', kind:'sports', iso:'2026-08-16', m:0, time:'', title:'Fall soccer for Jake', line:'Sign-ups for SSC Kids · $135', st:'you', closes:'Aug 16' },
  { id:'fun', kind:'school', iso:'2026-10-23', m:0, time:'All day', title:'APEX Fun Run', line:'Lincoln Elementary', st:'set', src:'email' },
];

const INVITES = {
  bash:{ title:'Back to School Bash', iso:'2026-08-01', hours:'10:00 AM to 1:00 PM', from:'From Lincoln Elementary',
         kids:['Maya', 'Jake'], stay:false, cover:A + 'figma/club-cover-3.jpg', place:'Lincoln Elementary', detail:'Lincoln Elementary, Austin',
         rows:[['ph-users-three', 'Families welcome']] },
  leo:{ title:'Leo’s 8th birthday party', iso:'2026-08-02', hours:'2:00 to 4:00 PM', from:'From Priya, Leo’s mom', notify:'Priya',
        kids:['Maya'], stay:true, cover:A + 'figma/bday-cover-4.jpg', place:'Zilker Park', detail:'Zilker Park, Austin',
        rows:[['ph-door-open', 'Drop-off or stay, either is fine'], ['ph-gift', 'No gifts, please']] },
};
/* Maya's party, after the Assist birthday flow invited Miss Taylor's class (22 families; that flow reports 16 coming, 3 can't) */
const HOST = { title:'Maya’s 8th birthday party', iso:'2026-08-08', hours:'2:00 to 4:00 PM', place:'Zilker Park', detail:'Zilker Park, Austin',
  cover:A + 'figma/bday-cover-5.jpg', invited:22, coming:16, cant:3, kids:18, adults:11, staying:9, dropping:7 };
const COMING = [['Leo', 'Priya', 'priya', 'Staying'], ['Ava', 'Aisha', 'aisha', 'Drop-off'], ['Zoe', '', '', 'Staying']];
const CANT = [['Noah', 'Elena', 'elena', 'Away that weekend']];

let S;
const fresh = () => ({ plans:PLANS.map(p => ({ ...p })), reminded:false, gmail:false, sel:TODAY, seg:'you' });
const live = () => S.plans.filter(p => p.st !== 'no').sort((a, b) => a.iso.localeCompare(b.iso) || a.m - b.m);
const byId = id => S.plans.find(p => p.id === id);
const onDay = iso => live().filter(p => p.iso === iso || (p.end && p.iso <= iso && iso <= p.end));
const needs = () => live().filter(p => p.st === 'you');

/* ---------- parts ---------- */
const head = () => `<div class="db"><div class="dbhead"><span class="me" aria-hidden="true"></span><div class="mid"><span>Plans</span></div>
  <button type="button" class="round" data-add aria-label="Plan something"><i class="ph ph-plus"></i></button></div><div class="dbdiv"></div></div>`;
const pill = p => p.st === 'you' ? (p.closes ? `<em class="gpill">Closes ${p.closes}</em>` : '<em class="gpill">Reply</em>')
  : p.st === 'wip' ? '<em class="gpill">In progress</em>' : p.going ? '<em class="gpill">Going</em>' : '';
const tone = p => p.st === 'you' ? (p.closes ? ' soon' : ' attn') : '';
/* the Assist home's plan row: clay icon, title, one line, a status pill */
const row = (p, { date = false } = {}) => `<button type="button" class="status grow${tone(p)}" data-p="${p.id}"><span class="icotile uill"><img src="${ill(KINDS[p.kind].ill)}" alt=""></span>
  <div class="stxt"><span>${p.title}</span><small>${[date && !p.closes ? shortDay(p.iso) : '', p.time, p.line].filter(Boolean).join(' · ')}</small></div>${pill(p)}</button>`;
const tile = iso => { const t = day(iso); return `<time class="brief-date-tile" datetime="${iso}" aria-label="${longDay(iso)}">
  <img class="brief-date-art" src="${ill('week')}" alt="">
  <span class="brief-date-print" aria-hidden="true"><span class="brief-date-month">${MON[t.getMonth()]}</span><b class="brief-date-number">${t.getDate()}</b></span></time>`; };
const inviteRow = p => { const v = INVITES[p.invite]; return `<li class="brief-event-row" data-invite="${p.id}">${tile(v.iso)}
  <div class="brief-event-info"><div class="brief-event-schedule"><span>${WD[day(v.iso).getDay()]}</span><span class="brief-event-hours">${v.hours}</span></div>
    <span class="brief-event-title" data-p="${p.id}" role="button" tabindex="0">${v.title}</span>
    <div class="plans-meta"><span>${v.from}</span></div>
    <div class="chips plans-rsvp"><button type="button" class="chip" data-going="${p.id}">Going</button><button type="button" class="chip" data-cant="${p.id}">Can’t go</button></div>
  </div></li>`; };

function inviteCard(v, { directions = false } = {}){
  const meta = [['ph-user', v.from], ...v.rows];
  const dir = directions ? `<a class="link" href="https://www.google.com/maps/dir/?api=1&amp;destination=${encodeURIComponent(v.detail)}" target="_blank" rel="noopener">Directions on Google Maps</a>` : '';
  return `<article class="card event-invite">
    <div class="cover" role="img" aria-label="Invitation cover" style="background-image:url(${v.cover})"></div>
    <h2 class="ttl event-invite-title">${v.title}</h2>
    <div class="fact"><i class="ph ph-calendar-blank" aria-hidden="true"></i><div><strong>${longDay(v.iso)}</strong><span class="event-invite-secondary"> · ${v.hours}</span></div></div>
    <div class="fact"><i class="ph ph-map-pin" aria-hidden="true"></i><div><strong>${v.place}</strong>${v.place !== v.detail ? `<div class="event-invite-secondary">${v.detail}</div>` : ''}</div></div>
    <div class="event-invite-meta">${meta.map(([icon, text]) => `<div class="fact"><i class="ph ${icon}" aria-hidden="true"></i>${text}</div>`).join('')}</div>${dir}
  </article>`;
}

function hostCard({ button = true } = {}){
  const h = HOST, replied = h.coming + h.cant, left = h.invited - replied;
  return `<div class="brief-invite-card"${button ? ' data-p="host" role="button" tabindex="0"' : ''}>
    <div class="bi-top"><img class="bi-reward" src="${h.cover}" alt=""><div><span class="bi-eyebrow">${shortDay(h.iso)} · ${h.hours}</span><b class="bi-title">${h.title}</b></div></div>
    <div class="bi-joined"><span class="plans-faces"><img src="${A}priya.webp" alt=""><img src="${A}aisha.webp" alt=""><span class="bi-initials" aria-hidden="true">Z</span></span><span>Leo, Ava, Zoe and ${h.coming - 3} more are coming</span></div>
    <div class="bi-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${h.invited}" aria-valuenow="${replied}" aria-label="${replied} of ${h.invited} families replied"><i style="width:${Math.round(replied / h.invited * 100)}%"></i></div>
    <div class="bi-count"><span>${h.coming} coming · ${h.cant} can’t</span><span>${left} haven’t replied</span></div>
    <p class="bi-copy">${S.reminded ? `You reminded the ${left} today. Sprout reminds them again on Friday.` : `Sprout reminds the ${left} on Friday morning.`}</p>
  </div>`;
}

/* ---------- A · Week: a day strip, tap a day, see that day ---------- */
const needsLine = n => {
  const inv = n.filter(p => p.invite).length, other = n.filter(p => !p.invite);
  return [inv ? `${inv} ${inv === 1 ? 'invite' : 'invites'} to answer` : '', ...other.map(p => p.kind === 'sports' ? 'soccer sign-up' : p.title)].filter(Boolean).join(' · ');
};
function weekA(root){
  const n = needs(), sel = S.sel, items = onDay(sel), w = weekOf(sel);
  const strip = Array.from({ length:21 }, (_, i) => addDays(TODAY, i)).map(iso => {
    const t = day(iso), c = onDay(iso).length;
    return `<button type="button" class="dtile${iso === sel ? ' on' : ''}" data-day="${iso}" aria-pressed="${iso === sel}" aria-label="${longDay(iso)}, ${c} ${c === 1 ? 'plan' : 'plans'}">
      <small>${iso === TODAY ? 'Today' : WD[t.getDay()].slice(0, 3)}</small><b>${t.getDate()}</b><em>${'•'.repeat(Math.min(c, 3))}</em></button>`;
  }).join('');
  const needsRow = n.length ? `<button type="button" class="status grow attn" data-needs><span class="icotile uill"><img src="${ill('invitations')}" alt=""></span>
    <div class="stxt"><span>Needs you</span><small>${needsLine(n)}</small></div><em class="gpill">${n.length}</em></button>` : '';
  const dayList = items.length ? `<div class="going">${items.map(p => row(p)).join('')}</div>`
    : `<button type="button" class="status grow" data-add><span class="icotile uill"><img src="${ill('week')}" alt=""></span>
        <div class="stxt"><span>${WD[day(sel).getDay()]} is open</span><small>Sprout can plan a playdate, a sitter or a night out</small></div><i class="ph ph-caret-right end" aria-hidden="true"></i></button>`;
  root.innerHTML = head() + `<div class="plans-pad">
    ${needsRow}
    <h3 class="uhead${n.length ? '' : ' plans-first'}">${WEEKS[w]}</h3>
    <div class="days plans-days" data-strip>${strip}</div>
    <p class="dlabel plans-daylabel">${sel === TODAY ? 'Today · ' : ''}${longDay(sel)}</p>
    ${dayList}
  </div>`;
}

/* ---------- B · Kinds: one tile per kind of plan, the Assist home's kinds ---------- */
const KIND_ORDER = ['playdate', 'sitter', 'carpool', 'date', 'party', 'camps', 'tutoring', 'sports', 'school'];
function kindsB(root){
  const all = live(), next = all.find(p => p.st !== 'you' && (p.iso > TODAY || (p.iso === TODAY && p.m > NOW)));
  const t = k => {
    const mine = all.filter(p => p.kind === k), you = mine.find(p => p.st === 'you'), soon = mine.find(p => p.iso >= TODAY || (p.end && p.end >= TODAY));
    const when = soon && (soon.end && soon.iso <= TODAY ? 'Now' : weekOf(soon.iso) === 0 ? (soon.iso === TODAY ? 'Today' : WD[day(soon.iso).getDay()].slice(0, 3)) : `${MON[day(soon.iso).getMonth()]} ${day(soon.iso).getDate()}`);
    const badge = you ? `<em class="ubadge${you.closes ? ' soon' : ''}">${you.closes ? 'Sign up' : 'Reply'}</em>` : when ? `<em class="ubadge quiet">${when}</em>` : '';
    return `<button type="button" class="ut ut-m" data-kind="${k}" aria-label="${KINDS[k].t}">${badge}<img src="${ill(KINDS[k].ill)}" alt=""><b>${KINDS[k].t}</b></button>`;
  };
  root.innerHTML = head() + `<div class="plans-pad">
    <h3 class="uhead plans-first">Next up</h3>
    ${row(next, { date:true })}
    <h3 class="uhead">Your plans</h3>
    <div class="ugrid ug-m plans-kinds">${KIND_ORDER.map(t).join('')}</div>
  </div>`;
}
function kindSheet(k, { instant = false } = {}){
  const K = KINDS[k], mine = live().filter(p => p.kind === k);
  const list = mine.filter(p => p.id !== 'host').map(p => row(p, { date:true })).join('');
  const hosting = mine.some(p => p.id === 'host') ? `<h3 class="plans-sub">You’re hosting</h3>${hostCard()}` : '';
  const s = sheet({ instant, body:`<div class="bh"><span class="icotile"><img src="${ill(K.ill)}" alt=""></span><b>${K.t}</b></div>
    ${mine.length ? `<div class="going">${list}</div>${hosting}` : `<p class="bp">Nothing yet.</p>`}`,
    foot:K.go ? `<a class="btn" href="${ASSIST}${K.go}" target="_blank" rel="noopener">${K.start}</a><button type="button" class="bi-later" data-x>Close</button>` : '<button type="button" class="btn ghost" data-x>Close</button>' });
  wireRows(s.el);
}

/* ---------- C · Status: Needs you, In progress, All set ---------- */
const SEGS = { you:['Needs you', 'Answer these and Sprout does the rest.'], wip:['In progress', 'Sprout or another parent is on these. You’ll get a push when each one is set.'], set:['All set', 'Booked, and Dana sees them too.'] };
function statusC(root){
  const all = live(), count = k => all.filter(p => p.st === k).length;
  const chips = Object.entries(SEGS).map(([k, [t]]) => `<button type="button" class="chip${S.seg === k ? ' sel' : ''}" data-seg="${k}" aria-pressed="${S.seg === k}">${t} · ${count(k)}</button>`).join('');
  let body;
  if (S.seg === 'you'){
    const inv = all.filter(p => p.st === 'you' && p.invite), other = all.filter(p => p.st === 'you' && !p.invite);
    body = (inv.length ? `<div class="plans-card"><ul class="brief-events-list brief-date-bound">${inv.map(inviteRow).join('')}</ul></div>` : '')
      + (other.length ? `<div class="going plans-after">${other.map(p => row(p, { date:true })).join('')}</div>` : '')
      + (!inv.length && !other.length ? `<p class="plans-rest">Nothing needs you right now.</p>` : '');
  } else if (S.seg === 'wip'){
    const w = all.filter(p => p.st === 'wip');
    body = `<div class="going">${w.filter(p => p.id !== 'host').map(p => row(p, { date:true })).join('')}</div>` + (w.some(p => p.id === 'host') ? `<div class="plans-after">${hostCard()}</div>` : '');
  } else {
    const set = all.filter(p => p.st === 'set'), reps = [...new Set(set.filter(p => p.rep).map(p => p.rep))];
    const one = set.filter(p => !p.rep);
    const grp = (label, list) => list.length ? `<p class="dlabel plans-group">${label}</p><div class="going">${list.map(p => row(p, { date:true })).join('')}</div>` : '';
    body = (reps.length ? `<p class="dlabel plans-group">Every week</p><div class="going">${reps.map(r => { const R = REP[r]; return `<button type="button" class="status grow" data-rep="${r}"><span class="icotile uill"><img src="${ill(KINDS[R.kind].ill)}" alt=""></span>
        <div class="stxt"><span>${R.title}</span><small>${R.line}</small></div><em class="gpill">Repeats</em></button>`; }).join('')}</div>` : '')
      + grp('This week', one.filter(p => weekOf(p.iso) === 0)) + grp('Next week', one.filter(p => weekOf(p.iso) === 1)) + grp('Later', one.filter(p => weekOf(p.iso) > 1));
  }
  root.innerHTML = head() + `<div class="plans-pad">
    <div class="tscroll plans-segs" role="group" aria-label="Show">${chips}</div>
    <p class="slabel plans-seglede">${SEGS[S.seg][1]}</p>
    ${body}
  </div>`;
}

/* ---------- shared screens ---------- */
function empty(root){
  root.innerHTML = head() + `<div class="plans-pad"><div class="brief-invite-card plans-empty">
      <img src="${ill('week')}" alt="">
      <b class="bi-title">Every plan in one place</b>
      <p class="bi-copy">${S.gmail ? 'Looking for school dates. They’ll show up here as they come in.' : 'Playdates, sitters, carpools, birthdays, camps and school dates. What you plan in Sprout Assist, invites from class parents and school email all land here, and Dana sees it too.'}</p>
      <div class="plans-kindrow" aria-hidden="true">${['club', 'sitter', 'carpool', 'event', 'camps', 'tutoring'].map(k => `<img src="${ill(k)}" alt="">`).join('')}</div>
      <button type="button" class="btn" data-add><i class="ph ph-plus"></i>Plan something</button>
      ${S.gmail ? '' : '<button type="button" class="bi-later" data-gmail>Connect school email</button>'}
    </div></div>`;
}

function guest(root){
  const inv = { ...HOST, from:'Hosted by Tony and Dana', rows:[['ph-door-open', 'Drop-off or stay, either is fine'], ['ph-gift', 'No gifts, please']] };
  root.innerHTML = `<div class="plans-web"><img src="${A}app-icon-180.png" alt=""><b>Sprout</b><span>joinsprout.co</span></div>
    <div class="plans-guest">
      <p class="bp">Hi Priya. Tony and Dana invited Leo to Maya’s party.</p>
      ${inviteCard(inv, { directions:true })}
      <div class="card" id="gform">
        <h3 class="plans-sub" style="margin-top:2px">Is Leo coming?</h3>
        <div class="chips" data-q="go"><button type="button" class="chip sel" data-v="1">Going</button><button type="button" class="chip" data-v="0">Can’t go</button></div>
        <div data-going-only>
          <h3 class="plans-sub">Are you staying?</h3>
          <div class="chips" data-q="stay"><button type="button" class="chip sel" data-v="1">I’ll stay</button><button type="button" class="chip" data-v="0">Drop-off</button></div>
          <h3 class="plans-sub">Anything Tony and Dana should know?</h3>
          <label class="field"><div style="width:100%"><div class="l">Allergies, pickup time</div><input aria-label="Note for Tony and Dana" value="Leo can’t have nuts"></div></label>
        </div>
        <button type="button" class="btn" data-gsend>Send reply</button>
        <p class="plans-fine">No app or account needed. This link is only for you.</p>
      </div>
    </div>`;
  const pick = q => +$(`[data-q="${q}"] .chip.sel`, root).dataset.v;
  $$('[data-q] .chip', root).forEach(c => c.onclick = () => {
    $$('.chip', c.parentNode).forEach(x => x.classList.toggle('sel', x === c));
    $('[data-going-only]', root).hidden = !pick('go');
  });
  $('[data-gsend]', root).onclick = () => {
    const going = pick('go');
    $('#gform').innerHTML = `<div class="bh"><span class="icotile"><i class="ph-bold ph-check"></i></span><b>Thanks, Priya</b></div>
      <p class="bp">${going ? 'Tony and Dana will see Leo is coming. We’ll text you a reminder the day before.' : 'Tony and Dana will see Leo can’t make it.'}</p>
      <a class="btn ghost" href="https://joinsprout.co" target="_blank" rel="noopener">Get Sprout for your class</a>`;
    $('#gform').scrollIntoView({ behavior:'smooth', block:'center' });
  };
}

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
/* rows inside a sheet open their own sheet (it replaces this one) */
const wireRows = el => $$('[data-p]', el).forEach(b => b.onclick = () => openPlan(b.dataset.p));

function needsSheet({ instant = false } = {}){
  const n = needs();
  const s = sheet({ instant, body:`<div class="bh"><span class="icotile"><img src="${ill('invitations')}" alt=""></span><b>Needs you</b></div>
    <p class="bp">Answer these and Sprout does the rest.</p><div class="going">${n.map(p => row(p, { date:true })).join('')}</div>`,
    foot:'<button type="button" class="btn ghost" data-x>Close</button>' });
  wireRows(s.el);
}

function replySheet(id, { instant = false } = {}){
  const p = byId(id), v = INVITES[p.invite];
  let kids = v.kids.slice(), stay = true;
  const picks = KID_ORDER.map(n => `<button type="button" class="pick${kids.includes(n) ? ' on' : ''}" data-kid="${n}" aria-pressed="${kids.includes(n)}">
    <span class="av" style="background-image:url(${KIDS[n]})"></span><span class="ptx">${n}<small>${v.kids.includes(n) ? 'Invited' : 'Sibling'}</small></span>
    <span class="cb"><i class="ph-bold ph-check"></i></span></button>`).join('');
  const body = inviteCard(v) + `<h3 class="plans-sub">Who’s going?</h3><div>${picks}</div>` +
    (v.stay ? `<h3 class="plans-sub">Are you staying?</h3><div class="chips" data-stay><button type="button" class="chip sel" data-v="1">I’ll stay</button><button type="button" class="chip" data-v="0">Drop-off</button></div>` : '');
  const s = sheet({ body, instant, foot:'<button type="button" class="btn" data-send></button><button type="button" class="bi-later" data-decline>Can’t go</button>' });
  const send = $('[data-send]', s.el);
  const label = () => { send.disabled = !kids.length; send.textContent = kids.length ? `Going with ${names(kids)}` : 'Pick who’s going'; };
  label();
  $$('[data-kid]', s.el).forEach(b => b.onclick = () => {
    const n = b.dataset.kid;
    kids = kids.includes(n) ? kids.filter(k => k !== n) : KID_ORDER.filter(k => k === n || kids.includes(k));
    b.classList.toggle('on', kids.includes(n)); b.setAttribute('aria-pressed', kids.includes(n)); label();
  });
  $$('[data-stay] .chip', s.el).forEach(c => c.onclick = () => {
    stay = c.dataset.v === '1';
    $$('[data-stay] .chip', s.el).forEach(x => x.classList.toggle('sel', x === c));
  });
  send.onclick = () => { s.close(); setTimeout(() => reply(id, kids, stay), 260); };
  $('[data-decline]', s.el).onclick = () => { s.close(); setTimeout(() => decline(id), 260); };
}

function hostSheet({ instant = false } = {}){
  const h = HOST, left = h.invited - h.coming - h.cant;
  const person = ([kid, parent, img, note]) => `<div class="pick">${img ? `<span class="av" style="background-image:url(${A}${img}.webp)"></span>` : `<span class="bi-initials" aria-hidden="true">${kid[0]}</span>`}
    <span class="ptx"><b>${kid}</b><small>${parent ? parent + ' · ' : ''}${note}</small></span></div>`;
  const body = `<div class="bh"><span class="icotile"><img src="${ill('event')}" alt=""></span><b>Headcount</b></div>
    ${hostCard({ button:false })}
    <h3 class="plans-sub">Good to know</h3>
    <div class="card">
      <div class="fact"><i class="ph ph-users-three" aria-hidden="true"></i>${h.kids} kids and ${h.adults} adults</div>
      <div class="fact"><i class="ph ph-door-open" aria-hidden="true"></i>${h.staying} families staying, ${h.dropping} dropping off</div>
      <div class="fact"><i class="ph ph-warning-circle" aria-hidden="true"></i>Leo can’t have nuts</div>
      <div class="fact"><i class="ph ph-clock" aria-hidden="true"></i>Zoe leaves at 3:30</div>
    </div>
    <h3 class="plans-sub">Coming · ${h.coming} families</h3>${COMING.map(person).join('')}<p class="plans-rest">and ${h.coming - COMING.length} more families</p>
    <h3 class="plans-sub">Can’t make it · ${h.cant}</h3>${CANT.map(person).join('')}<p class="plans-rest">and ${h.cant - CANT.length} more</p>`;
  const foot = (S.reminded ? '<button type="button" class="btn" disabled>Reminded today</button>' : `<button type="button" class="btn" data-remind>Remind the ${left} now</button>`) +
    '<button type="button" class="bi-later" data-copy>Copy the invite link</button>';
  const s = sheet({ body, foot, instant });
  const remind = $('[data-remind]', s.el);
  if (remind) remind.onclick = () => {
    S.reminded = true; remind.disabled = true; remind.textContent = 'Reminded today';
    $('.bi-copy', s.el).textContent = `You reminded the ${left} today. Sprout reminds them again on Friday.`;
    refresh(); toast(`Reminder sent to ${left} families`);
  };
  $('[data-copy]', s.el).onclick = async () => {
    try { await navigator.clipboard.writeText('https://joinsprout.co/i/maya-party'); } catch {}
    toast('Link copied');
  };
}

function sportsSheet(p){
  const s = sheet({ body:`<div class="bh"><span class="icotile"><img src="${ill('sports')}" alt=""></span><b>${p.title}</b></div>
    <div class="card">
      <div class="fact"><i class="ph ph-calendar-blank" aria-hidden="true"></i><div><strong>Sign-ups close ${longDay(p.iso)}</strong></div></div>
      <div class="fact"><i class="ph ph-soccer-ball" aria-hidden="true"></i>SSC Kids fall season · $135</div>
      <div class="fact"><i class="ph ph-users-three" aria-hidden="true"></i>4 classmates going</div>
    </div>`,
    foot:`<a class="btn" href="${ASSIST}/sports/" target="_blank" rel="noopener">Register Jake</a><button type="button" class="bi-later" data-not>Not this season</button>` });
  $('[data-not]', s.el).onclick = () => { p.st = 'no'; s.close(); setTimeout(() => { refresh(); toast('Sprout won’t ask again this season'); }, 260); };
}

function detail(p){
  const K = KINDS[p.kind];
  const src = p.src === 'assist' ? `<div class="fact"><img src="${A}assist-clover-knit.png" alt="">Booked in Sprout Assist · You and Dana</div>`
    : p.src === 'email' ? `<div class="fact"><img src="${A}gmail.svg" alt="">Added from a Lincoln Elementary email</div>`
    : p.going ? `<div class="fact"><i class="ph ph-check-circle" aria-hidden="true"></i>You replied Going</div>` : '';
  const span = p.end ? `${shortDay(p.iso)} to ${shortDay(p.end)}` : longDay(p.iso);
  const body = `<div class="bh"><span class="icotile"><img src="${ill(K.ill)}" alt=""></span><b>${p.title}</b></div>
    <div class="card"><div class="fact"><i class="ph ph-calendar-blank" aria-hidden="true"></i><div><strong>${span}</strong>${p.time ? ` · ${p.time}` : ''}</div></div>
    ${p.line ? `<div class="fact"><i class="ph ph-info" aria-hidden="true"></i>${p.line}</div>` : ''}
    ${p.rep ? `<div class="fact"><i class="ph ph-repeat" aria-hidden="true"></i>${REP[p.rep].every}</div>` : ''}
    ${p.why ? `<div class="fact"><img src="${A}assist-clover-knit.png" alt="">${p.why}</div>` : src}</div>`;
  let foot = p.src === 'assist' ? `<a class="btn" href="${ASSIST}/assist-ongoing/" target="_blank" rel="noopener">Open in Sprout Assist</a>` : '<button type="button" class="btn ghost" data-x>Close</button>';
  if (p.going) foot = '<button type="button" class="btn ghost" data-x>Close</button><button type="button" class="bi-later" data-change>Change reply</button>';
  const s = sheet({ body, foot });
  const ch = $('[data-change]', s.el);
  if (ch) ch.onclick = () => { p.st = 'you'; delete p.going; p.line = INVITES[p.invite].from; refresh(); replySheet(p.id); };
}

function openPlan(id){
  const p = byId(id);
  if (!p) return;
  if (p.id === 'host') return hostSheet();
  if (p.invite && p.st === 'you') return replySheet(p.id);
  if (p.kind === 'sports' && p.st === 'you') return sportsSheet(p);
  detail(p);
}

function planSheet(){
  const pick = k => { const K = KINDS[k]; return `<a class="pick" href="${ASSIST}${K.go}" target="_blank" rel="noopener"><img class="plans-pick-art" src="${ill(K.ill)}" alt="">
    <span class="ptx"><b>${K.start}</b></span><i class="ph ph-caret-right" aria-hidden="true"></i></a>`; };
  sheet({ body:`<div class="bh"><span class="icotile"><i class="ph ph-plus"></i></span><b>What are we planning?</b></div>
    <p class="bp">Sprout Assist does the work. When it’s set, it shows up here for you and Dana.</p>
    <h3 class="plans-sub">Plan something</h3>${PLAN_KINDS.map(pick).join('')}
    <h3 class="plans-sub">Register my kids</h3>${KID_KINDS.map(pick).join('')}` });
}

function gmailSheet(){
  const s = sheet({ body:`<div class="bh"><span class="icotile"><img src="${A}gmail.svg" alt=""></span><b>Connect school email</b></div>
    <p class="bp">Sprout reads emails from school for dates, like picture day or early release. You check each one before it’s added.</p>`,
    foot:'<button type="button" class="btn" data-g>Continue with Google</button><button type="button" class="bi-later" data-x>Not now</button>' });
  $('[data-g]', s.el).onclick = () => { S.gmail = true; s.close(); refresh(); toast('Gmail connected'); };
}

/* ---------- actions ---------- */
let mode = 'a';
const RENDER = { a:weekA, b:kindsB, c:statusC, empty, guest };
function refresh(){
  const s = $('[data-strip]'), x = s ? s.scrollLeft : null;
  RENDER[mode]($('#plans'));
  const s2 = $('[data-strip]'); if (s2 && x != null) s2.scrollLeft = x;
}

function reply(id, kids, stay){
  const p = byId(id), v = INVITES[p.invite];
  p.st = 'set'; p.going = true;
  p.line = names(kids) + (v.stay ? (stay ? ' · You’re staying' : ' · Drop-off') : '');
  refresh();
  toast(v.notify ? `${v.notify} will see ${names(kids)} ${kids.length > 1 ? 'are' : 'is'} going` : 'Added to your plans');
}
function decline(id){
  const p = byId(id), v = INVITES[p.invite];
  p.st = 'no'; refresh();
  toast(v.notify ? `${v.notify} will see you can’t make it` : 'Removed from your plans');
}

let tt;
function toast(msg){
  const t = $('#toast'); t.textContent = msg; t.classList.add('on');
  clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2400);
}

$('#phone').addEventListener('click', e => {
  const t = e.target.closest('[data-add],[data-going],[data-cant],[data-p],[data-gmail],[data-day],[data-needs],[data-kind],[data-seg],[data-rep]');
  if (!t || t.closest('.bsheet')) return;
  const d = t.dataset;
  if (d.add != null) return planSheet();
  if (d.going) return replySheet(d.going);
  if (d.cant) return decline(d.cant);
  if (d.p) return openPlan(d.p);
  if (d.gmail != null) return gmailSheet();
  if (d.day) { S.sel = d.day; refresh(); return; }
  if (d.needs != null) return needsSheet();
  if (d.kind) return kindSheet(d.kind);
  if (d.seg) { S.seg = d.seg; refresh(); return; }
  if (d.rep) return openPlan(live().find(p => p.rep === d.rep && p.iso >= TODAY).id);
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
  const want = location.hash.slice(1) || 'a';
  S = fresh();
  $$('#overlays .bsheet').forEach(x => x.remove()); $('#bscrim').classList.remove('on');
  const c = want.split('-')[0];
  mode = RENDER[c] ? c : 'a';
  if (want === 'a-sat') S.sel = '2026-08-01';
  if (want === 'a-fri') S.sel = '2026-08-07';
  if (want === 'c-wip') S.seg = 'wip';
  if (want === 'c-set') S.seg = 'set';
  document.body.classList.toggle('plans-guest-mode', mode === 'guest');
  RENDER[mode]($('#plans'));
  $('#plans').scrollTop = 0;
  const strip = $('[data-strip]');   // open on the selected day's week
  if (strip) strip.scrollLeft = $(`[data-day="${addDays(TODAY, weekOf(S.sel) * 7)}"]`, strip).offsetLeft - strip.offsetLeft - 16;
  if (want === 'a-needs') needsSheet({ instant:true });
  if (want === 'b-kind') kindSheet('party', { instant:true });
  if (want === 'reply') replySheet('leo', { instant:true });
  if (want === 'host') hostSheet({ instant:true });
}
addEventListener('hashchange', boot);
boot();
})();
