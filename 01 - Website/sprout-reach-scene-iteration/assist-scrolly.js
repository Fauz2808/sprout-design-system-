/* Option B runs the existing Carpool happy path inside the phone while it is visible. */
(() => {
  const section = document.querySelector("[data-scrolly]");
  if (!section) return;
  const film = section.querySelector(".film");
  const caption = section.querySelector("[data-step-cap]");
  const dots = [...section.querySelectorAll("[data-step-dots] i")];
  const carpool = section.querySelector(".sly-tile.on");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const steps = [
    { cap: "One ride, Saturday at 9:30.", taps: [["button", "^One time$"], ["button", "^Next$"]] },
    { cap: "From home to soccer, one way.", taps: [['[data-k="home"]', ""], ['[data-k="soccer"]', ""], [".ua-row", "^One way"]] },
    { cap: "Ask Jake’s team. Priya said yes.", taps: [["button", "^Post in "]] },
  ];
  /* parked: { tile: 0, kind: "playdate", echo: "Plan a playdate", steps: [
       { cap: "Maya, Saturday 2–4 PM, at our place.", taps: [["button", "^Next$"]] },
       { cap: "Pick Lily’s parents and send it.", taps: [[".pg-t", "Ana and Ben"], ["button", "^Message Ana"]] },
       { cap: "They said yes. The playdate is set.", taps: [], result: [".bub", "It’s set"] }] },
     { tile: 1, kind: "sitterC1", echo: "Book a sitter", steps: [
       { cap: "Tonight, 6–10 PM, for Maya and Jake.", taps: [["button", "^Next$"], ["button", "^Next ·"], ["button", "^Looks right"]] },
       { cap: "Sprout texts your sitters. Alex and Sam can do it.", taps: [["button", "^Ask Alex"]] },
       { cap: "Book Alex. Sam gets a thank-you.", taps: [["button", "^Book Alex"]], result: [".card", "Alex is booked"] }] } */
  const cues = steps.flatMap((step, index) => step.taps.map(([selector, text]) => ({
    step: index, selector, pattern: new RegExp(text, "i")
  })));
  cues.push({ step: 2, selector: ".card", pattern: /drives Jake/i, result: true });
  const ring = document.createElement("span");
  ring.className = "sly-tap";
  film.append(ring);

  let iframe, plan, target, cueIndex, elapsed, lastTick, timer, confirmed = false;
  /* Option C (data-hold-end): the demo stops on Priya's yes instead of looping, so the Live Activity beside it can play
     the whole ride; the Carpool tile replays it. */
  const holdEnd = section.hasAttribute("data-hold-end");
  let inView = false;

  function positionRing() {
    if (!target) return;
    const k = film.clientWidth / 393, r = target.getBoundingClientRect();
    ring.style.left = `${(r.left + r.width / 2) * k}px`;
    ring.style.top = `${(r.top + r.height / 2) * k}px`;
    ring.style.width = `${(r.width + 10) * k}px`;
    ring.style.height = `${(r.height + 10) * k}px`;
  }
  new ResizeObserver(() => {
    film.style.setProperty("--app-scale", String(film.clientWidth / 393));
    positionRing();
  }).observe(film);

  function present(cue) {
    target = [...plan.chat.querySelectorAll(cue.selector)].reverse().find(el =>
      !el.disabled && el.style.pointerEvents !== "none" && !el.closest("[hidden]") &&
      el.getBoundingClientRect().height && cue.pattern.test(el.textContent.trim()));
    if (!target) return;
    const chat = plan.chat, box = chat.getBoundingClientRect(), rect = target.getBoundingClientRect();
    if (rect.top < box.top + 12 || rect.bottom > box.bottom - 12) {
      chat.scrollTo({top: chat.scrollTop + rect.top - box.top - Math.max(12, (box.height - rect.height) / 2),
        behavior: reduced.matches ? "instant" : "smooth"});
    }
    if (cue.result && !confirmed) { confirmed = true; document.dispatchEvent(new CustomEvent("sprout:carpool-yes")); }
    if (reduced.matches && !cue.result) return;
    if (caption.dataset.k !== String(cue.step)) {
      caption.dataset.k = String(cue.step);
      caption.textContent = steps[cue.step].cap;
      caption.classList.remove("in");
      void caption.offsetWidth;
      caption.classList.add("in");
      dots.forEach((dot, i) => {
        dot.classList.toggle("on", i === cue.step);
        dot.classList.toggle("done", i < cue.step);
      });
    }
    iframe.style.visibility = "";
  }

  function stopClock() {
    clearInterval(timer);
    timer = null;
  }
  function tick() {
    const now = performance.now(), delta = now - lastTick;
    lastTick = now;
    if (!plan || !inView || document.hidden) return;
    const cue = cues[cueIndex];
    if (!target) {
      present(cue);
      return;
    }
    elapsed += delta;
    const hold = cue.result ? 6000 : 3200;
    carpool.style.setProperty("--fill", cue.result ? "1" : String((cueIndex + Math.min(1, elapsed / hold)) / (cues.length - 1)));
    if (cue.result && reduced.matches) { stopClock(); return; }
    if (!reduced.matches && elapsed < hold) {
      if (!cue.result && elapsed > hold - 650 && !ring.classList.contains("show")) {
        positionRing();
        ring.classList.add("show");
      }
      return;
    }
    if (cue.result) { if (holdEnd) { stopClock(); return; } startStory(); return; }
    if (!reduced.matches) {
      positionRing();
      ring.classList.remove("go"); void ring.offsetWidth; ring.classList.add("go");
    }
    ring.classList.remove("show");
    target.click();
    target = null;
    cueIndex++;
    elapsed = 0;
  }

  function startStory() {
    confirmed = false;
    document.dispatchEvent(new CustomEvent("sprout:carpool-reset"));
    iframe?.remove();
    plan = target = null;
    cueIndex = elapsed = 0;
    ring.classList.remove("show", "go");
    carpool.style.setProperty("--fill", "0");
    const frame = document.createElement("iframe");
    iframe = frame;
    frame.title = "Sprout Assist: Set up a carpool";
    frame.tabIndex = -1;
    frame.inert = true;
    frame.style.visibility = "hidden";
    frame.onload = () => {
      if (frame !== iframe) return;
      const win = frame.contentWindow, app = win.Sprout;
      if (!app?.flows?.carpool) return;
      const css = win.document.createElement("style");
      css.textContent = `.sheet{transition:none}.chat{scroll-behavior:auto;overflow-anchor:none}#toast{display:none}
        .row.indent>.status,.row.indent>.preview:not(.sms-in):not(.in),.card>.preview{display:none!important}`;
      win.document.head.append(css);
      app.pace(.02);
      plan = app.makePlan("carpool", {title: "Set up a carpool", sub: "Set up a carpool", icon: "calendar-check"});
      plan.scroll = () => {};
      app.showPlan(plan); app.openSheet(); plan.me("Set up a carpool");
      app.flows.carpool(plan).catch(e => console.error("Assist story flow", e));
    };
    frame.src = "./vendor/assist-story/runtime.html?v=20261126-oct2";
    film.insertBefore(frame, ring);
  }

  function updatePlayback() {
    stopClock();
    if (!inView || document.hidden) return;
    if (!iframe) startStory();
    lastTick = performance.now();
    timer = setInterval(tick, 80);
  }
  carpool.addEventListener("click", () => { startStory(); updatePlayback(); });
  reduced.addEventListener("change", () => {
    if (iframe && !reduced.matches) startStory();
    if (iframe && reduced.matches && !cues[cueIndex].result) iframe.style.visibility = "hidden";
    updatePlayback();
  });
  document.addEventListener("visibilitychange", updatePlayback);
  new IntersectionObserver(([entry]) => {
    inView = entry.isIntersecting && entry.intersectionRatio >= .25;
    updatePlayback();
  }, {threshold: [0, .25], rootMargin: "-64px 0px 0px"}).observe(film);
})();

