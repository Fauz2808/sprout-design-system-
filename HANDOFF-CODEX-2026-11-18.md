# Handoff to Codex · 18 Nov 2026 · sitter fixes, class chat, playdate, sitter profile, restaurant ratings

## Read first, in this order

1. `AGENTS.md` (repo root) and `08 - Generated Screens/AI Assist/task-first-assist/AGENTS.md`. Binding.
2. `08 - Generated Screens/AI Assist/task-first-assist/README.md`, especially "The rules every flow follows".
3. `MEETING-2026-11-18-tasks.md` (what Tony said, in Indonesian; timestamps point into the transcript).
4. `MEETING-2026-11-18-transcript.vtt` only if a task below leaves you unsure what Tony meant. Quote the timestamp.

All work is in `08 - Generated Screens/AI Assist/task-first-assist/` (below: `TFA/`). Branch: stay on the current one
(`assist/sitter-date-night-map`). Do not commit, push or deploy.

## How to work this list

- Do the tasks **in the order below**, one at a time. After each: rebuild, click every path listed under "Check",
  tick the box in `MEETING-2026-11-18-tasks.md` with one line (what changed + route), then start the next.
- Each task says **Change** (the only places you may edit), **Reuse** (the parts to build from) and **Do not**.
  Anything outside "Change" is off limits for that task.
- If a task needs UI that is not in "Reuse", stop that task, add the question to "Open questions" at the bottom of the
  MEETING file, report BLOCKED, and go to the next task.
- Every new route goes into `ROUTES` in `TFA/build.py`. Every new review phone goes into `TFA/app/sitter-review.html`
  as a new group with a one-line context header per phone (copy an existing group's markup).
- Add one short README section per task (newest at the top, like the 17 Nov ones): what it does, routes, functions.
- Decisions already made by Ahmad (do not reopen): see each task's "Decided".

Today in the prototype is Monday, July 27. Family: Tony + Dana, Maya (7, Miss Taylor's class), Jake (5, Miss Poole's
class). Cast you may use, nobody else: Priya (Leo), Aisha (Ava), Elena (Noah), Ana and Ben Ortiz (Lily), sitters
Alex, Sam, Riley, Taylor, Jordan, Morgan. All defined in `TFA/app/sitter-v3.js` (`SAVED`, `CLASS_SITTERS`, `LEADS`)
and `TFA/app/flows.js` (Lily).

---

## J1 · Sitter "When" card: the day is never empty + replace Starts / Ends

Tony [36:39–37:11]: the time is preselected but the day isn't, so people miss it and wonder why Next won't work.
Tony [13:43–14:01], confirmed by Ahmad: he doesn't like the **Starts / Ends** fields (the two dropdowns that open the
time wheel). He asked for this card on 17 Nov as "date + duration".

**Change:** `whenCard()` in `TFA/app/sitter-v3.js:75`, sitter mode only (`mode === 'sitter'`). `TFA/build.py` ROUTES.
`TFA/app/sitter-review.html`.

**Build:**
1. When there is no `preset`, preselect the first day with `free` set in `DAYS` (Fri, Jul 31). Same for dinner mode.
2. Two variants of the time part, picked by route, for Ahmad to choose. Quick options chips stay as they are in both.
   - **A · Start + how long** (route `/sitter-when-a/`): one row "Starts" of start-time chips (8 AM to 9 PM, on the
     hour, scrolls sideways, same `.chip` part as Quick options) and one row "How long" with chips
     `2 hrs · 3 hrs · 4 hrs · 5 hrs · 6 hrs`. End = start + length, shown in the existing `.ua-dur` line.
     A last chip "Other time" in Starts opens the existing `timeWheel()`.
   - **B · From / Until chips** (route `/sitter-when-b/`): row "From" (8 AM to 9 PM, every 30 min, sideways) and row
     "Until" that only lists times after From, up to 16 hours, with "next day" after midnight as the card does today.
