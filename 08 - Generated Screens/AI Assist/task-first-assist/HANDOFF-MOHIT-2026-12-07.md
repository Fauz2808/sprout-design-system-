# Mohit | Share a sitter: saved sitters first

Tony, standup 4 Dec US (10:13–11:13): Syed asked for a sitter. Tony tapped **Share a sitter** in TestFlight and the sheet only opened his phone Contacts, though he has four sitters saved in Sprout. He wants to see those and tap the one he wants to send.

[Figma: BS·18b](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=16916-2) (under BS·18 in Book a sitter) · [Render](verification/2026-12-07-share-saved-sitters-first.png) · [Prototype](https://sprout-assist-tasks.vercel.app/sitter-class-chat/): tap **Share a sitter** under Tony's message · [No saved sitters](https://sprout-assist-tasks.vercel.app/sitter-v3-share-none/)

## The sheet, top to bottom

1. **Share sitters with {asker}** title. Under it: "Tap the sitters you trust. Add a note so {asker} knows why."
2. **Your sitters**: every sitter saved to the parent's Sprout account, as rows that start unticked. Each row shows the photo, the name, the history ("Sat for you twice") and the number. Tap to tick. A ticked row opens an optional **Note for {asker}**.
3. **From your contacts**: only appears after the parent adds someone from Contacts. Those rows come in ticked.
4. **Choose from contacts**: a white secondary row ("Someone who isn't in your sitters"). It opens the existing multi-pick contact picker. After someone is added, it reads **Add another from contacts**.
5. **Not in your contacts? Type it in**, same as now.
6. Privacy line, same as now: only the asker sees the numbers, nothing is posted in the class chat, and new people are saved to the parent's sitters.
7. Button: **Share {name} with {asker}**, or **Share N sitters with {asker}** when more than one is ticked. It is disabled until at least one sitter is ticked.

## Rules

- **No saved sitters:** keep today's sheet. Hide the **Your sitters** section and show **Choose from contacts** first, in the green style. [Prototype](https://sprout-assist-tasks.vercel.app/sitter-v3-share-none/).
- **No duplicates:** if a saved sitter is also in Contacts, the picker shows that contact as **In your sitters**, disabled. Match on phone number.
- **Contacts off or limited:** saved sitters can still be ticked and shared. Contact permission only affects the Contacts row. [Prototype](https://sprout-assist-tasks.vercel.app/sitter-class-chat/?contacts=denied).
- **Shared sitters:** sitters picked from **Your sitters** go to the asker exactly like contacts do. They are not saved again.

## What changed from 25 Nov

On 25 Nov the sheet opened on Contacts, with saved sitters below it and only when the parent had any. Tony's own build now shows that saved sitters need to come first. Contacts are still there, one tap down.
