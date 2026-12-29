# Sprout design labels

Established 15 November 2026. This is a navigation and source-status convention, not approval of the underlying designs.

Start in the [Figma design map](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=16167-363002).

Latest: [16 November correction report](/Users/ahmadfauzanazhim/Sprout/out/prod-correction-2026-11-16/REPORT.md). Prod has 15 feature rows, 31 fitted flow sections and 265 screen/asset roots. **The original Navigation Bar (Docked), node 16121:176380, is authoritative: Daily Brief, Events, Sprout Assist, Chat and Clubs. Do not remove Events or create replacement navbar masters.** Ahmad explicitly corrected the earlier cleanup. Standalone Sports Leagues and Summer Camp browsing are archived; Notification Inbox remains. Sprout Assist entry plus the SSC demo and 22 real-flow screens now live in Prod.

**29 December 2026: the Events tab is now called Discovery (Tony).** The label changed in the Navigation Bar (Docked) master `16121:176380` and on 79 screens with loose labels; the tab, its position and the other four stay the same. This replaces "Events" in the 16 November note above. Layer and frame names were not changed. The Discovery screens themselves are not picked yet. Neighborhoods use one icon everywhere, `Avatar / Neighborhood` `17862:149176`, and neighborhood lists have no icons. Neighborhood on profiles: NB·13 to NB·18 in `17303:60265`, not reviewed. Details: [MEETING-2026-12-29-tasks.md](MEETING-2026-12-29-tasks.md). NB·19 `17879:70452` (public profile, several neighborhoods) and the admin panel NB·20 to NB·26 (section `17880:70578`) were added the same day, not reviewed yet.

28 December 2026: layout cleanup, no design changes. Prod now counts 32 fitted flow sections and 282 screen/asset roots, plus the Live Activity and push boards in row 18. Archive gained rows 18 to 21. Details: [MOVES.md](out/figma-cleanup-2026-12-28/MOVES.md).

28 December 2026, step 2: the old "Your day, in order." header became DB / Day Greeting `15897:56985` on 34 Exploration screens and INTRO-07 to INTRO-12. Only the header changed, so these screens are not newly approved; the current Daily Brief is still `15866:59799`. Personal email addresses in Prod and Archive became example.com addresses. Details: [STEP-2.md](out/figma-cleanup-2026-12-28/STEP-2.md).

28 December 2026, step 3: everything on the Dev Ready page moved to Archive row 22, App Store versions before V.11 to row 23, and the Links tab concepts to row 19. Node IDs are unchanged. The moved Dev Ready items still carry Figma's "Ready for dev" mark, so that mark does not mean current. Details: [STEP-3.md](out/figma-cleanup-2026-12-28/STEP-3.md).

28 December 2026, step 4: the shared masters Logo `1942:68472`, Avatar `1940:68376`, Container `8848:140798` and Sprout Logo `2547:26698` now live on the Components page, section `17847:202277`. 15 unused components were deleted. Details: [STEP-4.md](out/figma-cleanup-2026-12-28/STEP-4.md).

## Screen identity

Format: `FLOW-ID · Screen / State · Review action`.

Example: `AUTH-05 · Verify phone / Incorrect code · BASELINE`.

- The flow prefix identifies the feature. The number is a stable catalogue ID, not a verified tap sequence.
- Resolve frames by Figma node ID. Preserve screen IDs when editing or moving frames.
- Allocate a new ID for a new state. Never renumber existing IDs just to match canvas position.
- Old names are preserved in the registry and the frame's `sprout.designLabel` plugin metadata.
- Some historical states remain broad descriptions because their exact behavior needs review. Naming does not resolve those product decisions.

## Review action

| Label | Meaning |
|---|---|
| BASELINE | Preserve while approval and replacement are checked. Not a claim of production approval. |
| COMPARE SOURCE | Newer decisions/designs exist. Compare the specifically linked source before updating. |
| DECISION NEEDED | Alternatives or replacement direction remain unresolved. |
| COPY FIX | A known copy issue is recorded. The label pass has not changed the screen copy. |
| MIXED | A historical row label. Read each flow section’s own About card. |
| CURRENT | Current selected source or confirmed combination. Read the exact approval scope; implementation status is separate. |
| REVIEW SOURCE | A distinct supporting state whose replacement is not yet established. |
| ARCHIVED | Retained history. Replaced Prod screens include a named successor and decision date. |