3. Existing routes keep today's Starts / Ends until Ahmad picks. Add both routes as one group "J1 · When card" in
   `sitter-review.html`.

**Reuse:** `.qk` + `.chip` (Quick options), `.ua-dur`, `timeWheel()`, `range()`, `hrs()`, `tl()`.
**Do not:** touch dinner mode's "Table around" field, the day strip, Quick options, or the Next button style.
**Check:** both routes. Fri 7 PM to 10 PM takes at most 2 taps after opening. 10 AM to 1 PM works. 10 PM to 1 AM
works (shows next day). Next is never disabled on open. The rest of Book a sitter still runs to "booked".

## J3 · "Text Dana the plan" opens the message sheet

Tony [19:17–19:48]: "when you text it, I would actually text them … the same message thing pop up."

**Change:** the two `p.chips(['Text Dana the plan', 'Done'])` handlers in `TFA/app/sitter-v3.js` (around `:394`,
end of `sendAndBook()`, and `:760`, the "We're covered" branch of `X.flows.dateE`).

**Build:** tapping "Text Dana the plan" opens `compose()` with Dana as the recipient (`{ n:'Dana', ch:'Messages',
photo: A + 'dana.webp' }`), a one-line plan from the data on screen, and the hint "From your phone." Sent → Sprout
says "Sent to Dana." Closed without sending → "Okay. Dana still gets the reminder at {time}." Example text:
"Date night Sat, Aug 1: Olive & Ember at 7:15. Alex is with Maya and Jake 6:45–10:15 PM. It's on our calendar."
Sitter only: "Alex is with Maya and Jake Fri, Jul 31, 6–10 PM. It's on our calendar."

**Reuse:** `compose()` (`:246`). **Do not:** change `compose()` itself. **Check:** both branches, send and cancel.

## J2 · Sprout is in the sitter text thread

Tony [16:39–18:04]: add Sprout to the text, three-way, so Sprout knows who can make it; the Free / Can't card goes
away. Ahmad [17:35–17:53]: keep a manual input in case Sprout can't read a reply. **Decided (Ahmad, 18 Nov):** once the
parent picks a sitter, **Sprout sends the booking in that thread**, no second compose sheet. Each sitter still gets
their own thread (parent + sitter + Sprout), sent one by one exactly as today (E8).

**Change:** `compose()` recipient line and hint, `sendEach()` copy, `sendAndBook()` (`:325`), the E7 comment at
`:292`. Nothing else.

**Build:**
1. `compose()`: the To line shows the sitter and a second chip "Sprout" (the orb from the app, no new icon). Hint:
   "Sprout is in this text so it can see who's free. Each sitter gets their own text." Same for WhatsApp.
2. After sending, `sendAndBook()` no longer opens `whoFree()`. It shows the existing status row "Waiting for replies"
   and replies arrive with `later()` + `X.notify()`, one per sitter: sitters with `cant:true` reply "can't", the rest
   reply "free" (first free reply after ~2.5 s, the next ~1.5 s later). Then Sprout says who can make it and the
   existing branches run unchanged: several free → `Book X · about $Y` chips; one free → book card; all can't → the
   existing Wait / Ask a class group / Change the time chips.
3. Fallback under the waiting status row: small text button "Someone replied outside this text? Mark it" → existing
   `markSheet()`. Keep `whoFree()` in the file, unused (do not delete it).
4. Book card: `.wait` line reads "Next: Sprout texts {name} the details in your thread · you pay {name} directly".
   On "Book X": no compose sheet. `p.work('Texting Alex the booking', 'In your text with Alex and Sprout')` → done,
   then a `.preview` block labelled "In your text with Alex · from Sprout" holding the existing `bookMsg` text, signed
   "Sprout, for Tony" instead of "Tony".
5. "Tell Sam and Riley" (the covered message) goes the same way: one work row, Sprout sends in each thread.

