# Handoff to Codex · 12 Nov 2026 · SSC Kids sign-up demo + Daily Brief banner

Read this first, then `MEETING-2026-11-12-tasks.md` (sections A11–A23 are today's work, newest at the bottom).
Project rules: `CLAUDE.md` (root) and `~/.claude/CLAUDE.md`. Talk to Ahmad short and direct, no em dashes, no emojis.

## What this is
Tony (CEO) met Mark, who runs SSC Kids (Austin youth soccer, LeagueLab). Tony wants a clickable demo of a parent signing
a kid up through Sprout Assist, to record as a Loom for Mark before asking for API access. Flow: Daily Brief banner →
Sprout Assist chat → shirt size → emergency contact → medical notes → waiver (parent taps I agree) → team request
(Leo, Ava) → create SSC Kids account → approve $139.05 → registered → back to Daily Brief "Jake is registered".

## Current state (all approved by Ahmad 12 Nov)
- **Approved banner:** A7 class proof · K9 soft lift · "Morning, Tony" · warm weather pill.
  Light Sprout green (#e2e9e3), white top highlight + one soft shadow, rises once on open, NO looping motion.
  "SSC Kids [⏱ Closes Aug 16]" pill in the top line, "Soccer sign-ups open", Priya/Aisha +2 "4 classmates going",
  half-width white pill "Sign Jake up · $135" with the knitted Assist clover, kid cut-out on the right fully inside.
- **HTML clean prototype (for phones):** https://sprout-ssc-kids-prototype.vercel.app
- **HTML review demo (all versions + switchers):** https://sprout-ssc-kids-demo.vercel.app (default = approved)
- **Figma prototype (14 screens, every tap wired):**
  https://www.figma.com/proto/EhpRiGZ5eJnBb132X9zewg/Sprout-Design--Prod-?node-id=15866-59799&starting-point-node-id=15866%3A59799&scaling=scale-down&content-scaling=fixed&hide-ui=1

## Files
- Review demo source: `08 - Generated Screens/AI Assist/ssc-kids-signup-demo/index.html` (+ `assets/`).
  Snapshots `index-v1.html` … `index-v8-approved.html`.
- Clean prototype: built by `build_prototype.py` → `prototype/`. After ANY change to index.html:
  `cd "08 - Generated Screens/AI Assist/ssc-kids-signup-demo" && python3 -I build_prototype.py prototype && cd prototype && vercel deploy --prod --yes --name sprout-ssc-kids-prototype`
  Review demo deploy: copy `index.html` + `assets/*.webp|png` + a noindex `vercel.json` into a scratch folder,
  `vercel deploy --prod --yes --name sprout-ssc-kids-demo`. (Vercel CLI, not git-connected.)
- Kid cut-out: `assets/kid-cutout.webp`, rebuilt by `assets/make_cutout.py` (rembg isnet + ball circle fix).
- Banner color research / mood board: `08 - Generated Screens/References/promo-banner-moodboard-2026-11-12/`.

## Figma (file EhpRiGZ5eJnBb132X9zewg, Exploration Page) — address frames by nodeId, never by name
- Demo section `15866:54549`, screens D·01 `15866:59799` … D·14 `15866:65587`, flow start "SSC Kids sign-up demo".
- Components (K15 section `15736:60474`): `DB / Sign-up Banner (approved 12 Nov)` set `15897:56978`
  (Open `15897:56930`, Registered `15897:56954`), `DB / Day Greeting` `15897:56985`. Used in MT·1 `15856:54202`,
  D·01, D·14.
- Rules: only local variables / text styles / effect styles; audit after every write; never edit Ahmad-built screens
  (clone instead); reuse existing Figma parts before inventing UI.

## Ahmad's design rules learned today (keep them)
- Sprout brand greens only. Lime, forest+gold, sport orange, color-per-activity were all rejected.
- Banner stays LIGHT; make it visible with shadow/lift, not a loud color. No looping animation ("too bold").
- Nothing may cover the kid's face. Kid must sit fully inside the banner (no cut feet).
- Button = half-width white pill with the knitted Assist clover (Figma image hash adeaa48…, `12798:18370`).
- One-line title, one-line subtitle. Verify at 375 pt.
- Real SSC Kids data only (LeagueLab Lakeline page): Pre-K & K (2020–2021 births), $135 flat, Sat 10 AM, Lakeline Park.
  Fall 2026 dates are projected from 2025; the 3% fee comes from Tony's checkout screen.

## Open next steps (ask Ahmad which first)
1. Send Tony the two prototype links (draft in MEETING notes A11/A22) so he records the Loom.
2. Move the two new components from the Exploration Page to the Components page (2:6772).
3. Restyle MT·2 (camps tile `15856:54509`) to the approved banner style.
4. Optional: clay-style sun icon (current sun is an SVG illustration with gradients, not in the clay set).
5. **A8 voice → calendar event: the 9 behaviour screens are now BUILT** (E·6–E·14, see MEETING A25). Left: Tony's 4
   answers, a third "This and following" option on E·14, moving A8 onto the approved Daily Brief. Original note: Read
   `08 - Generated Screens/Home/voice-event-behaviour-spec-2026-11-12.md`: how every row behaves when tapped/edited,
   editing after save from Upcoming events, 9 screens to build (E·6–E·14) in Figma section `15694:141532`, fix the invented
   "until June 2" in E·1–E·5, and 4 open questions for Tony. Settle the questions with Ahmad before drawing.
6. Not done from the morning list: Mohit/Syed handoff messages (H1–H4) and Tony's update (A8) are drafted, not sent.
