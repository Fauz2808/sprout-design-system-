# School emails and New to-dos on one page

**Merge the two screens in the live app, School emails (the summary) and New to-dos, into one page called School emails.** Parents pick their to-dos right there. Reading the summary is optional.

Figma: [6 · Morning: new to-dos from email](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14270-21838). To click through it, select [6·1](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14270-21839) and press Play.

**Status, 1 Jan:** Tony asked for this on 31 Dec. He hasn't reviewed the new screens yet.

## What changes

| Live app now | New page |
| --- | --- |
| The summary is its own page, then "Pick a new to-do" opens the next one | One page. "View summary" is a row at the top that opens in place |
| One card per to-do, with the email it came from at the bottom | One card per email: subject, sender, date and time it came in, then everything to add from that email |

Remove the separate New to-dos page. Everything that opened it now opens School emails.

## Screens

| Screen | What to know |
| --- | --- |
| [6·2 Summary closed](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14436-24104) | The main screen. The summary is closed every time the page opens. |
| [6·2a Summary open](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14438-24067) | Opens in place and moves the emails down. The row now says "Hide summary". |
| [6·2b Scrolled](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14438-215025) | A to-do the spouse already added, and the Earlier group. |
| [6·2c Nothing selected](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=15280-51) | The button becomes Skip. |
| [6·2d Nothing to add](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=18058-71730) | New emails, but no to-dos or events in them. |
| [B2·3 Who is it for](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14370-214600) | The Myself, Dana, Both dropdown. |
| [6·3 After Add](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14272-21913), [6·5 After Skip](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=18077-274642) | Where the parent lands. |

The first time a parent connects Gmail, use the same page with that day's counts: [B2·1](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14369-25491) and [B2·2](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=14370-24265). Those two show to-dos only.

## Rules

**Email cards**
- Newest email first. The card starts with subject, sender, then date and time, like "Tue, Oct 20 · 6:12 PM".
- One email can hold several to-dos and events. Keep them all in that email's card, and never repeat the email.
- An email with nothing to add gets no card. It only shows in the summary.

**Picking**
- New to-dos and events start ticked. Optional ones, like a donation, start unticked.
- Events start as Both. For to-dos, keep the starting choice the live app uses now. Changing the dropdown only changes that one item.
- If the spouse already added something, show it unticked with their face and "Dana already added this". Leave it out of the counts.
- "Unselect all" becomes "Select all" when nothing is ticked. It only affects the New group.
- "Earlier, not added yet" holds items from older emails. They start unticked.

**Button**
- It always shows what is ticked: "Add 2 to-dos + 2 events". Leave out a part that is 0, and say "1 to-do" or "1 event" for one.
- Add goes straight to the Daily Brief with a toast, "2 to-dos and 2 events added". Keep the to-dos that were already in the list.
- With nothing ticked, the button says Skip. It goes to the Daily Brief with no toast, and nothing is added.
- If no email has anything to add, open the summary automatically and show "Go to full brief".
- After Add or Skip, hide the "4 updates from your email" banner on the Daily Brief. Back doesn't count as a review, so the banner stays.

## Layout at 393 wide

- 16 padding on the sides and 12 between cards. Cards are 361 wide with 16 padding, radius 16 and 14 between parts.
- Subject is Heading/3, sender is Subhead/2, date and time is Subhead/3. The Gmail logo is 20 × 20, with 12 to the text.
- The View summary row is 50 high when closed, with 14 top and bottom, 16 on the sides, and a 20 × 20 caret.
- The button stays fixed at the bottom while the page scrolls.
- Long subjects wrap. Don't cut them off.

## Needs from Mohit

- For each to-do and event: which email it came from, with that email's subject, sender name, and the date and time it came in.
- Events as well as to-dos. If events aren't ready yet, build the page with to-dos only. The design works without them.

## Still open, please don't guess

- **Mohit:** what does "Include all points" do in the live app? It isn't in the new design. Check with him before removing it.
- **Tony and Mohit:** do skipped to-dos come back? The live app says they won't be suggested again. The design keeps them under Earlier.

## Not part of this

The Daily Brief itself and the 7:00 AM push. Those screens are only in Figma to show what comes before and after.

## Checks before you call it done

- A parent can add to-dos without opening the summary.
- An email with three to-dos shows one card, not three.
- Untick everything: the button says Skip, and nothing is added.
- Opening the summary doesn't change what is ticked.
- The count on the button matches the boxes after every tap.
- A to-do the spouse already added can't end up in the list twice.
- There's no way left to reach the old New to-dos page.
