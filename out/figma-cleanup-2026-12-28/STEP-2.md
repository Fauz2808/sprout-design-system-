# Figma cleanup, step 2: old header and email (28 Dec 2026)

Restore point: "Before cleanup step 2 (old headers, email) · 28 Dec 2026" (version 2437957354864446495). After: "After cleanup step 2 (headers, email) · 28 Dec 2026" (version 2437947643933282526).

## Email
- 25 text layers changed: 11 in Prod (EMAIL-08 to EMAIL-14), 14 in Archive. 23 held the first address, 2 the second (EMAIL-10 and its Archive copy).
- New values: anthony.martin@example.com and lidya.martin@example.com. Layer names that repeated the address were renamed too.
- The old addresses are still in Figma version history.

## Header
Old "Your day, in order. / Full, but manageable." block replaced with the component DB / Day Greeting `15897:56985`. Each screen keeps its own weather values.
- Prod: INTRO-07 to INTRO-12 (`16196:366916`), 2 small phones each, 12 instances scaled 0.6361. Visible on INTRO-10.
- Exploration, 34 screens: `14270:21838` (2), `15067:36659` (3), `13644:200138` (10), `14892:38913` (5), `16340:95285` (1), `14278:22097` (4), `15188:155885` (4), `15736:60474` (1), `16151:356321` (1), `15694:141532` (3).
- Greeting says "James" in the intro and in `13644:200138`, where Settings and the profile card show James Martin. "Tony" elsewhere.
- Seven tall frames are 34 px shorter to match: `15436:48828`, `15436:49237`, `15436:49644`, `14282:22925`, `14282:23224`, `15188:155895`, `15188:156094`.

## Not changed
- `13990:26015` Exploration - Daily Brief: 13 screens still show the old header. Its card says "Ahmad's working copy".
- Dev Ready: 34 screens (`11796:21205`, `13266:240565`). The whole design is old, so a new header would make it look current. Retire decision is step 3.
- Screens where the Assist sheet or a full sheet covers the old header, including SSC Kids in Prod.
- All five K5 Daily Brief screens in `14892:38913` have a second small clover on the tab bar. This step did not add it (it is in the before render of `14892:41506`).
- `11034:2315` Room Parent landing: three personal-looking emails, not checked in this step.
- `14282:23224` has the new header now, but it stays on the old-UI deny list in CLAUDE.md and tools/ui_guard.py. The rest of that screen is still the old design.