Each feature row contains actual Figma flow sections. An About card sits directly above each section, with its flow ID, frame count, What / Status / Open details and comparison-source link. Journey arrows summarize the design; they do not certify working prototype links. A comparison source is not automatically an approved replacement.

## Record three statuses separately

| Field | Values | Required evidence |
|---|---|---|
| Design | Unverified / In review / Approved | Named scope, approver, decision date and source |
| Handoff | Not recorded / Drafted / Sent / Received | Dated handoff/release reference and recipient/receipt |
| Release | Unverified / In development / Shipped | Engineering confirmation and build/release identifier |

`REFERENCE` and `SUPERSEDED` describe source role. Mark a source superseded only when its successor is identified. Never infer approval from “Prod,” “Dev Ready,” a green label, an HTML version suffix or a completed prototype.

Specific approved nodes may live on Exploration. Consult dated decisions and the named source, not a blanket page-level rule. Archive and unresolved alternatives are references unless a later decision explicitly says otherwise.

## Structure and visual style

The 16 November structure follows Exploration’s hierarchy: **feature row → About card → fitted flow section → screens**. Current Prod contains 265 screen/asset roots in 31 sections across 15 feature rows. The compact canvas reads left to right, then down. Removed feature rows now live in Archive with replacement or retirement context. Stable IDs remain unchanged; their numbers do not imply canvas order.

Flow sections hug their screens with outer padding. Long groups generally wrap after eight screens; the selected nine-frame push package follows its source's single horizontal sequence. This is catalogue organization, not a newly validated user journey.

Prod documentation follows the Exploration page: warm gray backgrounds, green Playfair Display headings, white About cards, colored outlines and dated status pills. Each flow uses What / Status / Open rows. The guide uses the same typography and includes a color legend.

Blue marks source comparisons and unresolved decisions; red marks copy fixes; gray marks baseline or mixed rows. These are review actions, not design approvals. Stable screen IDs are preserved. Screens were reparented and moved to form these flow sections. Their root sizes remain unchanged. Previous standalone labels and flow maps are hidden in one reference section so the visible page has a single structure.

Retained cards preserve their source-audit dates; changed cards record the 16 November walkthrough. The guide links to all 15 current feature rows. [Latest verification](/Users/ahmadfauzanazhim/Sprout/out/walkthrough-refresh-2026-11-16/verification.json) checks membership, section bounds, About-card alignment, row/flow overlap, promoted routes, index links and prototype starting points. No structural issues were found.

## Team use

- Ahmad maintains the flow/state and source mapping.
- Tony confirms product choices and unresolved directions.
- Mohit confirms behavior, dependencies, handoff receipt and release/build.
- Syed uses the exact approved screen/state set and preserves alternate states.
- AI resolves by node ID and metadata, checks dated evidence and leaves unknowns explicit.

After a decision, update the source, status, decision date and evidence together. Do not approve an entire mixed row because one card is approved. Keep scope-specific approval separate from the baseline flow's unverified status.

## Register and migration evidence

- [Current structure registry](/Users/ahmadfauzanazhim/Sprout/out/design-labels-2026-11-15/structure-registry.json)
- [Machine-readable label map](/Users/ahmadfauzanazhim/Sprout/out/design-labels-2026-11-15/label-map.json)
- [Old-to-new screen names](/Users/ahmadfauzanazhim/Sprout/out/design-labels-2026-11-15/screen-labels.csv)
- [Verification results](/Users/ahmadfauzanazhim/Sprout/out/design-labels-2026-11-15/validation.json)
- [Original screen/header/section names and geometry](/Users/ahmadfauzanazhim/Sprout/out/design-labels-2026-11-15/before.json)
- [Original status-card text](/Users/ahmadfauzanazhim/Sprout/out/design-labels-2026-11-15/status-cards-before.json)
- [Original source audit](/Users/ahmadfauzanazhim/Sprout/out/design-prod-audit-2026-11-15/REPORT.md)

