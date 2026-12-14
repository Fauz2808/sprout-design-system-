/* Website v3, B with the best of C (27 Nov; Tony, 26 Nov US standup). Only this page's own motion: in "Sprout carries
   the mental load", Gmail connects, Sprout reads the inbox, picks the school and party emails (the sale stays in the
   inbox), and each one lands in the real Daily Brief on the phone (built by home-v3.js). Then "One brief, both parents"
   lights up and the phone is there to tap. It plays once, the first time the section is on screen, so a parent who has
   started tapping the brief is never reset; leaving mid-play restarts it next time. Reduced motion shows the end state. */
(() => {
  const stage = document.querySelector("[data-mail]");
  const app = stage && stage.querySelector("[data-story] .st-app");
  if (!app) return;
  const sec = stage.closest("section");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  const wait = (ms) => new Promise((r) => setTimeout(r, ms));
  const mails = [...stage.querySelectorAll(".m-mail")];
  const slots = [...app.querySelectorAll(".st-todo"), app.querySelector(".db2-inv")];
  const INV = "./assets/v2/inv-bday.webp", GMAIL = "./assets/gmail.svg";

  const reset = () => {
    stage.classList.remove("s1", "s2", "s3", "s4");
    sec.classList.remove("landed");
    mails.forEach((m) => m.classList.remove("scan", "hit", "done", "sent"));
    slots.forEach((s) => { s.classList.remove("mw-hold", "flash"); s.classList.add("mw"); s.inert = true; });
    stage.querySelectorAll(".m-ghost").forEach((g) => g.remove());
    const sc = app.querySelector("[data-brief-scroll]");
    if (sc && !touched) sc.scrollTop = 0;
  };
  const finish = () => {
    stage.classList.add("s1", "s2", "s3", "s4");
    mails.forEach((m) => m.classList.add(m.dataset.to ? "sent" : "done"));
    slots.forEach((s) => { s.classList.remove("mw", "mw-hold"); s.inert = false; });
    sec.classList.add("landed");
  };

  /* an email travels from its inbox row to its row in the brief, as a small card */
  async function fly(from, to, html) {
    const p = stage.getBoundingClientRect(), a = from.getBoundingClientRect(), b = to.getBoundingClientRect();
    const g = document.createElement("span");
    g.className = "m-ghost";
    g.innerHTML = html;
    stage.append(g);
    const gw = g.offsetWidth, gh = g.offsetHeight;
    const x0 = a.left - p.left + Math.max(0, (a.width - gw) / 2), y0 = a.top - p.top + (a.height - gh) / 2;
    const x1 = b.left - p.left + (b.width - gw) / 2, y1 = b.top - p.top + (b.height - gh) / 2;
    Object.assign(g.style, { left: `${x0}px`, top: `${y0}px` });
    const dx = x1 - x0, dy = y1 - y0;
    await g.animate([
      { transform: "translate(0, 0) scale(1)", opacity: 1 },
      { transform: `translate(${dx * 0.5}px, ${dy * 0.5 - 28}px) scale(1.05)`, opacity: 1, offset: 0.6 },
      { transform: `translate(${dx}px, ${dy}px) scale(.9)`, opacity: 0 },
    ], { duration: 820, easing: "cubic-bezier(.65, 0, .35, 1)", fill: "forwards" }).finished.catch(() => {});
    g.remove();
  }

  async function play(stop) {
    await wait(500); if (stop()) return; stage.classList.add("s1");               // Gmail connects
    await wait(900); if (stop()) return; stage.classList.add("s2", "s3");         // Sprout reads the inbox
    for (const m of mails) {
      m.classList.add("scan"); await wait(440); if (stop()) return;
      m.classList.remove("scan"); m.classList.add(m.dataset.to ? "hit" : "done"); await wait(150);
    }
    await wait(250);
    for (const m of mails.filter((x) => x.dataset.to)) {
      if (stop()) return;
      const slot = slots[+m.dataset.to], inv = slot.classList.contains("db2-inv");
      slot.classList.add("mw-hold"); slot.classList.remove("mw");                 // make room in the list first
      await wait(380); if (stop()) return;
      await fly(m, slot, inv ? `<img class="inv" src="${INV}" alt="">Ava’s birthday party` : `<img src="${GMAIL}" alt="">${m.querySelector("em").textContent}`);
      if (stop()) return;
      m.classList.replace("hit", "sent");
      slot.classList.remove("mw-hold"); slot.classList.add("flash"); slot.inert = false;
      await wait(300);
    }
    if (stop()) return;
    stage.classList.add("s4");
    await wait(500); if (stop()) return;
    sec.classList.add("landed");
    reveal(stop);
    return true;
  }

  /* Ahmad, 14 Dec: the brief scrolls in the phone like the app, so once the emails have landed it glides down to
     Upcoming events, holds, and comes back to the to-dos. Timed, not scroll-driven; a parent touching the phone stops it. */
  const scroller = app.querySelector("[data-brief-scroll]");
  let touched = false;
  ["pointerdown", "wheel", "touchstart", "keydown"].forEach((t) => app.addEventListener(t, () => { touched = true; }, { passive: true }));
  const glide = (to, ms) => new Promise((done) => {
    const from = scroller.scrollTop, t0 = performance.now();
    const step = (now) => {
      if (touched) return done();
      const t = Math.min(1, (now - t0) / ms), e = t < .5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2;
      scroller.scrollTop = from + (to - from) * e;
      t < 1 ? requestAnimationFrame(step) : done();
    };
    requestAnimationFrame(step);
  });
  async function reveal(stop) {
    if (!scroller) return;
    const head = [...scroller.querySelectorAll(".db2-sh")].find((h) => /Upcoming/.test(h.textContent));
    if (!head) return;
    await wait(1600); if (stop() || touched) return;
    await glide(head.offsetTop - 8, 1500); if (stop() || touched) return;
    await wait(2600); if (stop() || touched) return;
    await glide(0, 1300);
  }

  let token = 0, done = false;
  reset();
  if (reduce.matches) { finish(); return; }
  new IntersectionObserver(([e]) => {
    if (done) return;
    if (!e.isIntersecting) { token++; reset(); return; }
    const me = ++token;
    reset();
    play(() => me !== token).then((ok) => { if (ok && me === token) done = true; });
  }, { threshold: 0.45 }).observe(stage);
})();
