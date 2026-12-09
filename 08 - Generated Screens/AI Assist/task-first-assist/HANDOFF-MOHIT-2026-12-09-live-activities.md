# Mohit | Live Activities, pushes and Dynamic Island (9 Dec)

Everything is on one Figma board, one block per plan: [Live Activities board](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=16946-78694). Left: the pushes. Right: one row per phone, moments left to right. Each moment has a Lock Screen card, a compact island and an expanded island; each phone has one minimal island. The 8 Dec Babysitter island section and the v2 section are retired.

This note is generated from the same list that draws the board, so the copy below matches Figma exactly.

## Rules for every plan

1. **Sizes (Apple HIG, 393 pt iPhone).** Lock Screen and expanded 371 x 160 (Apple allows 84 to 160). Compact: leading and trailing up to 52.33 x 36.67 each, hugging their content, icon at the left end and time at the right end, both against the camera. Minimal 36.67 x 36.67. iOS widens cards to 408 on 430 pt iPhones by itself.
2. **Two designs, not one.** Lock Screen: solid cream (`color/background/default`), no transparency, 14 pt sides. Dynamic Island: black (system), expanded uses 20 pt sides. Same parts in the same order: app icon + "Sprout {Plan}", title (one line, cut with an ellipsis), track, buttons, plan art top right.
3. **Track.** One solid line with stop dots and labels under them. Green fill = progress. No icon or car on the line.
4. **Alert moments.** Rows marked Alert are alerting updates: screen lights up, sound plays once, the expanded island opens by itself for a few seconds (iPhones without the island show the Lock Screen card as a banner). Every other update is silent.
5. **No push for the 30-minute reminder.** The Live Activity starting with an alert replaces it (Apple: no push for the same update a Live Activity shows). Pushes are only for news the card does not show (listed per plan below).
6. **Fallback.** If Live Activities are turned off for Sprout, or on Android, send each Alert moment as a normal push with the same title and text.
7. **Compact time format.** Under an hour "N min", longer "3h" or "2h 45m". Words only for Done, Pay, Now.
8. **Buttons.** Text {name}: opens the phone's Messages with the number and a short draft (7 Dec rule). I'm on my way: opens Messages to the other parent with "On my way!" and starts sharing the driver's location, which moves the track. Directions: opens Maps to the next stop. Call: phone call. Pay {sitter}: the existing pay flow (pay first, then rating). Add photos: photo picker for the playdate. Chat: the event chat.
9. **30 more min (proposal, waiting on Tony).** One tap, no confirm, runs from the Live Activity without opening the app (an App Intent button). Sprout texts the sitter in the booking's group text (Sprout, the parent and the sitter), with the new end time and the new pay at the sitter's rate. The card says "Asked {sitter} for 30 more min" and drops the 30 more min button. Sprout reads the reply: yes moves the end time, the track and the Pay amount (alert); no shows "{sitter} can't stay later" (alert) and keeps the old end; no reply in 10 minutes puts the card back as it was. After a yes the button comes back, so the parent can ask again. Copy is in the Group text list per plan below.

## Babysitter

**Pushes**

- **Sam is booked** · Saturday, August 1 · 6–10 PM · 10212 Banks Court (Tony and Dana, when the sitter accepts)

**Group text when the parent taps 30 more min** ([Figma](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17088-78560))

- 9:31 PM · Sprout asks: Hi Sam, Tony is running a bit late. Can you stay 30 more minutes, until 10:30 PM? That's $14 more, $126 in total.
- 9:34 PM · Sam replies: Sure, no problem!
- 9:34 PM · Sprout confirms: Thanks Sam! You're booked until 10:30 PM now. Your pay is $126.

**Tony's and Dana's phones** · track: Sam 6 PM → Home 10 PM

