# Video 38, version 3: "Eventually"

31 Dec 2026. Same concept as V1 and V2 (dad on his phone, school emails become one list), with a better script and Tony in front the whole time while the narration plays out behind him. Ahmad's approval is pending. Tony has not read it. Look frames: `v3-look/v3-look.jpg`. Earlier ideas A to C: `V3-PLAN-earlier-ideas.md` (not chosen).

| Time | Voice (the dad's thoughts, Ryan) | Tony, in front | Behind him |
|---|---|---|---|
| 0.3 to 2.4 s | I read every school email. | Reads his phone in the real kitchen | Four school emails slide in behind his head |
| 2.5 to 3.8 s | Eventually. | Gets smaller, still reading | A light green wall drops over the kitchen, six more emails pile up |
| 4.1 to 6.4 s | Early dismissal... today? | Looks up at us on "today?" | One email rises over his head. The rest fade back |
| 7.2 to 10.3 s | Now Sprout turns them into one list. | Back to his phone | Three emails flip into to-dos, one after another |
| 10.4 to 13.9 s | What to sign. What to wear. Pickup at noon. | Keeps reading | The real To-Do List rises. Each row lifts as he names it |
| 14.5 to 17 s | I was on time. It felt weird. | Looks up at us again | "Pickup at noon" gets ticked on "time" |
| 17.5 to 20.8 s | (no words) | Drops out | Clover, Sprout, Get Sprout, joinsprout.co |

These are the real times in the moving test, `film/review/v3-behind-tony.mp4`.

## How it is made
- Picture: `film/motion/behind.js`. Sound list: `film/motion/score-behind.json`. Mix: `film/motion/sound.py behind`. Voice: `film/voice/voice3.py` (takes v3w77-1, v3d31-2, v3w58-3, v3l12-4, v3d77-5).
- Cutout: macOS Vision on this Mac, free. All 120 frames cut (`v3-look/cutout.swift`, then `film/ui/man.py`). The left sleeve is rounded by hand, because the original shot cuts it off in a straight line.
- One 5 second clip covers the whole film: forward to a look up, backward to reading, forward to a second look up. No new Flow clip and no credits used.
- Ten made up school emails plus the early dismissal one (`film/ui/make3.py`). To-dos are the current app design, same source as V1 and V2.

## Before the full film
- Tony reads the script and OKs his likeness. The voice is now his inner voice ("I"), so he should know that.
- AI label on the post. Post only when Gmail to-dos are live.

## Version with the phone (31 Dec, Ahmad's change)
After "today?" he sinks away and the phone from V1 and V2 takes over. Every travel uses ease in, ease out and takes about a second. `film/motion/phone.js`, film `film/review/v3-phone.mp4`, 22.5 s. The version with him in front the whole time stays in `film/review/v3-behind-tony.mp4`.

| Time | Voice | Picture |
|---|---|---|
| 0.3 to 7 s | I read every school email. Eventually. Early dismissal... today? | Same as above, slower moves |
| 7 to 8.2 s | Now Sprout | He sinks, the V1 and V2 layout opens, three emails glide into a row |
| 8.2 to 11.4 s | turns them into one list. | Emails flip into to-dos, then the phone rises and they glide into the list |
| 11.5 to 14.6 s | What to sign. What to wear. Pickup at noon. | Each row lifts in the phone as he names it |
| 14.7 to 18.5 s | I was on time. It felt weird. | He comes back in front of the phone. "Pickup at noon" gets ticked |
| 18.5 to 22.5 s | (no words) | Clover, Sprout, Get Sprout, joinsprout.co |

## Phone version without Tony at the end (31 Dec, Ahmad's change)
"Never show Tony's face again" after the switch. The last line now plays on the phone: big words above, "Pickup at noon" lifted and ticked on "time". `film/motion/phone2.js`, film `film/review/v3-phone-only.mp4`, 22.2 s. His small profile photos inside the app are still there, Ahmad to decide.
