# Sprout update, 1 Dec 2026

For Tony, Mohit and Syed. Everything from the 30 Nov (US) standup and Tony's feedback after it. New carousel hooks are next and not in this report.

**Status: everything below is built and live for review** on the Assist prototype. Not committed yet, Figma not
updated yet. Four questions wait on Tony (section 4).

## 1. Where to look

| Link | What |
|---|---|
| https://sprout-assist-tasks.vercel.app/ | Assist home with the new nav clover |
| https://sprout-assist-tasks.vercel.app/nav-compare/ | Old clover next to the Lottie options, in the real tab bar |
| https://sprout-assist-tasks.vercel.app/assist-closing/ | Swipe a plan (✕ delete, ✓ done), History |
| https://sprout-assist-tasks.vercel.app/plan-carpool/ | Carpool with no saved addresses (the default) |
| https://sprout-assist-tasks.vercel.app/plan-carpool-home-saved/ | The same with every place already saved |
| https://sprout-assist-tasks.vercel.app/sitter-v3-none/?contacts=limited | Contacts with limited access (Babysitter → Add a sitter → Choose from Contacts) |
| https://sprout-assist-tasks.vercel.app/playdate/ | Playdate place card, quick times on one line |
| https://sprout-assist-tasks.vercel.app/book-a-sitter/?kids=4 | Four kids, all visible without sliding (two sample names added) |
| https://sprout-assist-tasks.vercel.app/book-a-sitter-saved/ | Ask your sitters in order, remove a sitter |

If a page looks old, hard-reload (Cmd+Shift+R).

## 2. Status at a glance

| What | Status |
|---|---|
| Nav clover animates smoothly | Live. Lottie knit picked. Handoff file ready for Syed |
| How an Assist session ends | Live |
| Carpool places and addresses | Live |
| Contacts with limited access | Live |
| Playdate subtext removed | Live. Figma still has the old line |
| See all kids without sliding | Live |
| Ask a first-choice sitter, then the next | Live |
| Remove a sitter from saved sitters | Live |
| Quick options on one line | Live |
| Swipe to delete a chat, tap to confirm | Live |
| New carousel hooks | Next |

## 3. What changed

### The Assist clover in the nav, animated smoothly

Tony (22:47): the clover animates like "a broken four leaf clover".

| | |
|---|---|
| Cause | The 14 Nov handoff cut the knitted clover image into 4 straight rectangles. Every leaf that turns shows the straight cut edges, and the motion was rebuilt by hand in the app, so timing drifted too. |
| Fix | The animation ships as **one Lottie file**, not a written spec. Each leaf is a whole heart cut from the knitted clover; leaves only pulse around the center, so the clover never looks broken. Tap turns the whole clover once. |
| Picked | **Lottie, knit** (124 KB), the knitted clover exactly as approved. Now the nav button in the live prototype. |
| Segments | idle (loops every 2 s), suggestion (bloom + ripple), press, release (one turn), working (loops while Assist thinks), release for Reduce Motion |
| For Syed | `08 - Generated Screens/Home/assist-tab-motion/lottie/assist-clover.json`, notes in that folder's `README.md` ("For Syed"). Play segments with `lottie-react-native`; add no extra animation on top. |
| For Mohit | `lottie-react-native` is a native module: it ships with a store build, not over the air. |

### How an Assist session ends

Tony (36:18): "How do I cancel a session, close it out, do all that?"

| Part | Now |
|---|---|
| End of every flow | After booking, Sprout asks **"Anything else I can help with?"** with the flow's own extras (Text Dana the plan, Message Ana) plus **All done** and **Plan something else**. Both close the plan into History. |
| Done ≠ over | Closing the chat doesn't stop follow-ups: the sitter's evening, pay and rating still come back as "Needs you". |
| Swipe | See "Swipe to delete a chat" below. |
| History | Only finished plans (plus past chats), tagged **Done**, **Cancelled** or **Didn't happen**. Plans in progress live on the Assist home only. |
| Rules for Mohit | When each flow closes or expires by itself: `08 - Generated Screens/AI Assist/task-first-assist/A2-session-lifecycle.md`. |

### Carpool places and addresses

Tony and Mohit (32:28–36:41): Home with no address should ask once and save it, not use GPS; let parents add more addresses.

| Part | Now |
|---|---|
| Default | **No place has an address yet.** Home, School, Soccer and camp each say "Add the address" until the parent sets it once. |
| One sheet for every place | Address with Google Maps suggestions, a live map preview, a details field (unit, gate, drop-off spot), and **Save it as**. Another address uses the same sheet. |
| Map picker | Tap the map: a full-screen picker like Grab or Uber. Search bar on top, drag the map under a fixed pin, the address under the pin, **Confirm location**. No GPS. |
| For Mohit | Google Places Autocomplete, reverse Geocoding, a map SDK for the picker; saved places per family (name, address, coordinates, details). |

### Contacts with limited access

Tony (02:22–06:24): with iOS "limited" access, the picker silently showed only a few people.

