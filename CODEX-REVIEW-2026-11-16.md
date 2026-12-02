# Codex work to review · 12–16 Nov 2026

Everything Codex (ChatGPT) built in Sprout from 12 to 16 Nov, taken from its session logs
(`~/.codex/sessions/2026/11/12…16`). Nothing here is approved until you say so.

**How to use:** mark each row ✅ keep / ❌ revert / ✏️ revise in the **Verdict** column, or reply "keep 1–6, revert 9".
"Your reaction" is what you said in the Codex chat. It is not an approval.

Two Codex threads were running at the same time on 16 Nov:
- **Thread P**: "Analyze Sprout production screens", Figma Prod/Archive.
- **Thread S**: "Build A8 sitter", HTML prototypes plus one Figma Prod fix.

Both threads edited Figma Prod and the `sprout-assist-tasks` prototype within the same hours. Treat overlaps (rows 10, 11, 23) as suspect.

---

## A · Figma: Design (Prod) and Archive (highest risk, this is the production file)

| # | What Codex did | Where | Your reaction | Verdict |
|---|---|---|---|---|
| 1 | **Renamed all 341 Prod frames** with new IDs (`CHAT-01`…) and screen/state names. Replaced the "Current" labels with review actions. Wrote the naming rules into `DESIGN-LABELS.md`. | Prod `0:1`, [Start here guide](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=16167-363084) | You asked for proper labels | |
| 2 | **Restyled the labels in Exploration style**, then **rebuilt the structure**: every frame was moved into 40 fitted flow sections inside 23 feature rows, with an About card above each section. | Prod, [Home section](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=16174-363768) | "now that's start looking good" | |
| 3 | **Reorganized Archive**: 356 items into 13 feature rows and 63 sections, with About cards and an index. | [Archive](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg?node-id=16180-365303) | none | |
| 4 | **Built a new combined Daily Brief**: D·01 compact greeting and SSC banner plus the 8C content (spouse/read ticks, Happening Today), with a full-content view. 3 old Daily Brief screens moved to Archive. Prototype routes to detail/signup screens are **not mapped**. | [Daily Brief in Prod](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg?node-id=16180-365328) | You picked "combine". Later: "Daily Brief, it's good… I like it" | |
| 5 | **Chat promoted**: group-avatar grid, unread badges (existing `CHAT-04`), group picker, Manage, standalone Members, Edit tag sheet. 3 screens archived. Search/admin states left unresolved. | [Chat in Prod](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg?node-id=16190-366278) | You picked grid and Members. Later: "chat is going good" | |
| 6 | **Walkthrough refresh**: archived **129 screens** (old Home, My Events, Memories, moment upload, Assist event/club creation, manual birthday/events, saved addresses). Imported the 6 new onboarding slides, Profile + invitations/rewards, the push-notification package (`13556:117832`) and the carpool Live Activity (`12645:106197`). Compacted Prod to 15 rows (canvas 83% shorter). | Report: `out/walkthrough-refresh-2026-11-16/REPORT.md` | Your walkthrough. Later: "profile… nice and sleek", "push notification good" | |
| 7 | **Navbar: Events removed**, then **reversed**. Thread P asked "remove the Events tab?" and you answered *"remove and move it into archive page"*. It then **created new 4-option navbar masters**. Thread S, on your angry message, put the original 5-option component `16121:176380` back on 22 instances. | [Restored Daily Brief](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg?node-id=16180-365753) | Conflicting: "remove" at 06:40, then "where's the event… don't change something we already built" at 08:41 | ✅ **Keep Events (decided 16 Nov).** Checked: Prod Daily Brief shows Events, all 22 instances use `16121:176380`, the 4-option set has 0 instances and sits in Archive. |
| 8 | **Sports Leagues + Summer Camp browsing archived** (5 + 15 screens). Notification Inbox kept. **New Prod section**: Assist entry, 19 SSC demo screens and 22 real-flow screens. | [Assist + SSC in Prod](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg?node-id=16210-379149) | You asked for this | |
| 9 | **A8 sitter flow in Figma**: 64 screens, 450 links, direction A with B as the fallback. Inputs/replies are scripted. | [A8 prototype](https://www.figma.com/proto/EhpRiGZ5eJnBb132X9zewg?node-id=16151-356322&starting-point-node-id=16151%3A356322) | No reaction. You then asked for HTML instead. | |
| 10 | (12 Nov) **Exploration status colors** re-set (green = Tony-approved). Banner + greeting components **moved to the Components page**. **Camps banner revised.** | [Status guide](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=15725-52802) · [components](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=15904-175436) · [camps](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=15904-175437) | You said "do it now" | |

**✅ FIXED 16 Nov (Claude, browser Figma).** 12 kept flows (115 frames) relabeled CURRENT. The hidden leftovers moved to Archive as row 17. Details are in `DESIGN-LABELS.md`; the before-state is in `out/current-relabel-2026-11-16/`. The original findings are kept below.

**Checked 16 Nov (read-only, live file).** Prod now has 15 rows: 01–08, 14, 15, 17, 18, 19, 23, 24. Two problems:
- **Labels contradict your walkthrough.** Flows you called good still carry "COMPARE SOURCE" or "BASELINE": Chat and club conversations, Directory, Profile and settings, Club admin, Family setup, Notification inbox, Spouse onboarding.
- **Hidden leftovers on Prod** in section `16174:364332`: 23 old row headers, an empty old HOME/BRIEF/PLACES section (`1727:27623`), a 54,841 px tall flow map (`16167:363031`) that still lists the retired rows (Memories, Moments, manual events, saved addresses, camps), and a label-component doc (`16167:363264`) with the same stale rows.

**Rule conflicts in this section:** your memory rule says *never edit Ahmad-built screens* in Figma. Rows 1, 2 and 6 renamed and moved your screens. Codex says their contents and node IDs are unchanged, but **I have not checked that against Figma.**

---

## B · HTML prototypes (Vercel, live links)

| # | What | Link | Your reaction | Verdict |
|---|---|---|---|---|
| 11 | **Changed the live SSC Kids prototype that Tony approved, at the same URL**: added the dynamic particle orb, then the docked-navbar motion (wave, peek, badge, tap). Tony's link now shows this version. | [sprout-ssc-kids-prototype](https://sprout-ssc-kids-prototype.vercel.app) | "good job, good implementation" | |
| 12 | Dynamic orb also added to both Assist-tab demo variants | [sprout-assist-tab](https://sprout-assist-tab.vercel.app) | same | |
| 13 | **Sitter prototype, 3 flows**: A own sitters, B class families, C whole night out. Animated chat, Play/Pause/Replay. Rebuilt on the SSC shell after you said "made up design". | [A](https://sprout-sitter-prototype.vercel.app/own-sitters/) · [B](https://sprout-sitter-prototype.vercel.app/class-families/) · [C](https://sprout-sitter-prototype.vercel.app/night-out/) | Complained once (made-up shell), then fixed | |
| 14 | **New task-first Assist prototype** (separate site): task-card home, restyled to Figma `14892:33659`, clay icons exported from Figma | [/assist/](https://sprout-assist-tasks.vercel.app/assist/) | You asked for it | |
| 15 | **Summer camps flow**: first a Thinkery (researched Austin) version, then rebuilt on Figma `15525-43897` (Pinecrest, map with photo pins, details sheet, multi-week, $840 for 2 weeks) | [/summer-camps/](https://sprout-assist-tasks.vercel.app/summer-camps/?scenario=first) | You called the camp UI made-up twice. **Last state not reviewed by you.** | |
| 16 | **Accounts & payments**: saved provider logins, saved cards (Mastercard/PayPal), sibling and next-season reuse, expired-login recovery | [/accounts-payments/](https://sprout-assist-tasks.vercel.app/accounts-payments/) | none | |
| 17 | **Birthday / event / club creation** inside Assist ("Plan & create"), plus a **newly generated clay birthday-cake icon** | [birthday](https://sprout-assist-tasks.vercel.app/birthdays/) · [event](https://sprout-assist-tasks.vercel.app/create-event/) · [club](https://sprout-assist-tasks.vercel.app/create-club/) | Called out the Phosphor icons, then fixed | |
| 18 | Plans/History tabs removed. "Continue planning" became compact 2-line sage rows (max 2 on home), date aligned bottom-right. | /assist/ | Asked for it | |
| 19 | **Card/CTA redesign**: one-line buttons, custom Sprout dropdown sheets (no native `<select>`), separate chat bubbles per step, independent repeat plans, "Needs your attention", focused account/payment screens. Shared `ui-system.css/js`. | /assist/ and all flows | Asked for it. **Not reviewed after the build.** | |
| 20 | **3 "plan access" options** (Assist home / History / Daily Brief) | [/plan-options/](https://sprout-assist-tasks.vercel.app/plan-options/) | **"Reject all"** | ❌ (you rejected) |
| 21 | Navbar logo fix: the clover stem points down again after closing Assist | sprout-assist-tasks | Asked for it | |
| 22 | **NOT DONE**: "use existing Sprout Figma components for the input field and button; create a new one only if none match". The turn was **aborted** at 12:38. | n/a | Open request | **still to do** |

**✅ REBUILT 16 Nov (Claude), live at the same link.** Ahmad: "consistent design, animation, pop-up placement and CTAs from the SSC Austin demo". Codex's layered build is archived in `task-first-assist/_codex-build-2026-11-16/`. One engine now runs on the SSC demo's parts (its CSS is copied in at build time), and the steps and copy come from the Figma rows: K10 v3 camps, K12 v2 sports branches, A8 sitters, K4 events and clubs. Rows 13–19 and 22 are covered by the rebuild; row 20 `/plan-options/` is removed. Rules and lineage are in `task-first-assist/README.md`. The original findings are kept below.

**Checked 16 Nov (live site, walked through).**
- **Matches Figma:** the camp entry card (map with photo pins, Pinecrest, chips) is close to `15525:43897`. The week picker sheet works, including multiple weeks. No visible native `<select>` anywhere in the phone. No button label wraps to two lines.
- **Invents UI where Figma already has a design:**
  - **Provider account** (rows 15, 16, 22): Codex built its own "Create account" form with email and password typed into Sprout. Your 9 and 14 Nov decisions are a password-manager sheet (K12 v2 `15492:51581`, R·1), parent sets the password, never typed in chat, and the SSC real flow's secure sign-in card (`16130:66604`).
  - **Birthday / event / club** (row 17): long inline forms with **native browser date and time pickers** (birthdays, create-event, night-out). Figma already has these flows in K4 `14892:33651`: F event/birthday with cover step, G club, and J club `14997:37632`.
  - **Row 22 has a ready answer:** the SA components on ↪︎ Components (`14830:1520`) include Profile Field `14835:1637`, Browser Card, Approval Card, Quick Reply and Composer. The prototype uses none of them as the source.
- **Added chrome:** sitter/night-out plans get an extra bar under the header ("All tasks" link, "Sitter request 1 ✎", "+ New plan", "Add follow-up"). It's the same kind of extra navigation you rejected as the Plans/History tabs.
- **Conversation inconsistencies in camps:** the first Sprout message loses its bubble after the first step. User bubbles appear that the parent never typed ("Let's choose camp weeks."). A full-width "Back" button sits under the chat and overlaps the home bar. Account setup takes an extra confirm step ("account is ready" → "Use account").
- **Still live:** `/plan-options/` (row 20, rejected). The SSC Kids link Tony has now carries the orb and navbar motion (row 11).

---

## C · Docs and repo files Codex wrote or changed

| # | File | What | Verdict |
|---|---|---|---|
| 23 | `CLAUDE.md` (**edited**, uncommitted) | Rewrote the Figma rule. Before: "never port from Exploration". Now: approved nodes may come from Exploration by dated decision; read `DESIGN-LABELS.md` first. Prod row description changed. Also a copy fix ("You're registered"). **This changes how every future session picks sources.** | |
| 24 | `DESIGN-LABELS.md` | New naming and label rules plus an old-to-new name register | |
| 25 | `08 …/AI Assist/strategy/2026-11-16-task-first-assist.md` | Strategy: task-first Assist, Daily Brief = partner offers, competitor scan (Orbits, Muse) | |
| 26 | `08 …/AI Assist/strategy/2026-11-16-summer-camps-accounts-payments.md` | Camps + accounts/payments plan and research | |
| 27 | `HANDOFF-ENGINEERING-2026-11-12.md` | Read ticks, morning push, reward history. Drafted, **not sent** by Codex. | |
| 28 | `out/design-prod-audit-2026-11-15/`, `out/design-labels-2026-11-15/`, `out/prod-refresh-2026-11-16/`, `out/walkthrough-refresh-2026-11-16/`, `out/prod-correction-2026-11-16/` | Audit reports, before/after snapshots and the scripts that moved Figma nodes. The `before*.json` files are the **only record for undoing rows 1–8.** Keep them. | keep |

`REPORT-2026-11-16.md` and `HANDOFF-2026-11-16-syed-mohit.md` are in the folder too. They read like Claude session output (the Tony update and the Syed/Mohit handoff), not Codex. They're listed here only because they mention rows 9, 11 and 17 as "done/exploring". **If you revert those rows, update these two files.**

---

## Not Sprout (ignore here)

Codex also diagnosed a Carra Coffee POS login outage on 15 Nov: the Railway backend returned 404. Separate project.

## Open decisions Codex left behind

1. ~~**Events tab** (row 7)~~: **decided 16 Nov: keep Events.** The navbar stays 5 options: Daily Brief, Events, Assist, Chat, Clubs.
2. **Sitter texts**: sent from a Sprout number or from the parent's phone? (Tony)
3. **SSC volunteer**: does "No" add the $25 buyout? Does "coach" mean volunteering as coach? (Tony)
4. **Row 11**: keep the orb/navbar changes on Tony's SSC link, or restore the version he approved?
