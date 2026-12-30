/* Sprout Assist prototype engine.
   Every visual part and timing is the approved SSC Kids demo (ssc-kids-signup-demo/prototype/index.html):
   say() = typing dots ~1 s then a Sprout bubble; me() = parent bubble; block() = an indented card / chips row;
   chips under a card = the answer; a question inside a card = .q; agent work = .status spinner -> check;
   money = approval card + Face ID; anything full screen = the waiver sheet (close top-left, CTA in the footer). */
window.SPROUT_NAV_TEXTURE = '/assets/assist-clover-ahmad-700.png';
window.Sprout = (() => {
  const $ = s => document.querySelector(s);
  /* PACE < 1 replays a flow fast in the background (review state for ongoing sessions); 1 = real time */
  let PACE = 1;
  const sleep = ms => new Promise(r => setTimeout(r, ms * PACE));
  const el = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  const sheet = $('#sheet'), scrim = $('#scrim'), views = $('#views'), hsub = $('#hsub'), headOrb = $('#headOrb');
  const A = '/assets/';

  function toast(t){ const n = $('#toast'); n.textContent = t; n.classList.add('on'); clearTimeout(n._t); n._t = setTimeout(() => n.classList.remove('on'), 1600); }
  const notInDemo = () => toast('Not part of this demo');

  /* ---------- family data (the same family as the SSC demo) ---------- */
  const wallet = {
    accounts: [
      { provider:'Austin Parks & Rec', site:'austintexas.gov', email:'tony@martinfam.com', pw:'sample-only', how:'Your existing login', kids:['Jake'], used:'Jun 3 · Jake’s summer camp' },
    ],
    cards: [
      { id:'visa', brand:'Visa', last4:'4242', exp:'08 / 28', label:'Visa •••• 4242', sub:'Pay with Link · one-time card number', def:true, link:true, by:'Tony',
        used:'Jun 3 · Austin Parks & Rec · $240', uses:'Jake’s summer camp balance, due Aug 7', bill:['Tony Martin', '10212 Banks Court, Austin, TX', '78745'] },
      { id:'mc', brand:'Mastercard', last4:'5100', exp:'11 / 27', label:'Mastercard •••• 5100', sub:'Joint card · Dana', nick:'Joint card', by:'Dana', used:'Not used by Sprout yet' },
    ],
  };
  const defaultCard = () => wallet.cards.find(c => c.def) || wallet.cards[0];
  const fmt = n => '$' + n.toFixed(2).replace(/\.00$/, '.00');

  /* ---------- plans: one chat per request; starting a task again makes a new plan ---------- */
  const plans = []; let current = null, seq = 0, pendingOpen = null;
  const homeView = el('<div class="chat" id="homeView"></div>'); views.appendChild(homeView);

  function syncOrb(){ headOrb.classList.toggle('work', !!(current && current.typing)); }
  function makePlan(kind, o){
    const p = { id: ++seq, kind, title: o.title, sub: o.sub, icon: o.icon, line: o.line || 'Just started', when: 'Now', attn: false, done: false, typing: false, started: Date.now(), touched: Date.now() };
    p.chat = el('<div class="chat" hidden></div>'); views.appendChild(p.chat);
    p.scroll = () => requestAnimationFrame(() => p.chat.scrollTo({ top: p.chat.scrollHeight, behavior: 'smooth' }));
    p.add = n => { p.chat.appendChild(n); p.scroll(); return n; };
    p.say = async (html, wait = 900) => {
      p.typing = true; syncOrb();
      const t = p.add(el(`<div class="row"><div class="from"><span class="orb sm"></span>Sprout</div><div class="bub typing" style="display:inline-flex;margin-left:32px"><i></i><i></i><i></i></div></div>`));
      await sleep(wait); t.remove(); p.typing = false; syncOrb();
      p.add(el(`<div class="row"><div class="from"><span class="orb sm"></span>Sprout</div><div class="bub">${html}</div></div>`));
    };
    p.me = text => p.add(el(`<div class="row me"><div class="bub">${text}</div></div>`));
    p.block = html => p.add(el(`<div class="row indent">${html}</div>`));
    p.set = (line, extra = {}) => { Object.assign(p, { line, touched: Date.now() }, extra); renderHome(); };
    /* A2 (Tony, 30 Nov standup; Ahmad, 1 Dec): every plan closes the same way.
       close(): Done / Cancelled / Didn't happen. A closed plan leaves "Pick up where you left off" and lives in
       History; follow-ups (pay the sitter, Live Activity, reminders) still come back as "Needs you".
       finish(): the one ending for every booking flow: "Anything else I can help with?" with the flow's own
       extras (Text Dana, Message Ana) plus All done and Plan something else. */
    p.close = (outcome = 'done') => { Object.assign(p, { done: true, outcome, closedAt: Date.now(), attn: false, touched: Date.now() }); renderHome(); syncPlanMenu(); };
    p.finish = async (extras = []) => {
      for (;;) {
        await p.say('Anything else I can help with?', 600);
        const k = await p.chips([...extras.map(e => e.label), 'All done', 'Plan something else']);
        if (k < extras.length) { const e = extras[k]; if (!e.again) extras.splice(k, 1); await e.run(); continue; }
        p.close('done');
        if (k === extras.length) { closeSheet(); toast('Done · it’s in History'); }
        else showHome();
        return;
      }
    };
    /* chips under a message or card. The tapped chip turns green, the rest fade; the parent's answer
       appears as their bubble (same as SSC). stub = chips that only show "Not part of this demo". */
    p.chips = (opts, { echo = true, stub = [], into = null } = {}) => new Promise(res => {
      const html = `<div class="chips">${opts.map((o, i) => `<button class="chip" data-i="${i}">${o}</button>`).join('')}</div>`;
      const host = into ? (into.appendChild(el(html)), into) : p.block(html);
      const c = host.querySelector('.chips:last-of-type') || host.querySelector('.chips');
      c.querySelectorAll('.chip').forEach(b => b.onclick = () => {
        const i = +b.dataset.i; if (stub.includes(i)) return notInDemo();
        b.classList.add('sel'); c.classList.add('done');
        if (echo) p.me(typeof echo === 'string' ? echo : opts[i]);
        res(i);
      });
      p.scroll();
    });
    /* agent work row: spinner, then a check */
    p.work = (title, small) => {
      const r = p.block(`<div class="status"><span class="spinner"></span><div>${title}<small>${small || ''}</small></div></div>`);
      return { done: (t2, s2, icon = 'ph-clipboard-text') => { r.innerHTML = `<div class="status"><span class="icotile"><i class="ph ${icon}"></i></span><div>${t2}<small>${s2 || ''}</small></div><i class="ph-bold ph-check end"></i></div>`; p.scroll(); } };
    };
    p.note = (t, s, icon = 'ph-clipboard-text') => p.block(`<div class="status"><span class="icotile"><i class="ph ${icon}"></i></span><div>${t}${s ? `<small>${s}</small>` : ''}</div><i class="ph-bold ph-check end"></i></div>`);
    /* receipt line (SSC "Registered" row / Figma receipt pill) */
    p.receipt = t => p.block(`<div class="status"><i class="ph-bold ph-check-circle" style="font-size:20px;color:var(--brand)"></i><div>${t}</div></div>`);
    p.divider = t => p.add(el(`<div class="tdiv">${t}</div>`));
    /* what the parent would type (Figma keyboard frames): fills the composer; tapping it or send posts it */
    p.draft = text => new Promise(res => { p.pending = { text, res }; if (current === p) applyComposer(); });
    /* object card (Figma "SA card"): cover, header, fact rows, then SSC .two buttons (secondary, primary) */
    p.card = ({ cover, icon = 'ph-calendar-blank', eyebrow, title, rows = [], body = '', left, right, leftStub = true }) => new Promise(res => {
      const c = p.block(`<div class="card">${cover ? `<div class="cover" style="background-image:url(${cover})"></div>` : ''}
        <div class="ctop"><span class="icotile"><i class="ph ${icon}"></i></span><div><div class="eyebrow">${eyebrow}</div><div class="ttl">${title}</div></div></div>
        ${rows.length ? '<hr>' + rows.map(([i, t]) => `<div class="fact"><i class="ph ${i}"></i>${t}</div>`).join('') : ''}${body}
        ${right ? `<div class="two">${left ? `<button class="btn ghost" data-k="0">${left}</button>` : ''}<button class="btn" data-k="1">${right}</button></div>` : ''}</div>`).querySelector('.card');
      c.querySelectorAll('.two .btn').forEach(b => b.onclick = () => {
        if (b.dataset.k === '0' && leftStub) return toast(typeof leftStub === 'string' ? leftStub : 'Not part of this demo');
        c.querySelector('.two').remove(); p.me(b.textContent); res({ k: +b.dataset.k, el: c });
      });
      if (!right) res({ k: -1, el: c });
    });
    plans.unshift(p); renderHome();
    return p;
  }
  function applyComposer(){
    const d = current && current.pending;
    $('#composer').classList.toggle('draft', !!d); $('#ctext').textContent = d ? d.text : 'Ask Sprout anything';
  }
  function sendDraft(){
    if (!current || !current.pending) return;
    const { text, res } = current.pending; current.pending = null; applyComposer(); current.me(text); res(text);
  }
  $('#composer').onclick = sendDraft;

  /* bottom sheet (Figma "Sheet ·"): grabber, no X, tap outside goes back, CTA in the footer */
  function bsheet({ body, foot = '', stack = false, onBack }){
    const s = el(`<div class="bsheet" role="dialog"><div class="grab"></div><div class="bbody">${body}</div>${foot ? `<div class="bfoot${stack ? ' stack' : ''}">${foot}</div>` : ''}</div>`);
    $('#overlays').appendChild(s); const scr = $('#bscrim');
    s.getBoundingClientRect(); s.classList.add('on'); scr.classList.add('on');
    const prev = scr.onclick;   // a sheet opened from a sheet (time wheel from the edit sheet): hand the scrim back on close
    const close = () => { s.classList.remove('on'); if ($('#overlays .bsheet.on')) scr.onclick = prev; else { scr.classList.remove('on'); scr.onclick = null; } setTimeout(() => s.remove(), 400); };
    scr.onclick = () => { close(); onBack && onBack(); };
    return { o: s, close, body: s.querySelector('.bbody'), foot: s.querySelector('.bfoot') };
  }

  /* confirm sitter (Figma A8 17/18): the SSC approval card without a payment row */
  function confirmSitter(p, { name, rate }){
    return new Promise(res => {
      const c = p.block(`<div class="card pay">
        <div class="ctop"><span class="icotile"><i class="ph ph-baby"></i></span><div><div class="ttl">Confirm sitter</div><div class="sub">${name}</div></div></div>
        <div class="for"><i class="s">M</i>Maya &amp; Jake · Aug 1 · 6–10 PM</div>
        <div class="line"><span>Hourly rate</span><span>$${rate}/hour</span></div><div class="line"><span>Duration</span><span>4 hours</span></div>
        <div class="line est"><span>Estimate</span><span>$${rate * 4}</span></div>
        <div class="wait"><i class="ph ph-hourglass-medium"></i>Only booked after the sitter accepts</div>
        <div class="two"><button class="btn ghost" data-k="back">Back</button><button class="btn" data-k="ok">Confirm ${name}</button></div>
      </div>`).querySelector('.card');
      c.querySelector('[data-k=back]').onclick = () => { c.parentElement.remove(); res(false); };
      c.querySelector('[data-k=ok]').onclick = () => { c.querySelector('.two').remove(); c.querySelector('.wait').innerHTML = `<i class="ph ph-hourglass-medium"></i>Waiting for ${name} to accept`; p.me('Confirm ' + name); res(true); };
    });
  }

  /* ---------- the in-card question (SSC registration card) ---------- */
  /* a field row. f.opts = fixed choices (one), f.multi = several of f.opts, f.ro = read only (no pencil) */
  const attr = v => String(v).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const fieldRow = (f, tag = '') => `<div class="field${tag === 'Just now' ? ' new' : ''}"${f.opts ? ` data-opts="${attr(JSON.stringify(f.opts))}"` : ''}${f.multi ? ' data-multi="1"' : ''}${f.ro ? ' data-ro="1"' : ''}><div><div class="l">${f.l}</div><div class="v">${f.v}</div>${f.s ? `<div class="fs">${f.s}</div>` : ''}</div><span class="s">${tag}${f.ro ? '' : ' <i class="ph ph-pencil-simple"></i>'}</span></div>`;
  function ask(p, card, q, opts, stub = {}){
    return new Promise(res => {
      const wrap = card.querySelector('.qwrap'); wrap.innerHTML = '';
      const n = el(`<div class="q"><p>${q}</p><div class="chips">${opts.map((o, i) => `<button class="chip" data-k="${i}">${o}</button>`).join('')}</div></div>`);
      wrap.appendChild(n); p.scroll();
      n.querySelectorAll('.chip').forEach(b => b.onclick = async () => {
        const k = +b.dataset.k; if (stub[k]) return toast(stub[k]);
        b.classList.add('sel'); n.querySelector('.chips').classList.add('done'); await sleep(260); res(k);
      });
    });
  }
  /* the field editor (bottom sheet, Save in the footer): choices as pick rows, otherwise a text box. Saving updates the
     row in place, tags it Edited, and fires 'edited' on the row so a flow can react (new weeks change the price). */
  function editField(row){
    if (row.dataset.ro) return;
    const label = row.querySelector('.l').textContent, vEl = row.querySelector('.v'), cur = vEl.textContent;
    const opts = row.dataset.opts ? JSON.parse(row.dataset.opts) : null, multi = !!row.dataset.multi;
    const now = new Set(multi ? cur.replace(' and ', ', ').split(', ').map(x => x.trim()) : [cur]);
    const esc = t => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;');
    const v = bsheet({ body:`<div class="bh"><span class="icotile"><i class="ph ph-pencil-simple"></i></span><b>${esc(label)}</b></div>
      ${opts ? `<div class="list">${opts.map((o, i) => `<button type="button" class="pick${now.has(o) ? ' on' : ''}" data-i="${i}"><span class="ptx">${esc(o)}</span><span class="cb${multi ? '' : ' rd'}"><i class="ph-bold ph-check"></i></span></button>`).join('')}</div>`
        : cur.length > 40 ? `<textarea class="edt" rows="3">${esc(cur)}</textarea>` : `<label class="field in" style="margin:0"><div style="width:100%"><input value="${esc(cur)}" autocomplete="off"></div></label>`}`,
      foot:'<button type="button" class="btn" data-save>Save</button>' });
    const picks = [...v.o.querySelectorAll('.list .pick')];
    picks.forEach(b => b.onclick = () => { if (multi) b.classList.toggle('on'); else picks.forEach(x => x.classList.toggle('on', x === b)); });
    const input = v.o.querySelector('input, textarea'); if (input) setTimeout(() => input.focus(), 350);
    v.o.querySelector('[data-save]').onclick = () => {
      let val;
      if (opts) { const on = picks.filter(b => b.classList.contains('on')).map(b => opts[+b.dataset.i]); if (!on.length) return toast('Pick at least one');
        val = multi ? (on.length > 1 ? on.slice(0, -1).join(', ') + ' and ' + on[on.length - 1] : on[0]) : on[0]; }
      else { val = input.value.trim(); if (!val) return toast(`${label} can’t be empty`); }
      v.close();
      if (val === cur) return;
      vEl.textContent = val;
      const tag = row.querySelector('.s'); tag.innerHTML = 'Edited <i class="ph ph-pencil-simple"></i>';
      row.dispatchEvent(new CustomEvent('edited', { bubbles:true, detail:{ label, value:val, picks: opts ? picks.filter(b => b.classList.contains('on')).map(b => opts[+b.dataset.i]) : null } }));
    };
  }
  function addField(card, f){
    card.querySelectorAll('.field.new').forEach(x => x.classList.remove('new'));
    const r = card.querySelector('.fields').appendChild(el(fieldRow(f, 'Just now')));
    r.querySelector('.s').onclick = () => editField(r);
  }
  function editHint(card){ card.querySelectorAll('.field .s').forEach(x => x.onclick = () => editField(x.closest('.field'))); }

  /* ---------- overlays: the SSC waiver / Full details sheet ---------- */
  function overlay({ title, sub = '', body = '', foot = '', plain = true, label, id = '', instant = false }){
    const o = el(`<div class="waiver${instant ? ' instant' : ''}"${id ? ` id="${id}"` : ''} role="dialog" aria-label="${label || title}">
      <div class="whead"><button type="button" class="wclose" aria-label="Close"><i class="ph ph-x"></i></button><div><b>${title}</b><span>${sub}</span></div></div>
      <div class="wbody${plain ? ' plain' : ''}">${body}</div>${foot ? `<div class="wfoot">${foot}</div>` : ''}</div>`);
    $('#overlays').appendChild(o);
    o.getBoundingClientRect(); o.classList.add('on');   // reflow, then slide in (no rAF: works in background tabs too)
    const close = () => { o.classList.remove('on'); setTimeout(() => o.remove(), 400); };
    o.querySelector('.wclose').onclick = close;
    return { o, close, body: o.querySelector('.wbody'), foot: o.querySelector('.wfoot') };
  }

  async function faceId(){
    const f = $('#faceid'); f.classList.add('on'); await sleep(700);
    $('#faceIcon').className = 'ph ph-check-circle'; $('#faceText').textContent = 'Confirmed'; await sleep(600);
    f.classList.remove('on'); setTimeout(() => { $('#faceIcon').className = 'ph ph-scan-smiley'; $('#faceText').textContent = 'Face ID'; }, 300);
  }

  /* ---------- pay with: saved cards, add a card ---------- */
  function pickCard(onPick, current){
    let chosen = current || defaultCard().id;
    const rows = () => wallet.cards.map(c => `<button class="pick${c.id === chosen ? ' on' : ''}" data-id="${c.id}"><i class="ph ph-credit-card" style="font-size:20px;color:var(--strong)"></i><span class="ptx">${c.label}<small>${c.sub}</small></span><span class="cb rd"><i class="ph-bold ph-check"></i></span></button>`).join('');
    const v = bsheet({
      body:`<div class="bh"><span class="icotile"><i class="ph ph-credit-card"></i></span><b>Pay with</b></div><div class="list">${rows()}</div><button class="doc" type="button" data-add><span class="icotile"><i class="ph ph-plus"></i></span><span class="dt"><b>Add a card</b><small>Saved for next time</small></span><i class="ph ph-caret-right"></i></button>`,
      foot:`<button type="button" class="btn" data-use></button>` });
    const btn = v.o.querySelector('[data-use]');
    const paint = () => { v.o.querySelector('.list').innerHTML = rows(); btn.textContent = 'Use ' + wallet.cards.find(c => c.id === chosen).label;
      v.o.querySelectorAll('.list .pick').forEach(b => b.onclick = () => { chosen = b.dataset.id; paint(); }); };
    paint();
    v.o.querySelector('[data-add]').onclick = () => addCard(c => { chosen = c.id; paint(); });
    btn.onclick = () => { v.close(); onPick(wallet.cards.find(c => c.id === chosen)); };
  }
  function addCard(onSaved){
    const v = overlay({ title:'Add a card', sub:'Demo · use sample details',
      body:`<div class="fields" style="margin-top:0">
        <label class="field in"><div style="width:100%"><div class="l">Name on card</div><input value="Tony Martin" autocomplete="off"></div></label>
        <label class="field in"><div style="width:100%"><div class="l">Card number</div><input inputmode="numeric" value="4000 0000 0000 0077" autocomplete="off"></div></label>
        <div class="duo"><label class="field in"><div style="width:100%"><div class="l">Expires</div><input value="08 / 29" autocomplete="off"></div></label><label class="field in"><div style="width:100%"><div class="l">Security code</div><input inputmode="numeric" value="123" autocomplete="off"></div></label></div>
      </div><p class="hint2">Sprout keeps the last four digits and the expiry. The full number and code go to the card network, never into a chat. Demo only: nothing is stored.</p>`,
      foot:`<button type="button" class="btn" data-save>Save card</button>` });
    v.o.querySelector('[data-save]').onclick = () => {
      const num = v.o.querySelectorAll('input')[1].value.replace(/\D/g, '');
      const c = { id:'c' + Date.now(), label:'Visa •••• ' + (num.slice(-4) || '0077'), sub:'Added just now' };
      wallet.cards.push(c); v.close(); toast('Card saved'); renderHome(); onSaved && onSaved(c);
    };
  }

  /* approval card: SSC "Approve payment" with the card row now tappable */
  /* hold = a note: approved now, charged once the provider confirms (camps, 30 Dec). The card then says Approved, never Paid, and has no receipt. */
  function approval(p, { sub, forHtml, lines, total, label, wait = 'Waiting for you or Dana', code = 'LS-30418', time = '9:43 AM', hold = '' }){
    return new Promise(res => {
      let card = defaultCard();
      const c = p.block(`<div class="card pay">
        <div class="ctop"><span class="icotile"><i class="ph ph-credit-card"></i></span><div><div class="ttl">Approve payment</div><div class="sub">${sub}</div></div></div>
        <div class="for">${forHtml}</div>
        ${lines.map(([a, b]) => `<div class="line"><span>${a}</span><span>${b}</span></div>`).join('')}
        <div class="total"><span>Total</span><span>${total}</span></div>
        <button class="cardrow" data-card style="width:100%;text-align:left;background:transparent"><i class="ph ph-credit-card" style="font-size:20px"></i><div><span class="cl">${card.label}</span><small class="cs">${card.sub}</small></div><i class="ph ph-caret-right"></i></button>
        <div class="wait"><i class="ph ph-hourglass-medium"></i>${wait}</div>
        <div class="two"><button class="btn ghost" data-k="no">Decline</button><button class="btn" data-k="yes">${label || 'Approve ' + total.replace(/\.00$/, '')}</button></div>
      </div>`).querySelector('.card');
      const cr = c.querySelector('[data-card]');
      cr.onclick = () => pickCard(k => { card = k; cr.querySelector('.cl').textContent = k.label; cr.querySelector('.cs').textContent = k.sub; }, card.id);
      c.querySelector('[data-k=no]').onclick = () => {
        c.querySelector('.ttl').textContent = 'Declined'; c.querySelector('.wait').remove(); c.querySelector('.two').remove(); cr.disabled = true; c.classList.remove('pay');
        c.appendChild(el(`<div class="paid"><i class="ph ph-x-circle" style="color:var(--subtle)"></i><span>No payment made</span></div>`)); p.scroll(); res({ ok:false });
      };
      c.querySelector('[data-k=yes]').onclick = async e => {
        const b = e.currentTarget; b.innerHTML = '<span class="spinner" style="border-color:rgba(255,255,255,.35);border-top-color:#fff"></span>'; c.querySelectorAll('.btn').forEach(x => x.style.pointerEvents = 'none');
        await faceId();
        c.querySelector('.ttl').textContent = hold ? 'Approved' : 'Paid'; c.querySelector('.wait').remove(); c.querySelector('.two').remove(); cr.disabled = true; cr.querySelector('.ph-caret-right').remove();
        c.appendChild(el(`<div class="paid"><i class="ph ph-check-circle"></i><span>Approved by you · ${time} · ${hold || `confirmation ${code}`}</span></div>`));
        if (!hold) c.appendChild(el(`<button class="btn ghost">View receipt</button>`)).onclick = () => overlay({ title:'Receipt', sub, body:`<div class="card"><div class="ttl">${sub}</div><div class="for">${forHtml}</div>${lines.map(([a, b]) => `<div class="line"><span>${a}</span><span>${b}</span></div>`).join('')}<div class="total"><span>Paid</span><span>${total}</span></div><div class="foot">${card.label} · confirmation ${code} · demo, no real charge</div></div>` });
        c.classList.remove('pay'); p.scroll(); res({ ok:true, card, el:c });
      };
    });
  }

  /* ---------- logins (Ahmad, 30 Dec): "display a sign in or log in form just like how Muse or Grok bot does", and "we also
     store user id and password on details info in our Sprout AI Screen". One form, in the chat: create an account or log in,
     with a ticked "Save this login". Saved = wallet.accounts, shown in Accounts and cards (password hidden, Face ID to see it).
     This replaces the password manager step (K12 R·1/R·2) and passwordPick(). A typed password is never written in the chat. ---------- */
  const EYE = '<button type="button" class="lgeye" data-eye aria-label="Show password"><i class="ph ph-eye"></i></button>';
  const loginFields = (email = '', pw = '') => `<label class="field in"><div style="width:100%"><div class="l">Email or user ID</div><input data-user value="${attr(email)}" autocomplete="off" autocapitalize="off" spellcheck="false"></div></label>
    <div class="field in lgpw"><label><span class="l">Password</span><input data-pw type="password" value="${attr(pw)}" autocomplete="off"></label>${EYE}</div>`;
  function wireEye(root){ const pw = root.querySelector('[data-pw]'), b = root.querySelector('[data-eye]');
    b.onclick = () => { const show = pw.type === 'password'; pw.type = show ? 'text' : 'password'; b.setAttribute('aria-label', show ? 'Hide password' : 'Show password'); b.firstElementChild.className = show ? 'ph ph-eye-slash' : 'ph ph-eye'; }; }
  /* the form in the chat. next() resolves on every submit; fail(text) unlocks it with the reason; done() closes it */
  function loginCard(p, { provider, site, email, mode = 'create' }){
    const c = p.block(`<form class="card login" novalidate>
      <div class="ctop"><span class="icotile"><i class="ph ph-key"></i></span><div><div class="ttl">${provider} account</div><div class="sub">${site}</div></div></div>
      <div class="qk qk-one"><button type="button" class="chip" data-m="create">Create account</button><button type="button" class="chip" data-m="login">Log in</button></div>
      <div class="fields">${loginFields(email)}</div>
      <div class="lgerr" role="alert" hidden><i class="ph ph-warning-circle"></i><span></span></div>
      <button type="button" class="pick on lgsave" aria-pressed="true"><span class="ptx">Save this login<small>So I can sign in for you next time</small></span><span class="cb"><i class="ph-bold ph-check"></i></span></button>
      <button type="submit" class="btn"></button>
      <button type="button" class="textbtn lgforgot">Forgot password?</button>
      <div class="lgnote"><i class="ph ph-lock-simple"></i><span>Goes straight to ${site}. Your password never shows in this chat.</span></div>
    </form>`).querySelector('.card');
    const $c = s => c.querySelector(s), user = $c('[data-user]'), pw = $c('[data-pw]'), err = $c('.lgerr'), keep = $c('.lgsave'), go = $c('.btn'), tabs = [...c.querySelectorAll('[data-m]')];
    let give = null, busy = false;
    const say = (text, ok) => { err.hidden = !text; err.classList.toggle('ok', !!ok); err.firstElementChild.className = ok ? 'ph ph-envelope-simple' : 'ph ph-warning-circle'; err.lastElementChild.textContent = text || ''; p.scroll(); };
    const paint = () => { const make = mode === 'create'; tabs.forEach(b => { const on = b.dataset.m === mode; b.classList.toggle('sel', on); b.setAttribute('aria-pressed', on); });
      go.textContent = make ? 'Create account' : 'Log in'; pw.placeholder = make ? 'At least 8 characters' : `Your ${provider} password`; $c('.lgforgot').hidden = make; };
    const lock = on => { busy = on; [user, pw, go, keep, $c('[data-eye]'), $c('.lgforgot'), ...tabs].forEach(x => x.disabled = on); };
    tabs.forEach(b => b.onclick = () => { mode = b.dataset.m; say(''); paint(); });
    keep.onclick = () => { const on = keep.classList.toggle('on'); keep.setAttribute('aria-pressed', on); };
    $c('.lgforgot').onclick = () => user.value.trim() ? say(`${provider} is sending a reset link to ${user.value.trim()}. Pick a new password there, then log in here.`, true) : say('Type your email or user ID first.');
    wireEye(c); [user, pw].forEach(x => x.addEventListener('input', () => { if (!err.hidden) say(''); }));
    c.onsubmit = e => { e.preventDefault(); if (busy || !give) return;
      if (!user.value.trim()) { say('Type your email or user ID.'); return user.focus(); }
      if (!pw.value || (mode === 'create' && pw.value.length < 8)) { say(mode === 'create' ? 'Use at least 8 characters.' : 'Type your password.'); return pw.focus(); }
      say(''); pw.type = 'password'; lock(true); go.innerHTML = '<span class="spinner" style="border-color:rgba(255,255,255,.35);border-top-color:#fff"></span>';
      const g = give; give = null; g({ mode, email:user.value.trim(), pw:pw.value, save:keep.classList.contains('on') }); };
    paint();
    return {
      next: () => new Promise(res => { give = res; }),
      fail: text => { lock(false); pw.value = ''; paint(); say(text); },
      done: () => c.closest('.row').remove(),
    };
  }
  /* provider account step. verify(r) runs while the site checks the login (robot check, wrong password): it returns the reason it failed, or nothing */
  async function providerAccount(p, { provider, site, kids = ['Jake'], ask, verify }){
    const have = wallet.accounts.find(a => a.provider === provider);
    const signIn = (r) => p.work(r.mode === 'create' ? `Creating your ${provider} account` : `Signing in to ${provider}`, `on ${site}`);
    if (have && have.pw) {
      await p.say(`You already have a ${provider} account, so I'll sign in with it.`, 900);
      const w = signIn({ mode:'login' }); await sleep(1300);
      w.done(`Signed in to ${provider}`, `${attr(have.email)} · saved login`); return;
    }
    await p.say(have ? `Log in to ${provider} again. You asked me not to save that login.` : ask || `${provider} needs a parent account. Create one here, or log in if you already have one.`, 1000);
    const form = loginCard(p, { provider, site, email:have ? have.email : 'tony@martinfam.com', mode:have ? 'login' : 'create' });
    for (;;) {
      const r = await form.next();
      let w = signIn(r), row = p.chat.lastElementChild; await sleep(1500);
      const bad = verify && await verify(r, () => row.remove(), () => { w = signIn(r); row = p.chat.lastElementChild; });
      if (bad) { row.remove(); form.fail(bad); continue; }
      const made = r.mode === 'create', a = have || { provider, site };
      Object.assign(a, { email:r.email, pw:r.save ? r.pw : null, how:made ? 'Created with Sprout' : 'Your existing login', kids, used:'Just now' });
      if (!have) wallet.accounts.push(a);
      renderHome(); form.done();
      w.done(made ? `Created your ${provider} account` : `Signed in to ${provider}`, `${attr(r.email)} · ${r.save ? 'saved in Accounts and cards' : 'not saved'}`);
      return;
    }
  }
  /* the same two fields as a sheet: Add an account, and Edit saved login */
  function loginSheet({ provider, site, email = '', pw = '', title, text, cta }){
    return new Promise(res => {
      const v = bsheet({ stack:true, onBack:() => res(null), body:`<div class="bh"><span class="icotile"><i class="ph ph-key"></i></span><b>${title || `Log in to ${provider}`}</b></div>
        <p class="bp">${text || `Use the login you have on ${site}. Sprout saves it here, so it can register your kids for you.`}</p>
        <div class="fields" style="margin-top:0">${loginFields(email, pw)}</div>`, foot:`<button type="button" class="btn" data-go>${cta || 'Log in'}</button>` });
      wireEye(v.body);
      v.foot.querySelector('[data-go]').onclick = () => { const u = v.body.querySelector('[data-user]').value.trim(), k = v.body.querySelector('[data-pw]').value;
        if (!u || !k) return toast(u ? 'Type the password' : 'Type the email or user ID'); v.close(); res({ email:u, pw:k }); };
    });
  }

  /* ---------- Assist home (Figma A·1) ---------- */
  const TILES = {
    everyday: [
      { k:'remind', t:'Remind someone', s:'You, Dana, or both', icon:'remind' },
      { k:'event', t:'Plan an event', s:'Playdates, parties, invites', icon:'event' },
      { k:'club', t:'Start a club', s:'Families who share a thing', icon:'club' },
      { k:'week', t:'What’s on this week', s:'To-dos and events, by day', icon:'week' },
    ],
    nights: [
      { k:'ownSitters', t:'Ask my sitters', s:'Sitters your family knows', icon:'person-plus' },
      { k:'classSitters', t:'Class-family sitters', s:'Who other families use', icon:'two-people' },
      { k:'nightOut', t:'Plan a night out', s:'Dinner and a sitter', icon:'calendar-check' },
    ],
    kids: [
      { k:'sports', t:'Sports leagues', s:'Seasons near you, by age', icon:'sports' },
      { k:'afterschool', t:'After-school', s:'Programs from 3 to 6 PM', icon:'afterschool' },
      { k:'camps', t:'Summer camps', s:'Dates, prices, sign-up', icon:'camps' },
      { k:'tutoring', t:'Tutoring', s:'Reading, math, and more', icon:'tutoring' },
    ],
  };
  const clay = n => `${A}clay/${n}.png`;
  const tile = t => `<button class="tile" data-k="${t.k}"><span class="clay"><img src="${clay(t.icon)}" alt=""></span><b>${t.t}</b><small>${t.s}</small></button>`;
  const planRow = p => `<button class="status${p.attn ? ' attn' : ''}" data-plan="${p.id}"><span class="icotile"><img src="${clay(p.icon)}" alt=""></span><div class="stxt"><span>${p.title}</span><small>${p.line}</small></div><span class="when">${p.when}</span></button>`;
  /* ---------- Assist home · Uber-style services grid (Tony, 18 Nov: "custom illustrations for each,
     more like the Uber services layout"). Two directions behind ?home=a / ?home=b, compared at /assist-home/.
     Illustrations: Figma HlWjGHq9JNgKSHXvI8RFeD, cut by tools/cut-illustrations.py into assets/illus/. */
  const HOME = new URLSearchParams(location.search).get('home');
  const ILL = { remind:'remind', event:'event', club:'club', week:'week', sitterC1:'sitter', ownSitters:'sitter', classSitters:'sitter',
    dateE:'date-night', dateD:'date-night', nightOut:'date-night', sports:'sports', afterschool:'afterschool', camps:'camps', tutoring:'tutoring' };
  const SHORT = { remind:'Reminder', event:'Plan event', club:'Start club', week:'This week', sitterC1:'Book a sitter', ownSitters:'My sitters',
    classSitters:'Class sitters', dateE:'Date night', dateD:'Date night', nightOut:'Night out', sports:'Sports', afterschool:'After-school', camps:'Camps', tutoring:'Tutoring' };
  const BADGE = { dateE:'New', dateD:'New' };
  const ill = n => `${A}illus/${n}.webp`;
  const allTiles = () => [...TILES.everyday, ...TILES.nights, ...TILES.kids];
  /* size: s = 4 across (Uber's small row), m = 3 across (Uber's first row), w = 2 across with the subtitle (Uber's Grocery / Food) */
  const uTile = (t, size) => `<button class="ut ut-${size}" data-k="${t.k}" data-echo="${t.t}" aria-label="${t.t}. ${t.s}">
      ${BADGE[t.k] ? `<em class="ubadge">${BADGE[t.k]}</em>` : ''}<img src="${ill(ILL[t.k] || 'event')}" alt="">
      ${size === 'w' ? `<span class="utx"><b>${t.t}</b><small>${t.s}</small></span>` : `<b>${SHORT[t.k] || t.t}</b>`}</button>`;
  const uGrid = (list, size) => `<div class="ugrid ug-${size}">${list.map(t => uTile(t, size)).join('')}</div>`;
  const uHead = t => `<h3 class="uhead">${t}</h3>`;
  function renderUber(){
    const T = TILES, pick = ks => ks.map(k => allTiles().find(t => t.k === k)).filter(Boolean);
    const body = HOME === 'b'
      /* B · popular first: the three that book something sit up top, then the rest by group */
      ? uHead('Popular') + uGrid(pick([T.nights[0] && T.nights[0].k, T.nights[1] && T.nights[1].k, 'sports']), 'm')
        + uHead('Everyday') + uGrid(T.everyday, 's')
        + uHead('Find for your kids') + uGrid(T.kids.filter(t => t.k !== 'sports'), 'm')
      /* A · today's three groups, Uber tile anatomy: small 4-across rows, the nights pair as wide tiles */
      : uHead('Everyday') + uGrid(T.everyday, 's')
        + uHead('Sitters and nights out') + uGrid(T.nights, 'w')
        + uHead('Find for your kids') + uGrid(T.kids, 's');
    homeView.innerHTML = `<div class="home uhome">
      <div class="ugreet"><b>What can I take off your plate?</b><span>I can get these done for you in a few taps.</span></div>
      ${body}
      ${uHead('Saved details')}
      <button class="status" data-wallet><span class="icotile uill"><img src="${ill('wallet')}" alt=""></span><div class="stxt"><span>Accounts and cards</span><small>${wallet.accounts.length} account${wallet.accounts.length === 1 ? '' : 's'} · ${wallet.cards.length} cards</small></div><i class="ph ph-caret-right" style="margin-left:auto;color:var(--subtle)"></i></button>
    </div>`;
    homeView.querySelectorAll('.ut').forEach(b => b.onclick = () => start(b.dataset.k, { echo: b.dataset.echo }));
    homeView.querySelector('[data-wallet]').onclick = openWallet;
  }
  /* ---------- L1 (Tony, 19 Nov): eight tiles in two groups, short labels, the clay illustrations.
     "If I saw those eight things, I'm like, holy shit." Order is Tony's: playdate is the most common, then sitter,
     date night, birthday. Reminder, Plan event, This week and Start club are out for now. Anything still running
     sits above the tiles, so a parent who left Book a sitter waiting on replies can get back into that chat. ---------- */
  const EIGHT = {
    plan: [
      { k:'playdate', t:'Playdate', e:'Plan a playdate', ill:'club' },
      { k:'sitterC1', t:'Babysitter', e:'Book a sitter', ill:'sitter' },   // N2 (Tony, 20 Nov): "babysitter, not book a sitter"
      { k:'carpool', t:'Carpool', e:'Set up a carpool', ill:'carpool' },
      { k:'dateE', t:'Date night', e:'Plan a date night', ill:'date-night' },
      { k:'party', t:'Birthday', e:'Plan a birthday party', ill:'event' },
    ],
    kids: [
      { k:'sports', t:'Sports', e:'Sign Jake up for sports', ill:'sports' },
      { k:'afterschool', t:'After school', e:'Find an after-school program', ill:'afterschool' },
      { k:'camps', t:'Camps', e:'Find a summer camp', ill:'camps' },
      { k:'tutoring', t:'Tutoring', e:'Find a tutor', ill:'tutoring' },
    ],
  };
  const KIND_ILL = { playdate:'club', sitterC1:'sitter', ownSitters:'sitter', classSitters:'sitter', shareSitter:'sitter',
    dateE:'date-night', dateD:'date-night', nightOut:'date-night', party:'event', event:'event', sports:'sports', camps:'camps',
    carpool:'carpool' };
  const eTile = (t, big) => `<button class="ut ${big ? 'ut-p' : 'ut-s'}" data-k="${t.k}" data-echo="${t.e}" aria-label="${t.t}"><img src="${ill(t.ill)}" alt=""><b>${t.t}</b></button>`;
  /* N3 (Tony, 20 Nov): "If it's been a while, is it still gonna say just started?" The line under the title is the
     plan's latest status plus how long ago it moved; a plan with a deadline (camps, sports) says when it closes. */
  const ago = t => { const m = Math.round((Date.now() - t) / 60000); return m < 1 ? 'just now' : m < 60 ? `${m} min ago` : m < 1440 ? `${Math.round(m / 60)}h ago` : m < 2880 ? 'yesterday' : `${Math.round(m / 1440)} days ago`; };
  const goLine = p => p.line === 'Just started' ? (Date.now() - p.started < 60000 ? 'Just started' : `Started ${ago(p.started)}`) : `${p.line} · ${ago(p.touched || p.started)}`;
  const goPill = p => p.attn ? 'Needs you' : p.closes ? `Closes ${p.closes}` : 'In progress';
  const goRow = p => `<button class="status grow${p.attn ? ' attn' : ''}${p.closes && !p.attn ? ' soon' : ''}" data-plan="${p.id}"><span class="icotile uill"><img src="${ill(KIND_ILL[p.kind] || 'event')}" alt=""></span>
    <div class="stxt"><span>${p.title}</span><small>${goLine(p)}</small></div><em class="gpill">${goPill(p)}</em></button>`;
  /* N14 (Tony, 20 Nov, Uber Services as the reference): Plan something is three tiles, then two wide ones.
     "You could do playdate, babysitter, carpool. Then Date Night, Birthday." Replaces the 2 × 2 / all-small versions
     and the separate Carpool row (N13). Register my kids stays four small tiles. */
  const wTile = t => `<button class="ut ut-p uw" data-k="${t.k}" data-echo="${t.e}" aria-label="${t.t}"><img src="${ill(t.ill)}" alt=""><b>${t.t}</b></button>`;
  /* 28 Dec: the people Sprout booked for you live beside your saved accounts. Data and pages: sitter-v3.js, "people". */
  const peopleRows = () => { const sv = window.Sprout && window.Sprout.sv; if (!sv || !sv.people) return '';
    return sv.people.summary().map(r => `<button class="status" data-people="${r.k}"><span class="icotile uill"><img src="${ill(r.ill)}" alt=""></span><div class="stxt"><span>${r.t}</span><small>${r.s}</small></div><i class="ph ph-caret-right" style="margin-left:auto;color:var(--subtle)"></i></button>`).join(''); };
  function renderEight(){
    const going = activePlans().sort((a, b) => (b.attn - a.attn) || (b.started - a.started));
    homeView.innerHTML = `<div class="home uhome">
      <div class="ugreet"><b>What can I take off your plate?</b><span>I can get these done for you in a few taps.</span></div>
      ${going.length ? uHead('Pick up where you left off') + `<div class="going">${going.map(p => `<div class="swipe gsw" data-sw="${p.id}"><div class="gsw-act gsw-l"><button type="button" class="gsw-ico gsw-done" data-act="done" aria-label="Mark as done"><i class="ph-bold ph-check"></i></button></div><div class="gsw-act gsw-r"><button type="button" class="gsw-ico gsw-del" data-act="delete" aria-label="Delete this chat"><i class="ph-bold ph-x"></i></button></div>${goRow(p)}</div>`).join('')}</div>` : ''}
      ${uHead('Plan something')}<div class="ugrid ug-m">${EIGHT.plan.slice(0, 3).map(t => `<button class="ut ut-m" data-k="${t.k}" data-echo="${t.e}" aria-label="${t.t}"><img src="${ill(t.ill)}" alt=""><b>${t.t}</b></button>`).join('')}</div>
      <div class="ugrid ug-p" style="margin-top:8px">${EIGHT.plan.slice(3).map(wTile).join('')}</div>
      ${uHead('Register my kids')}<div class="ugrid ug-s">${EIGHT.kids.map(t => eTile(t)).join('')}</div>
      ${uHead('Saved details')}
      ${peopleRows()}
      <button class="status" data-wallet><span class="icotile uill"><img src="${ill('wallet')}" alt=""></span><div class="stxt"><span>Accounts and cards</span><small>${wallet.accounts.length} account${wallet.accounts.length === 1 ? '' : 's'} · ${wallet.cards.length} cards</small></div><i class="ph ph-caret-right" style="margin-left:auto;color:var(--subtle)"></i></button>
    </div>`;
    homeView.querySelectorAll('.ut').forEach(b => b.onclick = () => start(b.dataset.k, { echo: b.dataset.echo }));
    homeView.querySelectorAll('[data-plan]').forEach(b => b.onclick = () => { if (b.dataset.swiped) { delete b.dataset.swiped; return; } showPlan(plans.find(p => p.id === +b.dataset.plan)); });
    homeView.querySelectorAll('.swipe').forEach(swipeRow);
    homeView.querySelectorAll('[data-people]').forEach(b => b.onclick = () => window.Sprout.sv.people[b.dataset.people]());
    homeView.querySelector('[data-wallet]').onclick = openWallet;
  }
  /* A2 (Tony, 30 Nov: "I should be able to slide this and end it") + Ahmad, 1 Dec: a swipe never acts by itself.
     Swipe left shows a red ✕ circle: tap it to delete the chat. Swipe right shows a green ✓ circle: tap it to mark
     the plan done (into History). Unlike clearing a notification, nothing is deleted until the parent taps the icon,
     so a swipe made by accident does nothing. Tap the row, or swipe back, to close it. */
  const SW = 76;
  function swipeRow(w){
    const row = w.querySelector('.grow'), p = plans.find(x => x.id === +w.dataset.sw);
    let x0 = null, dx = 0, pos = 0, moved = false;
    const set = (v, anim) => { row.style.transition = anim ? 'transform .28s cubic-bezier(.2,.9,.3,1)' : 'none'; row.style.transform = `translateX(${v}px)`;
      w.classList.toggle('sw-on-r', v < -1); w.classList.toggle('sw-on-l', v > 1); w.style.setProperty('--p', Math.min(1, Math.abs(v) / SW).toFixed(3)); };
    row.addEventListener('pointerdown', e => { x0 = e.clientX; dx = 0; moved = false; });
    row.addEventListener('pointermove', e => {
      if (x0 === null) return; dx = e.clientX - x0;
      if (!moved && Math.abs(dx) > 6) { moved = true; row.setPointerCapture(e.pointerId); }
      if (moved) set(Math.max(-SW - 20, Math.min(SW + 20, pos + dx)));
    });
    const up = () => {
      if (x0 === null) return; x0 = null;
      if (moved) { row.dataset.swiped = 1; const v = pos + dx; pos = v < -SW / 2 ? -SW : v > SW / 2 ? SW : 0; set(pos, true); }
      else if (pos) { row.dataset.swiped = 1; pos = 0; set(0, true); }
    };
    row.addEventListener('pointerup', up); row.addEventListener('pointercancel', up);
    w.querySelector('[data-act=done]').onclick = () => { p.close('done'); toast('Marked as done · it’s in History'); };
    w.querySelector('[data-act=delete]').onclick = () => deletePlan(p, w);
  }
  /* delete: the chat is gone (not in History). Anyone Sprout already asked is told it's off, so nobody holds the date. */
  function deletePlan(p, w){
    p.discarded = true;
    const tell = [...new Set(p.tell || [])];
    const names = tell.length > 1 ? tell.slice(0, -1).join(', ') + ' and ' + tell[tell.length - 1] : tell[0] || '';
    w.style.height = w.offsetHeight + 'px'; w.classList.add('gsw-out');
    requestAnimationFrame(() => { w.style.height = '0px'; });
    setTimeout(() => {
      const i = plans.indexOf(p); if (i >= 0) plans.splice(i, 1);
      if (current === p) current = null;
      renderHome();
    }, 300);
    toast(tell.length ? `Chat deleted · I let ${names} know it’s off` : 'Chat deleted');
  }
  /* Syed + Mohit, 2 Dec (Slack): "suppose we have started a session and you don't want to continue, there is no
     option to discard it" from inside the chat. The ⋯ in the chat header, shown only while a plan is running, opens
     the same two choices as the swipe on the Assist home: Mark as done (into History) or Discard this plan (gone, and
     anyone Sprout already asked is told it's off). Discard asks once more, naming who will be told. */
  const planNames = p => { const t = [...new Set(p.tell || [])]; return t.length > 1 ? t.slice(0, -1).join(', ') + ' and ' + t[t.length - 1] : t[0] || ''; };
  function syncPlanMenu(){ const b = $('#planMenu'); if (b) b.hidden = !(current && isPlan(current) && !current.done && !current.discarded); }
  function planMenu(){
    const p = current; if (!p || !isPlan(p)) return;
    const v = bsheet({ body:`<div class="bh"><span class="icotile"><i class="ph ph-dots-three-circle"></i></span><b>${p.title}</b></div>
      <p class="bsub">${p.line || 'In progress'}</p>
      <div class="pm-list">
        <button type="button" class="pm-row" data-done><span class="pm-ico ok"><i class="ph-bold ph-check"></i></span><span><b>Mark as done</b><small>Ends the chat quietly. It moves to History.</small></span></button>
        <button type="button" class="pm-row" data-discard><span class="pm-ico off"><i class="ph-bold ph-x"></i></span><span><b>Discard this plan</b><small>${planNames(p) ? `Stops it and lets ${planNames(p)} know it’s off.` : 'Stops it. Nobody was asked yet.'}</small></span></button>
      </div>`,
      foot:`<button type="button" class="btn ghost" data-keep>Keep going</button>` });
    v.foot.querySelector('[data-keep]').onclick = () => v.close();
    v.body.querySelector('[data-done]').onclick = () => { v.close(); p.close('done'); showHome(); toast('Marked as done · it’s in History'); };
    v.body.querySelector('[data-discard]').onclick = () => { v.close(); discardPlan(p); };
  }
  function discardPlan(p){
    const names = planNames(p);
    const v = bsheet({ body:`<div class="bh"><span class="icotile"><i class="ph ph-trash"></i></span><b>Discard this plan?</b></div>
      <p class="bsub">${p.title}</p>
      <div class="fact"><i class="ph ph-${names ? 'paper-plane-tilt' : 'chat-circle-slash'}"></i>${names ? `I’ll let ${names} know it’s off` : 'Nobody was asked yet, so nobody gets a message'}</div>
      <p class="bp" style="margin-top:10px">The chat is deleted and won’t show in History.</p>`,
      foot:`<button type="button" class="btn danger" data-yes>Discard plan</button><button type="button" class="btn ghost" data-no>Keep it</button>`, stack:true });
    v.foot.querySelector('[data-no]').onclick = () => v.close();
    v.foot.querySelector('[data-yes]').onclick = () => {
      v.close(); p.discarded = true; p.chat.hidden = true;   /* hideAll() only hides plans still on the list */
      const i = plans.indexOf(p); if (i >= 0) plans.splice(i, 1);
      if (pendingOpen === p) pendingOpen = null;
      showHome();
      toast(names ? `Plan discarded · I let ${names} know it’s off` : 'Plan discarded');
    };
  }
  $('#planMenu').onclick = planMenu;
  function renderHome(){
    paintHistoryBadge();
    if (HOME === 'a' || HOME === 'b') return renderUber();
    if (HOME !== 'old') return renderEight();
    homeView.innerHTML = `<div class="home">
      <div class="greet"><b>What can I take off your plate?</b><span>I can get these done for you in a few taps.</span></div>
      <div class="slabel">Everyday</div><div class="tiles">${TILES.everyday.map(tile).join('')}</div>
      <div class="slabel">Sitters and nights out</div><div class="tiles">${TILES.nights.map(tile).join('')}</div>
      <div class="slabel">Find for your kids</div><div class="tiles">${TILES.kids.map(tile).join('')}</div>
      <div class="slabel">Saved details</div>
      <button class="status" data-wallet><span class="icotile"><i class="ph ph-wallet"></i></span><div class="stxt"><span>Accounts and cards</span><small>${wallet.accounts.length} account${wallet.accounts.length === 1 ? '' : 's'} · ${wallet.cards.length} cards</small></div><i class="ph ph-caret-right" style="margin-left:auto;color:var(--subtle)"></i></button>
    </div>`;
    homeView.querySelectorAll('.tile').forEach(b => b.onclick = () => start(b.dataset.k, { echo: b.querySelector('b').textContent }));
    homeView.querySelectorAll('[data-plan]').forEach(b => b.onclick = () => showPlan(plans.find(p => p.id === +b.dataset.plan)));
    homeView.querySelector('[data-wallet]').onclick = openWallet;
  }

  /* Active plans stay on the Assist home. History shows closed plans. */
  const isPlan = p => p.kind !== 'chat';
  const activePlans = () => plans.filter(p => isPlan(p) && (!p.done || p.attn));   /* a closed plan comes back only when it needs you (pay the sitter) */
  const closedPlans = () => plans.filter(p => isPlan(p) && p.done && !p.attn);
  const OUTCOME = { done:['Done', 'ok'], cancelled:['Cancelled', 'off'], expired:['Didn’t happen', 'off'], closed:['Closed', 'off'] };
  function paintHistoryBadge(){
    const b = $('#historyBtn'); if (!b) return;
    /* A2: plans in progress live on the Assist home, so History no longer counts them */
    const d = b.querySelector('.hb'); if (d) d.hidden = true;
    b.setAttribute('aria-label', 'History');
  }
  const histRow = p => {
    const [tag, tone] = p.running ? ['Running', 'ok'] : OUTCOME[p.outcome || 'closed'];
    const artwork = KIND_ILL[p.kind] || ILL[p.kind];
    const icon = p.sitter ? window.Sprout.sv.people.tapFace('sitter', p.sitter, 32) : p.mate ? window.Sprout.sv.people.tapFace('pool', p.mate, 32) : `<span class="icotile"><img src="${artwork ? ill(artwork) : clay(p.icon)}" alt=""></span>`;
    return `<button class="status hrow" data-plan="${p.id}">${icon}
      <div class="stxt"><span>${p.title}</span><small>${p.line}</small></div><span class="hmeta"><em class="oc ${tone}">${tag}</em><span class="when">${p.when}</span></span></button>`;
  };
  function openHistory(){
    const byClosed = (a, b) => (b.closedAt || b.started) - (a.closedAt || a.started);
    const fin = closedPlans().sort(byClosed);
    const v = overlay({ title:'History', sub:'Plans you’ve finished, cancelled, or that didn’t happen',
      body:fin.length ? `<div class="hsec"><b>Plans</b><span>Finished, cancelled, or didn’t happen</span></div>${fin.map(histRow).join('')}` : '<div class="empty">Plans you finish with Sprout show up here.</div>' });
    v.o.querySelectorAll('[data-plan]').forEach(b => b.onclick = () => { v.close(); showPlan(plans.find(p => p.id === +b.dataset.plan)); });
  }
  /* ---------- H1 (17 Nov): Accounts and cards. Every row opens a detail sheet (Ahmad picked direction A).
     Card numbers can't be edited anywhere (Stripe): a new number = add a card, remove the old one. Ahmad, 30 Dec: the
     user ID and password are saved here and shown in the account's details, the password behind Face ID. ---------- */
  const ME = 'Tony';
  const cardSub = c => [c.nick, c.link ? 'Pay with Link' : '', c.by !== ME ? `Added by ${c.by}` : ''].filter(Boolean).join(' · ') || 'Added by you';
  const brandCls = c => (c.brand || 'Visa').toLowerCase();
  function openWallet(instant){
    const acc = wallet.accounts.length ? wallet.accounts.map((a, i) => `<button class="status wrow" data-acc="${i}"><span class="logo mono">${a.provider[0]}</span><div class="stxt"><span>${a.provider}</span><small>${attr(a.email)} · ${a.kids ? 'for ' + a.kids.join(' and ') : a.how}</small></div><i class="ph ph-caret-right wcar"></i></button>`).join('')
      : `<div class="status"><span class="icotile"><i class="ph ph-key"></i></span><div class="stxt"><span>No accounts yet</span><small>Saved here after Sprout signs a kid up</small></div></div>`;
    const cards = wallet.cards.map(c => `<button class="status wrow" data-card="${c.id}"><span class="cface sm ${brandCls(c)}"><b>${c.last4 || ''}</b></span><div class="stxt"><span>${c.label}</span><small>${c.sub = cardSub(c)}</small></div>${c.def ? '<span class="wdef">Default</span>' : ''}<i class="ph ph-caret-right wcar"></i></button>`).join('');
    const v = overlay({ title:'Accounts and cards', sub:'Saved for sign-ups and payments', id:'walletView', instant,
      body:`<div class="olabel">Provider accounts</div>${acc}<button type="button" class="wadd" data-addacc><i class="ph ph-plus"></i>Add an account<small>Camps, sports leagues, city programs</small></button><div class="olabel">Cards</div>${cards}<p class="hint2">Tap a card or an account to change it. Saved passwords stay hidden until you show them with Face ID.</p>`,
      foot:`<button type="button" class="btn" data-add>Add a card</button>` });
    const again = () => { document.querySelectorAll('#walletView').forEach(x => x.remove()); openWallet(true); };
    v.o.querySelector('[data-add]').onclick = () => addCard(c => { Object.assign(c, { brand:'Visa', last4:c.label.slice(-4), exp:'08 / 29', by:ME, used:'Not used by Sprout yet' }); c.sub = cardSub(c); v.close(); openWallet(); });
    v.o.querySelectorAll('[data-card]').forEach(b => b.onclick = () => cardSheet(wallet.cards.find(c => c.id === b.dataset.card), again));
    v.o.querySelectorAll('[data-acc]').forEach(b => b.onclick = () => accountSheet(wallet.accounts[+b.dataset.acc], again));
    v.o.querySelector('[data-addacc]').onclick = () => addAccount(again);
  }
  const act = (k, icon, t, sub = '', cls = '') => `<button type="button" class="wact ${cls}" data-a="${k}"><i class="ph ${icon}"></i><span><b>${t}</b>${sub ? `<small>${sub}</small>` : ''}</span><i class="ph ph-caret-right wcar"></i></button>`;
  function fieldsSheet(title, fields, save = 'Save', hint = ''){
    return new Promise(res => {
      const v = bsheet({ onBack:() => res(null), body:`<div class="bh"><span class="icotile"><i class="ph ph-pencil-simple"></i></span><b>${title}</b></div>
        <div class="fields" style="margin-top:0">${fields.map(([l, val, ro]) => ro
          ? `<div class="field in ro"><div style="width:100%"><div class="l">${l}</div><div class="v">${val}</div><div class="fs">${ro}</div></div><i class="ph ph-lock-simple"></i></div>`
          : `<label class="field in"><div style="width:100%"><div class="l">${l}</div><input value="${val}" autocomplete="off"></div></label>`).join('')}</div>${hint ? `<p class="hint2">${hint}</p>` : ''}`,
        foot:`<button type="button" class="btn" data-go>${save}</button>` });
      v.foot.querySelector('[data-go]').onclick = () => { const vals = [...v.body.querySelectorAll('input')].map(x => x.value.trim()); v.close(); res(vals); };
    });
  }
  function cardSheet(c, refresh){
    const mine = c.by === ME, others = wallet.cards.filter(x => x !== c);
    const v = bsheet({ body:`
      <div class="cface ${brandCls(c)}"><span class="cbrand">${c.brand}</span>${c.link ? '<span class="clink">Link</span>' : ''}<b>•••• ${c.last4}</b><small>${c.nick || (c.link ? 'Pay with Link' : '')}<em>Exp ${c.exp}</em></small></div>
      <div class="wfacts">
        <div><span>Default for payments</span><b>${c.def ? 'Yes' : 'No'}</b></div>
        <div><span>Added by</span><b>${mine ? 'You' : c.by}</b></div>
        <div><span>Last used</span><b>${c.used || 'Not used yet'}</b></div>
        ${c.uses ? `<div><span>Paying for</span><b>${c.uses}</b></div>` : ''}
      </div>
      <div class="wacts">
        ${c.def ? '' : act('def', 'ph-star', 'Set as default', 'Sprout uses it first for sign-ups and payments')}
        ${act('edit', 'ph-pencil-simple', 'Edit card', c.link ? 'Nickname here · expiry and billing in Link' : mine ? 'Nickname, name on card, expiry, billing address' : `Nickname · card details only ${c.by} can change`)}
        ${mine ? act('rm', 'ph-trash', c.link ? 'Remove from Sprout' : 'Remove card', c.link ? 'It stays in your Link wallet' : '', 'danger') : ''}
      </div>
      ${mine ? '<p class="hint2">New card number? Add it as a new card, then remove this one. Banks’ replacement cards update on their own.</p>' : `<p class="hint2">${c.by} added this card, so only ${c.by} can change its details or remove it. You can still use it, nickname it and make it your default.</p>`}` });
    const go = k => v.body.querySelector(`[data-a="${k}"]`);
    go('def') && (go('def').onclick = () => { wallet.cards.forEach(x => x.def = x === c); v.close(); toast(`${c.label} is your default`); refresh(); });
    go('edit').onclick = async () => { const r = await editCard(c, mine); if (!r) return; v.close(); toast('Card updated'); refresh(); cardSheet(c, refresh); };
    go('rm') && (go('rm').onclick = () => { v.close(); removeCard(c, others, refresh); });
  }
  /* H3: one Edit card sheet for every card. The number is always locked (Stripe can't change it).
     Your own card: nickname + name, expiry, billing. Link card: nickname here, the rest lives in your Link wallet.
     Dana's card: nickname only; the details are Dana's to change. */
  function editCard(c, mine){
    return new Promise(res => {
      const b = c.bill || ['Tony Martin', '', ''];
      const lock = (l, v, why) => `<div class="field in ro"><div style="width:100%"><div class="l">${l}</div><div class="v">${v}</div>${why ? `<div class="fs">${why}</div>` : ''}</div><i class="ph ph-lock-simple"></i></div>`;
      const inp = (l, v, k) => `<label class="field in"><div style="width:100%"><div class="l">${l}</div><input data-k="${k}" value="${v}" autocomplete="off"></div></label>`;
      const full = mine && !c.link;
      const v = bsheet({ onBack:() => res(null), body:`<div class="bh"><span class="icotile"><i class="ph ph-pencil-simple"></i></span><b>Edit card</b></div>
        <div class="fields" style="margin-top:0">
          ${inp('Nickname (only in Sprout)', c.nick || '', 'nick')}
          ${lock('Card number', `${c.brand} •••• ${c.last4}`, 'Can’t be changed. Add a new card instead.')}
          ${full ? inp('Name on card', b[0], 'name') + inp('Expires (MM / YY)', c.exp, 'exp') + inp('Billing address', b[1], 'street') + inp('ZIP code', b[2], 'zip')
            : lock('Expiry and billing address', `Exp ${c.exp}`, c.link ? 'Kept in your Link wallet' : `Only ${c.by} can change these`)}
        </div>
        ${c.link ? '<button type="button" class="wlinkbtn" data-link><i class="ph ph-arrow-square-out"></i>Update expiry or billing in Link</button>' : ''}`,
        foot:`<button type="button" class="btn" data-go>Save changes</button>` });
      v.body.querySelector('[data-link]')?.addEventListener('click', () => toast('Opens link.com, where your Link wallet lives'));
      v.foot.querySelector('[data-go]').onclick = () => {
        const val = k => v.body.querySelector(`[data-k="${k}"]`)?.value.trim();
        c.nick = val('nick') || ''; c.sub = cardSub(c);
        if (full) { c.exp = val('exp') || c.exp; c.bill = [val('name'), val('street'), val('zip')]; }
        v.close(); res(true);
      };
    });
  }
  function removeCard(c, others, refresh){
    const swap = c.uses && others[0];
    const v = bsheet({ body:`<div class="bh"><span class="icotile warn"><i class="ph ph-trash"></i></span><b>${c.link ? 'Remove from Sprout?' : 'Remove this card?'}</b></div>
        <p class="bp">${c.label}${c.link ? ' stays in your Link wallet. Sprout just stops using it.' : ' is removed from Sprout for you and Dana. You can add it again anytime.'}</p>
        ${c.uses ? `<div class="wwarn"><i class="ph ph-warning-circle"></i><span>It’s paying for <b>${c.uses}</b>.${swap ? ` I’ll move that to ${swap.label}.` : ' Add another card first.'}</span></div>` : ''}
        ${c.def && others[0] ? `<p class="bp" style="margin-top:8px">${others[0].label} becomes your default.</p>` : ''}`,
      stack:true, foot:`<button type="button" class="btn danger" data-go ${c.uses && !swap ? 'disabled' : ''}>${swap ? `Move it and remove` : 'Remove'}</button><button type="button" class="textbtn" data-no>Keep it</button>` });
    v.foot.querySelector('[data-no]').onclick = () => v.close();
    v.foot.querySelector('[data-go]').onclick = () => {
      if (swap) { swap.uses = c.uses; }
      wallet.cards.splice(wallet.cards.indexOf(c), 1);
      if (c.def && wallet.cards[0]) wallet.cards.forEach((x, i) => x.def = i === 0);
      v.close(); toast(swap ? `Removed. ${c.uses.split(',')[0]} now uses ${swap.label}` : 'Card removed'); renderHome(); refresh();
    };
  }
  /* ---------- H5: add a provider account (direction C: search + In your email + platforms + any website) ---------- */
  const PLATFORMS = [
    { n:'LeagueApps', site:'leagueapps.com', s:'Youth sports leagues and clubs' },
    { n:'Sawyer', site:'hisawyer.com', s:'Camps, classes and after-school' },
    { n:'TeamSnap', site:'teamsnap.com', s:'Team schedules and registration' },
    { n:'CampMinder', site:'campminder.com', s:'Summer and day camps' },
    { n:'i9 Sports', site:'i9sports.com', s:'Rec sports leagues' },
  ];
  /* registration emails Gmail already found (Gmail is connected in onboarding) */
  const FOUND = [
    { n:'LeagueApps', site:'leagueapps.com', mail:'“Registration confirmed: Fall soccer U8” · Sep 2', kids:['Jake'] },
    { n:'Sawyer', site:'hisawyer.com', mail:'“Your receipt: Clay studio camp” · Jun 12', kids:['Maya'] },
  ];
  const dismissed = new Set();
  const KID_LIST = [{ n:'Maya', age:7, img:A + 'maya.webp' }, { n:'Jake', age:5, img:A + 'jake.webp' }];
  const has = n => wallet.accounts.some(a => a.provider.toLowerCase() === n.toLowerCase());
  function addAccount(refresh){
    const v = overlay({ title:'Add an account', sub:'A site where you sign your kids up', id:'addAccView',
      body:`<label class="wsearch"><i class="ph ph-magnifying-glass"></i><input data-q placeholder="Search or paste a website" autocomplete="off"></label><div data-list></div>
        <p class="hint2">Sprout signs in with the login you save here, so it can register your kids for you.</p>` });
    const list = v.o.querySelector('[data-list]'), q = v.o.querySelector('[data-q]');
    const row = (p, k, extra = '') => `<button type="button" class="status wrow" data-pick="${k}"><span class="logo mono">${p.n[0]}</span><div class="stxt"><span>${p.n}</span><small>${extra || p.s || p.site}</small></div><i class="ph ph-caret-right wcar"></i></button>`;
    const paint = () => {
      const t = q.value.trim().toLowerCase(), m = p => !t || p.n.toLowerCase().includes(t) || p.site.includes(t) || (p.s || p.mail || '').toLowerCase().includes(t);
      const found = FOUND.filter(f => !has(f.n) && !dismissed.has(f.n) && m(f));
      const plats = PLATFORMS.filter(p => !has(p.n) && !found.some(f => f.n === p.n) && m(p));
      const looksLikeSite = /\.[a-z]{2,}/.test(t);
      list.innerHTML = (found.length ? `<div class="olabel gm"><img src="${A}gmail.svg" alt="">In your email</div>${found.map(f => `<div class="wfound">${row(f, 'f:' + f.n, f.mail)}<button type="button" class="wdis" data-dis="${f.n}" aria-label="Not mine"><i class="ph ph-x"></i></button></div>`).join('')}` : '')
        + (plats.length ? `<div class="olabel">Sites parents use</div>${plats.map(p => row(p, 'p:' + p.n)).join('')}` : '')
        + `<div class="olabel">Somewhere else</div><button type="button" class="status wrow" data-pick="other"><span class="icotile"><i class="ph ph-globe-simple"></i></span><div class="stxt"><span>${looksLikeSite ? `Use ${t}` : 'Another website'}</span><small>${looksLikeSite ? 'Sign in on this site' : 'Your school district, a local camp, a club'}</small></div><i class="ph ph-caret-right wcar"></i></button>`;
      list.querySelectorAll('[data-dis]').forEach(b => b.onclick = () => { dismissed.add(b.dataset.dis); toast('Hidden. Sprout won’t suggest it again.'); paint(); });
      list.querySelectorAll('[data-pick]').forEach(b => b.onclick = async () => {
        const k = b.dataset.pick;
        let p = k.startsWith('f:') ? FOUND.find(f => f.n === k.slice(2)) : k.startsWith('p:') ? PLATFORMS.find(x => x.n === k.slice(2)) : null;
        if (!p) p = await otherSite(looksLikeSite ? t : '');
        if (!p) return;
        const ok = await linkAccount(p);
        if (ok) { v.close(); refresh(); toast(`${p.n} added`); }
      });
    };
    q.oninput = paint; paint();
  }
  function otherSite(prefill){
    return new Promise(res => {
      const v = bsheet({ onBack:() => res(null), body:`<div class="bh"><span class="icotile"><i class="ph ph-globe-simple"></i></span><b>Another website</b></div>
        <div class="fields" style="margin-top:0"><label class="field in"><div style="width:100%"><div class="l">Website</div><input data-site value="${prefill || 'austinnaturecamp.org'}" autocomplete="off" inputmode="url"></div></label>
        <label class="field in"><div style="width:100%"><div class="l">What to call it</div><input data-name value="" placeholder="Austin Nature Camp" autocomplete="off"></div></label></div>`,
        foot:`<button type="button" class="btn" data-go>Continue</button>` });
      v.foot.querySelector('[data-go]').onclick = () => { const site = v.body.querySelector('[data-site]').value.trim().replace(/^https?:\/\//, '').replace(/\/.*$/, '');
        if (!site) return toast('Add the website first');
        const n = v.body.querySelector('[data-name]').value.trim() || site.split('.')[0].replace(/^\w/, c => c.toUpperCase());
        v.close(); res({ n, site, s:site }); };
    });
  }
  /* log in -> Sprout checks the login on their site -> which kids -> saved.
     CampMinder shows the failure path once: the site asks for a code. */
  async function linkAccount(p){
    let login = null;
    for (let attempt = 0; ; attempt++) {
      login = await loginSheet({ provider:p.n, site:p.site, email:login ? login.email : 'tony@martinfam.com', pw:login ? login.pw : '' }); if (!login) return false;
      const fail = p.n === 'CampMinder' && attempt === 0;
      const r = await checkSheet(p, fail);
      if (r === 'ok') break;
      if (r === 'site') { toast(`Opens ${p.site}. Sign in there, then come back and try again.`); continue; }
      if (r !== 'retry') return false;
    }
    const kids = await kidsFor(p); if (!kids) return false;
    wallet.accounts.push({ provider:p.n, site:p.site, email:login.email, pw:login.pw, how:'Your existing login', kids, used:'Not used by Sprout yet' });
    renderHome(); return true;
  }
  function checkSheet(p, fail){
    return new Promise(res => {
      const v = bsheet({ onBack:() => res(null), body:`<div class="wcheck"><span class="spinner"></span><b>Checking your login on ${p.site}</b><small>This takes a few seconds</small></div>` });
      setTimeout(() => {
        if (!fail) { v.body.innerHTML = `<div class="wcheck ok"><span class="icotile"><i class="ph-bold ph-check"></i></span><b>Signed in to ${p.n}</b><small>Sprout can register your kids there now</small></div>`;
          setTimeout(() => { v.close(); res('ok'); }, 900); return; }
        v.body.innerHTML = `<div class="bh"><span class="icotile warn"><i class="ph ph-warning-circle"></i></span><b>${p.n} asked for a code</b></div>
          <p class="bp">${p.site} sent a sign-in code to your email. Sprout can’t read codes for you. Sign in once on their site, then try again here. Nothing was saved yet.</p>`;
        v.o.appendChild(el(`<div class="bfoot stack"><button type="button" class="btn" data-r>Try again</button><button type="button" class="textbtn" data-s>Sign in on ${p.site}</button></div>`));
        v.o.querySelector('[data-r]').onclick = () => { v.close(); res('retry'); };
        v.o.querySelector('[data-s]').onclick = () => { v.close(); res('site'); };
      }, 1300);
    });
  }
  function kidsFor(p){
    return new Promise(res => {
      const pre = p.kids || KID_LIST.map(k => k.n);
      const v = bsheet({ onBack:() => res(null), body:`<div class="bh"><span class="icotile"><i class="ph ph-users"></i></span><b>Who is ${p.n} for?</b></div>
        <p class="bp">Sprout uses this account when it signs ${p.kids ? p.kids.join(' and ') : 'them'} up${p.kids ? ' (from your email)' : ''}.</p>
        <div class="ua-rows">${KID_LIST.map(k => `<button type="button" class="ua-row${pre.includes(k.n) ? ' on' : ''}" data-n="${k.n}"><span class="uaph" style="background-image:url(${k.img})"></span><span class="tx"><b>${k.n}</b><small>${k.age}</small></span><span class="ck"><i class="ph-bold ph-check"></i></span></button>`).join('')}</div>`,
        foot:`<button type="button" class="btn" data-go>Save account</button>` });
      const btn = v.foot.querySelector('[data-go]'), rows = [...v.body.querySelectorAll('.ua-row')];
      const sel = () => rows.filter(r => r.classList.contains('on')).map(r => r.dataset.n);
      rows.forEach(r => r.onclick = () => { r.classList.toggle('on'); btn.disabled = !sel().length; });
      btn.onclick = () => { const n = sel(); if (!n.length) return; v.close(); res(n); };
    });
  }
  function accountSheet(a, refresh){
    const v = bsheet({ body:`
      <div class="ahead"><span class="logo mono">${a.provider[0]}</span><div><b>${a.provider}</b><small>${a.site}</small></div></div>
      <div class="wfacts">
        <div><span>Email or user ID</span><b>${attr(a.email)}</b></div>
        <div><span>Password</span>${a.pw ? '<b class="lgsaved"><em data-pwv>••••••••••</em><button type="button" class="link" data-show>Show</button></b>' : '<b>Not saved</b>'}</div>
        <div><span>Used for</span><b>${a.kids ? a.kids.join(' and ') : 'Sign-ups'}</b></div>
        <div><span>Last used</span><b>${a.used || 'Just now'}</b></div>
      </div>
      <div class="wacts">
        ${act('login', 'ph-pencil-simple', a.pw ? 'Edit saved login' : 'Save a login', 'Email or user ID, and password')}
        ${act('pw', 'ph-password', `Change password on ${a.site}`, 'Then save the new one here')}
        ${act('rm', 'ph-sign-out', 'Remove from Sprout', 'Your account at ' + a.provider + ' stays', 'danger')}
      </div>
      <p class="hint2">Sprout uses this login on ${a.site} to register your kids. The password never shows in a chat.</p>` });
    v.body.querySelector('[data-a=pw]').onclick = () => toast(`Opens ${a.site} to change it. Then save the new one here.`);
    const show = v.body.querySelector('[data-show]'), val = v.body.querySelector('[data-pwv]');
    if (show) show.onclick = async () => { if (show.textContent === 'Hide') { val.textContent = '••••••••••'; show.textContent = 'Show'; return; }
      show.disabled = true; await faceId(); show.disabled = false; val.textContent = a.pw; show.textContent = 'Hide'; };
    v.body.querySelector('[data-a=login]').onclick = async () => { v.close(); if (a.pw) await faceId();
      const login = await loginSheet({ provider:a.provider, site:a.site, email:a.email, pw:a.pw || '', title:a.pw ? 'Edit saved login' : 'Save a login', text:`This changes what Sprout saved. It doesn’t change your account on ${a.site}.`, cta:'Save' });
      if (login) { Object.assign(a, login); toast('Login saved'); refresh(); } accountSheet(a, refresh); };
    v.body.querySelector('[data-a=rm]').onclick = () => { v.close();
      const c = bsheet({ stack:true, body:`<div class="bh"><span class="icotile warn"><i class="ph ph-sign-out"></i></span><b>Remove ${a.provider}?</b></div>
          <p class="bp">Sprout deletes the saved login and password. Your account at ${a.provider} stays as it is. Next time, Sprout asks you to log in again.</p>`,
        foot:`<button type="button" class="btn danger" data-go>Remove from Sprout</button><button type="button" class="textbtn" data-no>Keep it</button>` });
      c.foot.querySelector('[data-no]').onclick = () => c.close();
      c.foot.querySelector('[data-go]').onclick = () => { wallet.accounts.splice(wallet.accounts.indexOf(a), 1); c.close(); toast(`${a.provider} removed from Sprout`); renderHome(); refresh(); };
    };
  }

  /* ---------- sheet + views ---------- */
  function hideAll(){ homeView.hidden = true; plans.forEach(p => p.chat.hidden = true); }
  /* N12 (Tony, 20 Nov): "remove the ask Sprout anything bar on this. I don't want people to type from this page." */
  function showHome(){ hideAll(); current = null; homeView.hidden = false; $('#composer').hidden = true; homeView.scrollTop = 0; hsub.textContent = 'Here for you and Dana'; renderHome(); syncOrb(); applyComposer(); syncPlanMenu(); }
  function showPlan(p){ if (!p) return showHome(); hideAll(); current = p; p.chat.hidden = false; $('#composer').hidden = false; hsub.textContent = p.sub; p.attnSeen = true; if (p.attn) { p.attn = false; renderHome(); } syncOrb(); applyComposer(); syncPlanMenu(); p.scroll(); }
  function openSheet(){ sheet.classList.add('on'); scrim.classList.add('on'); }
  function closeSheet(){
    const create = new URLSearchParams(location.search);
    if (location.pathname === '/create-event/' && create.get('from') === 'events'){
      const back = create.get('return');
      return location.replace(back && back.startsWith('/events/') ? back : '/events/');
    }
    sheet.classList.remove('on'); scrim.classList.remove('on');
    if (S.sscDone && !S.briefShowsDone) { S.briefShowsDone = true; renderPromo(); renderDay(); $('#brief').scrollTo({ top:0, behavior:'smooth' }); }
  }
  $('#close').onclick = closeSheet; scrim.onclick = closeSheet;
  $('#historyBtn').onclick = openHistory;
  /* Daily Brief invite card: the OS share sheet where the browser has one, else copy the personal link */
  const inviteLink = 'https://joinsprout.co/i/tony';
  const inviteBtn = $('[data-invite]'), inviteLater = $('[data-invite-later]');
  async function shareInvite(){
    const msg = { title:'You’re Invited to Sprout', text:'Join me on Sprout, our school’s parent community.', url:inviteLink };
    if (navigator.share) { try { await navigator.share(msg); } catch (e) {} return; }
    try { await navigator.clipboard.writeText(inviteLink); toast('Invite link copied'); } catch (e) { toast('joinsprout.co/i/tony'); }
  }
  if (inviteBtn) inviteBtn.onclick = shareInvite;
  if (inviteLater) inviteLater.onclick = () => { $('#brief-invite').hidden = true; toast('Hidden for today'); };
  $('#assistBtn').onclick = () => { if (pendingOpen) { showPlan(pendingOpen); pendingOpen = null; } else showHome(); openSheet(); };
  /* Use the same demo clock as Events. A review date lets us see the day of class. */
  function installAttendance(){
    const params = new URLSearchParams(location.search);
    const guest = params.get('guest'), host = params.get('host');
    const family = ['new','going','change'].includes(params.get('family')) ? params.get('family') : '';
    const recipient = /^(priya|aisha|elena|mara|nina|jess|dev)$/.test(params.get('as')) ? params.get('as') : '';
    const scope = family || recipient ? ':direct:' + (family || 'live') + ':' + (recipient || 'tony')
      : guest ? ':guest:' + guest : host === 'class-demo' ? ':host:' + host : '';
    const storageKey = 'sprout.events.attendance.v1' + scope;
    const list = $('.brief-upcoming .brief-events-list'), today = $('#brief-today');
    if (!list || !today || location.pathname !== '/') return;
    const more = list.querySelector('[data-events-more]');
    const school = [...list.querySelectorAll('.brief-event-row')];
    const limit = school.filter(row => !row.hidden).length;
    const monday = '2026-07-27';
    const dateParam = new URLSearchParams(location.search).get('day');
    const date = /^\d{4}-\d\d-\d\d$/.test(dateParam) ? dateParam : monday;
    const format = (iso, options) => new Date(iso + 'T12:00:00').toLocaleDateString('en-US', options);
    const weekDay = iso => format(iso, { weekday:'long' });
    const fullDate = iso => format(iso, { month:'long', day:'numeric' });
    const heading = today.querySelector('.hp-head small');
    const baseCount = date === monday ? parseInt(heading.textContent, 10) : 0;
    if (date !== monday){
      $('#brief .dbhead .mid span').textContent = weekDay(date) + ', ' + fullDate(date);
      today.querySelector('.brief-today-art').hidden = true;
    }
    const classKey = 'sprout.events.class.v1:';
    const eventsUrl = '/events/' + (family || recipient ? location.search : guest ? '?guest=' + encodeURIComponent(guest) : host ? '?host=' + encodeURIComponent(host) : '');
    const eventsTab = $('a.tab[href="/events/"]');
    if (eventsTab) eventsTab.href = eventsUrl;
    const openEvent = item => { location.href = eventsUrl + '#event=' + encodeURIComponent(item.id) + '@' + item.iso; };
    const inbox = $('#brief-invitations'), art = inbox.querySelector('.brief-invitations-art');
    const directPrefix = 'sprout.events.direct.v1:' + (family || 'live') + ':';
    if (recipient){
      document.documentElement.classList.add('family-brief');
      if (window.self !== window.top) document.documentElement.classList.add('framed');
      const avatar = $('#brief .dbhead .me');
      if (['aisha','priya','elena'].includes(recipient)) avatar.style.backgroundImage = `url("/events/assets/${recipient}-face.webp")`;
      else { avatar.style.backgroundImage = 'none'; avatar.textContent = recipient[0].toUpperCase(); }
      art.hidden = true;
    }
    function invitationCard(item){
      const card = el(`<article class="brief-invite-card" data-direct-card>
        <a class="dnrow"><span class="thumb"></span><div>
          <b></b><div class="btitle"></div><div class="dn3sub"></div></div></a>
        <div class="msgpv"><p></p></div>
        <div class="dn3cta"><button class="dn3link" data-direct="no"></button><button class="btn dn3go" data-direct="yes"></button></div></article>`);
      const link = card.querySelector('a');
      link.href = eventsUrl + '#event=' + encodeURIComponent(item.id) + '@' + item.iso;
      link.querySelector('b').textContent = item.prior ? 'You’re already going. Join Tony’s plan?' : 'Tony invited you to go together';
      link.querySelector('.btitle').textContent = item.title;
      link.querySelector('.dn3sub').textContent = format(item.iso,{ weekday:'short',month:'short',day:'numeric' }) + ' · ' + item.start + ' · ' + item.place;
      if (/^[\w/-]+\.(webp|jpg|png)$/.test(item.photo)) link.querySelector('.thumb').style.backgroundImage = 'url(/events/assets/' + item.photo + ')';
      if (item.note) card.querySelector('p').textContent = '“' + item.note + '”';
      else card.querySelector('.msgpv').remove();
      card.querySelector('[data-direct=no]').textContent = item.prior ? 'No thanks' : 'Can’t make it';
      card.querySelector('[data-direct=yes]').textContent = item.prior ? 'Join plan' : 'I’m in';
      card.querySelector('.msgpv')?.addEventListener('click', () => link.click());
      card.querySelectorAll('[data-direct]').forEach(button => button.onclick = () => {
        const reply = button.dataset.direct;
        try {
          const latest = JSON.parse(localStorage.getItem(item.storage));
          if (!latest || latest.reply !== 'pending') return sync();
          localStorage.setItem(item.storage, JSON.stringify({ ...latest, reply }));
        } catch { toast('Couldn’t save your reply. Try again.'); return; }
        sync();
        if (reply === 'yes' || item.prior){
          const section = item.iso === date ? today : $('.brief-upcoming');
          if (section.getBoundingClientRect().bottom < 0 || section.getBoundingClientRect().top > 420) section.scrollIntoView({ block:'start' });
          else $('#brief').scrollTop = 0;
          toast(reply === 'yes' ? 'You’re going with Tony' : 'You’re still going on your own');
        } else {
          location.href = eventsUrl + '#event=' + item.id + '@' + item.iso;
        }
      });
      return card;
    }
    function familyInvitations(items){
      const pending = [];
      for (const storage of Object.keys(localStorage).filter(k => k.startsWith(directPrefix) && k.endsWith(':' + recipient))){
        const item = JSON.parse(localStorage.getItem(storage));
        if (!item || item.to !== recipient || item.iso < date) continue;
        if (item.reply === 'pending') pending.push({ ...item, storage });
        if (item.prior || item.reply === 'yes') items.set(item.id + '@' + item.iso, { ...items.get(item.id + '@' + item.iso), ...item, together:item.reply === 'yes' });
      }
      inbox.querySelectorAll('[data-direct-card]').forEach(node => node.remove());
      inbox.hidden = !pending.length;
      inbox.querySelector('small').textContent = pending.length + (pending.length === 1 ? ' Event' : ' Events');
      pending.sort((a,b) => a.iso.localeCompare(b.iso) || a.minutes - b.minutes);
      for (const item of pending) art.before(invitationCard(item));
    }
    function upcomingRow(item){
      const row = school[0].cloneNode(true);
      const tile = row.querySelector('time');
      tile.dateTime = item.iso;
      tile.setAttribute('aria-label', fullDate(item.iso));
      row.querySelector('.brief-date-month').textContent = format(item.iso, { month:'short' });
      row.querySelector('.brief-date-number').textContent = Number(item.iso.slice(-2));
      const schedule = row.querySelector('.brief-event-schedule');
      schedule.firstElementChild.textContent = (item.weekly ? item.every === 2 ? 'Every other ' : 'Every ' : '') + weekDay(item.iso);
      const hours = schedule.querySelector('.brief-event-hours') || el('<span class="brief-event-hours"></span>');
      hours.textContent = item.time + (item.together ? ' · With Tony' : '');
      schedule.append(hours);
      row.querySelector('.brief-event-title').textContent = item.title + ' · ' + item.place;
      row.tabIndex = 0;
      row.setAttribute('role', 'link');
      row.onclick = () => openEvent(item);
      row.onkeydown = e => { if (e.key === 'Enter') openEvent(item); };
      return row;
    }
    function todayRow(item){
      const row = el(`<button class="hp-row"><span class="hp-when"></span><span class="hp-body"><b></b>
        <span class="hp-chips"><span class="hp-chip"></span></span><span class="hp-note"></span></span><i class="ph ph-caret-right"></i></button>`);
      row.querySelector('.hp-when').textContent = item.start;
      row.querySelector('b').textContent = item.title;
      row.querySelector('.hp-chip').textContent = item.together ? 'Going with Tony' : item.hosting ? 'You’re hosting' : item.weekly ? (item.every === 2 ? 'Every other ' : 'Every ') + weekDay(item.iso) : 'Going';
      row.querySelector('.hp-note').textContent = item.place;
      row.onclick = () => openEvent(item);
      return row;
    }
    // Only the next class per weekly plan goes in Upcoming. Work in date-only
    // UTC days so changing the browser's time zone never shifts an occurrence.
    function briefDates(){
      const data = JSON.parse(localStorage.getItem(storageKey));
      const items = new Map();
      if (!recipient && !family) for (const k of Object.keys(localStorage).filter(key => key.startsWith(classKey))){
        const event = JSON.parse(localStorage.getItem(k));
        if (!event || event.cancelled || event.iso < date) continue;
        if (guest ? event.id !== guest || event.reply !== 'yes' : event.id === 'class-demo' && host !== event.id) continue;
        const time = m => new Date(2026, 6, 27, 0, m).toLocaleTimeString('en-US', { hour:'numeric', minute:'2-digit' });
        items.set(event.id, { ...event, start:time(event.from), minutes:event.from,
          time:time(event.from) + ' to ' + time(event.to), hosting:!guest });
      }
      if (!data?.activities){
        if (recipient) familyInvitations(items);
        return [...items.values()].sort((a,b) => a.iso.localeCompare(b.iso) || a.minutes - b.minutes);
      }
      for (const entry of Object.keys(data.once)){
        const [id, iso] = entry.split('@');
        if (iso >= date) items.set(entry, { ...data.activities.find(e => e.id === id), iso });
      }
      for (const [key, rule] of Object.entries(data.weekly)){
        // Plans repeat every 1 or 2 weeks (Events sheet, 14 Dec) and may have a last date.
        const activity = data.activities.find(e => e.id === key.split(':')[0]);
        const every = rule.every || 1, step = 7 * every * 86400000;
        const start = Date.parse(rule.start);
        let next = start + Math.max(0, Math.ceil((Date.parse(date) - start) / step)) * step;
        while (Number.isFinite(next)){
          const iso = new Date(next).toISOString().slice(0, 10);
          next += step;
          if (rule.until && iso > rule.until) break;
          if (rule.skip.includes(iso)) continue;
          items.set(activity.id + '@' + iso, { ...activity, iso, weekly:true, every });
          if (iso > date) break;
        }
      }
      if (recipient) familyInvitations(items);
      return [...items.values()].sort((a, b) => a.iso.localeCompare(b.iso) || a.minutes - b.minutes);
    }
    function sync(){
      let items = [];
      try { items = briefDates(); } catch {}
      const now = items.filter(item => item.iso === date);
      today.querySelector('[data-attendance]')?.remove();
      if (now.length){
        const card = el('<div class="hp-card" data-attendance></div>');
        card.append(...now.map(todayRow));
        today.querySelector('.hp-head').after(card);
      }
      if (recipient) today.hidden = !now.length;
      const count = (recipient ? 0 : baseCount) + now.length;
      heading.textContent = count + (count === 1 ? ' thing' : ' things');
      const rows = school.filter(row => row.querySelector('time').dateTime >= date)
        .concat(items.filter(item => item.iso > date).map(upcomingRow));
      const stamp = row => row.querySelector('time').dateTime;
      rows.sort((a, b) => stamp(a).localeCompare(stamp(b)));
      const open = more.getAttribute('aria-expanded') === 'true';
      rows.forEach((row, i) => {
        row.toggleAttribute('data-more-row', i >= limit);
        row.hidden = i >= limit && !open;
      });
      more.parentElement.hidden = rows.length <= limit;
      more.dataset.n = Math.max(0, rows.length - limit);
      if (!open) more.firstChild.nodeValue = `Show more (${more.dataset.n})`;
      list.replaceChildren(...rows, more.parentElement);
    }
    sync();
    const focusInvite = () => {
      if (recipient && location.hash === '#brief-invitations') $('#brief').scrollTop = 0;
    };
    if (recipient) { requestAnimationFrame(focusInvite); addEventListener('load', focusInvite); }
    addEventListener('storage', event => {
      if (event.key === storageKey || event.key?.startsWith(classKey) || event.key === null) sync();
      if (recipient && event.key?.startsWith(directPrefix) && event.key.endsWith(':' + recipient)){ sync(); focusInvite(); }
    });
    addEventListener('pageshow', event => { if (event.persisted) sync(); });
  }
  installAttendance();
  /* Upcoming events: Show more (N) / Show less (Tony, 11 Dec) */
  document.addEventListener('click', e => { const b = e.target.closest('[data-events-more]'); if (!b) return;
    const open = b.getAttribute('aria-expanded') !== 'true', list = b.closest('.brief-events-list');
    list.querySelectorAll('[data-more-row]').forEach(r => r.hidden = !open);
    b.setAttribute('aria-expanded', open);
    b.innerHTML = open ? 'Show less<i class="ph ph-caret-up"></i>' : `Show more (${b.dataset.n})<i class="ph ph-caret-down"></i>`;
    if (!open) list.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); });
  /* the Events page's Sprout Assist button lands here with ?open=assist */
  if (new URLSearchParams(location.search).get('open') === 'assist') setTimeout(() => $('#assistBtn').click(), 300);

  /* a plan needs the parent while Assist is closed: badge + peek on the clover (approved navbar motion) */
  function notify(p, title, sub){
    if (p.discarded) return;
    p.attn = true; renderHome();
    if (sheet.classList.contains('on') && current === p) { p.attn = false; renderHome(); return; }
    pendingOpen = p;
    if (!sheet.classList.contains('on') && window.sproutNotify) window.sproutNotify(title, sub);
  }

  const flows = {};
  const META = {
    sports: { title:'Fall soccer · Jake', sub:'Fall soccer · Jake', icon:'sports' },
    camps: { title:'Summer camps', sub:'Summer camps', icon:'camps' },
    ownSitters: { title:'Sitter for Saturday', sub:'Sitter · Sat, Aug 1', icon:'person-plus' },
    classSitters: { title:'Sitter from class families', sub:'Sitter · Sat, Aug 1', icon:'two-people' },
    nightOut: { title:'Night out · Sat, Aug 1', sub:'Night out · Sat, Aug 1', icon:'calendar-check' },
    dateA: { title:'Date night', sub:'Date night', icon:'calendar-check' },
    dateB: { title:'Date night', sub:'Date night', icon:'calendar-check' },
    dateD: { title:'Date night · Sat, Aug 1', sub:'Date night · Sat, Aug 1', icon:'calendar-check' },
    sitterC1: { title:'Book a sitter', sub:'Book a sitter', icon:'person-plus' },
    dateE: { title:'Date night', sub:'Plan a date night', icon:'calendar-check' },
    shareSitter: { title:'Help Tony find a sitter', sub:'Tony is looking for a sitter', icon:'two-people' },
    event: { title:'New event', sub:'Plan an event', icon:'event' },
    playdate: { title:'Playdate', sub:'Plan a playdate', icon:'calendar-check' },
    party: { title:'Birthday party', sub:'Plan a birthday', icon:'event' },
    afterschool: { title:'After school', sub:'After school', icon:'afterschool' },
    tutoring: { title:'Tutoring', sub:'Tutoring', icon:'tutoring' },
    club: { title:'New club', sub:'Start a club', icon:'club' },
    carpool: { title:'Carpool', sub:'Carpool', icon:'two-people' },
  };
  /* start a flow without opening Assist: the plan's chat fills in the background (ongoing sessions review state) */
  function startQuiet(kind, opt = {}){
    const m = META[kind], p = makePlan(kind, { title: m.title, sub: m.sub, icon: m.icon });
    if (opt.echo) p.me(opt.echo);
    flows[kind](p, opt);
    return p;
  }
  async function start(kind, opt = {}){
    if (!flows[kind]) return notInDemo();
    const m = META[kind];
    const p = makePlan(kind, { title: m.title, sub: m.sub, icon: m.icon });
    showPlan(p); openSheet();
    await sleep(450);
    if (opt.echo) { p.me(opt.echo); await sleep(250); }
    flows[kind](p, opt);
    return p;
  }

  /* ---------- Daily Brief top (SSC: greeting d2, weather w3, banner a7 k9 calm) ---------- */
  const S = { sscDone:false, briefShowsDone:false };
  const SUN = id => `<svg viewBox="0 0 32 32" aria-hidden="true"><defs><radialGradient id="b${id}" cx=".36" cy=".32" r=".8"><stop offset="0" stop-color="#FFF1B0"/><stop offset=".45" stop-color="#FFC94A"/><stop offset="1" stop-color="#F09A1A"/></radialGradient><linearGradient id="r${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD15C"/><stop offset="1" stop-color="#F5A623"/></linearGradient><filter id="s${id}" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy=".8" stdDeviation=".8" flood-color="#C9700A" flood-opacity=".35"/></filter></defs><g fill="url(#r${id})">${[0,45,90,135,180,225,270,315].map(a => `<rect x="14.6" y="1.6" width="2.8" height="5.4" rx="1.4" transform="rotate(${a} 16 16)"/>`).join('')}</g><circle cx="16" cy="16" r="8.2" fill="url(#b${id})" filter="url(#s${id})"/><ellipse cx="13.3" cy="12.6" rx="2.6" ry="1.7" fill="#fff" opacity=".55" transform="rotate(-30 13.3 12.6)"/></svg>`;
  /* Tony, 4 Dec standup: if Mohit finds the weather unreliable, an Invite parents CTA takes the weather pill's place.
     Options only, not picked: /?top=invite-a|invite-b|invite-c. Each opens the same share sheet as the brief-end card. */
  const TOP = new URLSearchParams(location.search).get('top');
  const TOP_INVITE = {
    'invite-a': `<button type="button" class="tinv tinv-a" data-invite-top><img src="/assets/illus/invite-parents.webp" alt=""><b>Invite parents</b></button>`,
    'invite-b': `<button type="button" class="tinv tinv-b" data-invite-top aria-label="Invite parents, 2 of 5 joined from your link"><img src="/assets/invite-reward.webp" alt=""><b>Invite</b><span>2 of 5</span></button>`,
    'invite-c': `<button type="button" class="tinv tinv-c" data-invite-top aria-label="Invite parents. Aisha and Sarah joined from your link"><span class="tinv-faces" aria-hidden="true"><img src="/assets/aisha.webp" alt=""><span class="bi-initials">SB</span></span><b>Invite</b><i class="ph ph-plus" aria-hidden="true"></i></button>`,
  };
  function renderDay(){
    const right = TOP_INVITE[TOP] || `<span class="wx3" aria-label="Sunny, low 78, high 98">${SUN(3)}<b>78–98°</b><span>Sunny</span></span>`;
    const viewer = new URLSearchParams(location.search).get('as');
    const firstName = /^(priya|aisha|elena|mara|nina|jess|dev)$/.test(viewer) ? viewer[0].toUpperCase() + viewer.slice(1) : 'Tony';
    $('#daySlot').innerHTML = `<div class="day"><span class="hi">Morning, ${firstName}</span>${right}</div>`;
    const top = $('[data-invite-top]'); if (top) top.onclick = shareInvite;
  }
  function renderPromo(){
    const done = S.briefShowsDone, CLOVER = `<img src="${A}assist-clover.webp" alt="">`, SK = `<img class="sk" src="${A}ssc-logo.webp" alt="SSC Kids">`;
    const field = `<svg class="field" viewBox="0 0 343 152" preserveAspectRatio="xMaxYMid slice" aria-hidden="true"><g fill="none" stroke="var(--lines)" stroke-width="2"><circle cx="300" cy="76" r="54"/><line x1="300" y1="-10" x2="300" y2="170"/><circle cx="300" cy="76" r="3" fill="var(--lines)"/></g></svg>`;
    $('#promoSlot').innerHTML = `<button class="promo a7 k9 calm${done ? '' : ' nudge'}" data-go aria-label="${done ? 'Jake is registered' : 'Soccer sign-ups open'}">${field}<span class="glow"></span><img class="kid7" src="${A}kid-cutout.webp" alt=""><span class="shine"></span><div class="txt"><div class="eb">${SK}SSC Kids<span class="due">${done ? '<i class="ph-bold ph-check"></i>Paid' : '<i class="ph-bold ph-clock"></i>Closes Aug 16'}</span></div><div class="pt">${done ? 'Jake is registered' : 'Soccer sign-ups open'}</div><div class="who"><span><i style="background-image:url(${A}priya.webp)"></i><i style="background-image:url(${A}aisha.webp)"></i>${done ? '' : '<i class="n">+2</i>'}</span>${done ? 'Team with Leo and Ava' : '4 classmates going'}</div><span class="cta">${done ? '<i class="ph ph-receipt"></i>' : CLOVER}${done ? 'See receipt' : 'Sign Jake up · $135'}<i class="ph-bold ph-caret-right"></i></span></div></button>`;
    $('#promoSlot [data-go]').onclick = () => {
      const sp = plans.find(p => p.kind === 'sports');
      if (sp) { showPlan(sp); openSheet(); } else start('sports');
    };
  }
  renderDay(); renderPromo(); renderHome(); hideAll(); homeView.hidden = false;

  /* desktop review: shrink the phone to fit short screens (SSC) */
  const fit = () => { const ph = $('#phone'); if (innerWidth < 600) { ph.style.transform = ''; return; } const k = Math.min(1, (innerHeight - 48) / 874); ph.style.transform = k < 1 ? `scale(${k})` : ''; ph.style.margin = k < 1 ? `${-(1 - k) * 852 / 2}px ${-(1 - k) * 393 / 2}px` : ''; };
  addEventListener('resize', fit); fit();
  document.addEventListener('gesturestart', e => e.preventDefault());
  $('#restartBtn').onclick = () => location.reload();

  return { pace: v => { PACE = v; }, startQuiet, TILES, $, sleep, el, toast, notInDemo, makePlan, start, flows, ask, addField, fieldRow, editHint, editField, overlay, bsheet, faceId, approval, confirmSitter, closeSheet, providerAccount, wallet, notify, renderHome, renderPromo, renderDay, S, A, showPlan, showHome, openSheet, pickCard, openWallet, isOpen: () => sheet.classList.contains('on') };
})();

/* notched bar edge (SSC, same geometry), redrawn on resize */
(function(){ const nav = document.querySelector('.nav'), svg = nav.querySelector('.notch');
  function draw(){ const W = nav.clientWidth, H = nav.clientHeight, cx = W / 2, r = 32, gap = 6, f = 10;
    const R = r + gap, d = Math.sqrt((R + f) ** 2 - f * f), k = R / (R + f), lx = cx - d, rx = cx + d, tx = d * k, ty = f * k;
    const top = y => `M0,${y} L${lx},${y} A${f},${f} 0 0 1 ${cx - tx},${ty + y} A${R},${R} 0 0 0 ${cx + tx},${ty + y} A${f},${f} 0 0 1 ${rx},${y} L${W},${y}`;
    svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.querySelector('.notch-fill').setAttribute('d', top(0) + ` L${W},${H} L0,${H} Z`); svg.querySelector('.notch-edge').setAttribute('d', top(.5)); }
  draw(); addEventListener('resize', draw); })();