| Moment | When | Alert | Title (Lock Screen + expanded) | Compact | Track | Buttons | Figma |
|---|---|---|---|---|---|---|---|
| BS-01 | 5:30 PM · 30 min before Sam arrives | Alert | Sam arrives in 30 min | 30 min | 0% | Text Sam | [Lock](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-78294) · [Compact](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-78315) · [Expanded](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-78325) · [Minimal](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-78322) |
| BS-02 | 7:00 PM · Sam is with Jake | silent | 3 hours left | 3h | 25% | Text Sam | [Lock](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-78347) · [Compact](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-78369) · [Expanded](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-78376) |
| BS-03 | 9:30 PM · 30 min before Sam leaves | Alert | Home by 10 PM | 30 min | 88% | Text Sam, 30 more min | [Lock](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-78399) · [Compact](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-78428) · [Expanded](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-78435) |
| BS-04 | 10:00 PM · Sam's time is up | Alert | Hope it was a lovely night | Pay | 100% | Pay Sam $112 (primary), Text Sam | [Lock](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-78465) · [Compact](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-78493) · [Expanded](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-78500) |

**Tap 30 more min, Sam says yes** · track: Sam 6 PM → Home 10:30 PM · branch: starts when the parent taps 30 more min

| Moment | When | Alert | Title (Lock Screen + expanded) | Compact | Track | Buttons | Figma |
|---|---|---|---|---|---|---|---|
| BX-01 | 9:31 PM · You tapped 30 more min | silent | Asked Sam for 30 more min | 29 min | 88% (Sam 6 PM → Home 10 PM) | Text Sam | [Lock](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17089-78619) · [Compact](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17089-78641) · [Expanded](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17089-78648) |
| BX-02 | 9:34 PM · Sam said yes | Alert | Sam can stay till 10:30 | 56 min | 79% | Text Sam, 30 more min | [Lock](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17089-78671) · [Compact](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17089-78700) · [Expanded](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17089-78707) |
| BX-03 | 10:30 PM · Sam's time is up | Alert | Hope it was a lovely night | Pay | 100% | Pay Sam $126 (primary), Text Sam | [Lock](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17089-78737) · [Compact](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17089-78765) · [Expanded](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17089-78772) |

**Tap 30 more min, Sam can't stay** · track: Sam 6 PM → Home 10 PM · branch: starts when the parent taps 30 more min

| Moment | When | Alert | Title (Lock Screen + expanded) | Compact | Track | Buttons | Figma |
|---|---|---|---|---|---|---|---|
| BY-01 | 9:36 PM · Sam said no | Alert | Sam can't stay later | 24 min | 90% | Text Sam | [Lock](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17089-78805) · [Compact](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17089-78827) · [Expanded](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17089-78834) |

## Carpool

**Pushes**

- **Carpool confirmed** · Sat, Aug 1 · Priya drives Jake · 9:30 AM · Home to Soccer (Tony and Dana)

**Tony's phone · Jake's parent** · track: Priya → Home 9:30 → Soccer

| Moment | When | Alert | Title (Lock Screen + expanded) | Compact | Track | Buttons | Figma |
|---|---|---|---|---|---|---|---|
| CP-01 | 9:00 AM · 30 min before pickup | Alert | Priya arrives in 30 min | 30 min | 0% | Text Priya | [Lock](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-78535) · [Compact](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-78558) · [Expanded](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-78568) · [Minimal](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-78565) |
| CP-02 | 9:29 AM · Priya is 1 min away | Alert | Priya arrives in 1 min | 1 min | 48% | Text Priya | [Lock](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-78592) · [Compact](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-78616) · [Expanded](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-78623) |
| CP-03 | 9:35 AM · Jake is in the car | silent | Jake is on the way | 7 min | 71% | Text Priya | [Lock](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-78648) · [Compact](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-78672) · [Expanded](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-78679) |
| CP-04 | 9:42 AM · At soccer | silent | Jake was dropped off | Done | 100% | Text Priya | [Lock](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-78704) · [Compact](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-78728) · [Expanded](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-78735) |

**Priya's phone · the driver** · track: Home → Jake 9:30 → Soccer

