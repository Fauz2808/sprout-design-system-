# Figma cleanup, step 3: moves to Archive (28 Dec 2026)

Restore point: "Before cleanup step 3 (move to Archive) · 28 Dec 2026" (version 2437960464940248162).
Node IDs are unchanged, so links to frames still work. No design was edited and nothing was deleted.

## Dev Ready -> Archive row 22 `17842:282549`
All 9 items, 122 screen/asset roots, 18,529 layers before and after:
`10902:48109`, `10902:49758`, `11518:195473`, `11796:21205`, `12429:23229`, `13220:20510`, `12645:106197`, `13266:240565`, `13504:28416` (now inside a wrapper section).
- The Dev Ready page `10898:46489` is empty and still exists.
- All 9 items still carry Figma's "Ready for dev" mark.
- 7 prototype links in `11796:21205` point to `666:30106` on the Components page. They did before the move too.

## App Screenshot -> Archive row 23 `17842:282679`
Nine sections older than V.11, 184 roots, 37,818 layers before and after:
Before `11826:110912`, After `11826:110913`, V.1 `13397:15851`, V.1 updated iOS `13662:12119`, V.2 `15194:15366`, V.3 `15285:21112`, V.4 `15296:20056`, V.5 `15297:20500`, V.10 `15339:20944`.
- Still on App Screenshot: V.11 `15400:20944`, V.15 `16617:26814`, both Creative Assets sections, the early work section `17831:349682` and the two loose pieces `17831:349683`.
- V.11, V.15 and `17831:349683` moved up 48,706 px to close the gap.

## Links concepts -> Archive row 19 `17831:254252`
`17150:138405` (LINKS-09 to LINKS-15, 713 layers before and after) and its About card `17825:68971`.
- LINKS-11 full flow `17193:60025` stays in Exploration row 6. It and its card moved left 2,672 px, and the row is narrower by the same amount.

## Archive layout
- Row 19 is now 21,767 x 4,070. Rows 20 and 21 moved down 1,052 px.
- Archive map lists rows 22 and 23 with links.

## Checked
- Layer counts match for all 19 moved items. No top-level overlaps on Archive, Exploration, App Screenshot or Dev Ready. Nothing spills out of Archive rows 19 to 23 or Exploration row 6.
- No component masters and no open comments were on the moved items.
- Rows 19, 22, 23 and Exploration row 6 checked by render.
