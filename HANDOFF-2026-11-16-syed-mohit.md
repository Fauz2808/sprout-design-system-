# Handoff · Syed + Mohit · 16 Nov 2026

From the 13 Nov (US) standup and the work done 14–15 Nov. Ahmad sends these himself.
All Figma links are file `EhpRiGZ5eJnBb132X9zewg`; every node below was checked to exist on 16 Nov.

## What changed since the last build

| # | What | Before | Now | Who |
|---|---|---|---|---|
| 1 | Tab bar | Floating pill, "Sprout Assist" tab with label | Docked full-width bar with a notch, knitted-clover Assist button, badge, peek bubble | Syed |
| 2 | Daily Brief weather | "98° Sunny" | "78–98° · Sunny", low first | Syed |
| 3 | League card (Assist) | 24 pt faces, "Priya, Aisha + 2 more from Jake's class" | 32 pt faces, "4 from Jake's class", no names | Syed |
| 4 | League card "Full details" | Did nothing | Opens a Full details screen with SSC Kids' real info | Syed |
| 5 | SSC Kids registration | Happy-path demo only | Real flow + failure paths (22 screens) | Mohit (logic) + Syed (screens) |
| 6 | Assist avatar | Static orb | Live particle orb (Ahmad, 15 Nov, confirmed for handoff 16 Nov) | Syed |

Not in this handoff: App Store header/search art (Ahmad still picking), sitter agent A8 (exploration).

---

## Message to Syed