The original naming pass labeled 341 frames in 34 flow families and reconciled two Exploration status cards: docked navigation and SSC Kids. Its initial structure had 23 feature rows and 40 flow sections. Seven original flow-section IDs were reused; the earlier mixed Home container and standalone annotations remain hidden as reference. These are historical counts; use the current registry for active scope.

The naming-only pass preserved original positions and parents; the subsequent structure pass intentionally changed them. That pass preserved all 341 frame IDs, names and sizes. Serialized content matched exactly for 306 frames; follow-up checks for the remaining 35 confirmed text, instance IDs/names and recorded prototype reactions matched the prior label snapshot. Raw descendant geometry/component-property equality was not established for those 35 frames. Later replacements are recorded below and in the current registry.

Creation scripts and snapshots in the dated migration folder document this pass. The registry is the identity record; do not regenerate screen numbers from canvas order after future edits. Updating a label must also update its registry entry and plugin metadata.

When inventorying, traverse feature rows marked `sprout.structure.row` and flow sections marked `sprout.structure.flow`. Exclude documentation and hidden prior layout. Each frame has `sprout.designStructure` metadata identifying its row and flow section. Use `structure-registry.json` for current parentage and `label-map.json` filtered by `page_id` for current screen scope. The catalogue includes archived originals; do not assume every registered ID still belongs to Prod. Add new screens inside the matching flow section, resize that section to fit, and update its About card and registry.

## Archive organization, 16 November 2026

[Open the Archive map](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg?node-id=16180-365303). Archive uses the same hierarchy. Its initial cleanup retained 356 original top-level items in 13 rows and 63 groups. After the refresh and walkthrough, it has 15 rows and 82 groups, including 135 replaced Prod originals and one navigation snapshot. The original 45 section IDs are preserved. The 1,064 contained-root count traverses those groups at a different depth from the original top-level inventory.

ARC codes identify archive groups, not approval status. A historical label such as Selected or Approved does not establish current implementation status. Later-source links appear only where supported by recorded decisions. Preserve original node IDs and record the successor, reason and decision date when moving future Prod screens here.

Archive metadata uses `sprout.archive.row`, `sprout.archive.flow`, `sprout.archive.about` and provenance keys. The current [Archive registry](/Users/ahmadfauzanazhim/Sprout/out/prod-correction-2026-11-16/archive-registry.json), [verification](/Users/ahmadfauzanazhim/Sprout/out/walkthrough-refresh-2026-11-16/verification.json) and [report](/Users/ahmadfauzanazhim/Sprout/out/walkthrough-refresh-2026-11-16/REPORT.md) document Ahmad's explicit retirement decisions and source selections.

## Daily Brief refresh, 16 November 2026

Ahmad confirmed combining D·01 header/banner with 8C content. [BRIEF-09](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg?node-id=16180-365753) is the current 393×852 scrollable view; [BRIEF-10](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg?node-id=16180-365329) is its 393×2443 full-content reference. All 18 non-header 8C blocks match their source content, geometry, appearance and component properties in the recorded comparison. Greeting, banner and navigation remain component instances.

BRIEF-03 and BRIEF-08 link to BRIEF-09; BRIEF-04 links to BRIEF-10. Those three originals moved to ARC-HOME-09. The later walkthrough also archived BRIEF-01, 02, 05, 06 and 07 in ARC-HOME-11. Only the current combined Daily Brief views remain active. All original IDs and internal contents are preserved.

The source combination is confirmed; this does not certify a shipped implementation or a fully connected prototype. Cross-page links to the older to-do detail and SSC registration screens were omitted from the new clones and retained in node metadata. The original Exploration sources were unchanged. [Refresh verification](/Users/ahmadfauzanazhim/Sprout/out/prod-refresh-2026-11-16/brief-final-verification.json) records the migration and updated section counts.

## Chat refresh, 16 November 2026

