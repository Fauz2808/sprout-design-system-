# Figma cleanup analysis, 28 Dec 2026

File `EhpRiGZ5eJnBb132X9zewg`. Read-only pass, nothing changed. Phone-size screens: Prod 286, Exploration 638, Dev Ready 79.

## 1. Move only (no design changes)
- Prod: `16174:363977` CHAT conversations covers `16174:363993` JOIN by 1,372 px. `16180:365328` BRIEF runs 221 px out of its row.
- Prod row text is out of date: row 14 says 75 roots, has 83. Row 17 says 40, has 63. Guide `16167:363003` is from 16 Nov.
- Exploration: `15938:58484` app icon is loose on top of row 1. `17193:60025` LINKS-11 is outside row 6. `16539:59391` Carpool runs out of row 1.
- Exploration, no About card: `16099:59979`, `17303:60265`, `17150:138405`, `17193:60025`.
- Exploration guide `15725:52803`: "This week" is from 12 Nov. `14403:199032` is named "Undifined user".
- Archive: 56 loose items beside the 17 numbered rows (9 sections, 46 frames, 1 instance). `16444:59349` and `16356:59349` sit on top of each other. Empty: `12645:107188`, `1727:27623`.
- App Screenshot: 86 loose items (44 rectangles, 34 frames, 8 texts). Sections `13604:9782` and `15598:80142` have the same name and overlap; 34 of 43 items in the second match the first.
- Components: `13557:201418` and `13562:200830` sit on `13357:192615`. Loose: `8514:125585`, `8514:125589`, `8514:125564`, `1359:36993`, `36998`, `37003`, `37008`.
- Room Parent landing: 14 loose images, plus `11713:22549`. Icon page: `11070:238655`, a bus picture about 39,000 px left of the icons.
- Joinsprout landing: loose app frames `12133:105782`, `12133:106038`, `12133:171018`; the first two are the old Daily Brief.

## 2. Old Daily Brief header still visible
- Prod: `16196:368936` INTRO-10.
- Exploration, labelled READY FOR DEV: `14270:21838` (6·3, 6·4), `15067:36659` (all 3), `13644:200138` (Daily Brief screens).
- Exploration, other: `14892:38913` K5 row 2, `16340:95285` closed state, `14278:22097`, `15188:155885`.
- Dev Ready: `11796:21205`, `13266:240565`, 34 screens in total.
- Not a problem: SSC Kids screens in Prod. The old header is there but hidden behind the Assist sheet.

## 3. Private data
- Prod EMAIL-08 to EMAIL-14 (`16722:45477`, `45696`, `45917`, `46149`, `46279`, `46409`, `46539`) show what looks like Tony's own Gmail address.
- Check: `11034:2315` Room Parent landing has three personal-looking emails.

## 4. Prod behind newer work
- LINKS in Prod `16174:364041` (8 screens, BASELINE); the version sent to Syed 14 Dec is `17193:60025`.
- INTRO, AUTH, FAMILY, SPOUSE in Prod; newer onboarding is `17327:96594`.

## 5. Retire candidates
- Dev Ready page (9 items, none newer than October by name or label; some contents not checked one by one).
- `17150:138405` Links concepts, `15127:154743` Referral v1 (card says superseded), `15510:55674` camp layouts (E was picked).
- 11 layers named "Replaced": 4 in `15866:54549`, 7 in `14020:105494`.
- `14278:22097` vs `15188:155885`: NOT identical, all 4 phones differ in text. Needs a pick.
- App Screenshot V.1 to V.10. The page stops at V.15; there is no V43 section.

## 6. Components
- DO NOT delete the Generated Components page yet: Logo `1942:68472` has 340 instances (144 in Prod), Avatar `1940:68376` has 9.
- Archive holds a live master: Container `8848:140798`, 30 instances (6 in Prod).
- Two Button sets: `11:179` (5,793 instances) and `8514:92114` (58).
- Zero instances in this file: Label `2:6834`, Pulse Button `844:34548`, Parent Role Selection `1351:36891`, Kids Gender `1359:36947`, Tab Bar `1359:36961`, Animation V.1 `8830:119790`, Live Orb Listening `14930:1751`, plus 11 on Generated Components. Use from other files was not checked.

## 7. Open comments, all Tony: 12 threads
- 7 on Live Activities: `16839:78180` (2), `16839:78190`, `16839:78200`, `16849:202`, `16849:241` (2).
- 5 on onboarding: `17338:65354`, `17327:100523`, `14029:25483`, and two saying "great".