> Syed, here's what to build from Friday's standup. Everything is in Figma and running in the live demo.
>
> **See it all working:** https://sprout-ssc-kids-prototype.vercel.app (tap the clover or "Sign Jake up").
>
> **1. New tab bar (Tony approved, top priority)**
> - Component, all 5 states: https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=16121-176380
> - On a real screen: https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=15962-1280
> - Motion: https://sprout-assist-tab.vercel.app/docked-vs-split.html (left phone, Docked)
>
> Layout
> - Full-width bar docked to the bottom, 86 pt including the home indicator, cream background, 1 pt top border (#e6e7ea).
> - The top edge has a notch for the Assist button: radius 38 (button 32 + 6 gap), 10 pt fillets, button centre on the bar line.
> - Assist button: 64 pt circle, #e2e9e3 with a 4 pt #eae6db ring, the knitted clover (same image as the new app icon). No text label under it.
> - Tabs: Daily Brief, Events, (Assist), Chat, Clubs. Active = filled icon + dark green label (color/text/brand/bold). Inactive = outline icon + color/text/subtle. While Assist is open: 3 pt green ring on the button, no tab active.
> - Badges: chat count on Chat; "1" on the Assist button when there's an unseen suggestion. Opening Assist clears it.
>
> Motion
> - Idle: the clover breathes and waves every 2 s.
> - Suggestion bubble: first one 1.4 s in, then every 10 s, max 3 per session. Pops up above the button (scale 0.6 → 1, up 8 pt, spring), stays about 4 s, goes away. Text = the suggestion's one-line title, or "Need a hand today?" when nothing is waiting. Tapping it opens Assist.
> - Bubble style: cream card #fbfaf7, 1 pt #e6e7ea border, soft shadow, padding 10/14, radius 16, arrow pointing at the clover. Dark green title, subtle second line.
> - Badge: pops in with a spring; the clover "blooms" every 4.5 s for 3 cycles while it's on.
> - Press: button to 0.9 and the leaves fold in (120 ms). Release: spring back through 1.1, clover turns 90° in 600 ms, light haptic, Assist opens. Closing Assist turns it back.
> - Reduce Motion on: no wave, bloom or spin; badge and bubble fade only; press keeps the 0.9 squish.
> - Accessibility label "Sprout Assist", plus "1 new suggestion" when the badge is on.
> - The clover is 4 leaves split at the joint (350, 322 of the 700 px image). The web version is in the prototype if you want to see how the leaves move.
>
> **2. Daily Brief weather:** low first, then high: "78–98° · Sunny" (Tony reads it in the morning). Same numbers as the current weather card.
> https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=15897-56985
> Mohit said the header with weather is already in the build. Please check it reads low → high.
>
> **3. League card in Assist:** faces 32 pt (were 24), overlap -8, and the text is just the count: "4 from Jake's class". No names.
> https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=15490-1607
>
> **4. Full details screen:** "Full details" on the league card opens this. Real SSC Kids info (division, games, practice, place, cost, included, deadline, contact). X goes back; "Register Jake" starts registration.
> https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=16150-72455
>
> **5. SSC Kids registration screens:** the real flow, including the failure cases (address, volunteer/coach, account + password, form-filling progress, payment hold, no card, timeout, decline, unexpected question). Mohit is building the agent side; these are the screens for it.
> Start: https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=16130-66604
> Clickable: https://www.figma.com/proto/EhpRiGZ5eJnBb132X9zewg/Sprout-Design--Prod-?node-id=16130-66604&starting-point-node-id=16130%3A66604&scaling=scale-down&content-scaling=fixed
> Every screen is built from the existing SA components (Message, Quick Reply, Profile Field, Activity Row, Browser Card, Approval Card), so mostly new states of parts you already have.
>
> **6. Assist avatar = live particle orb:** the orb in the Assist header and next to Sprout's messages is now a moving particle orb instead of a static image. It moves faster while Sprout is thinking, and stays still when Reduce Motion is on. Same sizes as today. See it in the demo (open Assist). It's the same orb as the website hero; the web source is `01 - Website/sprout-reach-scene-iteration/thinking-orb.js` in the design repo if you want the exact behaviour.
>
> Questions in the handoff thread. Thanks!

---

## Message to Mohit

> Mohit, the SSC Kids registration for the agent MVP. This is the real flow, not the demo Tony recorded.
>
> Figma: https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=16130-66604
> Clickable (main path): https://www.figma.com/proto/EhpRiGZ5eJnBb132X9zewg/Sprout-Design--Prod-?node-id=16130-66604&starting-point-node-id=16130%3A66604&scaling=scale-down&content-scaling=fixed
> Clickable (no card on file): https://www.figma.com/proto/EhpRiGZ5eJnBb132X9zewg/Sprout-Design--Prod-?node-id=16135-70610&starting-point-node-id=16135%3A70610&scaling=scale-down&content-scaling=fixed
>
> **Where each SSC Kids field comes from**
> - From Sprout, shown to the parent to check: parent name + phone, player name + birthday, school, emergency contact (we pick the spouse; parent can change it).
> - Always filled by us, never shown: "How did you hear about us?" = Sprout (that's how we get paid).
> - Asked in chat: home address (saved to profile), volunteer, coach, registration type (individual / small group), shirt size, practice night, team type, ASL interpreter, waiver (parent reads it and taps agree; the agent never agrees for them), team request (only if classmates registered through Sprout).
> - Skipped: optional fields, parent birthday.
>
> **Account**
> - Suggest the email we have. The parent sets the password, or signs in to their existing account, on a secure card. We store it so the agent can use it later; it's never shown back. The agent never invents a password.
> - Login fails: Try again / Reset on SSC Kids / Make a new account.
>
> **Agent running**
> - After the account step: "Filling SSC Kids' form, about 2–3 minutes. You can close this." Live progress card, then a push when checkout is ready.
> - Unknown field mid-form: pause, ask the parent using SSC Kids' own answer options, save the answer for next time, continue.
>
> **Payment**
> - The price comes from SSC Kids' checkout, not from us. Checkout holds about 5 minutes; show the hold time.
> - Card on file (Link): approve.
> - No card: add one with Link (SSC Kids gets a one-time number), or the parent pays on SSC Kids' checkout, already filled in, and we watch for the confirmation.
> - Timeout or decline: nothing charged, answers kept 7 days, "Start checkout again".
> - Final message: "I'll watch for SSC Kids' team email and add practices and games to your to-dos." (No "early September" line.)
>
> **Tech (from Friday):** private API first if Mark gives a key; otherwise the browser agent fills the form. Payments via Stripe Link. Passwords stored so the agent can't read them (Tony's 1Password link).
>
> **Still open, waiting on Tony:** does "No" to volunteering add a $25 buyout, and does "coach" mean volunteering as coach? The screens assume no buyout and volunteer coach.
>
> **App Store header/search art:** not ready yet, I'm still choosing. Please hold the upload.

---

## Reference

- Demo Tony recorded for Mark (unchanged flow, now with the new nav, weather, faces, Full details): https://sprout-ssc-kids-demo.vercel.app
- Clean phone version: https://sprout-ssc-kids-prototype.vercel.app
- Source: `08 - Generated Screens/AI Assist/ssc-kids-signup-demo/`, shared motion `08 - Generated Screens/AI Assist/shared/navbar-motion.js`
- Task notes with every node ID: `MEETING-2026-11-14-tasks.md`
