# A2 · How an Assist session ends (built 1 Dec 2026)

Tony, 30 Nov standup (36:18): "How do I cancel a session, close it out, do all that? What's the logic behind that?"
Source lines: transcript 06:24–07:37, 11:17–15:12, 18:13–19:47, 21:50–25:37 in `MEETING-2026-12-01-transcript.vtt`.

## What Tony asked for

1. Cancel a session at any point.
2. On the Assist home, swipe a session card to end it: Mark as complete, or Cancel ("like when I delete something in my phone").
3. Tapping Done ends the session.
4. Sessions end on their own some time after the thing is booked ("we can just pick one").
5. History = only finished or cancelled sessions. In-progress ones live on the Assist home, not in both places.
   (Today's prototype History lists both, which Tony called redundant.)
6. Mohit's idea: the sitter can text "done" to close it.

## Decided (Ahmad, 1 Dec) and built in the prototype

- **Every booking flow ends the same way** (Ahmad's idea): the flow's summary, then "Anything else I can help with?"
  with the flow's own extras (Text Dana the plan, Message Ana) plus **All done** and **Plan something else**.
  Both close the plan (Done, into History); Plan something else then shows the Assist tiles. One-shot extras disappear
  after use; Message <name> stays. Flows: sitter, date night (both variants), playdate, carpool (regular + one-off),
  birthday invite, sports, camps, after school, tutoring. Engine: `p.finish(extras)` / `p.close(outcome)` in `app/app.js`.
- **"Done" closes the conversation, not the plan's follow-ups.** The Live Activity, pay + rate, and reminders still
  arrive; a closed plan comes back to "Pick up where you left off" only while it needs you (pay the sitter).
- **Swipe a card on the Assist home** (Tony): Done (green, quiet) or Cancel (red). Cancel opens a sheet that names who
  will be told ("I'll let AJ know it's off", or "Nobody was asked yet"); the plan closes as Cancelled.
- **Update (Ahmad, 1 Dec): the swipe only shows an icon, the parent taps it.** Swipe left: red ✕ circle, tap = delete
  the chat (gone from the home, not in History; anyone already asked is told it's off). Swipe right: green ✓ circle,
  tap = Done. A swipe on its own never acts, so an accidental swipe does nothing. Replaces the Done / Cancel text buttons.
- **History = finished plans only** (Tony: not plans in progress), tagged Done, Cancelled or Didn't happen, plus chats.
  The History badge no longer counts plans in progress.
- **Review state:** `/assist-closing/` (3 plans in progress to swipe, History with every outcome).
- Not built in the prototype: the timed auto-close / expiry itself (rules below are the spec for Mohit); the expired
  example in History shows what it looks like.

## One lifecycle for every plan

```
Started ─► Waiting on someone ─► Booked ─► Happening ─► Wrap-up ─► Done
   │              │                 │          │            │
   └──────────────┴──── Cancel ─────┴──────────┘            └─ (sitter only: pay + rate)
                  └── Expired (nobody answered in time)
```

| State | Where it shows | Card line (examples) |
|---|---|---|
| Started / Waiting | Assist home, "Pick up where you left off" | "Waiting on Ana · 2h ago", "Asked 3 sitters · 10 min ago" |
| Needs you | Same, pinned first, pill "Needs you" | "Ana suggested 4 PM" |
| Booked | Same + Daily Brief event | "Alex · Sat 7–10 PM" |
| Happening | Same + Live Activity (sitter, carpool) | "Alex is with the kids · ends 10 PM" |
| Wrap-up (sitter) | Same, pill "Needs you" | "Pay Alex $88" |
| Done / Cancelled / Expired | History only, with an outcome tag | "Done", "Cancelled", "Didn't happen" |

### When each flow finishes by itself

| Flow | Done when | Expires when | Cancel tells |
|---|---|---|---|
| Babysitter | Paid + rated after the end time. No action 24 h after end → Done, pay stays as a Daily Brief to-do. Sitter texts "done" → jumps to Wrap-up. | Nobody says yes by the start time → "Didn't happen", offer "Ask other sitters" | Every sitter who was asked (SMS: "Tony cancelled Sat 7 PM") |
| Playdate | The playdate's end time passes → Done ("Playdate finished, on the family calendar") | No reply 48 h, or the date passes → "Didn't happen" (fixes "stuck on Waiting on AJ") | The other parent (chat message) |
| Carpool | Never "done": a standing arrangement. After setup it leaves the home list and sits under History → "Carpools" with an End carpool action. **Needs a decision.** | Nobody joins in 48 h | Families in the carpool |
| Date night | End time passes → Done | Not booked by the date | Restaurant booking + the sitter, if Sprout made them |
| Sports / camps | Registration confirmed → Done | Deadline passes | Nobody (nothing booked yet) |

### Three ways to close, everywhere the same

- **Mark as done:** closes quietly, tells nobody. For "I sorted it myself".
- **Cancel:** confirm sheet that names who will be told ("Alex and Sam will get a text"), then closes as Cancelled.
- **Done chip** at the end of a flow = Mark as done.

## Open questions

1. Carpool: own "Carpools" place, or keep it on the home until ended?
2. Auto-done delay for sitter: 24 h after the end time OK?
3. Expired plans: show in History, or just disappear?
4. Should the spouse see and be able to cancel the other parent's plans? (Assist is per family today.)