| Moment | When | Alert | Title (Lock Screen + expanded) | Compact | Track | Buttons | Figma |
|---|---|---|---|---|---|---|---|
| CD-01 | 9:00 AM · 30 min before pickup | Alert | Pick up Jake in 30 min | 30 min | 0% | I'm on my way (primary), Directions | [Lock](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-78764) · [Compact](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-78793) · [Expanded](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-78803) · [Minimal](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-78800) |
| CD-02 | 9:25 AM · Driving to Jake | silent | Pick up Jake in 5 min | 5 min | 38% | Directions, Text Tony | [Lock](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-78833) · [Compact](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-78863) · [Expanded](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-78870) |
| CD-03 | 9:31 AM · Jake is in the car | silent | Soccer in 11 min | 11 min | 54% | Directions, Text Tony | [Lock](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-78901) · [Compact](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-78931) · [Expanded](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-78938) |

## Playdate

**Pushes**

- **Ana and Ben suggested a new time** · Maya and Lily · Sunday, August 2, 3–5 PM. Tap to review. (to Tony)
- **Tony accepted your time** · Maya and Lily · Sunday, August 2, 3–5 PM · 10212 Banks Court (to Ana)

**Tony's phone · host, Lily comes to Maya's** · track: Drop-off 3 PM → Pick-up 5 PM

| Moment | When | Alert | Title (Lock Screen + expanded) | Compact | Track | Buttons | Figma |
|---|---|---|---|---|---|---|---|
| PD-01 | 2:30 PM · 30 min before drop-off | Alert | Lily arrives in 30 min | 30 min | 0% | Text Ana | [Lock](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-78975) · [Compact](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-78996) · [Expanded](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-79006) · [Minimal](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-79003) |
| PD-02 | 4:00 PM · Playdate on | silent | Maya and Lily are playing | 1h | 50% | Add photos, Text Ana | [Lock](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-79028) · [Compact](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-79056) · [Expanded](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-79063) |
| PD-03 | 5:00 PM · Pick-up time | silent | Playdate finished | Done | 100% | Add photos, Text Ana | [Lock](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-79092) · [Compact](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-79120) · [Expanded](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-79127) |

**Ana's phone · drops off and picks up Lily** · track: Drop-off 3 PM → Pick-up 5 PM

| Moment | When | Alert | Title (Lock Screen + expanded) | Compact | Track | Buttons | Figma |
|---|---|---|---|---|---|---|---|
| PA-01 | 2:30 PM · 30 min before drop-off | Alert | Drop off Lily in 30 min | 30 min | 0% | Directions, Text Tony | [Lock](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-79160) · [Compact](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-79187) · [Expanded](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-79197) · [Minimal](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-79194) |
| PA-02 | 4:00 PM · Playdate on | silent | Lily is at Maya's | 1h | 50% | Text Tony | [Lock](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-79225) · [Compact](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-79247) · [Expanded](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-79254) |
| PA-03 | 4:30 PM · 30 min before pick-up | Alert | Pick up Lily in 30 min | 30 min | 75% | Directions, Text Tony | [Lock](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-79277) · [Compact](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-79305) · [Expanded](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-79312) |
| PA-04 | 5:00 PM · Pick-up time | silent | Time to pick up Lily | Now | 100% | Directions, Text Tony | [Lock](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-79341) · [Compact](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-79369) · [Expanded](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-79376) |

## Date night

**Pushes**

- **Date night is booked** · Saturday, August 1 · Olive & Ember 7:15 PM · Alex is with the kids 6:45–10:15 PM (Tony and Dana, once the table and Alex are both confirmed)

**Group text when the parent taps 30 more min** ([Figma](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17088-78605))

- 10:01 PM · Sprout asks: Hi Alex, Tony and Dana are still out. Can you stay 30 more minutes, until 10:45 PM? That's $14 more, $112 in total.
- 10:04 PM · Alex replies: Yes, that's fine!
- 10:04 PM · Sprout confirms: Thanks Alex! You're booked until 10:45 PM now. Your pay is $112.

**Tony's and Dana's phones** · track: Alex 6:45 → Dinner 7:15 → Home 10:15

