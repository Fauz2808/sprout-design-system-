/* Website v3 · Option C (26 Nov). Only Option C's own motion; the shared parts (hero chips, notification ring, Daily
   Brief sheet, directory profile, carpool demo, Live Activity, Join Sprout) come from home-v3.js and assist-scrolly.js.
   Every moment plays while it is on screen, resets when it leaves, and shows its last frame under reduced motion. */
(() => {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const onView = (el, enter, leave, threshold = 0.45) => new IntersectionObserver(([e]) => (e.isIntersecting ? enter() : leave()), { threshold }).observe(el);

  /* 1 · the last hero chip cycles through what Assist does, icon and word together */
  const chip = document.querySelector("[data-cycle]");
  if (chip) {
    /* data-words="word:icon,…" overrides the list (the merged page adds birthdays and sports, Tony 26 Nov US) */
    const words = chip.dataset.words ? chip.dataset.words.split(",").map((w) => w.split(":")) : [["carpools", "carpool"], ["sitters", "sitter"], ["playdates", "club"]];
    const word = chip.querySelector(".w"), icon = chip.querySelector("img");
    let i = 0;
    setInterval(async () => {
      if (reduce.matches || document.hidden) return;
      chip.classList.add("swap");
      await wait(260);
      i = (i + 1) % words.length;
      word.textContent = words[i][0];
      icon.src = `./assets/illus/${words[i][1]}.webp`;
      chip.classList.remove("swap");
    }, 2600);
  }

  /* 1 · the audience cards: the to-dos check themselves off; the update sends itself */
  const runs = new WeakMap();
  const loop = (el, play, reset) => {
    let token = 0;
    onView(el, async () => {
      const me = ++token;
      if (reduce.matches) { await play(() => false, true); return; }
      while (me === token) { reset(); await play(() => me !== token, false); if (me !== token) break; await wait(1600); }
    }, () => { token++; if (!reduce.matches) reset(); }, 0.4);
    runs.set(el, true);
  };
  document.querySelectorAll(".c-mini-list").forEach((list) => {
    const rows = [...list.querySelectorAll(".c-mini-row:not(.inv)")];
    loop(list, async (stop, still) => {
      for (const r of rows) { if (!still) await wait(1100); if (stop()) return; r.classList.add("done"); }
      if (!still) await wait(2600);
    }, () => rows.forEach((r) => r.classList.remove("done")));
  });
  document.querySelectorAll(".c-mini-update").forEach((box) => {
    loop(box, async (stop, still) => {
      if (!still) await wait(1400); if (stop()) return;
      box.classList.add("s1");
      if (!still) await wait(260); if (stop()) return;
      box.classList.add("s2");
      if (!still) await wait(2600);
    }, () => box.classList.remove("s1", "s2"));
  });

  /* an email travelling from its inbox row to its slot in the brief, as a small card */
  async function fly(panel, from, to, html) {
    const p = panel.getBoundingClientRect(), a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
    const g = document.createElement("span");
    g.className = "m-ghost";
    g.innerHTML = html || `<img src="./assets/gmail.svg" alt="">${from.querySelector("em").textContent}`;
    panel.append(g);
    const gw = g.offsetWidth, gh = g.offsetHeight;
    const x0 = a.left - p.left + Math.max(0, (a.width - gw) / 2), y0 = a.top - p.top + (a.height - gh) / 2;
    const x1 = b.left - p.left + (b.width - gw) / 2, y1 = b.top - p.top + (b.height - gh) / 2;
    g.style.left = `${x0}px`; g.style.top = `${y0}px`;
    const dx = x1 - x0, dy = y1 - y0;
    await g.animate([
      { transform: "translate(0, 0) scale(1)", opacity: 1 },
      { transform: `translate(${dx * 0.5}px, ${dy * 0.5 - 26}px) scale(1.06)`, opacity: 1, offset: 0.55 },
      { transform: `translate(${dx}px, ${dy}px) scale(.9)`, opacity: 0 },
    ], { duration: 760, easing: "cubic-bezier(.65, 0, .35, 1)", fill: "forwards" }).finished.catch(() => {});
    g.remove();
  }

  /* 3 · one UI moment per step */
  const moments = {
    /* Gmail connects, the inbox comes in, Sprout reads it row by row, and each picked email flies into its slot in
       the Daily Brief (Ahmad, 26 Nov: "show how the reading emails turn into to-dos"). */
    async read(el, stop, still) {
      const mails = [...el.querySelectorAll(".m-mail")], slots = [...el.querySelectorAll("[data-slot]")];
      const mark = (m) => m.classList.add(m.dataset.to ? "hit" : "done");
      if (still) { el.classList.add("s1", "s2", "s3", "s4"); mails.forEach(mark); slots.forEach((s) => s.classList.add("in")); return; }
      await wait(600); if (stop()) return; el.classList.add("s1");
      await wait(1000); if (stop()) return; el.classList.add("s2");
      await wait(800); if (stop()) return; el.classList.add("s3");
      for (const m of mails) {
        m.classList.add("scan"); await wait(420); if (stop()) return;
        m.classList.remove("scan"); mark(m); await wait(160);
      }
      await wait(300);
      for (const m of mails.filter((x) => x.dataset.to)) {
        if (stop()) return;
        const slot = slots[+m.dataset.to];
        await fly(el, m, slot);
        if (stop()) return;
        m.classList.add("sent"); slot.classList.add("in");
        await wait(260);
      }
      if (!stop()) el.classList.add("s4");
    },
    /* both sides of a carpool ask (Ahmad, 26 Nov): Dana asks, Priya gets it in the team chat, taps yes, Dana sees it */
    async ask(el, stop, still) {
      if (still) { el.classList.add("s1", "s2", "s3", "s4"); return; }
      const post = el.querySelector(".rx-posted"), card = el.querySelector(".rx-b .ride"), yes = el.querySelector(".ride .go"), done = el.querySelector(".rx-a .rx-log");
      await wait(900); if (stop()) return; el.classList.add("s1");
      await wait(1000); if (stop()) return;
      /* phones show one phone at a time, so the hand-off is a swap instead of a flight */
      const narrow = matchMedia("(max-width: 820px)").matches;
      if (narrow) await wait(500); else await fly(el, post, el.querySelector(".rx-b .rx-log"), `<img src="./assets/illus/carpool.webp" alt="" style="width:18px">Ride for Jake · Sat 9:30`);
      if (stop()) return;
      el.classList.add("s2");
      await wait(1700); if (stop()) return; el.classList.add("tap");
      await wait(320); if (stop()) return; el.classList.remove("tap"); el.classList.add("s3");
      await wait(700); if (stop()) return;
      if (narrow) await wait(1100); else await fly(el, card, done, `<img src="./vendor/assist-story/art/priya.webp" alt="" style="width:16px;height:16px;border-radius:50%">Priya: I can drive`);
      if (stop()) return;
      el.classList.add("s4");
    },
    async invite(el, stop, still) { el.classList.add("s1"); if (!still) await wait(1100); if (!stop()) el.classList.add("s2"); },
    async update(el, stop, still) {
      const t = el.querySelector("[data-type]"), text = t.dataset.type;
      if (still) { t.textContent = text; el.classList.add("s1", "s2"); return; }
      for (let i = 1; i <= text.length; i++) { if (stop()) return; t.textContent = text.slice(0, i); await wait(28); }
      el.classList.add("s1"); await wait(700); if (stop()) return;
      el.classList.add("s2");
    },
    async rsvp(el, stop, still) {
      const n = el.querySelector("[data-count]"), to = +n.dataset.count;
      if (still) { n.textContent = to; return; }
      await wait(500);
      for (let v = 0; v <= to; v++) { if (stop()) return; n.textContent = v; await wait(70 + v * 6); }
    },
  };
  const resets = {
    read(el) {
      el.querySelectorAll(".m-mail").forEach((m) => m.classList.remove("scan", "hit", "done", "sent"));
      el.querySelectorAll("[data-slot]").forEach((s) => s.classList.remove("in"));
      el.querySelectorAll(".m-ghost").forEach((g) => g.remove());
    },
    update(el) { el.querySelector("[data-type]").textContent = ""; },
    rsvp(el) { el.querySelector("[data-count]").textContent = "0"; },
  };
  document.querySelectorAll("[data-moment]").forEach((el) => {
    const kind = el.dataset.moment;
    let token = 0;
    const reset = () => { el.classList.remove("s1", "s2", "s3", "s4", "tap"); el.querySelectorAll(".m-ghost").forEach((g) => g.remove()); resets[kind]?.(el); };
    onView(el, () => { const me = ++token; reset(); moments[kind](el, () => me !== token, reduce.matches); }, () => { token++; if (!reduce.matches) reset(); });
  });

  /* 3 · Parents / Room parents */
  const tabs = [...document.querySelectorAll(".c-toggle [role=tab]")];
  const select = (tab) => tabs.forEach((t) => {
    const on = t === tab;
    t.setAttribute("aria-selected", on); t.tabIndex = on ? 0 : -1;
    document.getElementById(t.getAttribute("aria-controls")).hidden = !on;
  });
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => select(t));
    t.addEventListener("keydown", (e) => {
      const j = { ArrowRight: i + 1, ArrowLeft: i - 1 }[e.key];
      if (j === undefined) return;
      const next = tabs[(j + tabs.length) % tabs.length]; select(next); next.focus();
    });
  });

  /* 6 · the closing row on phones drifts in a loop, so it needs its cards twice */
  const fan = document.querySelector(".c-fan");
  if (fan) [...fan.children].forEach((c) => { const d = c.cloneNode(true); d.classList.add("dup"); fan.append(d); });
})();
