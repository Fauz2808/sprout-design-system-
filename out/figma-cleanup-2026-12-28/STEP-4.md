# Figma cleanup, step 4: components (28 Dec 2026)

Restore point: "Before cleanup step 4 (components) · 28 Dec 2026" (version 2437962290301306199).

## Moved to the Components page, section `17847:202277`
IDs, keys, sizes and variants unchanged.
- Logo `1942:68472` (342 uses) and Avatar `1940:68376` (9 uses), from Generated Components.
- Container `8848:140798` (30 uses), from Archive `16180:365241`.
- Sprout Logo `2547:26698` (no uses), from Generated Components. Kept because it holds the app icon at 1024 px.

## Deleted: 15 components, no uses in this file, not published
- Generated Components: Avatar `1901:68047`, `1901:68103`; IconButton `1901:68060`, `1901:68116`; Header / Standard `1901:68061`, `1901:68117`; Header / User `1901:68067`, `1901:68123`; Header / Event Preview `1901:68079`, `1901:68135`.
- Components: Parent Role Selection `1351:36891`, Kids Gender `1359:36947`, Tab Bar (Discover / My Events) `1359:36961`, Animation V.1 `8830:119790`, SA / Live Orb · Listening `14930:1751`.
- The orb frames are also in `08 - Generated Screens/AI Assist/assist-open-transition/orb-frames/listening/`.

## Not deleted
- Label `2:6834` and Pulse Button `844:34548`: no uses in this file, but both are published to the team library, so another file may use them. Ahmad decided on 28 Dec to keep both.
- Header `1942:68481`: its only use is the copy beside it on Generated Components, `1942:68483`.
- Generated Components page: Header, its copy, one Logo instance, 13 loose frames and an empty section are left.
- The two Button sets, `11:179` and `8514:92114`, are both in use.

## Checked
- All 78,168 instances in the file, including hidden ones, scanned before and after. Totals match, none lost its master, and Logo, Avatar and Container counts are the same.
- Three Prod screens, one Live Activity card and the intro section compared by pixel before and after.
- Correction to ANALYSIS.md: Logo had 340 uses there. The full scan finds 342.
