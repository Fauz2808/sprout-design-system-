# Handoff to Codex · 2 Dec 2026 · sitter card copy, History, carpool schools, Syed brief

## Read first, in this order

1. `AGENTS.md` (repo root) and `08 - Generated Screens/AI Assist/task-first-assist/AGENTS.md`. Binding.
2. `08 - Generated Screens/AI Assist/task-first-assist/README.md`, especially "The rules every flow follows".
3. `MEETING-2026-12-02-tasks.md` (what Tony said, in Indonesian; timestamps point into the transcript).
4. `MEETING-2026-12-02-transcript.vtt` only if a task below leaves you unsure what Tony meant. Quote the timestamp.

All work is in `08 - Generated Screens/AI Assist/task-first-assist/` (below: `TFA/`). Branch: stay on the current one
(`assist/sitter-date-night-map`). Do not commit, push or deploy.

## How to work this list

- Do the tasks **in the order below**, one at a time. After each: rebuild, click every path under "Check", tick the box
  in `MEETING-2026-12-02-tasks.md` with one line (what changed + route), then start the next.
- Each task says **Change** (the only places you may edit), **Reuse** (the parts to build from) and **Do not**.
  Anything outside "Change" is off limits for that task.
- If a task needs UI that is not in "Reuse", stop that task, add the question under "4. Pertanyaan terbuka" in the
  MEETING file, report BLOCKED, and go to the next task. **Never invent UI.**
- Add one short README section per task (newest at the top): what it does, routes, functions.
- Line numbers below are from 2 Dec. If they moved, find the quoted code; do not guess.

Build and serve:

```bash
cd "/Users/ahmadfauzanazhim/Sprout/08 - Generated Screens/AI Assist/task-first-assist" && python3 build.py
```

```bash
cd "/Users/ahmadfauzanazhim/Sprout/08 - Generated Screens/AI Assist/task-first-assist/site" && python3 -m http.server 4332
```

Check at `http://localhost:4332/<route>/`, 393 x 852. Console must be clean.

Already done, do NOT rebuild: sitters preselected and numbered 1, 2, 3 (`rankCard()`, `order = list.map(...)`), and
"Plan something else" closing the current plan (`p.finish()` in `app.js`). Tony saw both and approved them.

---

## B3 · Remove "You and Dana are both free" from the sitter time card

Tony [06:46–07:15]: "I wanna get ruthless on what we're actually putting here... just get rid of the 'You and Dana
are both free'." The line about when the earliest sitter can start stays.

**Change:** `TFA/app/sitter-v3.js:165` (the `<div class="ua-legend">` line inside the When card) and, only if the
legend's dot styling then has no other user, its rule in `TFA/app/sitter-v3.css`.
**Decided:** remove the legend line only. If the day strip marks free days with a dot that the legend explained, keep
the dot (it still marks free days); do not add new copy to explain it.
**Do not:** touch date night copy (`date-night.js`, `date-night-map.js`, the date-night lock screen at
`sitter-v3.js:1312` and `:1424`). Tony only spoke about the sitter card.
**Check:** `/book-a-sitter/`, `/book-a-sitter-saved/`: the When card has no "both free" line, nothing jumps or leaves
an empty gap, Quick options still sit on one line, the flow still runs to "booked". `/plan-a-date-night/` unchanged.

## B4 · History: plans only, with the sitter's face on sitter plans

Tony [12:09–13:02]: "We won't even do chats right now... I don't really want it to become an AI that you could just ask
anything." History = Finished, Cancelled or Didn't happen. Tony [11:41–11:52]: "We should put the sitter icons there."

**Change:** `TFA/app/app.js` `openHistory()` (~504–515), `seedChats()` (~517–530) and its call (~757), `histRow()`
(~499–503). In `TFA/app/sitter-v3.js`, the `p.set(...)` calls after booking (~872 `Booked · ...` and ~1095
`... · paid`) may pass the booked sitter as an extra field, e.g. `p.set(line, { ..., sitter: who })`.
**Build:**
1. Delete `seedChats()` and its call. Remove the "Chats" section from `openHistory()`. Subtitle becomes
   `Plans you’ve finished, cancelled, or that didn’t happen`. Empty state: `Plans you finish with Sprout show up here.`
