# Live Activities board generator (Figma section 18, board 16946:78694)

One data list draws every Live Activity card, island and group text panel, and writes Mohit's handoff note.

- `data.js`: every plan, phone lane, moment and group text. Change copy here, never by hand in Figma.
- Full rebuild (new node ids): paste `common.js + data.js + lanes.js + board.js` into use_figma.
- Add branch lanes without touching other ids: `common.js + data.js + lanes.js + ins.js`.
- Group text panels: `common.js + data.js + texts.js`.
- Handoff note: `node gen-la-handoff.mjs "../HANDOFF-MOHIT-2026-12-09-live-activities.md"`. Refresh `la-ids.json` after a full rebuild.