| State | Now |
|---|---|
| First time | Before the iOS alert, a Sprout line: choose **Allow Full Access**; Sprout only saves the people you pick. |
| Limited | Banner **"Sprout can see 3 of your contacts"** with **Share more contacts** and **Open Settings**. |
| Off | "Contacts are off for Sprout" with Open Settings, or type the name and number in. |
| For Mohit | Detect limited access (iOS 18), `openSettingsURLString`, the iOS 18 contact access picker for "Share more", re-read contacts on return to the app. |

### Playdate copy

Tony (17:07): "I think we don't even need that subtext." The toggle now reads just **"We can pick up and drop off"**.

### All the kids visible, no sliding

Tony: "let's fix this UI so I can see all the kids without needing to slide it." The kids row in babysitter, playdate
and carpool is now **two even columns that wrap**, never a sideways scroll. Every kid stays preselected. The "And who
is it for?" bubble stays.

### Ask a first-choice sitter, then the next

Tony: "select which baby sitter is their primary and ask them first, if they can't do it, then ask the next sitter on the list."

| Part | Now |
|---|---|
| The card | **"Who should I ask first?"**, same pattern as the regular carpool. Tap sitters in the order to ask them (1, 2, 3); #1 gets a **First choice** tag; the button reads **Ask Sam first**. |
| One at a time | Sprout texts #1 only. If they can't: "Sam can't make it, so I'm texting Alex next." If there's no reply yet, a chip lets the parent move on: **Text Alex now**. The rule shown on the card: no reply within an hour, text the next. |
| Remembered | The order is saved, so next time the list starts with the same first choice. |
| Demo note | In the prototype the first choice always says no, so the review shows Sprout moving down the list. |
| For Mohit | Store the ranked list per family; send to one sitter; on "can't" or the timeout, send to the next. |

### Remove a sitter

Tony: "how do I delete a sitter from my saved lists". Two ways, on the same card:

- **Swipe a sitter left → Remove.**
- **⋯ → the sitter's details** (number, rate, times they sat, who saved them) **→ Remove from my sitters.**

Both confirm first: "Remove Riley from your sitters? Sprout won't suggest or text Riley again. This removes Riley for you and Dana. Past bookings stay in History."

### Quick options on one line

Tony: "please fix the quick options to be on one line." The three quick times are now **three equal chips on one line**
on every time card (sitter, playdate, date night, party). Checked at 375 and 393 pt with nothing cut off.

### Swipe to delete a chat, tap to confirm

On the Assist home, "Pick up where you left off". A swipe never acts by itself, so an accidental swipe does nothing.

| Swipe | What shows | Tap it |
|---|---|---|
| Left | Red ✕ circle | Deletes the chat: gone from the home, not in History. Anyone already asked is told it's off ("Chat deleted · I let Alex, Sam and Riley know it's off"). |
| Right | Green ✓ circle | Done: the plan moves to History. |
| Short swipe | Nothing | The row slides back. |

This replaces the earlier Done / Cancel text buttons.

## 4. Waiting on Tony

1. **Carpool's place in Assist:** a carpool runs every week, so it never really "finishes". Keep it on the Assist home until it's ended, or give carpools their own place?
2. **Sitter auto-close:** close a sitter plan by itself 24 hours after the booked end time (payment stays as a to-do)?
3. **Plans that didn't happen** (nobody answered in time): show them in History, or let them disappear?
4. **School address:** on 30 Nov Tony said it comes from admin. The carpool default asks parents to set it once, like every other place. OK, or should School come pre-filled?

## 5. For Mohit and Syed, in order

1. Lottie clover: `lottie-react-native` in the next store build, then Syed swaps the button for `assist-clover.json`.
2. Babysitter fixes: kids preselected and shown in two columns, sitters asked in order, remove a sitter, Add a sitter form starts empty, "Text Bree" opens Messages 1:1, the real spouse name instead of "Dana".
3. Carpool addresses. Mohit said carpool is his next build.
4. Session end: "Anything else I can help with?", swipe ✕ / ✓, History filter, then the auto-close rules.
5. Contacts states.
6. Quick options on one line and the playdate copy.

Already done on Mohit's side: contacts picker freeze, Daily Brief without email, new website. Google verification: still waiting.

## 6. Demo order (for the Loom)

1. `/nav-compare/`: old clover vs Lottie knit, tap both. Then the home: idle wave, tap.
2. `/assist-closing/`: swipe a plan left (red ✕), a short swipe that snaps back, tap ✕. Swipe another right (✓). Open History.
3. `/book-a-sitter/?kids=4`: quick times on one line, all four kids without sliding.
4. `/book-a-sitter-saved/`: Next → Next → Looks right. Reorder the sitters, open ⋯ on one, swipe one to Remove, then Ask first and watch Sprout move to the next sitter. Book, then "Anything else I can help with?".
5. `/plan-carpool/`: Pick up from → Home → type an address → tap the map → full-screen picker → Confirm → Save.
6. `/sitter-v3-none/?contacts=limited`: Babysitter → Add a sitter → Choose from Contacts → banner → Share more contacts.
7. `/playdate/` → pick a time → the place card.
