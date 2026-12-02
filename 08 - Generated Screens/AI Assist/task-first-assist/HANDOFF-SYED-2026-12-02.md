# Sprout Assist implementation handoff · 2 Dec 2026

Tony approved these six items for the iOS and Android apps. Syed owns the screens and interactions. Mohit owns the sitter messaging sequence and the native Lottie dependency. Ahmad will deploy the reviewed prototype before sharing these links.

## 1. Clover in the tab bar

The parent sees the knitted clover in the center of the tab bar. It moves when there is a suggestion, responds to a press, and shows when Assist is working.

- Use `08 - Generated Screens/Home/assist-tab-motion/lottie/assist-clover.json`. Its 128 pt composition frames a 64 pt button with a 36.4 pt clover. Keep the numbered badge and suggestion bubble as native views.
- Play the named markers in the asset. The button face, ring, ripple and leaf movement are already in the animation.
- Mohit includes `lottie-react-native` in the store build. For native acceptance, compare the same marker on iOS and Android with the web reference.

| Marker | Frames at 60 fps | Trigger |
|---|---|---|
| `idle` | 0–120 | Loop at rest. With Reduce Motion, hold frame 0. |
| `suggestion` | 120–180 | Play once for a suggestion, then return to idle. |
| `press` | 180–188 | Play on finger down and hold the last pose. |
| `release` | 188–230 | Play the spring and full turn on finger up. |
| `working` | 240–384 | Loop while Assist works. Finish the current loop before returning to idle. |
| `release_reduced` | 390–402 | Reduced-motion release without rotation. |

