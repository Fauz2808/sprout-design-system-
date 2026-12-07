# Syed | Carpool ride card: route map on the card

**This replaces the 4 Dec carpool card.** On 4 Dec we read Tony's "3rd option" in the Loom as Direction C: a short card plus a **Ride details** sheet. On 7 Dec Tony saw that build and said "I thought we were doing a different UI for this." Asked if the 3rd option meant the card with the map, he said yes. That is Direction B. There is no Ride details sheet anymore.

[Group chat demo](https://sprout-assist-tasks.vercel.app/carpool-group-chat/) · [Both phones, linked](https://sprout-assist-tasks.vercel.app/other-side/#carpool-chat) · [Priya's phone on its own](https://sprout-assist-tasks.vercel.app/receiver/?v=carpool-chat) · [All three directions side by side](app/ride-card-concepts.html) (local file) · [Figma CP·06](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=16920-2)

## The card, top to bottom

1. Carpool illustration, **Ride for {child}, {age}**, then "{day} · From {parent}".
2. **Route map**, full card width (321:172). Pickup pin with the requesting parent's photo, drop-off pin, the ride as a solid green line on a white casing. When the viewer's home is known, show it as a house pin with a grey dotted line to the pickup. A recenter button sits bottom right and the OSM credit bottom left.
3. Three fact lines, each with a Phosphor icon:
   - `navigation-arrow` "{distance from you} · {drive time} min drive, {ride distance} mi"
   - `clock` "Pick up {time} at {pickup place}"
   - `flag-checkered` "Drop off ~{arrival} at {drop-off place}". The "~" marks an estimate.
4. Green dot "Open · first parent to say yes drives".
5. **Can't at {pickup time}** and **I can drive**, side by side.
6. **Reply to {parent}** as a text button.

## Behavior

- **I can drive**: the Open line, both buttons and Reply are replaced by the confirmation ("You're driving {child}", pickup, drop-off, "Added to your calendar · reminder at {pickup − 30 min}").
- **Can't at {time}**: opens the existing "When could you drive?" sheet. After she offers times, the card says "You offered {times} · waiting on Tony". If Tony moves the pickup, the card's pickup and arrival times update.
- **Reply**: focuses the chat composer.
- The map is static, with no panning. Recenter refits all the pins.

## Check

In the linked phones, post a one-time ride to school from Tony's phone and open the push on Priya's phone. The card should read "0.8 mi from you · 12 min drive, 4 mi", "Pick up 9:30 AM at 10212 Banks Court" and "Drop off ~9:42 AM at Lincoln Elementary". Tap **Can't at 9:30**, pick 9:45 and send. When Tony moves the pickup, the card reads "Pick up 9:45 AM" and "~9:57 AM".

The public handoff site from 4 Dec (chatgpt.site) still shows the old card. Use the Vercel links above.
