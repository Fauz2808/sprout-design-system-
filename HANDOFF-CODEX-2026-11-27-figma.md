# Handoff to Codex · 27 Nov 2026 · latest Assist flows and website v3 into Figma

## Read first, in this order

1. `AGENTS.md` (repo root) and `08 - Generated Screens/AI Assist/task-first-assist/AGENTS.md`. Binding.
2. This file, all of it, before touching Figma.
3. `HANDOFF-CODEX-2026-11-19-figma.md`, section **Capture pipeline** and **Gotchas**. Same pipeline, same helper. Do not
   redo the tasks in that file; they are finished.
4. `MEETING-2026-11-27-tasks.md` (Bahasa Indonesia) for why each change was made.

`TFA/` = `08 - Generated Screens/AI Assist/task-first-assist/`. `WEB/` = `01 - Website/sprout-reach-scene-iteration/`.
Branch: stay on `assist/sitter-date-night-map`. Do not commit, push or deploy. Do not edit any file in `TFA/app/` or
`WEB/`: both are finished and approved (Ahmad, 27 Nov). This task only copies them into Figma.

**AGENTS.md says "Do not edit Figma". This handoff is the exception Ahmad asked for: you edit Figma, and only the
nodes this file names.** Everything else in the Figma file is read-only.

## The goal

Figma matches what is live today, so Ahmad can hand links to Syed (app) and Mohit (website). Two parts:

- **A · Assist flows:** the Exploration sections for each Assist flow match the live prototype, step for step.
  Known changes since the last capture: Playdate (first card split in two, today) and Book a sitter (summary above the
  sitter choice, 26 Nov). Other flows: compare and report; recapture only with Ahmad's yes.
- **B · Website v3:** a new section with the merged home page (Version B with the best of C) at desktop and phone.

Figma file `EhpRiGZ5eJnBb132X9zewg` ("Sprout Design (Prod)"). Pages: Exploration `142:8499`, Landing Page
`252:13655`, Archive `2:6776`. **Address every node by ID, never by name.** Names repeat in this file.

Edit in the browser, not the desktop app: open `https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg` and use
`window.figma` (appears 10–20 s after load). `page.loadAsync()` before touching another page. Before any write,
save the before-state (node IDs, names, x/y, children IDs of every section you will touch) to
`out/figma-handoff-2026-11-27/before.json`.

## Sources (the truth to copy)

| What | Local route | Public link |
|---|---|---|
| Playdate | `http://localhost:4330/playdate/` | https://sprout-assist-tasks.vercel.app/playdate/ |
| Book a sitter (saved sitters) | `http://localhost:4330/book-a-sitter-saved/` | https://sprout-assist-tasks.vercel.app/book-a-sitter-saved/ |
| Every other flow | `http://localhost:4330/<route>/` (routes in `TFA/build.py` `ROUTES`) | same path on the public link |
| Website v3 | `http://localhost:4320/home-v3-carpool` | https://sprout-reach-scene-iteration.vercel.app/home-v3-carpool.html |

Assist local server: see the 19 Nov pipeline (`python3 build.py`, copy `tools/figma-capture-helper.js` to `site/cap.js`,
serve `site/` on 4330). Website local server:

```bash
cd "/Users/ahmadfauzanazhim/Sprout/01 - Website/sprout-reach-scene-iteration" && npx serve -p 4320 .
```

## Tasks, in this order

### 1 · Map what is in Figma now (read only)

On Exploration `142:8499`, find the Sprout Assist row and every flow section in it (Home, Playdate, Book a sitter,
Carpool, Date night, Birthday, After school, Tutoring, Sports, and the 23 Nov sections `16539:59346`, `16539:59361`,
`16539:59376`, `16539:59391`). For each section: ID, name, About card ID, frame IDs in x order with their names.
Write it to `out/figma-handoff-2026-11-27/map.md`.

**Done when:** `map.md` lists every section and frame. Nothing in Figma changed yet.

### 2 · Playdate: replace the first step with two

What changed (`TFA/app/sitter-v3.js`, `X.flows.playdate`): the old first card held kids, day, times, place and pickup in
one card. Now:

