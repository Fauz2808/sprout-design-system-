# Engineering handoff · 12 Nov 2026

Prepared for Ahmad to send. Not sent by Codex.

## Message to send

Three items are ready for implementation. Their sections are green in Figma.

**1. Read ticks: update the seen rule and fix the timestamp.**

Same approved 8C design:
https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=15067-37369

From the 12 Nov meeting: when the spouse opens the app and the Daily Brief to-do list is visible, every to-do shown there counts as seen. They do not need to open the to-do sheet. This replaces the 5 Nov rule.

- One gray tick means only the creator has seen it.
- Two ticks mean the spouse has seen it.
- Use the actual seen timestamp. Fix the stale Nov 7 date shown in TestFlight.
- Completed to-dos have no ticks.

**2. Apply the updated morning push design.**

Push:
https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14270-21863

Full flow:
https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14270-21838

Use the frame’s title and body: “Good morning! You have 4 updates”, followed by the to-do and event counts and “Tap to view.” Omit a category when its count is zero; use singular for one. Tapping opens the Daily Brief. Tony also reported that today’s morning push did not arrive; please check the server logs separately from the visual update.

**3. Build reward history and the read-only delivery status.**

Settings:
https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=15688-51871

Reward history:
https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=15688-51969

Requested:
https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=15688-52067

Shipped:
https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=15688-52105

Keep Settings compact with one “Reward history” row. Open the separate history page, newest first. Delivery status is a three-step progress indicator: Requested → Shipped → Delivered. It is view-only; only admin changes status. Use the current progress-bar frames above, not the older circle controls.

Please confirm which items are already implemented and which build will contain the remaining changes.

## Scope and validation notes for Ahmad

- These are the current ready-for-development handoffs in the Figma guide. Read ticks and reward history retain their existing ready status; the morning push update is marked ready following Tony’s 12 Nov implementation request.
- The SSC Kids demo links have already been sent to Tony. Demo delivery is not implementation approval.
- Tab bar, sports card and new marketing banners remain REVISED. Voice-to-event and onboarding invite concepts remain WAITING. No new engineering handoff for those items yet.
- The revised camps screen is MT·2b, with the original MT·2 preserved: https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=15904-175437
- Figma status guide: https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=15725-52802
- Codex checked the camps layout at 375 pt and its tap destination, moved the two approved masters to Components without changing their IDs, and audited the edited status cards/camps banner for local color bindings and text styles. This is design verification, not a test of the React Native implementation.

## Separate existing follow-up

The App Store V.11 replacement request remains a separate drafted message for Mohit. It refers to the ZIP Ahmad sent on 10 Nov; current upload status has not been verified. Do not treat it as completed or resend the package without checking.