**Reuse:** `compose()`, `later()`, `X.notify()`, `p.work()`, `.preview`, `markSheet()`, the existing reply branches.
**Do not:** add a reply link, add a new card for replies, change the sitter list, touch `classGroup()`.
**Check:** `/sitter-v3/` asking Alex + Sam + Riley (Riley can't) → book Alex; asking only Riley → all can't branch;
"Mark it" path; `/sitter-v3-none/` still reaches booking through the class group. Date night → sitter still books.
**Open question to log (for Mohit):** can Sprout be in a WhatsApp chat with a sitter, or only SMS/iMessage?

## J4 · What parents see in the Class Group Chat + Share a sitter

Tony [37:11–38:35]: show what parents receive in the class chat when you ask a class group, and how they give you
a sitter: tap one they already have saved (e.g. Taylor) and Share, or type a name + number + a few details.

**Reference (real Figma screen, use it, do not redraw it):**
`TFA/research/ref-2026-11-18/class-chat-CHAT-10-8728-99165.png`, Figma CHAT-10 `8728:99165` (Miss Taylor Class
group chat, labelled CURRENT, kept 16 Nov). 393 x 852 at 1x.

**Change:** new route `/sitter-class-chat/` (Priya's phone) in `TFA/build.py`; a new branch for that route in
`TFA/app/sitter-v3.js` next to the `sitter-v3-share` branch (`:840`); CSS for this screen only, appended to
`TFA/app/sitter-v3.css` under a `/* J4 class chat */` comment; `sitter-review.html` group "J4 · Class group chat".

**Build:**
1. The screen = the reference PNG's header (status bar to the tab row, y 0–265) and composer (y 750–852) as image
   slices, the same way `installTodo()` (`:405`) slices the Daily Brief image into parts. Only the message list between them is HTML.
2. Message list: copy the bubble look from the PNG (other parents: grey bubble, avatar + name above; own: tinted,
   right). Two short normal messages from class parents, then Tony's sitter request: the same text `classGroup()`
   posts (`:527`), with Tony's photo (`tony.webp`).
3. Directly under Tony's message, left-aligned with the bubble (README rule for chips under what they answer): one
   chip "Share a sitter".
4. Tap → `bsheet` "Share a sitter with Tony": Priya's saved sitter as a pick row (Taylor, `face()`, "Saved by you",
   phone), then "Someone else" which shows the name / phone / note fields from `X.flows.shareSitter` (`:784`). One
   footer button "Share with Tony". Hint: "Only Tony sees the number. It's not posted in the class chat."
5. After sharing: the chip under Tony's message becomes plain text "You shared Taylor with Tony" + `toast`. Nothing
   new is posted to the class (numbers stay out of the group chat).

**Reuse:** `bsheet`, `face()`, `.sl-row` pick rows, the field markup in `X.flows.shareSitter`, `toast`.
**Do not:** draw a new chat header, tab bar or composer; change `/sitter-v3-share/`; post the number in the chat.
**Check:** share Taylor; share someone else (empty name or phone → the existing toast); close the sheet without sharing.

## J6 · Playdate (Tony's order)

Tony [38:59–42:18]: playdate → when, what time, where, and for which kid, all in one UI → kids in that kid's class,
pick who → Sprout DMs that parent → they get a playdate card: confirm, suggest another time, or message back →
confirmed: confirmation, an event is created, push 30 minutes before + Live Activity.

**Change:** add `X.flows.playdate` in `TFA/app/sitter-v3.js` (it needs `whenCard`, `kidsCard`, `face`). In
`TFA/app/flows.js:526` replace `return playdate(p)` with `return X.flows.playdate(p)` and delete the old
`playdate()` function (`flows.js:561–581`). Routes in `build.py`: `/playdate/` (Ana confirms), `/playdate-new-time/`
(Ana suggests Sun 3–5 PM), `/playdate-cant/` (Ana can't), `/playdate-invite/` (Ana's phone). Group "J6 · Playdate"
in `sitter-review.html`. Extend `CLOCK` / `laState` / `stops` / `recTitle` (`:861–990`) with a playdate record
**only if it takes under ~40 changed lines**; otherwise stop at the confirmation card and report BLOCKED with why.

**Build:**
1. **One card, "Plan a playdate"** (built from `whenCard` parts, `mode:'playdate'`): day strip (first free day
   preselected), the same time control the sitter card has, "For" = kid photo rows from `kidsCard`, single select,
   Maya preselected, "Where" = chips `Our place` (preselected, uses `FAMILY.address`) / `A park` / `Out for lunch` /
   `Somewhere else` (the last three open `editText()` for the place name). One button "Next".
2. **Who's invited:** "Kids in Miss Taylor's class" (Miss Poole's when Jake is picked). Pick rows, single select:
   Lily · Ana and Ben Ortiz, Leo · Priya, Ava · Aisha (Jake: Noah · Elena). Parent photo when one exists in
   `assets/`, else `face()`'s placeholder. Button "Ask Ana and Ben" (names follow the pick).
3. **The DM:** a `.preview` card "To Ana and Ben Ortiz · in Sprout" with the invite text, chips Send / Edit message,
   exactly the pattern of `classGroup()` `:527–534`. Then `p.set('Waiting for Ana and Ben')` + `later()`.
4. **Replies by route:** confirm → `X.notify` "Ana confirmed the playdate" → summary card like the sitter "booked"
   card (`:386`): eyebrow "Playdate · Sat, Aug 1", title "Lily is coming over" (or "Playdate at {place}"), facts: time,
   place, "On the family calendar · Dana has it too", "Reminder for you both at {start − 30 min}, then the playdate on
   your lock screens". New time → card with Accept / Suggest another time / Message Ana chips. Can't → "Ana can't
   make it this time. Ask another family?" → back to step 2 without Lily.
5. **Push + Live Activity** (if the CLOCK extension fits): follow B4 rules from `live-night.html` and the README:
   push to both parents 30 min before the start, Live Activity until 15 min after the end, one button per state.
6. **Ana's phone `/playdate-invite/`:** use the J4 chat screen setup. Figma has no 1:1 DM frame, so: same composer
   slice and bubble style, header slice cropped to status bar + back button only, with Tony's photo and name in the
   existing header type styles. **Say in your report that this header is an adaptation.** Under Tony's message: the
   playdate as a `.card` with `.fact` rows, chips Confirm / Suggest another time / Reply. Confirm → card foot "You
   confirmed · on your calendar". Suggest → `bsheet` with the same time control → sends the new time as Ana's bubble.
   Reply → focuses the composer field.

**Reuse:** `whenCard`, `kidsCard`, `.sl-row`, `.preview`, `later()`, `X.notify`, the booked summary card, `famLock()`
and `laHtml()`, the J4 chat screen. **Do not:** add a home tile (entry stays "Plan an event" → Playdate), invite
several families, add photos of kids we don't have, add a "See all classmates" row.
**Check:** all four routes; Jake's class path; each "Where" chip; Edit message; Ana suggests a time → Accept.

## J5 · Invite the sitter to make a profile (web, no app)

Tony [18:19–19:17, 26:24–26:42, 46:50–47:48]: Sprout, already in the thread, asks the sitter "want more bookings
like this? set up a profile and turn on payments". No app download. A mobile page: photo, name, location, how far
they'll drive. Payments [26:43–27:27]: Stripe, the sitter adds a bank account, money goes straight to them.

**Change:** new page `TFA/app/sitter-profile.html`, built on `TFA/app/sitter-reply.html` (copy its `<style>` and
`.url` bar; it is the approved sitter web page look). Route `/sitter-profile/` in `build.py` the same way
`sitter-reply` is copied (`build.py:57–58`). Steps chosen by `?s=thread|name|area|pay|done` for the review page only.
Group "J5 · Sitter profile" in `sitter-review.html`, one phone per step.

**Build:**
1. `thread`: the sitter's Messages thread (Tony, Sprout, Jordan), Messages bubble CSS copied from the compose sheet
   (`.cmp-*` in `sitter-v3.css`). Booking text, Jordan's "Thanks, see you Saturday!", then the morning after
   (default, see open questions), Sprout: "Hi Jordan, it's Sprout. Want more bookings from Lincoln families? Make a
   free sitter profile in 2 minutes: joinsprout.co/s/jordan".
2. `name`: photo (upload button + the placeholder avatar), first name prefilled "Jordan", last name.
3. `area`: neighborhood or ZIP field, "How far will you drive?" chips 3 / 5 / 10 / 15 mi.
4. `pay`: "Get paid through Sprout", one line on how it works (parents pay in Sprout, money goes to your bank, Stripe
   handles it), button "Add your bank on Stripe", text button "Not now". Tap → a status row "Opening Stripe…" then
   "Bank account added · payouts in 2 business days". Do not draw Stripe's own screens. Show no Sprout fee.
5. `done`: "Your profile is live" + the profile card as parents would see it: photo, name, area, "Drives up to
   10 mi", "Sat for 1 Lincoln family", "Gets paid through Sprout".

**Do not:** add rate, availability, reviews, ID checks, a login or a password. **Check:** every step at 393 wide,
no horizontal scroll, buttons inside the safe area.

## J7 · Restaurant cards: Google rating + all five places

Mohit [23:48–24:01]: show ratings, people look at them first; restaurant data will come from Google Places. Tony
[24:23–24:54]: agreed, and wants more than three places to look through.

**Change:** `EXTRA` (`TFA/app/sitter-v3.js:637`) gets `rating` and `reviews` per place; `results()` (`:677`) card
body; `menuSheet()` (`:650`) subtitle; `keys` in `X.flows.dateE` (`:727`).

**Build:**
1. Under the name line on each card (same `.dn3sub` style): `★ 4.6 · 1,240 Google reviews` with `ph-fill ph-star` in
   the current text color. Same line in `menuSheet()` under the title. Values: olive 4.7 / 1,312, casa 4.5 / 2,048,
   kumo 4.8 / 386, juniper 4.6 / 741, rosie 4.4 / 1,987.
2. Show all five places, best match first. Places that miss a filter get the existing reason from `others` as one
   line under the rating ("Outside your budget", "Not the food you picked", "Farther than you wanted"). The map then
   shows all five as normal pins. Update the work row line so it stays true ("3 fit everything · plus 2 close").

**Do not:** add friend ratings, review text, or a sort control. **Check:** `/date-night-v3/` with Italian + Small
plates / mid / 3 mi, and with "Set my own" $100: five cards, ratings, reasons, Choose still books.

## J8 · Plan a birthday (parked, do not build)

Tony [42:18–44:56] wants it reworked later: no typing; pick whose birthday, calendar + quick times, who to invite,
location → event card; a Copy link to invite people outside the class; AI cover image; suggest party places like date
night, or ask "want me to help book a place?". He called it hard. Notes only.

---

## Open questions (add to the MEETING file as you hit them)

- WhatsApp: can Sprout join a sitter's WhatsApp chat? (Mohit)
- Sprout fee on sitter payments: yes, how much? (Tony)
- Do parents opt in before their sitters are shared with the class? (Tony, from 17 Nov)
- Playdate: one family per invite, or several? (built: one)
- Sitter profile: show the rate? (built: no)
- When does Sprout send the profile invite: after the booking or the morning after? (built: morning after)

## Your final report

One block per task: status (DONE / DONE_WITH_CONCERNS / BLOCKED / NEEDS_CONTEXT), files + functions + line numbers
changed, parts reused, routes and paths clicked, console errors (should be 0), anything adapted or guessed.