| Moment | When | Alert | Title (Lock Screen + expanded) | Compact | Track | Buttons | Figma |
|---|---|---|---|---|---|---|---|
| DN-01 | 6:15 PM · 30 min before Alex arrives | Alert | Alex arrives in 30 min | 30 min | 0% | Text Alex, Directions | [Lock](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-79411) · [Compact](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-79440) · [Expanded](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-79450) · [Minimal](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-79447) |
| DN-02 | 6:45 PM · Alex arrives | Alert | Alex is here, leave by 6:55 | 10 min | 1% | Text Alex, Directions | [Lock](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-79480) · [Compact](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-79510) · [Expanded](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-79517) |
| DN-03 | 7:00 PM · Leaving for dinner | silent | On your way to dinner | 15 min | 25% | Directions, Call Olive & Ember | [Lock](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-79548) · [Compact](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-79578) · [Expanded](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-79585) |
| DN-04 | 7:30 PM · At dinner | silent | Enjoy your dinner | 2h 45m | 54% | Text Alex | [Lock](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-79616) · [Compact](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-79640) · [Expanded](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-79647) |
| DN-05 | 10:00 PM · 15 min before Alex leaves | Alert | Home by 10:15 PM | 15 min | 96% | Text Alex, 30 more min | [Lock](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-79672) · [Compact](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-79703) · [Expanded](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-79710) |
| DN-06 | 10:15 PM · Alex's time is up | Alert | Hope it was a lovely night | Pay | 100% | Pay Alex $98 (primary), Text Alex | [Lock](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-79742) · [Compact](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-79772) · [Expanded](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-79779) |

**Tap 30 more min, Alex says yes** · track: Alex 6:45 → Dinner 7:15 → Home 10:45 · branch: starts when the parent taps 30 more min

| Moment | When | Alert | Title (Lock Screen + expanded) | Compact | Track | Buttons | Figma |
|---|---|---|---|---|---|---|---|
| DX-01 | 10:01 PM · You tapped 30 more min | silent | Asked Alex for 30 more min | 14 min | 96% (Alex 6:45 → Dinner 7:15 → Home 10:15) | Text Alex | [Lock](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17089-78861) · [Compact](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17089-78885) · [Expanded](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17089-78892) |
| DX-02 | 10:04 PM · Alex said yes | Alert | Alex can stay till 10:45 | 41 min | 90% | Text Alex, 30 more min | [Lock](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17089-78917) · [Compact](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17089-78948) · [Expanded](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17089-78955) |
| DX-03 | 10:45 PM · Alex's time is up | Alert | Hope it was a lovely night | Pay | 100% | Pay Alex $112 (primary), Text Alex | [Lock](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17089-78987) · [Compact](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17089-79017) · [Expanded](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17089-79024) |

**Tap 30 more min, Alex can't stay** · track: Alex 6:45 → Dinner 7:15 → Home 10:15 · branch: starts when the parent taps 30 more min

| Moment | When | Alert | Title (Lock Screen + expanded) | Compact | Track | Buttons | Figma |
|---|---|---|---|---|---|---|---|
| DY-01 | 10:06 PM · Alex said no | Alert | Alex can't stay later | 9 min | 97% | Text Alex | [Lock](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17089-79059) · [Compact](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17089-79083) · [Expanded](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17089-79090) |

## Event

**Pushes**

- None. Registration and checkout keep their own notifications.

**Tony's and Dana's phones** · track: Now → Softball arena, Texas

| Moment | When | Alert | Title (Lock Screen + expanded) | Compact | Track | Buttons | Figma |
|---|---|---|---|---|---|---|---|
| EV-01 | 30 min before · the game starts | Alert | Softball in 30 min | 30 min | 0% | Chat, Directions | [Lock](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-79816) · [Compact](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-79843) · [Expanded](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-79853) · [Minimal](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=17080-79850) |

## Open

- **30 more min** above is a proposal. Build it only after Tony approves; until then leave the button out.
- When the card clears. Playdate and Date night clear 15 minutes after the end. Babysitter, Carpool and Event have no rule yet; the proposal is the same 15 minutes.
