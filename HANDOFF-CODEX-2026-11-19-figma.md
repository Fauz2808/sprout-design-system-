# Handoff to Codex · 19 Nov 2026 · Sprout Assist flows into Figma

## Read first, in this order

1. `AGENTS.md` (repo root) and `08 - Generated Screens/AI Assist/task-first-assist/AGENTS.md`. Binding.
2. This file, all of it, before touching Figma.
3. `MEETING-2026-11-19-tasks.md` (what Tony asked for on 19 Nov; the Figma notes are under L1).

Below, `TFA/` = `08 - Generated Screens/AI Assist/task-first-assist/`. Branch: stay on `assist/sitter-date-night-map`.
Do not commit, push or deploy. Do not edit any file in `TFA/app/`: the prototype is finished and approved, this task only
copies it into Figma.

## The goal

Ahmad hands Figma links to Syed so he can build the new Sprout Assist. Every updated Assist flow gets its own section on
the Exploration page, one frame per step, named in order, with the 8-tile home wired to each flow's first frame. When
done, report the section links (format at the bottom).

Figma file `EhpRiGZ5eJnBb132X9zewg` ("Sprout Design (Prod)"), page Exploration `142:8499`, row ① section `15712:52840`.
**Address every node by ID, never by name.** Names repeat in this file.

## Where it stands (checked 19 Nov, end of day)

| Section | Section ID | About card | Filed frames |
|---|---|---|---|
| Sprout Assist home · 8 tiles | `16340:95285` | `16340:95271` | A·1 `16333:78925`, D·1 `16333:79421`, A·1 Closed `14892:36244` |
| Playdate | `16340:95300` | `16340:95286` | PD·01–08, complete |
| Book a sitter | `16340:95315` | `16340:95301` | BS·01–11, BS·13–24. **BS·12 missing** |
| Date night | `16340:95330` | `16340:95316` | DN·01–07. DN·08–10 missing |
| Birthday | `16340:95345` | `16340:95331` | BD·01–08. BD·09–13 missing |
| After school | `16340:95360` | `16340:95346` | empty |
| Tutoring | `16340:95375` | `16340:95361` | empty |

Every filed frame ID ends in `:59349` (for example PD·01 = `16343:59349`, BS·01 = `16349:59349`, DN·01 = `16377:59349`,
BD·01 = `16386:59349`). Read the children of each section for the full list.

The old K4 flow `14892:33651` and its card `15713:52866` are on the Archive page `2:6776`. Leave them there.

## Tasks, in this order

### 1 · Capture the missing steps

Use the capture pipeline below. Name each frame `<CODE>·<NN> <what the step shows>` and file it into its section at
`x = 200 + i × 553, y = 240` (i = 0 for the first frame of that section), then grow the section to its frames + 200.

