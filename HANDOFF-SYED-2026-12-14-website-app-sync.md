# Handoff for Syed: website app screens match the current app (14 Dec 2026)

Source page: `01 - Website/sprout-reach-scene-iteration/home-v3-carpool.html` (the page joinsprout.co is built from).
Reference app: https://sprout-assist-tasks.vercel.app/ (Daily Brief, Figma `15866:59799`).

Please port these changes into the joinsprout.co build. Copy and timing are final.

## 1. "Sprout carries the mental load" phone (Daily Brief)

File: `home-v3.js` (story block, `[data-story]`), styles in `home-v3.css` (`.st-*` rules).

- **Header:** date only, "Tuesday, October 7" (Playfair 500 18px). "Sprout AI" is removed.
- **Weather pill:** the app's pill. Sun SVG, "68–84°" bold, "Sunny" after it, on the gradient `#ffeec8 → #ffd99a`. The emoji is gone.
- **To-Do List:** adds a "Done (N)" footer row. N counts the checked to-dos and updates live.
- **Your Invitations:** a section heading (invitations clay icon, "1 Event") over the full app invitation card: photo, "Ava’s birthday party", "Sat, Oct 11 · 2:00pm CDT", host Aisha Rahman, then Deny / Join. The heading stays hidden until the birthday email lands in the animation.
- **Happening today:** unchanged.
- **Upcoming events (main fix):**
  - Each row has the clay calendar (`illus/week.webp`, 64px) with the month and day printed on its page, rotated -6deg.
  - The weekday sits above the title, with hours beside it when there are any.
  - Show the first 3, then "Show more (3)", which opens the rest in place and becomes "Show less".
  - Events: Pajama Day (Mon Oct 13), Picture Day (Tue Oct 14), Science Museum Field Trip (Thu Oct 16, 9 AM–2 PM), then APEX Fun Run (Oct 17), Fall Festival (Oct 31, 5 PM–7 PM) and Book Fair (Nov 6, 8 AM–3 PM).
  - The heading has no "Next week" label anymore.
- **New sections after events, in the app's order:**
  - Today’s Lunch (Lincoln Elementary)
  - Birthdays: the Kennedy card, then Ava (7) and Henry (9)
  - New messages
- **The brief scrolls inside the phone**, like the app. The scroll container is `.db2-scroll`, with 120px of bottom padding to clear the tab bar and the scrollbar hidden.
- **Tab bar:** "Sprout Assist" label under the raised clover.

## 2. One timed glide after the emails land

File: `home-merge.js` (`reveal()`).

1. The Gmail emails land in the brief.
2. 1.6 s later, the brief scrolls to the "Upcoming events" heading (1.5 s, ease in-out).
3. It holds for 2.6 s.
4. It scrolls back to the top (1.3 s).

The glide stops for good as soon as the visitor touches, wheels or keys on the phone. With reduced motion there is no glide. It's timed motion, not tied to the page scroll.

## 3. Community: Class Chat tile is coded, not a screenshot

Files: `home-v3.js` (`[data-class-chat]` block), `home-v3.css` (`.cc-*` rules), `home-v3-carpool.html` (the tile's `.win` holds `<div class="cc-box" data-class-chat>`).

- This is the same thread as before at 393 x 852: header, the Chat / Calendar / Updates (2) / Links tabs, six messages and the composer. It's scaled into the tile.
- Please drop the old static chat image. We no longer ship app screenshots on the site.
- Tab icons:
  - Chat: `illus/messages.webp`
  - Calendar: `illus/week.webp`
  - Updates, Links and the edit pencil: new files `assets/c/tab-updates.webp`, `tab-links.webp`, `tab-edit.webp`

## Not changed

- The hero and the problem section.
- The Assist carpool film (its runtime stays as it is).
- The Lock Screen Live Activity, which already matches the app.
- The Directory card.

## Check after porting

At 375 px and 1280 px wide:
- The emails land in the brief, and the phone glides to Upcoming events and back.
- Show more and Show less work.
- Checking a to-do updates Done (N).
- The Class Chat tile shows the coded thread.
- The console shows no errors.