[Open the current Chat flow](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg?node-id=16190-366278). Ahmad selected the group-avatar grid, standalone Members, and the recorded 30 October unread-badge direction. The current section contains CHAT-01 default grid, CHAT-04 unread example, CHAT-28 group picker, CHAT-29 Manage Kiker, CHAT-30 Members and CHAT-31 Edit own tag.

CHAT-01 already matched the selected Exploration frame, so its original Prod ID was retained. Closer inspection established that CHAT-04 already contains the matching round badges; the temporary “Earlier small badge” label was incorrect and was corrected. Its existing 28×28 badges, 16px text, light-green token `VariableID:26:523`, no-stroke appearance and named text/effect styles are retained. Both photo and letter examples use the same token.

CHAT-28 and CHAT-29 follow the dated 28–29 October group-first and member-avatar/count decisions. CHAT-29's sample count changed from 10 to 8 to match the selected eight-member list. CHAT-30 matches the selected standalone Members source. CHAT-31 places the existing own-tag sheet over that Members background, retaining the sheet content and controls.

CHAT-07 grouped-list home → CHAT-01. CHAT-03 earlier global subgroup selector → CHAT-28 then CHAT-29. CHAT-02 rejected unread-bubble concept → CHAT-04. The three original frames are in ARC-CHAT-05, with original IDs and internal content preserved. That earlier pass moved six Prod originals; the later walkthrough added another 129 moves and removed Events from the current Chat navigation instances.

CHAT-05 and CHAT-06 search states, plus conversation/admin/create-edit states, remain marked for source reconciliation. The standalone Members decision does not define admin request approval, removal or co-admin behavior. Current visual choices do not certify prototype routing or a shipped implementation. [Chat verification](/Users/ahmadfauzanazhim/Sprout/out/prod-refresh-2026-11-16/chat-complete-verification.json) records the final counts and structure.


## Navbar and Assist correction, 16 November 2026

Ahmad rejected the four-option navbar. All 22 affected Prod instances were restored to original masters in `16121:176380`. Prod navigation examples are five instances, not new component definitions. The incorrect set is archived with its correction reason; the archived five-option snapshot is only a reference copy.

Fifteen camp and five old league screens moved intact into Archive. Notification Inbox remains in Prod. The new [Sprout Assist and SSC Kids row](https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg?node-id=16210-379149) contains the existing Assist home, 19 demo screens and 22 real-flow screens. Source originals remain on Exploration. Source content, existing styles and components are reused. The Daily Brief banner and Assist control link to these Prod screens. Other Assist task buttons remain source references, not newly implemented Figma flows.

The current archive has 16 rows, 87 groups and 1,085 roots. The catalogue covers 422 stable IDs: 265 in Prod and 157 archived records. These counts have different scope from historical archive inventory totals. The [correction report](/Users/ahmadfauzanazhim/Sprout/out/prod-correction-2026-11-16/REPORT.md) supersedes the earlier statement that Events was intentionally removed.

## CURRENT relabel, 16 November 2026 (Claude)

Ahmad's 16 Nov walkthrough kept these flows as they are, so their label is now **CURRENT** (pill "CURRENT · KEPT 16 NOV"; Status: Tony design approval, handoff and shipped build unverified): AUTH, FAMILY, PREVIEW, INVITE-SPOUSE, SPOUSE, CHAT conversations, DIRECTORY, PROFILE, CLUB-ADMIN, LIVE baseline, APP-UPDATE, NOTIFICATIONS. That's 12 sections and 115 frames; only the name suffix, About-card text and pill/stroke variable changed. Still not ruled on, so unchanged: PERM (COPY FIX), PLACES, CHAT search states, JOIN, CLASS-CAL, EMAIL, LINKS.

The hidden "Prior label layout" container (old row headers, the empty HOME/BRIEF/PLACES section, the 15 Nov flow map and the label-component doc) moved from Prod to Archive as row 17 (`16174:364332`, still hidden). Prod has no hidden top-level items left. Before-state: `out/current-relabel-2026-11-16/`. Plugin metadata (`sprout.designLabel`) was not updated (it was edited through browser Figma, which can't reach private plugin data); `screen-labels.csv` and `label-map.json` are updated.