- **Card 1** "Plan a playdate for Maya" (title follows the kids picked): For (Maya / Jake chips), day strip, Quick
  options, From, Until, duration line, **Next**. Sprout's line above it: "Fun. Who's it for, and when? Then I'll message
  the other parent for you."
- **Card 2** "Where should they play?" (eyebrow "Playdate · Sat, Aug 1"): Our place / A park / Lunch spot / Somewhere
  else chips, the "We can pick up and drop off" row, **Next · Pick a parent**.
- Everything after card 2 is unchanged ("Which parent should I message?" onward).

Change:
- Capture the new steps on the happy path (defaults: Maya, Sat Aug 1, 2–4 PM, Our place, pickup off) at 393 × 852:
  PD·01 card 1 in view, PD·02 card 2 in view. Then recapture every later step once (the chat history above them now
  contains two cards, so the old frames are stale): parent picked, invite sent, confirmed, and so on, matching the
  number of old PD frames after the first.
- Name `PD·NN <what the step shows>`, file into the Playdate section at `x = 200 + i × 553, y = 240`, grow the section
  to its frames + 200.
- Move the old PD frames to Archive `2:6776` (do not delete). Keep their names, add ` · old 27 Nov` at the end.

Do not: change the About card text beyond the step count, or invent a frame for a branch the prototype does not show.

Check: open each new frame next to the live route at the same step; texts and order match.

### 3 · Book a sitter: the summary above the sitters

What changed (26 Nov): on **Who should I ask?** the card now shows the date, time and kids' names above the three
sitters, so the parent does not scroll back up. Route: `/book-a-sitter-saved/`, tap **Looks right**.

Change: compare that step in the Book a sitter section with the route. If the Figma frame has no summary, recapture
only that step (same name, same position; old frame to Archive with ` · old 27 Nov`). If it already matches, change
nothing and say so.

### 4 · Every other Assist flow: compare, report, do not recapture

For each remaining section, walk its route on the happy path and compare frame by frame (titles, buttons, card order,
copy). Write differences to the report as `Section · frame ID · what differs`. **Do not recapture without Ahmad's yes.**

### 5 · Website v3: a new section on the Landing Page page

On Landing Page `252:13655`, to the right of everything that is there now (200 gap), create one section named
`Website v3 · B with C · 27 Nov` with two rows:

- Row 1, desktop at 1440 wide: one frame per page section, in page order, 200 apart.
- Row 2, phone at 393 wide: the same sections, same order.

Page sections (ids in `WEB/home-v3-carpool.html`) and the state to capture:

| # | id | Frame name | State to capture |
|---|---|---|---|
| 1 | `#home` | `Web·01 Hero` | as loaded; chip line shows "carpools" |
| 2 | `#problem` | `Web·02 Mental load` | notifications visible (see gotchas) |
| 3 | `#brief` | `Web·03 Daily Brief` | **end state**: all emails landed, "In your brief" labels on the inbox; on phone the inbox has slid away |
| 4 | `#assist` | `Web·04 Assist` | the carpool demo at "Priya drives Jake" (see the iframe gotcha) |
| 5 | `#carpool-live` | `Web·05 Live Activity` | first state, "1 min until pickup" |
| 6 | `#community` | `Web·06 Community` | directory on Sarah Baker's profile (Emma, Henry), class chat tile |
| 7 | `#join` | `Web·07 Close` | faces visible |

Plus the header bar once per row as `Web·00 Header`.

Change: capture each section element (not the whole page) with `generate_figma_design`, move the frame into the new
section, name it. Do not redraw anything by hand.

Check: each frame next to the live page at the same width; copy matches exactly. Key copy to verify:
- Hero line: "Sprout keeps the week, the class and the carpools in one place."
- Mental load: "And somehow it all lives in your head."
- Daily Brief: "Connect your email." / "Sprout connects to your email and turns them into family to-dos in your daily
  brief." and "One brief, both parents." / "Just open Sprout and each parent sees all the family to-dos, events, and
  activities."