**Check.** Close Assist to see the clover, then tap it to reopen. [Assist](https://sprout-assist-tasks.vercel.app/assist/)

**Source.** `makeHero()`, `seg()`, `lotIdle()`, `bloom()`, `pressDown()`, `pressUp()`, `working()`, `stopWorking()`. [Playback](app/assets/navbar-motion.js) · [Animation asset](../../Home/assist-tab-motion/lottie/assist-clover.json)

## 2. Ending a plan and finding it in History

After the booking summary, the parent sees “Anything else I can help with?” along with the flow’s own actions, “All done” and “Plan something else”. Both closing actions put the current plan in History.

- **All done** closes Assist. **Plan something else** returns to the Assist tiles. Existing reminders, Live Activities and sitter payment still run. A plan that needs attention can return to the Assist home.
- Swipe right on an active plan to reveal the green check. Tap it to mark the plan Done. Swipe left to reveal the red ✕. Tapping ✕ confirms deletion, removes the plan from home and History, and tells anyone already asked that it is off. A swipe alone leaves the plan in place.
- History lists closed plans newest first, tagged **Done**, **Cancelled** or **Didn’t happen**. A booked sitter’s round 32 pt avatar (same size as the clay tile) replaces the clay tile. Other plans keep their clay tiles. Tapping a row reopens that plan’s conversation.
- For the 2 Dec build, use this plans-only History and the tap-to-delete behavior described here. The 1 Dec lifecycle notes also contain earlier alternatives and proposed auto-close timers.

**Check.** Swipe a plan, tap the check, then open History and select its new first row. [Plan endings and History](https://sprout-assist-tasks.vercel.app/assist-closing/)

**Source.** `p.finish()`, `p.close()`, `swipeRow()`, `deletePlan()`, `openHistory()` and `histRow()` in the engine. `sendAndBook()` and `payTonight()` supply the sitter used by `face()`. [Engine](app/app.js) · [Sitter flow](app/sitter-v3.js) · [Lifecycle notes](A2-session-lifecycle.md)

## 3. Carpool places and addresses

The parent picks a pickup and a drop-off from places tied to the selected children. Each school appears under its own name with its bell time and saved address. Tapping a school selects it immediately.

- Use the school record for the name, address and pin. Group siblings at the same school into one row. For different schools, show which selected children attend each one. Use the selected school’s name in the request and confirmation, and its child’s class for the class chat.
- Picking a school limits the ride to the selected children who attend it. Sprout says it once (“Only Jake goes to Oak Hill Montessori, so this ride is just for Jake.”) and the request, nearby families and class chat all come from that school.
- School addresses are known when the school is created. The map button opens the existing place sheet prefilled, so a parent can move the pickup pin to a side gate.
- A missing Home, Soccer or Summer camp address opens the address sheet once. “Save it as” starts with the place’s name. Home is saved to the family profile. A saved row selects directly and its map button reopens the sheet.
- **Another address** uses the same sheet. A name adds the place to future rides. Leaving the name blank uses the address for this ride. Keep address search, map pin and optional arrival details together.

**Check.** Select Lincoln, then try a missing Home. In the two-school example, Maya attends Lincoln Elementary and Jake attends Oak Hill Montessori. Follow Jake’s ride through the message to his class and the confirmation. [Default places](https://sprout-assist-tasks.vercel.app/plan-carpool/) · [Saved places](https://sprout-assist-tasks.vercel.app/plan-carpool-home-saved/) · [Two schools](https://sprout-assist-tasks.vercel.app/plan-carpool-two-schools/)

**Source.** `CP_SCHOOLS`, `CP_PLACES`, `cpPlace()`, `placeSaved()`, `placeForm()`, `addressField()`, `mapPicker()`, `cpGroup()`, `cpSay()` and `cpThere()`. [Carpool flow](app/sitter-v3.js)

## 4. Ask saved sitters in order

The “Who should I ask first?” card opens with Alex, Sam and Riley already selected and numbered 1, 2 and 3. The button names the first sitter. One tap starts the sequence.

- Syed builds the ranked card. Tapping a selected sitter removes them from this request and moves the others up. Tapping again appends them at the end. Disable the action when nobody is selected and reuse the confirmed order on the next request.
- Mohit runs the queue. Text one sitter at a time in a separate thread with the parent and Sprout. Advance on a decline or after one hour without a reply. A yes stops the queue and **books that sitter right away**.
- **No Book step** (Tony, 2 Dec): the parent already set the order, so there is no “Book Sam” button. On a yes, Sprout sends the sitter the booking details, tells anyone else asked that it's covered, and shows the confirmation (“Sam said yes and is booked.” + the booked card). This also applies when the parent asked just one sitter. Every sitter request is ordered, including sitters shared by class parents and a first-time parent's list, so there is never a "Who should you book?" choice.
- The prototype demonstrates Alex declining and Sam answering. The one-hour timeout is a production rule for Mohit.

**Check.** Keep the default order and tap “Ask Alex first”. Follow the request until Sam can take the booking. [Saved sitters](https://sprout-assist-tasks.vercel.app/book-a-sitter-saved/)

**Source.** `chooseAndSend()`, `rankCard()`, `sendAndBook()` and `groupTexts()`. [Sitter flow](app/sitter-v3.js)

## 5. Remove a saved sitter

A parent can swipe left on a sitter and tap “Remove”, or open the sitter’s details from the dots and tap “Remove from my sitters”. Both actions open the same confirmation with the sitter’s name.

- **Keep** preserves the sitter and their order. Confirming removes the sitter for both parents and renumbers the remaining choices.
- Future requests skip removed sitters. Previous bookings and their History entries retain the booked sitter.

**Check.** Try Keep from one entry point and confirm removal from the other. [Sitter list](https://sprout-assist-tasks.vercel.app/book-a-sitter-saved/)

**Source.** `rankCard()`, `sitterSheet()` and `removeSitter()`. [Sitter flow](app/sitter-v3.js)

## 6. Child selection, quick times and shorter copy

Families can see every child without swiping sideways. Quick time choices fit on one line. The sitter and playdate cards each lose one line of explanatory copy.

- Use the wrapping two-column child grid on sitter, playdate and carpool cards. Four children produce two rows. Keep the existing selection controls.
- Use the existing equal-width Quick options row. Each chip label fits on one line.
- On “Where should they play?”, keep “We can pick up and drop off” as a selectable row with just its label.
- Remove “You and Dana are both free” everywhere (Ahmad, 2 Dec): the legend under the day picker on sitter, playdate and date night, and the same sentence in date night messages and notifications. Keep the day dots and today’s earliest-start message.

**Check.** Open the sitter time card and tap Next to see four children. On playdate, tap Next to see the pickup option. [Four-child sitter flow](https://sprout-assist-tasks.vercel.app/book-a-sitter/?kids=4) · [Playdate](https://sprout-assist-tasks.vercel.app/playdate/)

**Source.** `whenCard()`, `kidsCard()`, `playdateTime()`, `X.flows.playdate` and `cpWhen()`. The shared selectors are `.pd-kids` and `.qk-one`. [Cards](app/sitter-v3.js) · [Layout](app/sitter-v3.css)

## Held for a decision

- **Limited Contacts access** goes to team review on 3 Dec.
- **“Which kid is in this group?” and the related member tag** need a design from Ahmad first.
- **“Drop-off spot” wording** stays as it is until Tony clarifies what he wants changed.
