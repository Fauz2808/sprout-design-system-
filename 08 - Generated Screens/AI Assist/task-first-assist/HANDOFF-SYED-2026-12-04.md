# Syed | Babysitter and one-time Carpool

[Open both demos in a browser](https://sprout-carpool-babysitter-handoff.meetingpoint-8674.chatgpt.site/). The group chats use the approved compact Chatify header, illustrated tabs, conversation background and composer.

## Babysitter

### 1. Send the request to both class chats

In **Book a sitter**, confirm the date, time, children and address. Tap **Ask a class group** (or **Ask a class group instead** if sitters are already saved). Tapping **Both classes** sends the request immediately. Tony sees the exact outgoing message under **Sent to both class groups**, followed by **Waiting for parents**.

Maya’s class (Miss Taylor) and Jake’s class (Miss Poole) each receive one copy with the selected date, time and children. Each chat has a **Share a sitter** button. The family address stays private. When the parent chooses only one class, keep the existing edit-and-send step. [Try the linked phones in row 06](https://sprout-carpool-babysitter-handoff.meetingpoint-8674.chatgpt.site/other-side/#sitter-class) · [Tony’s sent message](verification/2026-12-04-syed-sitter-sent.png) · [Maya’s class chat](verification/2026-12-04-syed-sitter-maya.png) · [Jake’s class chat](verification/2026-12-04-syed-sitter-jake.png)

### 2. Notify both parents when the sitter accepts

Sharing a recommendation leaves the request open. Once Tony chooses whom to ask, the first sitter who accepts the ordered outreach is booked automatically. Send **one booking push to each parent**, Tony and Dana, at acceptance. Use the sitter’s name in the title, the booking date and time in the subtitle, and the booking address in the body. Tapping either push should open that same confirmed booking. Cancelling before acceptance suppresses the booking push.

In the verified example, Taylor accepted for **Sunday, August 2, 6–10 PM**. The lock screen showed **Taylor is booked** and the demo delivery log named **Tony and Dana**. The native acceptance check is to lock both parents’ devices, accept one sitter request, then open the confirmation on each device and verify the booking ID matches. [Example lock screen](verification/2026-12-04-syed-sitter-booked.png) · [Recipient log for the same booking](verification/2026-12-04-syed-sitter-recipients.png) · [Try the booking push](https://sprout-carpool-babysitter-handoff.meetingpoint-8674.chatgpt.site/sitter-notifications/)

## One-time Carpool in group chat

> **Replaced on 7 Dec.** Tony's "3rd option" was the route map card (Direction B), not this compact card with Ride details. Build from [HANDOFF-SYED-2026-12-07.md](HANDOFF-SYED-2026-12-07.md). The section below is kept for history only.

Tony selected option 3 for the ride request in Room Parents → Chat. Implement the compact card in the conversation. Tapping **Ride details** opens the route and both stops in a bottom sheet over that conversation. [Tony’s selection at 3:54](https://www.loom.com/share/c0a917e4752b49188165063da026686b?t=234)

**Try it.** Open the HTML after extracting the handoff ZIP. Tap **Ride details** under the two response buttons. Tap the handle or the dimmed chat to return to the same message. Escape also closes the sheet in the browser. The interactive example covers opening and dismissing details. The HTML loads map tiles and fonts online. The screenshots are available offline. [Interactive demo](site/carpool-group-chat/index.html) · [Chat card](verification/2026-12-04-carpool-group-card.png) · [Open sheet](verification/2026-12-04-carpool-group-details.png)

| In the compact card | In Ride details |
| --- | --- |
| Carpool illustration, child’s name and age, date, and requesting parent | Child, age, class, requesting parent, date, and one-way or return trip |
| Short pickup and drop-off labels with times | Full stop names and street addresses. Keep the estimated arrival marked with “~”. |
| Distance from the viewing parent to pickup | Map with the viewer’s home, pickup and drop-off. The dotted line leads to pickup. The solid green line shows the requested ride. Show the ride distance and drive time separately from the viewer’s distance to pickup. |
| **Can’t at [pickup time]**, **I can drive**, **Ride details** | The same two ride responses, plus **Reply to [requesting parent]** |

In the linked phones, post a one-time ride from Tony’s phone and tap the notification on Priya’s. Her card uses the children, stops and times Tony selected. In **Ride details**, Priya can accept, suggest another pickup time or reply to Tony. The map uses the pickup and drop-off pins from the request. [Try both sides of Carpool](https://sprout-carpool-babysitter-handoff.meetingpoint-8674.chatgpt.site/other-side/#carpool-chat)

### Check the Carpool example

1. In chat, James’s request shows **Ridgemont School, 7:30 AM** and **Lucknow Dr, ~7:38 AM**. The distance pill reads **1.3 mi from you**.
2. Open **Ride details**. Pickup is **Ridgemont School, 2100 Ridgemont Dr, 7:30 AM**. Drop-off is **Syed’s home, 1408 Lucknow Dr, ~7:38 AM**. The ride is **2.2 mi**, about **6 min**. The estimated arrival and drive time are separate fields in the approved example.
3. Dismiss and reopen. The chat stays at the same request and the sheet shows that ride again. Opening details leaves the ride available for a response.

Use the standard Sprout bottom-sheet motion. Slide the details up over 380 ms while the backdrop fades in over 300 ms. Reverse the slide on dismissal and honor Reduce Motion. Keep the chat at the same scroll position.

For the native implementation, pass the tapped request’s ID into the sheet. Both surfaces should read the same child, requester, date, stops, times, coordinates and response state. Calculate distance to pickup for the viewing parent. Reuse the existing ride-response handlers from both surfaces so a response in the sheet updates the card. Syed owns native implementation and device verification.