- Assist: "Introducing Sprout Assist. It handles the back-and-forth for playdates, babysitters and carpools."
- Close: "When parents bond, childhoods flourish" / "Sprout is free for parents."

### 6 · Local styles only (every frame you filed)

Ahmad's hard rule. For every frame from tasks 2, 3 and 5:

- fills and strokes: bind to the local color variable with the same value (semantic first). Captures bind some colors
  to LIBRARY variables (Background/Primary, Border/Brand); remap those to local ones.
- text: apply the nearest local text style (Heading/1–6, Paragraph/1–3, Subhead/1–3, Caption/1–3) by family, size and
  weight. Do not call `loadFontAsync` per node (hangs on SF Pro); `setTextStyleIdAsync` is enough.
- effects: local effect styles only (Shadow Up/Down/M/L).
- never import a library style, never create a variable or style.
- after binding, check translucent fills kept their alpha (`setBoundVariableForPaint` resets paint opacity to 1:
  re-apply it), and that fixed-height parents did not start clipping text (set them to hug).

Report counts per section: bound / no local match. Expected exceptions: Phosphor icon glyphs, iOS status-bar and
lock-screen clock (SF Pro), photos.

## Gotchas (each one cost a recapture before)

- **Iframes are not captured.** The website's Assist phone (`#assist .film`) is an iframe made by
  `WEB/assist-scrolly.js:120`. Capture its content as its own frame instead: drive the website to "Priya drives Jake",
  then capture the iframe's own page (its `src`, open it in its own tab at 393 × 852) and place that frame on the
  phone screen in `Web·04 Assist`. If that does not work, stop and report BLOCKED for that frame only.
- **Entrance animations capture at opacity 0.** Before each capture inject
  `*{animation:none!important;transition:none!important}`. For `#problem` the notifications are animated
  (`.ml-th`); after injecting, set every `.ml-th` to `opacity:1;transform:translate(-50%,-50%)` so they sit in their
  spots.
- **The Daily Brief end state needs the animation to finish first** (`home-merge.js`, about 9 s after the section is in
  view). Wait until `#brief` has class `landed`, then inject the no-animation CSS, then capture.
- Captures land at page root, not in the target section: move them.
- Wait for `generate_figma_design` to report processing or completed **before** navigating or reloading.
- A screenshot right after a state change can be stale; wait ~400 ms.
- `npx serve` drops `?query` on `.html` URLs; use `/home-v3-carpool` (no `.html`) locally.
- Strip non-ASCII from any text you return from `use_figma` (U+2028 in names breaks the stream).
- Never edit frames outside the sections named here. Never use `findOne` on a whole page or frame to pick a node.

## If something is unclear

Stop that task, write the question under "Open questions" at the bottom of this file, mark the task BLOCKED or
NEEDS_CONTEXT, and continue with the next task. Do not invent a frame, a state or a layout to fill a gap.

## Report (what Ahmad needs back)

```
Playdate:          https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/Sprout-Design--Prod-?node-id=<section>
Book a sitter:     ...node-id=<section>
Website v3:        ...node-id=<section>
```

Then: per task DONE / DONE_WITH_CONCERNS / BLOCKED / NEEDS_CONTEXT; frames added, moved to Archive (old and new IDs);
the task 4 difference list; the task 6 audit counts; anything you could not do and why. Tick the matching boxes in
`MEETING-2026-11-27-tasks.md` under a new heading "Figma (Codex, 27 Nov)" with one line each.

If a tool you need is missing (no Figma MCP `generate_figma_design`, no browser), stop and report BLOCKED with what is
missing. Do not rebuild screens by hand in Figma as a substitute.

## Open questions

Resolved by Ahmad. File the approved Class Chat screen on Design (Prod), page `0:1`. For each replacement, move the superseded frame to Archive `2:6776` and preserve its node ID. Verify the replacement before moving the original.

Ahmad’s mobile frame correction, 27 Nov. On the full-screen Assist task entry, reserve the top safe area for time, cellular signal, Wi-Fi and battery. Center the black home indicator in the bottom safe area. Check all nine tile icons and labels against the approved row alignment, and remove imported icon drop shadows. Verify the rendered frame at 393 × 852.
