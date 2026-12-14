/* Website v3, 24 Nov: Tony's "Sprout Website: Copy & Design Brief" (20 Nov).
   - Hero: profile chips on the parents in the photo (Tony, 25 Nov).
   - Mental load: seven spots ring the kitchen photo (four on phones); one at a time swaps its notification.
   - Daily Brief: each to-do opens its summary, form, original email and completion action.
   - Assist: the three clay tiles pop in when the section comes up.
   - Community: a coded class group chat (393 x 852, scaled into its phone).
   - Close: the parents' faces come in one by one.
   - Join Sprout: a phone goes to its store, a computer opens the QR pop-up (Tony, 9 Oct).
   Names and app names are made up (no real school, brand or roster). */
(() => {
  const A = "./assets/";
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const narrow = matchMedia("(max-width: 900px)");
  const clamp01 = (v) => Math.min(1, Math.max(0, v));
  const soft = (t) => t * t * t * (t * (t * 6 - 15) + 10);
  const lerp = (a, b, t) => a + (b - a) * t;
  const fit = (box, app) => {
    const set = () => app.style.setProperty("--k", String(box.clientWidth / 393));
    new ResizeObserver(set).observe(box);
    set();
  };
  const T = `${A}brief/tony.webp`, D = `${A}brief/dana.webp`, G = `${A}gmail.svg`;
  const sb = (light) => `<div class="db2-sb${light ? " light" : ""}"><span>${light ? "" : "7:41"}</span><span class="r"><svg width="18" height="12" viewBox="0 0 18 12"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="6" width="3" height="6" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></svg>
    <svg width="16" height="12" viewBox="0 0 16 12"><path d="M8 11.5 5.6 9a3.4 3.4 0 0 1 4.8 0zM3.4 6.8a6.5 6.5 0 0 1 9.2 0l-1.3 1.3a4.7 4.7 0 0 0-6.6 0zM1.1 4.5a9.8 9.8 0 0 1 13.8 0l-1.3 1.3a8 8 0 0 0-11.2 0z"/></svg>
    <svg width="27" height="13" viewBox="0 0 27 13"><rect x=".5" y=".5" width="23" height="12" rx="3.5" fill="none" stroke="currentColor"/><rect x="2.5" y="2.5" width="19" height="8" rx="2"/><rect x="25" y="4.5" width="1.5" height="4" rx=".7"/></svg></span></div>`;
  /* the docked tab bar, Figma Prod "Navigation Bar (Docked)" 16121:176380 (Tony, 14 Nov): the notched bar, four tabs, the
     knitted clover raised in the notch with its count, Chat's count. The active tab is filled and dark. */
  const nav = (on) => `<div class="dock"><img class="dock-bar" src="${A}brief/dock-bar.svg" alt="">
    <div class="dock-tabs">${[["sun-horizon", "Daily Brief"], ["compass", "Events"], ["", ""], ["chat-circle-dots", "Chat"], ["users", "Clubs"]]
      .map(([icon, label]) => icon ? `<span class="${label === on ? "on" : ""}"><i class="ph${label === on ? "-fill" : ""} ph-${icon}"></i>${label}${label === "Chat" ? "<b>2</b>" : ""}</span>` : '<span class="gap">Sprout Assist</span>').join("")}</div>
    <span class="dock-clover"><img src="${A}brief/dock-clover.webp" alt=""><b>1</b></span></div><span class="db2-home"></span>`;

  // School notifications shown in the mental-load section.
  const POPS = [
    ["remind", "School Office", "Picture day forms due Friday", "now"],
    ["club", "Ms. Rivera’s Class Parents", "34 new messages", "2m ago"],
    ["sports", "U8 Soccer", "Practice moved to 5:30 tonight", "6m ago"],
    ["carpool", "Carpool Moms", "Can someone take Thursday?", "21m ago"],
    ["event", "You’re invited", "Maya’s 7th birthday!", "14m ago"],
    ["week", "PTA · Spirit week", "Monday is pajama day", "38m ago"],   // one line on phones (Ahmad, 27 Nov: the long one wrapped and overlapped)
    ["afterschool", "2nd Grade Parents", "Who has the field trip form?", "1h ago"],
    ["week", "School Office", "Lunch menu for next week", "2h ago"],
    ["remind", "Ms. Taylor", "Library books due tomorrow", "1h ago"],
    ["club", "Kindergarten Parents", "Anyone have spare rain boots?", "45m ago"],
    ["event", "Book Fair", "Volunteers needed Thursday", "3h ago"],
    ["afterschool", "Art Club", "Sign-ups close Friday", "4h ago"],
    ["sports", "U8 Soccer", "Snack sign-up for Saturday", "5h ago"],
    ["remind", "School Nurse", "Flu shot forms due Monday", "6h ago"],
  ];
  const MOM = `${A}brief/scene-mom.webp`, DAD = `${A}brief/scene-dad-front.webp`;
  const TODOS = [
    { t: "Send the picture day order form", chip: "Due Fri", from: "School Office", who: [MOM, DAD], seen: 2, time: "7:58",
      sum: ["Choose a photo package on the order form.", "Return the form in Jake’s folder by Friday.", "Picture day is Tuesday. Jake should wear his class shirt."],
      form: "picture-day-order-form.pdf", link: "Open picture day order form",
      orig: ["School Office · Picture day orders", "Dear families, picture day is next Tuesday. Please choose a photo package on the attached order form and return it in your child’s folder by Friday. Students should wear their class shirts."] },
    { t: "Sign the field trip permission slip", chip: "Due Mon", from: "Ms. Taylor", who: [DAD], seen: 2, time: "7:32",
      sum: ["Sign Jake’s permission slip for the science museum.", "Return the signed slip to Ms. Taylor by Monday.", "Pack a lunch for the trip on October 16."],
      form: "museum-permission-slip.pdf", link: "Open field trip permission slip",
      orig: ["Ms. Taylor · Science museum field trip", "Hi families, our class is visiting the science museum on October 16. Please sign the attached permission slip and send it back to me by Monday. Each student will need a packed lunch for the trip."] },
  ];
  /* Mental load (Ahmad, 26 Nov: follow homefellow.org's "one more thing"). Notifications pop out of the mother's head
     with a spring, settle in their spot above her, sway, drift up and fade; six spots (four on phones) loop out of
     step, so a new one is always arriving. Each spot shows the next notification every time it comes round. */
  const pops = document.querySelector("[data-pops]");
  if (pops) {
    const box = pops.parentElement, photo = box.querySelector(".mom");
    const compact = matchMedia("(max-width: 600px)");
    const HEAD = [0.66, 0.13];   // the top of her head, as a fraction of the photo
    /* spot centres: x as a fraction of the box, y in px from the photo's top edge (negative = above the photo) */
    const SPOTS = { wide: [[0.26, -212], [0.74, -200], [0.26, -142], [0.74, -130], [0.26, -72], [0.74, -60]],
      narrow: [[0.4, -214], [0.6, -152], [0.4, -90], [0.6, -28]] };
    const CYCLE = 7000;
    let next = 0, inView = false;
    const fill = (th) => {
      const [icon, sender, body, time] = POPS[next++ % POPS.length];
      th.innerHTML = `<div class="thc"><span class="ic"><img src="${A}illus/${icon}.webp" alt=""></span><span class="tx"><b>${sender}</b><span class="msg">${body}</span></span></div>`;
    };
    function layout() {
      const spots = SPOTS[compact.matches ? "narrow" : "wide"];
      if (pops.children.length !== spots.length) {
        next = 0;
        pops.replaceChildren(...spots.map((_, i) => {
          const th = document.createElement("span");
          th.className = "ml-th";
          th.style.animationDelay = `${(-i * CYCLE) / spots.length}ms`;
          th.style.setProperty("--r", `${[-1.5, 1, -0.5, 1.5, -1, 0.5, -1.2][i]}deg`);
          th.addEventListener("animationiteration", () => fill(th));
          fill(th);
          return th;
        }));
      }
      const W = box.clientWidth, top = photo.offsetTop, hx = W * HEAD[0], hy = top + photo.offsetHeight * HEAD[1];
      [...pops.children].forEach((th, i) => {
        const w = th.offsetWidth, [fx, py] = spots[i];
        const x = Math.min(W - w / 2 + 12, Math.max(w / 2 - 12, W * fx)), y = top + py;
        Object.assign(th.style, { left: `${x}px`, top: `${y}px` });
        th.style.setProperty("--sx", `${hx - x}px`);
        th.style.setProperty("--sy", `${hy - y}px`);
        th.style.setProperty("--dx", `${[-6, 8, -10, 6, -8, 10, -6][i]}px`);
      });
    }
    const play = () => pops.classList.toggle("off", !inView || document.hidden);
    new ResizeObserver(layout).observe(box);
    compact.addEventListener("change", layout);
    document.addEventListener("visibilitychange", play);
    new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; play(); }).observe(box);
    layout(); play();
  }

  const story = document.querySelector("[data-story]");
  if (story) {
    const todoRow = (d, i) => `<button type="button" class="db2-row st-todo" data-i="${i}" aria-label="Open the to-do: ${d.t}"><span class="db2-box"><i class="ph-bold ph-check"></i></span>
      <span class="db2-face${d.who.length > 1 ? " pair" : ""}">${d.who.map((s) => `<i style="background-image:url(${s})"></i>`).join("")}<img class="g" src="${G}" alt=""></span>
      <span class="tx"><b>${d.t}</b><span class="m"><i class="db2-chip${d.red ? " red" : ""}">${d.chip}</i>${d.from ? `<span>From ${d.from}</span>` : ""}</span></span>
      <span class="db2-seen"><i class="ph${d.seen === 2 ? "-bold ph-checks" : " ph-check"}"></i>${d.time}</span></button>`;
    /* Upcoming events, as the app's Daily Brief (Tony, 11 Dec; task-first-assist build.py): the clay calendar with the
       month and day printed on it, the weekday above the title, the first 3 then "Show more (N)" opens the rest in place.
       Dates follow this brief's Tuesday, October 7 (2025 calendar) and the two school emails above. */
    const EVENTS = [["2025-10-13", "Pajama Day", ""], ["2025-10-14", "Picture Day", ""], ["2025-10-16", "Science Museum Field Trip", "9 AM–2 PM"],
      ["2025-10-17", "APEX Fun Run", ""], ["2025-10-31", "Fall Festival", "5 PM–7 PM"], ["2025-11-06", "Book Fair", "8 AM–3 PM"]];
    const SHOWN = 3;
    const evRow = ([iso, title, hours], i) => {
      const d = new Date(`${iso}T12:00:00`), mon = d.toLocaleString("en-US", { month: "short" });
      return `<li class="db2-up st-ev"${i >= SHOWN ? " data-more-row hidden" : ""}><time class="st-date" datetime="${iso}" aria-label="${d.toLocaleString("en-US", { month: "long" })} ${d.getDate()}">
        <img src="${A}illus/week.webp" alt=""><span class="pr" aria-hidden="true"><span class="mo">${mon}</span><b>${d.getDate()}</b></span></time>
        <div><span class="wd"><span>${d.toLocaleString("en-US", { weekday: "long" })}</span>${hours ? `<span class="hr">${hours}</span>` : ""}</span><b class="t">${title}</b></div></li>`;
    };
    const more = EVENTS.length - SHOWN;
    /* the app's weather pill (task-first-assist app.js SUN): the clay-like sun, the range bold, the sky after it */
    const SUN = `<svg viewBox="0 0 32 32" aria-hidden="true"><defs><radialGradient id="stb" cx=".36" cy=".32" r=".8"><stop offset="0" stop-color="#FFF1B0"/><stop offset=".45" stop-color="#FFC94A"/><stop offset="1" stop-color="#F09A1A"/></radialGradient><linearGradient id="str" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFD15C"/><stop offset="1" stop-color="#F5A623"/></linearGradient></defs><g fill="url(#str)">${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => `<rect x="14.6" y="1.6" width="2.8" height="5.4" rx="1.4" transform="rotate(${a} 16 16)"/>`).join("")}</g><circle cx="16" cy="16" r="8.2" fill="url(#stb)"/><ellipse cx="13.3" cy="12.6" rx="2.6" ry="1.7" fill="#fff" opacity=".55" transform="rotate(-30 13.3 12.6)"/></svg>`;
    const AISHA = `${A}v2/cast-aisha.webp`;
    const app = document.createElement("div");
    app.className = "db2 st-app";
    /* Ahmad, 14 Dec: the website brief follows the current app (sprout-assist-tasks.vercel.app, Figma 15866:59799):
       date-only header, the app's weather pill, the full invitation card under its heading, Upcoming events as calendar
       tiles with Show more, then lunch, birthdays and new messages, and the tab bar's "Sprout Assist" label.
       The brief scrolls inside the phone, as in the app. */
    app.innerHTML = `
      <div class="st-brief">
        ${sb(false)}
        <div class="db2-scroll" data-brief-scroll>
          <div class="db2-hd"><span class="db2-av" style="background-image:url(${MOM})"></span><div class="mid"><b>Tuesday, October 7</b></div><i class="ph ph-bell bell"></i></div>
          <div class="db2-hi"><b>Morning, Dana</b><span class="st-wx" aria-label="Sunny, low 68, high 84">${SUN}<b>68–84°</b><span>Sunny</span></span></div>
          <div class="db2-card db2-todo">
            <div class="th"><span class="db2-face pair" role="img" aria-label="Both parents"><i style="background-image:url(${MOM})"></i><i style="background-image:url(${DAD})"></i></span><b>To-Do List</b><span class="plus"><i class="ph ph-plus"></i></span></div>
            ${TODOS.map(todoRow).join("")}
            <div class="db2-donel" data-done-count>Done (0) <i class="ph ph-caret-right"></i></div>
          </div>
          <div class="db2-sh st-invh"><span><img class="db2-section-icon" src="${A}illus/invitations.webp" alt="">Your Invitations</span><small>1 Event</small></div>
          <div class="db2-inv"><div class="r"><img src="${A}v2/inv-bday.webp" alt=""><div><b>Ava’s birthday party</b><small>Sat, Oct 11 · 2:00pm CDT</small><span class="host"><i style="background-image:url(${AISHA})"></i>Aisha Rahman</span></div></div>
            <div class="btns"><span>Deny</span><span class="pri">Join</span></div></div>
          <div class="db2-sh"><span><img class="db2-section-icon" src="${A}illus/week.webp" alt="">Happening today</span><small>1 thing</small></div>
          <div class="db2-card"><div class="db2-hap"><div class="htop"><img src="${A}illus/week.webp" alt=""><div><b>5:30 PM</b><i class="db2-chip">Jake · U8 Soccer</i></div></div>
            <h5>Soccer practice</h5><p>Moved from 4:30. Field 2, cleats and water.</p></div></div>
          <div class="db2-sh"><span><img class="db2-section-icon" src="${A}illus/week.webp" alt="">Upcoming events</span></div>
          <ul class="db2-card st-events">${EVENTS.map(evRow).join("")}${more > 0 ? `<li class="st-more"><button type="button" data-events-more data-n="${more}" aria-expanded="false">Show more (${more})<i class="ph ph-caret-down"></i></button></li>` : ""}</ul>
          <div class="db2-sh"><span><img class="db2-section-icon" src="${A}illus/lunch.webp" alt="">Today’s Lunch - (Lincoln Elementary)</span></div>
          <ol class="db2-list"><li>Hamburger</li><li>Veggie Burger</li><li>SunButter &amp; Jelly Sandwich</li></ol>
          <div class="db2-sh"><span><img class="db2-section-icon" src="${A}illus/event.webp" alt="">Birthdays</span></div>
          <div class="db2-bday"><span class="cake" aria-hidden="true">🎂</span><div><b>Kennedy turns 4 today!</b><small>Say happy birthday at drop-off 👋</small></div></div>
          <ul class="st-bdays"><li><b>Ava (7)</b> · Saturday, Oct 11</li><li><b>Henry (9)</b> · Friday, Oct 24</li></ul>
          <div class="db2-sh"><span><img class="db2-section-icon" src="${A}illus/messages.webp" alt="">New messages</span></div>
          <ul class="st-msgs"><li>2 unread in <u>Ms. Taylor’s Class</u></li><li>1 message from <u>Aisha Rahman</u></li></ul>
        </div>
        ${nav("Daily Brief")}
      </div>
      <div class="td-scrim" data-scrim></div>
      <div class="td-sheet" data-sheet inert role="dialog" aria-modal="false" aria-label="To-do details"></div>`;
    story.appendChild(app);
    fit(story, app);

    /* Reuse the same detail sheet for either school email. */
    const sheet = app.querySelector("[data-sheet]"), scrim = app.querySelector("[data-scrim]");
    const rows = [...app.querySelectorAll(".st-todo")];
    const brief = app.querySelector(".st-brief");
    let activeRow;
    const close = () => {
      sheet.inert = true;
      brief.inert = false;
      app.classList.remove("sheet-on");
      activeRow.focus({preventScroll: true});
    };
    const open = (i) => {
      const d = TODOS[i], done = rows[i].classList.contains("done");
      sheet.innerHTML = `<span class="grab"></span>
        <div class="td-top"><span class="db2-face${d.who.length > 1 ? " pair" : ""}">${d.who.map((s) => `<i style="background-image:url(${s})"></i>`).join("")}<img class="g" src="${G}" alt=""></span><i class="db2-chip${d.red ? " red" : ""}">${d.chip}</i>
          <button type="button" class="td-x" data-x aria-label="Close"><i class="ph ph-x"></i></button></div>
        <h3>${d.t}</h3>
        <p class="td-lb">Summary</p>
        <ul>${d.sum.map((s) => `<li>${s}</li>`).join("")}</ul>
        <a class="td-src" href="${A}brief/${d.form}" target="_blank" rel="noopener"><i class="ph ph-file-pdf"></i><span>${d.link}</span><i class="ph ph-arrow-square-out"></i></a>
        <button type="button" class="td-src" data-src aria-expanded="false"><img src="${G}" alt=""><span>View original email</span><i class="ph ph-caret-down car"></i></button>
        <div class="td-orig" data-orig hidden><b>${d.orig[0]}</b><p>${d.orig[1]}</p></div>
        <button type="button" class="td-done" data-done>${done ? "Mark as not done" : '<i class="ph-bold ph-check"></i>Mark as done'}</button>`;
      sheet.querySelector("[data-x]").onclick = close;
      const srcBtn = sheet.querySelector("[data-src]"), orig = sheet.querySelector("[data-orig]");
      srcBtn.onclick = () => { orig.hidden = !orig.hidden; srcBtn.setAttribute("aria-expanded", String(!orig.hidden)); };
      sheet.querySelector("[data-done]").onclick = () => { rows[i].classList.toggle("done"); close(); };
      activeRow = rows[i];
      brief.inert = true;
      sheet.inert = false;
      sheet.scrollTop = 0;
      app.classList.add("sheet-on");
      sheet.querySelector("[data-x]").focus({preventScroll: true});
    };
    rows.forEach((r, i) => {
      r.addEventListener("click", (e) => {
        if (e.target.closest(".db2-box")) { r.classList.toggle("done"); return; }   // the box itself checks it off
        open(i);
      });
    });
    scrim.onclick = close;
    /* Done (N) counts what's checked off, as the app's To-Do List footer */
    const doneCount = app.querySelector("[data-done-count]");
    const countDone = () => { doneCount.firstChild.nodeValue = `Done (${rows.filter((r) => r.classList.contains("done")).length}) `; };
    new MutationObserver(countDone).observe(app.querySelector(".db2-todo"), { subtree: true, attributes: true, attributeFilter: ["class"] });
    /* Upcoming events: Show more (N) opens the rest in place, Show less folds them back (the app, Tony 11 Dec) */
    const moreBtn = app.querySelector("[data-events-more]");
    if (moreBtn) moreBtn.onclick = () => {
      const open = moreBtn.getAttribute("aria-expanded") !== "true";
      app.querySelectorAll("[data-more-row]").forEach((r) => { r.hidden = !open; });
      moreBtn.setAttribute("aria-expanded", String(open));
      moreBtn.innerHTML = open ? 'Show less<i class="ph ph-caret-up"></i>' : `Show more (${moreBtn.dataset.n})<i class="ph ph-caret-down"></i>`;
    };
    sheet.addEventListener("keydown", e => { if (e.key === "Escape") close(); });


  }

  /* ── the Community tile's class chat, coded (Ahmad, 14 Dec). It was a static screen export, which the
     stale-UI guard bans; this is the same thread, header and tabs at the app's 393 x 852. Tab art: messages.webp and
     week.webp from the clay set, the green bell, link and pencil as 2x crops of the app header (assets/c/tab-*.webp).
     Made-up parents; the teacher never chats, parents only. ── */
  const cls = document.querySelector("[data-class-chat]");
  if (cls) {
    const C = `${A}assist/`;
    const them = (face, name, text, time, reply) => `<div class="cc-m"><span class="cc-av" style="background-image:url(${face})"></span><div><small class="cc-n">${name}</small>
      <p class="cc-b">${reply ? `<span class="cc-q">Replying to ${reply}</span>` : ""}${text}<time>${time}</time></p></div></div>`;
    const app = document.createElement("div");
    app.className = "db2 cc";
    app.setAttribute("aria-hidden", "true");
    app.innerHTML = `${sb(false).replace("7:41", "9:41")}
      <div class="cc-hd"><span class="cc-back"><i class="ph ph-caret-left"></i></span><span class="cc-av lg" style="background-image:url(${A}v2/cast-teacher-taylor.webp)"></span>
        <div class="cc-t"><b>Ms. Taylor’s Class</b><small>10 members</small></div><img class="cc-edit" src="${A}c/tab-edit.webp" alt=""></div>
      <div class="cc-tabs"><span class="on"><img src="${A}illus/messages.webp" alt="">Chat</span><span><img src="${A}illus/week.webp" alt="">Calendar</span>
        <span><img src="${A}c/tab-updates.webp" alt="">Updates<b>2</b></span><span><img src="${A}c/tab-links.webp" alt="">Links</span></div>
      <div class="cc-body">
        ${them(`${C}mem-jessica.webp`, "Jessica Lane", "Class party is Friday at 2! The sign-up sheet is pinned in Links.", "7:42 PM")}
        ${them(`${C}mem-mike.webp`, "Mike Johnson", "Put us down for juice boxes.", "7:45 PM")}
        ${them(`${C}mem-emily.webp`, "Emily Carter", "Does anyone have the field trip form? Ours never made it home.", "7:51 PM")}
        ${them(`${A}v2/cast-aisha.webp`, "Aisha Rahman", "Just sent it to you. It’s in Updates too.", "7:53 PM")}
        <div class="cc-me"><p class="cc-b">Hi everyone! Happy to bring snacks for the class party on Friday.<time>8:02 PM</time></p></div>
        ${them(`${C}mem-jessica.webp`, "Jessica Lane", "Thank you! Snacks are yours.", "8:04 PM", "James Martin")}
      </div>
      <div class="cc-compose"><span class="cc-round"><i class="ph ph-image"></i></span><span class="cc-input">Type Message</span><span class="cc-round"><i class="ph ph-paper-plane-right"></i></span></div>
      <span class="db2-home"></span>`;
    cls.appendChild(app);
    fit(cls, app);
  }

  /* ── 5 · the Chat screen (Ahmad, 24 Nov: Figma Prod 12758:106388). Every class and group the family is in as circles
     and photo tiles, then Direct Messages; the docked tab bar with Chat on. Names are the file's stock cast. ── */
  const chat = document.querySelector("[data-chat]");
  if (chat) {
    const app = document.createElement("div");
    app.className = "db2 ch";
    app.setAttribute("aria-hidden", "true");
    const C = `${A}assist/`;
    const circ = (inner, label, n = 0) => `<span class="ch-g">${inner}${n ? `<b class="cnt">${n}</b>` : ""}<small>${label}</small></span>`;
    const logo = (img) => `<img class="ch-c" src="${C}${img}.webp" alt="">`;
    const ini = (t) => `<em class="ch-c ini">${t}</em>`;
    const tile = (bg, date) => `<span class="ch-c ptile" style="background-image:url(${bg})"><i>${date}</i></span>`;
    // Ahmad, 24 Nov: mostly moms in the DMs (the parents who actually run the class chats); made-up names
    const dms = [[`${C}mem-jessica.webp`, "Jessica Lane", "Jessica: See you at pickup!", "8:30 PM", 4], [`${A}v2/cast-aisha.webp`, "Aisha Rahman", "You: Yes! Ava would love a playdate", "8:12 PM", 2],
      [`${C}mem-emily.webp`, "Emily Carter", "Emily: Do you have the field trip form?", "7:45 PM", 1], [`${C}dm-fatima.webp`, "Marcus Reed", "Marcus: I can take Thursday’s carpool", "7:20 PM", 3],
      [`${C}mem-sarah.webp`, "Sarah Baker", "You: Thank you for the muffins!", "6:58 PM", 0], [`${C}dm-raj.webp`, "Raj Singh", "Raj: See you there!", "6:30 PM", 1],
      [`${A}brief/priya.webp`, "Priya Shah", "Priya: Book fair is Friday!", "5:41 PM", 0]];
    app.innerHTML = `${sb(false).replace("7:41", "9:41")}
      <div class="ch-head"><span class="sq add"><i class="ph ph-plus"></i></span><h3>Chat</h3><span class="sq"><i class="ph ph-magnifying-glass"></i></span><span class="sq"><i class="ph ph-note-pencil"></i></span></div>
      <!-- Ahmad, 24 Nov: the top row is the family's mix: the school grade, the class (the teacher's photo), a sports
           team and a summer camp; more scroll in from the right -->
      <div class="ch-groups">
        ${circ(logo("club-kiker"), "First Grade")}${circ(`<img class="ch-c" src="${A}v2/cast-teacher-taylor.webp" alt="">`, "Ms. Taylor’s Class")}${circ(logo("club-ssc"), "U8 Soccer")}${circ(logo("club-creator"), "Summer Camp")}${circ(logo("club-kiker"), "Kindergarten")}
      </div>
      <div class="ch-dmh"><h4>Direct Messages</h4><i class="ph ph-caret-down"></i></div>
      <div class="ch-dms">${dms.map(([img, n, m, t, c]) => `<div class="ch-dm"><img src="${img}" alt=""><div class="tx"><b>${n}</b><span>${m}</span></div><div class="meta"><small>${t}</small>${c ? `<i>${c}</i>` : ""}</div></div>`).join("")}</div>
      ${nav("Chat")}`;
    chat.appendChild(app);
    fit(chat, app);
  }

  // The directory uses the same families and portraits as its rows.
  const directory = document.querySelector(".dir-card");
  if (directory) {
    const families = {
      /* Tony, 26 Nov US: interests carry their emoji, as in the app, and more than three of them */
      aisha: { children: [["Ava", 6], ["Zain", 4]], interests: ["🍳 Cooking", "🧘 Yoga", "🥾 Hiking", "📚 Book Club", "🧁 Baking"], messages: ["Yes! Ava would love a playdate"] },
      /* Ahmad, 27 Nov: the profile on the merged page is Sarah Baker (in place of Aisha); kids' portraits in assets/kids/ */
      sarah: { children: [["Emma", 6], ["Henry", 8]], interests: ["🍳 Cooking", "🧘 Yoga", "🥾 Hiking", "📚 Book Club", "🧁 Baking"], messages: ["Thank you for the muffins!"] },
      mike: { children: [["Leo", 7]], interests: ["🚴 Cycling", "⛺ Camping", "⚽ Soccer Dad", "🎸 Guitar", "🍕 Pizza Night"], messages: [] },
    };
    const dialog = document.createElement("dialog");
    dialog.className = "getapp parent-dialog";
    dialog.setAttribute("aria-labelledby", "parent-name");
    dialog.innerHTML = `
      <button type="button" class="getapp-x" data-close-profile aria-label="Close"><i class="ph ph-x" aria-hidden="true"></i></button>
      <button type="button" class="getapp-x parent-back" hidden aria-label="Back to profile"><i class="ph ph-caret-left" aria-hidden="true"></i></button>
      <img class="parent-photo" alt="">
      <h2 id="parent-name"></h2>
      <div class="family-details">
        <p class="getapp-sub">Ms. Taylor’s Class</p>
        <ul class="family-kids" aria-label="Children"></ul>
        <h3>Interests</h3>
        <ul class="family-interests"></ul>
        <button type="button" class="td-done" data-message-parent><i class="ph ph-chat-circle" aria-hidden="true"></i>Message</button>
      </div>
      <div class="parent-thread" hidden>
        <div class="thread-messages" role="log" aria-label="Direct messages"></div>
        <form class="thread-composer"><input type="text" aria-label="Message" placeholder="Write a message" autocomplete="off">
          <button type="submit" aria-label="Send message" disabled><i class="ph ph-paper-plane-tilt" aria-hidden="true"></i></button></form>
      </div>`;
    document.body.append(dialog);

    const details = dialog.querySelector(".family-details");
    const thread = dialog.querySelector(".parent-thread");
    const back = dialog.querySelector(".parent-back");
    const message = dialog.querySelector("[data-message-parent]");
    const log = thread.querySelector(".thread-messages");
    const form = thread.querySelector("form");
    const input = form.querySelector("input");
    const send = form.querySelector("button");
    let family;
    function showProfile() {
      thread.hidden = back.hidden = true;
      details.hidden = false;
    }
    const kidsHTML = f => f.children.map(([name, age]) =>
      `<li class="db2-card"><span class="child-photo" data-child="${name}"></span><b>${name}</b><span class="db2-chip">${age} years</span></li>`).join("");
    const interestsHTML = f => f.interests.map(hobby => `<li>${hobby}</li>`).join("");
    function fillDialog(row) {
      family = families[row.dataset.parent];
      dialog.querySelector(".parent-photo").src = row.querySelector("img").src;
      dialog.querySelector("h2").textContent = row.querySelector("b").textContent;
      dialog.querySelector(".family-kids").innerHTML = kidsHTML(family);
      dialog.querySelector(".family-interests").innerHTML = interestsHTML(family);
    }

    /* Tony, 26 Nov: the directory list "isn't enough to show our rich profiles". The card now opens on Aisha's
       profile (photo, kids with photos and ages, interests, Message) with no tap needed; "Member Directory" goes
       back to the list, and a row opens that parent's profile in the same card. Message opens the chat sheet. */
    const rows = [...directory.querySelectorAll("[data-parent]")];
    rows.forEach(row => row.classList.add("dir-list-row"));
    const profile = document.createElement("div");
    profile.className = "dir-profile";
    profile.innerHTML = `
      <button type="button" class="dir-back"><i class="ph ph-caret-left" aria-hidden="true"></i>Member Directory</button>
      <img class="dp-photo" alt="">
      <b class="dp-name"></b>
      <span class="dp-class">Ms. Taylor’s Class</span>
      <ul class="family-kids dp-kids" aria-label="Children"></ul>
      <span class="dp-h">Interests</span>
      <ul class="family-interests dp-interests"></ul>
      <button type="button" class="dp-message"><i class="ph ph-chat-circle" aria-hidden="true"></i>Message</button>`;
    directory.append(profile);
    let shown = rows[0];
    function showInline(row) {
      shown = row;
      const f = families[row.dataset.parent];
      profile.querySelector(".dp-photo").src = row.querySelector("img").src;
      profile.querySelector(".dp-name").textContent = row.querySelector("b").textContent;
      profile.querySelector(".dp-kids").innerHTML = kidsHTML(f);
      profile.querySelector(".dp-interests").innerHTML = interestsHTML(f);
      directory.classList.add("is-profile");
    }
    rows.forEach(row => row.addEventListener("click", () => { showInline(row); profile.querySelector(".dir-back").focus(); }));
    profile.querySelector(".dir-back").onclick = () => { directory.classList.remove("is-profile"); shown.focus(); };
    profile.querySelector(".dp-message").onclick = () => {
      fillDialog(shown);
      dialog.showModal();
      message.onclick();
    };
    showInline(rows[0]);
    function appendMessage(text) {
      const bubble = document.createElement("p");
      bubble.textContent = text;
      log.append(bubble);
      log.scrollTop = log.scrollHeight;
    }
    message.onclick = () => {
      details.hidden = true;
      thread.hidden = back.hidden = false;
      log.replaceChildren();
      family.messages.forEach(appendMessage);
      input.value = family.draft || "";
      send.disabled = !input.value.trim();
      input.focus();
    };
    input.oninput = () => {
      family.draft = input.value;
      send.disabled = !input.value.trim();
    };
    form.onsubmit = event => {
      event.preventDefault();
      const text = input.value.trim();
      if (!text) return;
      family.messages.push(text);
      appendMessage(text);
      family.draft = input.value = "";
      send.disabled = true;
      input.focus();
    };
    back.onclick = () => { showProfile(); message.focus(); };
    dialog.querySelector("[data-close-profile]").onclick = () => dialog.close();
    dialog.addEventListener("click", event => {
      if (event.target !== dialog) return;
      const r = dialog.getBoundingClientRect();
      if (event.clientX < r.left || event.clientX > r.right || event.clientY < r.top || event.clientY > r.bottom) dialog.close();
    });
  }

  /* ── 4 · the Assist header orb: the same live orb as the Assist flow (thinking-orb.js, "working" state). It pauses
     itself off screen; reduced motion gets one still frame. ── */
  const orb = document.querySelector("[data-orb]");
  if (orb && window.SproutThinkingOrb) {
    const api = window.SproutThinkingOrb.create(orb.querySelector("canvas"), { state: "working" });
    if (api) { api.play(); orb.dataset.ready = "1"; }
  }

  /* ── things that come in once, when they're on screen ── */
  const once = (sel, threshold = 0.3) => document.querySelectorAll(sel).forEach((el) => new IntersectionObserver((es, io) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    el.classList.add("in");
    io.disconnect();
  }), { threshold }).observe(el));
  once("[data-tiles]");
  once("[data-faces]", 0.6);
  once(".kin-wrap", 0.2);
  once(".plate-next", 0.8);

  /* ── Join Sprout (Tony, 7 + 9 Oct): a phone goes straight to its store; a computer opens the QR pop-up. iPadOS reports
     itself as a Mac, so a Mac with a touch screen counts as an iPad. ── */
  const PLAY = "https://play.google.com/store/apps/details?id=com.meetingpoint";
  const ua = navigator.userAgent;
  const isAndroid = /Android/i.test(ua);
  const isIOS = /iPhone|iPad|iPod/i.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  const joinLinks = document.querySelectorAll("a[data-join]");
  if (isAndroid) joinLinks.forEach((a) => (a.href = PLAY));
  const getApp = document.getElementById("getApp");
  if (getApp && !isAndroid && !isIOS) {
    joinLinks.forEach((a) => a.addEventListener("click", (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; // a new tab still goes to the store
      e.preventDefault();
      getApp.showModal();
    }));
    getApp.addEventListener("click", (e) => {
      const r = getApp.getBoundingClientRect();
      const out = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      if (e.target.closest("[data-close]") || (out && e.target === getApp)) getApp.close();
    });
  }

  /* ── 1 · profile chips on the parents in the hero (Tony, 25 Nov DM: "little profiles over the people standing there
     talking"). Each chip is placed in the photo's own pixels and mapped through background-size: cover, so it stays on
     the same person at every width. Each avatar is a front-facing portrait based on that parent's hero crop.
     face: portrait asset basename · wide / tall: [x, y] of the chip's centre-top in each photo
     (tall = the portrait photo phones use; null = not shown there, two chips are enough on a phone). ── */
  const PEOPLE = [
    { n: "Dan Ellis", s: "Owen’s dad · 1st Grade", face: "dan", wide: [0.535, 0.47], tall: [0.26, 0.45] },
    { n: "Jess Moreno", s: "Lily’s mom · 1st Grade", face: "jess", wide: [0.618, 0.635], tall: null },
    { n: "Grace Lin", s: "Theo’s mom · Kindergarten", face: "grace", wide: [0.792, 0.455], tall: [0.66, 0.24], tag: "New" },
    { n: "Ben Carter", s: "Ava’s dad · 1st Grade", face: "ben", wide: [0.897, 0.32], tall: null },
  ];
  const IMG = { wide: [2400, 1356], tall: [1122, 1402] };
  const hero = document.querySelector("[data-hero]"), photo = document.querySelector("[data-photo]"), tags = document.querySelector("[data-tags]");
  /* explore, 26 Nov: ?hero=kid swaps in the photo with Ben's daughter Ava (Tony: put a kid in the photo), with its own
     image sizes and chip anchors. The default hero is unchanged. */
  if (hero && new URLSearchParams(location.search).get("hero") === "kid") {
    hero.classList.add("kid");
    Object.assign(IMG, { wide: [1280, 720], tall: [660, 720] });
    const KID = { dan: [[0.5, 0.42], [0.2, 0.4]], jess: [[0.62, 0.68], null], grace: [[0.72, 0.3], [0.68, 0.36]], ben: [[0.9, 0.3], null] };
    PEOPLE.forEach((p) => { [p.wide, p.tall] = KID[p.face]; });
  }
  if (hero && photo && tags) {
    tags.innerHTML = PEOPLE.map((p, i) => `<span class="tag" style="--i:${i}"><img class="av" src="${A}hero-faces/${p.face}-front.webp" alt=""><span class="tx"><b>${p.n}</b><small>${p.s}</small></span>${p.tag ? `<em>${p.tag}</em>` : ""}</span>`).join("");
    const chips = [...tags.children];
    const place = () => {
      const cs = getComputedStyle(photo), tall = cs.backgroundImage.includes("portrait");
      const [iw, ih] = IMG[tall ? "tall" : "wide"];
      const W = photo.offsetWidth, H = photo.offsetHeight;
      Object.assign(tags.style, { left: `${photo.offsetLeft}px`, top: `${photo.offsetTop}px`, width: `${W}px`, height: `${H}px` });
      const [px, py] = cs.backgroundPosition.split(" ").map((v) => parseFloat(v) / 100);
      const k = Math.max(W / iw, H / ih), dw = iw * k, dh = ih * k, ox = (W - dw) * px, oy = (H - dh) * py;
      // chips scale with the photo (13px at a 1440 wide frame), so they never outgrow the people
      tags.style.fontSize = `${Math.min(14, Math.max(10, 13 * dh / 864)).toFixed(2)}px`;
      const inset = photo.parentElement, copy = inset.querySelector(".copy");
      const minX = -photo.offsetLeft + 12, maxX = -photo.offsetLeft + inset.clientWidth - 12;
      const side = getComputedStyle(inset).flexDirection !== "column";   // copy beside the photo, not under it
      const copyR = side && copy ? Math.max(...[...copy.children].map((e) => e.offsetLeft + e.offsetWidth)) - photo.offsetLeft + 20 : -Infinity;
      chips.forEach((c, i) => {
        const at = PEOPLE[i][tall ? "tall" : "wide"];
        c.hidden = !at;
        if (!at) return;
        const w = c.offsetWidth;
        const x = Math.min(maxX - w / 2, Math.max(minX + w / 2, copyR + w / 2, ox + at[0] * dw));
        c.style.left = `${x.toFixed(1)}px`; c.style.top = `${(oy + at[1] * dh).toFixed(1)}px`;
      });
    };
    new ResizeObserver(place).observe(photo);
    addEventListener("resize", place);
    place();
    setTimeout(() => tags.classList.add("in"), 500);
    /* the photo drifts away from the pointer and the chips ride with it (touch and reduced motion: still) */
    if (!reduce.matches && matchMedia("(pointer: fine)").matches) {
      hero.addEventListener("pointermove", (e) => {
        const r = hero.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        photo.style.transform = tags.style.transform = `scale(1.06) translate(${-x * 16}px, ${-y * 10}px)`;
      });
      hero.addEventListener("pointerleave", () => { photo.style.transform = tags.style.transform = ""; });
    }
  }
  void narrow;
})();
