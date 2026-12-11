/* Plans tab prototype (the Events slot), 11 Dec 2026. Ahmad's pick A + B from Events/research:
   the family's plans, with hosting inside.

   Parts reused from the live Assist prototype (task-first-assist/app, CSS copied in by build.py):
   Daily Brief header (.db .dbhead .dbdiv), section headings (.brief-section-heading + illus art),
   Upcoming events rows (.brief-events-list .brief-event-row .brief-date-tile), the brief-end invite card
   (.brief-invite-card .bi-*), the invitation card (.card.event-invite .fact), sheets (.bsheet .bscrim .bh .bp .bfoot),
   picks (.pick), chips (.chip), source chips from Happening today (.hp-chip), .field, toast, tab bar and notch.
   Copy for "+" comes from the Assist event flow ("What are we planning?"). Cast from the Assist prototype.

   The review state comes from the URL hash (#home #reply #host #guest #empty), never from a control in the phone. */
(() => {
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const A = 'assets/';
const ASSIST = 'https://sprout-assist-tasks.vercel.app';
const MON = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const WD = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const day = iso => { const [y, m, d] = iso.split('-').map(Number); return new Date(y, m - 1, d); };
const longDay = iso => { const t = day(iso); return `${WD[t.getDay()]}, ${t.toLocaleDateString('en-US', { month:'long' })} ${t.getDate()}`; };
const shortDay = iso => { const t = day(iso); return `${WD[t.getDay()].slice(0, 3)}, ${MON[t.getMonth()]} ${t.getDate()}`; };
const WEEK0 = day('2026-07-27');   // Monday, July 27: the same day as the Daily Brief demo
const weekOf = iso => Math.floor((day(iso) - WEEK0) / 864e5 / 7);
const names = list => list.length < 2 ? list.join('') : list.slice(0, -1).join(', ') + ' and ' + list[list.length - 1];

/* ---------- data (Tony and Dana's family: Maya, Miss Taylor's class; Jake, Miss Poole's class) ---------- */
const KIDS = { Maya:A + 'maya.webp', Jake:A + 'jake.webp' };
const KID_ORDER = Object.keys(KIDS);

const INVITES = {
  bash:{ title:'Back to School Bash', iso:'2026-08-01', m:600, hours:'10:00 AM to 1:00 PM', from:'From Kiker Elementary',
         kids:['Maya', 'Jake'], stay:false, cover:A + 'figma/club-cover-3.jpg', place:'Kiker Elementary', detail:'Kiker Elementary, Austin',
         rows:[['ph-users-three', 'Families welcome']] },
  leo:{ title:'Leo’s 8th birthday party', iso:'2026-08-02', m:840, hours:'2:00 to 4:00 PM', from:'From Priya, Leo’s mom', notify:'Priya',
        kids:['Maya'], stay:true, cover:A + 'figma/bday-cover-4.jpg', place:'Zilker Park', detail:'Zilker Park, Austin',
        rows:[['ph-door-open', 'Drop-off or stay, either is fine'], ['ph-gift', 'No gifts, please']] },
};
const INVITE_ORDER = ['bash', 'leo'];

/* Maya's party, after the Assist birthday flow invited Miss Taylor's class (22 families; that flow reports 16 coming, 3 can't) */
const HOST = { title:'Maya’s 8th birthday party', iso:'2026-08-08', m:840, hours:'2:00 to 4:00 PM', place:'Zilker Park', detail:'Zilker Park, Austin',
  cover:A + 'figma/bday-cover-5.jpg', invited:22, coming:16, cant:3, kids:18, adults:11, staying:9, dropping:7 };
const COMING = [['Leo', 'Priya', 'priya', 'Staying'], ['Ava', 'Aisha', 'aisha', 'Drop-off'], ['Zoe', '', '', 'Staying']];
const CANT = [['Noah', 'Elena', 'elena', 'Away that weekend']];

const PLANS = [
  { iso:'2026-07-28', m:930, hours:'3:30 to 5:00 PM', title:'Playdate with Leo', line:'Maya and Leo at our place', src:'assist', ill:'club' },
  { iso:'2026-07-29', m:460, hours:'7:40 AM', title:'Carpool', line:'Elena drives Jake and Noah', src:'assist', ill:'carpool' },
  { iso:'2026-07-30', m:1080, hours:'6:00 PM', title:'Parent-teacher night', line:'Kiker Elementary', src:'email', ill:'week' },
  { iso:'2026-08-01', m:1080, hours:'6:00 to 10:00 PM', title:'Sam’s babysitting', line:'Sam with Maya and Jake', src:'assist', ill:'sitter' },
  { iso:'2026-08-08', m:840, hours:'2:00 to 4:00 PM', title:HOST.title, line:'', src:'host', ill:'event' },
  { iso:'2026-10-23', m:0, hours:'', title:'APEX Fun Run', line:'Kiker Elementary', src:'email', ill:'week' },
];

let S;
const fresh = () => ({ pending:INVITE_ORDER.slice(), plans:PLANS.map(p => ({ ...p })), reminded:false, gmail:false });

/* ---------- parts ---------- */
const SRC = {
  assist:`<span class="hp-chip as"><img src="${A}assist-clover-knit.png" alt="">Sprout Assist</span>`,
  email:`<span class="hp-chip"><img src="${A}gmail.svg" alt="">School email</span>`,
  host:'<span class="hp-chip">You’re hosting</span>',
  going:'<span class="hp-chip">Going</span>',
};
const tile = iso => { const t = day(iso); return `<time class="brief-date-tile" datetime="${iso}" aria-label="${longDay(iso)}">
  <img class="brief-date-art" src="${A}illus/week.webp" alt="">
  <span class="brief-date-print" aria-hidden="true"><span class="brief-date-month">${MON[t.getMonth()]}</span><b class="brief-date-number">${t.getDate()}</b></span></time>`; };
const schedule = (iso, hours) => `<div class="brief-event-schedule"><span>${WD[day(iso).getDay()]}</span>${hours ? `<span class="brief-event-hours">${hours}</span>` : ''}</div>`;
const heading = (id, ill, text, small = '') =>
  `<h2 class="brief-section-heading" id="${id}"><span><img class="brief-section-icon" src="${A}illus/${ill}.webp" alt="">${text}</span>${small ? `<small>${small}</small>` : ''}</h2>`;
const head = () => `<div class="db"><div class="dbhead"><span class="me" aria-hidden="true"></span><div class="mid"><span>Plans</span></div>
  <button type="button" class="round" data-add aria-label="Plan something"><i class="ph ph-plus"></i></button></div><div class="dbdiv"></div></div>`;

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
  return `<div class="brief-invite-card"${button ? ' data-host role="button" tabindex="0"' : ''}>
    <div class="bi-top"><img class="bi-reward" src="${h.cover}" alt=""><div><span class="bi-eyebrow">${shortDay(h.iso)} · ${h.hours}</span><b class="bi-title">${h.title}</b></div></div>
    <div class="bi-joined"><span class="plans-faces"><img src="${A}priya.webp" alt=""><img src="${A}aisha.webp" alt=""><span class="bi-initials" aria-hidden="true">Z</span></span><span>Leo, Ava, Zoe and ${h.coming - 3} more are coming</span></div>
    <div class="bi-bar" role="progressbar" aria-valuemin="0" aria-valuemax="${h.invited}" aria-valuenow="${replied}" aria-label="${replied} of ${h.invited} families replied"><i style="width:${Math.round(replied / h.invited * 100)}%"></i></div>
    <div class="bi-count"><span>${h.coming} coming · ${h.cant} can’t</span><span>${left} haven’t replied</span></div>
    <p class="bi-copy">${S.reminded ? `You reminded the ${left} today. Sprout reminds them again on Friday.` : `Sprout reminds the ${left} on Friday morning.`}</p>
    ${button ? '<button type="button" class="btn" data-host>See the headcount</button>' : ''}
  </div>`;
}

const inviteRow = id => { const v = INVITES[id]; return `<li class="brief-event-row" data-invite="${id}">${tile(v.iso)}
  <div class="brief-event-info">${schedule(v.iso, v.hours)}
    <span class="brief-event-title" data-open-invite="${id}" role="button" tabindex="0">${v.title}</span>
    <div class="plans-meta"><span>${v.from}</span></div>
    <div class="chips plans-rsvp"><button type="button" class="chip" data-going="${id}">Going</button><button type="button" class="chip" data-cant="${id}">Can’t go</button></div>
  </div></li>`; };

const planRow = p => `<li class="brief-event-row${p.fresh ? ' plans-new' : ''}" data-plan="${p.i}" role="button" tabindex="0">${tile(p.iso)}
  <div class="brief-event-info">${schedule(p.iso, p.hours)}
    <span class="brief-event-title">${p.title}</span>
    <div class="plans-meta">${p.src === 'host' ? `<span>${HOST.coming} coming</span>` : `<span>${p.line}</span>`}${SRC[p.src]}</div>
  </div></li>`;

/* ---------- screens ---------- */
function home(root){
  const reply = S.pending.length ? `<section aria-labelledby="h-reply">${heading('h-reply', 'invitations', 'Needs your reply', `${S.pending.length} ${S.pending.length === 1 ? 'Event' : 'Events'}`)}
    <div class="plans-block"><ul class="brief-events-list brief-date-bound">${S.pending.map(inviteRow).join('')}</ul></div></section>` : '';
  const host = `<section aria-labelledby="h-host">${heading('h-host', 'event', 'You’re hosting')}<div class="plans-block">${hostCard()}</div></section>`;
  const sorted = S.plans.map((p, i) => ({ ...p, i })).sort((a, b) => a.iso.localeCompare(b.iso) || a.m - b.m);
  const groups = [['This week', 0], ['Next week', 1], ['Later', 2]].map(([label, g]) => {
    const items = sorted.filter(p => Math.min(weekOf(p.iso), 2) === g);
    return items.length ? `<p class="plans-when">${label}</p><ul class="brief-events-list brief-date-bound">${items.map(planRow).join('')}</ul>` : '';
  }).join('');
  const coming = `<section aria-labelledby="h-coming">${heading('h-coming', 'week', 'Coming up', `${S.plans.length} plans`)}<div class="plans-block">${groups}</div></section>`;
  root.innerHTML = head() + reply + host + coming;
}

function empty(root){
  root.innerHTML = head() + `<section aria-labelledby="h-coming">${heading('h-coming', 'week', 'Coming up')}
    <div class="plans-block"><div class="brief-invite-card plans-empty">
      <img src="${A}illus/week.webp" alt="">
      <b class="bi-title">Nothing planned yet</b>
      <p class="bi-copy">${S.gmail ? 'Looking for school dates. They’ll show up here as they come in.' : 'School dates, invites from class parents and what you book in Sprout Assist all land here.'}</p>
      <button type="button" class="btn" data-add><i class="ph ph-plus"></i>Plan something</button>
      ${S.gmail ? '' : '<button type="button" class="bi-later" data-gmail>Connect school email</button>'}
    </div></div></section>`;
}

function guest(root){
  const h = HOST;
  const inv = { ...h, from:'Hosted by Tony and Dana', rows:[['ph-door-open', 'Drop-off or stay, either is fine'], ['ph-gift', 'No gifts, please']] };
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

function replySheet(id, { instant = false } = {}){
  const v = INVITES[id];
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
  const body = `<div class="bh"><span class="icotile"><img src="${A}illus/event.webp" alt=""></span><b>Headcount</b></div>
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

function planDetail(p){
  if (p.src === 'host') return hostSheet();
  if (p.invite){
    const s = sheet({ body:inviteCard(INVITES[p.invite]) + `<p class="plans-rest">You replied Going: ${p.line}.</p>`,
      foot:'<button type="button" class="btn ghost" data-x>Close</button><button type="button" class="bi-later" data-change>Change reply</button>' });
    $('[data-change]', s.el).onclick = () => {
      S.plans = S.plans.filter(x => x.invite !== p.invite);
      S.pending = INVITE_ORDER.filter(id => id === p.invite || S.pending.includes(id));
      refresh(); replySheet(p.invite);
    };
    return;
  }
  const src = p.src === 'assist'
    ? `<div class="fact"><img src="${A}assist-clover-knit.png" alt="">Booked in Sprout Assist · You and Dana</div>`
    : `<div class="fact"><img src="${A}gmail.svg" alt="">Added from a ${p.line} email</div>`;
  const body = `<div class="bh"><span class="icotile"><img src="${A}illus/${p.ill}.webp" alt=""></span><b>${p.title}</b></div>
    <div class="card"><div class="fact"><i class="ph ph-calendar-blank" aria-hidden="true"></i><div><strong>${longDay(p.iso)}</strong>${p.hours ? ` · ${p.hours}` : ''}</div></div>
    ${p.src === 'assist' ? `<div class="fact"><i class="ph ph-info" aria-hidden="true"></i>${p.line}</div>` : ''}${src}</div>`;
  const foot = p.src === 'assist'
    ? `<a class="btn" href="${ASSIST}/assist-ongoing/" target="_blank" rel="noopener">Open in Sprout Assist</a>`
    : '<button type="button" class="btn ghost" data-x>Close</button>';
  sheet({ body, foot });
}

function planSheet(){
  const kinds = [['Birthday party', 'Invite the class, get a headcount', 'event', '/birthdays/'],
                 ['Playdate', 'Pick a friend and a time', 'club', '/playdate/'],
                 ['Class event', 'For the whole class', 'week', '/create-event/?review=class-event']];
  sheet({ body:`<div class="bh"><span class="icotile"><i class="ph ph-plus"></i></span><b>What are we planning?</b></div>
    <p class="bp">Sprout Assist sends the invite and collects the replies. It shows up here with the headcount.</p>
    ${kinds.map(([t, s, ill, path]) => `<a class="pick" href="${ASSIST}${path}" target="_blank" rel="noopener"><img class="plans-pick-art" src="${A}illus/${ill}.webp" alt="">
      <span class="ptx"><b>${t}</b><small>${s}</small></span><i class="ph ph-caret-right" aria-hidden="true"></i></a>`).join('')}` });
}

function gmailSheet(){
  const s = sheet({ body:`<div class="bh"><span class="icotile"><img src="${A}gmail.svg" alt=""></span><b>Connect school email</b></div>
    <p class="bp">Sprout reads emails from school for dates, like picture day or early release. You check each one before it’s added.</p>`,
    foot:'<button type="button" class="btn" data-g>Continue with Google</button><button type="button" class="bi-later" data-x>Not now</button>' });
  $('[data-g]', s.el).onclick = () => { S.gmail = true; s.close(); refresh(); toast('Gmail connected'); };
}

/* ---------- actions ---------- */
let mode = 'home';
function refresh(){ (mode === 'empty' ? empty : home)($('#plans')); }

function fadeOut(id, then){
  const li = $(`[data-invite="${id}"]`);
  if (!li) return then();
  li.classList.add('plans-out'); setTimeout(then, 300);
}
function reply(id, kids, stay){
  const v = INVITES[id];
  S.pending = S.pending.filter(x => x !== id);
  const line = names(kids) + (v.stay ? (stay ? ' · You’re staying' : ' · Drop-off') : '');
  S.plans.push({ iso:v.iso, m:v.m, hours:v.hours, title:v.title, line, src:'going', invite:id, ill:'event', fresh:true });
  fadeOut(id, () => {
    refresh();
    const row = $('.plans-new'); if (row) row.scrollIntoView({ behavior:'smooth', block:'center' });
    S.plans.forEach(p => delete p.fresh);
    setTimeout(() => row && row.classList.remove('plans-new'), 1600);
    toast(v.notify ? `${v.notify} will see ${names(kids)} ${kids.length > 1 ? 'are' : 'is'} going` : 'Added to your plans');
  });
}
function decline(id){
  const v = INVITES[id];
  S.pending = S.pending.filter(x => x !== id);
  fadeOut(id, () => { refresh(); toast(v.notify ? `${v.notify} will see you can’t make it` : 'Removed from your invites'); });
}

let tt;
function toast(msg){
  const t = $('#toast'); t.textContent = msg; t.classList.add('on');
  clearTimeout(tt); tt = setTimeout(() => t.classList.remove('on'), 2400);
}

$('#phone').addEventListener('click', e => {
  const t = e.target.closest('[data-add],[data-going],[data-cant],[data-open-invite],[data-host],[data-plan],[data-gmail]');
  if (!t || t.closest('.bsheet')) return;
  if (t.dataset.add != null) return planSheet();
  if (t.dataset.going) return replySheet(t.dataset.going);
  if (t.dataset.openInvite) return replySheet(t.dataset.openInvite);
  if (t.dataset.cant) return decline(t.dataset.cant);
  if (t.dataset.host != null) return hostSheet();
  if (t.dataset.plan != null) return planDetail(S.plans[+t.dataset.plan]);
  if (t.dataset.gmail != null) return gmailSheet();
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
  const want = location.hash.slice(1) || 'home';
  S = fresh();
  $$('#overlays .bsheet').forEach(x => x.remove()); $('#bscrim').classList.remove('on');
  mode = want === 'empty' ? 'empty' : want === 'guest' ? 'guest' : 'home';
  document.body.classList.toggle('plans-guest-mode', mode === 'guest');
  const root = $('#plans');
  (mode === 'guest' ? guest : mode === 'empty' ? empty : home)(root);
  root.scrollTop = 0;
  if (want === 'reply') replySheet('leo', { instant:true });
  if (want === 'host') hostSheet({ instant:true });
}
addEventListener('hashchange', boot);
boot();
})();