2. Keep the "Plans" section as is (outcome tag Done / Cancelled / Didn't happen, sorted by close time).
3. In `histRow()`: when the plan has `p.sitter`, show the sitter's round photo in place of the clay icon tile, using
   `face(p.sitter, 40)`. `face()` lives in `sitter-v3.js`; if `app.js` cannot reach it, expose it the same way other
   sitter helpers are shared (`X.something`), do not copy its markup.
4. If no seeded closed sitter plan exists for review, seed one closed sitter plan the same way the existing History
   seed data does (look at `/assist-closing/`), using a saved sitter from `SAVED` (Alex, Sam or Riley).
**Do not:** add a chat input, a "Chats" tab, or any free-text "Ask Sprout" entry anywhere. Do not change the outcome
tags, colors or the swipe Done / Delete on the Assist home.
**Check:** `/assist/` → History button: only plans, the sitter plan shows a face, others show their clay icon.
`/assist-closing/`: swipe a plan Done → it appears in History with the right tag. Route `/chat-history/` still loads
(if it only existed to show chats, leave the route but remove it from the review index in `flows.js` ~1000–1004 and
note that in the README).

## B5 · Carpool: each school by its name, never ask for a school's address

Tony [24:30–26:09]: "Let's just make it so it could support multiple schools. Instead of just labeling it school, label
it by the school name, and only ask for the address if, for, like, home or if soccer, you might need to add the address,
because that can change." A school only exists in Sprout once someone gave its address, so it is always known.
This **reverses** A3d (1 Dec) for schools only.

**Change:** `TFA/app/sitter-v3.js` `CP_PLACES` (~2090–2096), the `CP_PLACES.forEach(... x.saved = ADDR_SAVED ...)`
line (~2098), `placeSaved()` (~2101), and any carpool copy that prints the literal `School` for that row.
`TFA/build.py` ROUTES and `TFA/app/flows.js` route map (~1024) for the one new route.
**Decided:**
1. The school row is labeled with the school's name: `n:'Lincoln Elementary'`, sub line `Bell at 7:45 AM`, icon stays
   `graduation-cap`. It is **always saved** (address `2809 Lincoln Drive, Austin` + pin), in every route, so tapping it
   just selects it. Its map button still opens the existing place map (view, or move the pin to a side gate, A3c).
2. Home: unchanged. If no home is saved, the existing address sheet opens with "Save it as" prefilled `Home`
   (Tony checked this live: good).
3. Soccer, Summer camp, Another address: unchanged (A3d: asked once in the same sheet, then saved).
4. Multiple schools: schools come from a list, one row per school, kids grouped under the school they attend. New
   review route `/plan-carpool-two-schools/` where Jake attends a second school, `Oak Hill Montessori`,
   `6201 Oak Hill Drive, Austin`, bell `8:15 AM`, pin about 5 km from Lincoln. Maya stays at Lincoln. Only this route
   changes Jake's school; everywhere else both kids are at Lincoln.
5. Where Sprout's chat says where the carpool goes, it uses the school name (`x.say` already does: keep it).
**Reuse:** the existing place row, place map, address sheet (`placeForm()`), `cpThere()`.
**Do not:** add a school picker, "Add a school" button or a school address field. Do not change the address sheet's
layout or the map picker. Do not touch the "drop-off spot" part of the sheet (Tony said he doesn't love it but not why;
that is an open question for Ahmad).
**Check:** `/plan-carpool/`: rows read Home / Lincoln Elementary / Soccer / Summer camp / Another address; tap Lincoln
Elementary → selected, no sheet. Tap Home → sheet with "Save it as: Home". `/plan-carpool-home-saved/`: nothing asks.
`/plan-carpool-two-schools/`: two school rows, Jake under Oak Hill Montessori, the flow runs to the end with the right
school name in the messages. The other carpool routes (`/plan-carpool-none/`, `/plan-carpool-new-time/`, `/carpool-a/`,
`/carpool-b/`) still run.

## B1 · Brief for Syed (the batch Tony approved)

Tony [33:26–34:37]: "For all of this stuff that Ahmad has pushed... we can start to implement that." Write it after
B3–B5, so it describes the final state.

**Change:** create `TFA/HANDOFF-SYED-2026-12-02.md` (English). No code changes.
**Content:** one section per item, each with: what the parent sees (2–3 lines), the rules (bullets), the review route
on `https://sprout-assist-tasks.vercel.app/<route>/` (Ahmad deploys before sending), and the source function names.
Items, in this order:
1. Clover in the nav (Lottie): `08 - Generated Screens/Home/assist-tab-motion/lottie/assist-clover.json`, its segment
   names (read them from the JSON markers / README in that folder), size 36.4 pt. Note: needs `lottie-react-native`
   in the store build (Mohit).
2. Ending a plan: `p.finish()` (Anything else? / All done / Plan something else, which also closes the plan), swipe
   right = Done, swipe left = Delete with confirm ✕, History = closed plans only (B4). Source: `A2-session-lifecycle.md`.
3. Carpool places and addresses (A3 + B5).
4. Sitters in order (F2): all preselected 1, 2, 3; text one at a time; next sitter on "no" or after 1 hour.
   Mohit builds the waterfall logic; Syed builds the card.
5. Remove a sitter (F3).
6. UI fixes: all kids visible without sliding (F1), quick options on one line (F4), playdate subtext removed (A5),
   "both free" line removed (B3).
Not in this batch (say so at the end): Contacts with limited access (team review 3 Dec), "Book <sitter>" button
(Tony is asking parents), kid-to-group pop-up (design not started).
**Do not:** paste screenshots or code diffs. Routes and function names only.
**Check:** every route in the brief exists in `build.py` ROUTES and loads locally.

---

## Not for Codex

- B6 (kid-to-group pop-up + "Cooper's dad" member tag): concept round with Ahmad first.
- B7 (Contacts limited review), B8 (carousel), B9 (typo): Ahmad.