| Code | Route | Steps to capture |
|---|---|---|
| BS·12 | `/book-a-sitter/` | Live Activity countdown on the lock screen, "3h left with Alex". Book Alex, then move the demo clock (panel beside the phone) morning, then soon, then during. Capture the lock screen in "during". |
| DN·08–10 | `/plan-a-date-night/` | 08 table time card (pick a time) · 09 booked + "A sitter for Maya and Jake" card (Find a sitter / We're covered) · 10 "Your evening" card after We're covered, with Text Dana the plan / Done |
| BD·09–13 | `/birthdays/` | 09 the AI cover made and selected (Use this cover) · 10 the invitation card with Send invites · 11 Who should get it (class / Pick classmates / Just a link) · 12 sent: Copy link, See the invite, Done · 13 the guest invite sheet (See the invite) |
| AS·01–05 | `/after-school/` | 01 setup card (kid, days, into) · 02 After-school programs list · 03 the form card with "Who picks Maya up at 6?" · 04 Approve card · 05 Registered card (Starts Mon, Aug 17) |
| TU·01–06 | `/tutoring/` | 01 setup card · 02 Tutors list · 03 call time chips · 04 call confirmed + "How did the call go" (Book / Try someone else) · 05 Approve card · 06 Lessons booked card |

Take every path on the happy path (the first or green option). Do not capture "No" or cancel branches.

**Done when:** every row above has its frames filed, named and in step order, no loose "Container (Sprout · Assist)"
or "Sitter profile · Sprout" frames are left on `142:8499`.

### 2 · SSC Kids sign-up: check, do not redo by default

The existing section `15866:54549` (flow start D·01) is the SSC Kids demo Ahmad already approved. Compare it, step by
step, with `08 - Generated Screens/AI Assist/ssc-kids-signup-demo/prototype/index.html` (and the `/sports/` route).
If they match, do nothing and say so. If a step differs, list the differences in the report and ask Ahmad. Do not
recapture it without his yes.

### 3 · Re-layout row ①

The new sections were created side by side at x 23367 + n × 2600 and now overlap. Lay them out left to right, in this
order, 160 apart on one line: Home, Playdate, Book a sitter, Date night, Birthday, After school, Tutoring. Each section's
About card sits where the existing About cards sit relative to their section (keep that offset). Then grow row ①
`15712:52840` so it contains all of them with 200 padding. Move nothing else in the row.

### 4 · Local styles only

Ahmad's rule: frames use only this file's local variables, text styles and effect styles. Captures were sent with
`bindVariables=true`, but nothing has checked them. For every frame you filed (all sections above):

- fills and strokes: bind to the local color variable with the same value; list any color with no local match.
- text: apply the local text style that matches family, size, weight and line height; list any text with no match.
- never import a library style or create a new variable or style.

Audit after each section and put the counts (bound / no match) in the report.

### 5 · Re-wire the home tiles

A·1 `16333:78925` and D·1 `16333:79421` have 8 tiles. Some still link into the archived K4 frames (F·12, F·2, J·1,
K·1, L·1, M·1). Point each tile's prototype reaction (on tap, navigate) to its flow's first frame:

| Tile | Target |
|---|---|
| Playdate | PD·01 `16343:59349` |
| Book a sitter | BS·01 `16349:59349` |
| Date night | DN·01 `16377:59349` (replace the URL link) |
| Birthday party | BD·01 `16386:59349` |
| Sports | D·01 of SSC section `15866:54549` (find its ID inside that section) |
| After school | AS·01 (from task 1) |
| Camps | leave as it is (camps are parked) |
| Tutoring | TU·01 (from task 1) |

Inside each flow, wire step N to step N+1 on its main button (navigate, smart animate off). Leave the Saved details and
Accounts and cards rows as they are.

Scope every edit to the tile row node. **Do not use `findOne` on the whole frame**: on 19 Nov
`findOne(n => n.name === 'CaretRight')` changed the "Done" link in the Daily Brief behind the sheet instead of the tile.

## Capture pipeline (how the frames were made)

The prototype runs in a browser, the Figma MCP turns the DOM into a Figma frame.

1. Build and serve:
   ```bash
   cd "/Users/ahmadfauzanazhim/Sprout/08 - Generated Screens/AI Assist/task-first-assist" && python3 build.py && cp tools/figma-capture-helper.js site/cap.js
   ```
   ```bash
   cd "/Users/ahmadfauzanazhim/Sprout/08 - Generated Screens/AI Assist/task-first-assist/site" && python3 -m http.server 4330
   ```
   `build.py` wipes `site/`, so copy the helper again after every build.
2. Open `http://localhost:4330/<route>/` at 393 × 852 and load the helper in the page:
   `const s=document.createElement('script'); s.src='/cap.js?v=3'; document.head.appendChild(s); await window.__ready`
3. Drive the flow to the step with the helper: `await clickBtn('Next')`, `await waitBtn('Send')`, `toBottom()`,
   `toCard()` (scrolls the chat so the newest card is in view). Wait for typing to finish before capturing.
4. Get a capture ID from the Figma MCP tool `generate_figma_design` (file `EhpRiGZ5eJnBb132X9zewg`), then in the page:
   `await __cap('<captureId>')`. It removes the phone bezel/scale, swaps Phosphor font icons for real SVGs (otherwise
   icons arrive as empty boxes), and calls `figma.captureForDesign` on `#phone`.
5. Poll `generate_figma_design` with that capture ID until it reports processing or completed **before** navigating or
   reloading. Navigating earlier loses the capture (PD·07 and PD·08 were lost this way once).
6. The frame lands loose on `142:8499` as "Container (Sprout · Assist)" (sitter profile pages: "Sitter profile ·
   Sprout"). Identify it by its text, then rename and move it (task 1).

### Identifying a loose frame

The chat keeps its whole history, so a later step contains every earlier step's text. Match on the **newest** content:
read the last 6 text nodes of the frame (the bottom of the chat), not the first. Lock screens and sheets have their
own text (for example "Close", "Use this cover"), check those first.

### Gotchas

- If the browser tab is hidden, `requestAnimationFrame` never fires and the capture stalls with "rAF never fired". The
  helper replaces rAF with a timer; keep that line.
- Running JS for Figma and for the prototype in two tabs: always pass the tab explicitly. On 19 Nov a script ran in
  the wrong tab after switching tabs.
- The local preview drops `?query` on `.html` URLs; use the route folders (`/after-school/`), not `index.html?...`.
- A screenshot right after a JS state change can be stale; wait ~400 ms.
- Never edit frames Ahmad built by hand (anything outside the sections listed above, and A·1 Closed `14892:36244`
  beyond moving it). Only the tile reactions on A·1 and D·1 change.

## Report (what Ahmad needs back)

One line per section, Ahmad forwards these to Syed:

```
Sprout Assist home: https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/Sprout-Design--Prod-?node-id=16340-95285
Playdate:           ...node-id=16340-95300
Book a sitter:      ...node-id=16340-95315
Date night:         ...node-id=16340-95330
Birthday:           ...node-id=16340-95345
After school:       ...node-id=16340-95360
Tutoring:           ...node-id=16340-95375
Sports (SSC Kids):  ...node-id=15866-54549
```

Then: frames per section, the style audit counts (task 4), the SSC comparison result (task 2), anything you could not
do and why. Finish with DONE / DONE_WITH_CONCERNS / BLOCKED as `AGENTS.md` describes.

If a tool you need is missing (no Figma MCP `generate_figma_design`, no browser), stop and report BLOCKED with what is
missing. Do not rebuild screens by hand in Figma as a substitute.