/* A separate section lets parents follow the confirmed ride at their own reading pace. */
(() => {
  const lock = document.querySelector(".ride-lock");
  if (!lock) return;
  const card = lock.querySelector(".la-card");
  const time = lock.querySelector(".ride-time");
  const title = card.querySelector(".l1");
  const detail = card.querySelector(".l2");
  const stops = [
    { time: time.textContent, title: title.textContent, detail: detail.textContent },
    { time: "9:30", title: "Jake is on the way", detail: "Priya is driving him to soccer" },
    { time: "9:42", title: "Jake was dropped off", detail: "At soccer with his team" },
  ];
  const pickup = 2800, departure = 4100, dropoff = 8600;
  let step = 0;
  let elapsed = 0;
  let started = 0;
  let frame = 0;
  let inView = false;
  /* Option C (Ahmad, 26 Nov): the Live Activity only starts once the carpool is agreed. Until then the card waits on
     the request; Priya's yes drops a confirmation banner on the Lock Screen, then the ride plays. */
  const waits = lock.hasAttribute("data-wait");
  const banner = lock.querySelector(".la-banner");
  let armed = !waits;
  function waiting() {
    armed = false; cancelAnimationFrame(frame); frame = 0; elapsed = 0;
    card.classList.add("waiting"); banner?.classList.remove("show");
    time.textContent = "9:12"; title.textContent = "No driver yet"; detail.textContent = "Once a parent says yes, the ride shows up here";
    card.style.setProperty("--progress", "0%"); step = -1;
  }
  if (waits) {
    waiting();
    document.addEventListener("sprout:carpool-reset", waiting);
    document.addEventListener("sprout:carpool-yes", () => {
      banner?.classList.add("show");
      setTimeout(() => { banner?.classList.remove("show"); card.classList.remove("waiting"); armed = true; elapsed = 0; render(0); play(); }, reduced.matches ? 0 : 2400);
    });
  }
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");

  function render(ms) {
    const index = ms < departure ? 0 : ms < dropoff ? 1 : 2;
    if (index !== step) {
      step = index;
      const stop = stops[index];
      time.textContent = stop.time;
      title.textContent = stop.title;
      detail.textContent = stop.detail;
    }
    let progress = 50;
    if (reduced.matches) {
      progress = [12, 50, 100][index];
    } else if (ms < pickup) {
      progress = 12 + 38 * ms / pickup;
    } else if (ms >= departure) {
      progress += 50 * (ms - departure) / (dropoff - departure);
    }
    card.style.setProperty("--progress", progress + "%");
  }

  function tick(now) {
    elapsed = Math.min(dropoff, Math.max(0, now - started));
    render(elapsed);
    frame = elapsed < dropoff ? requestAnimationFrame(tick) : 0;
  }

  function play() {
    cancelAnimationFrame(frame);
    if (!armed) return;
    if (!inView || document.hidden || elapsed === dropoff) return;
    started = performance.now() - elapsed;
    frame = requestAnimationFrame(tick);
  }

  new IntersectionObserver(([entry]) => {
    inView = entry.intersectionRatio >= .8;
    if (!entry.isIntersecting && armed) {
      elapsed = 0;
      render(0);
    }
    play();
  }, { threshold: [0, .8], rootMargin: "-64px 0px 0px" }).observe(card);
  document.addEventListener("visibilitychange", play);
  reduced.addEventListener("change", () => render(elapsed));
})();
