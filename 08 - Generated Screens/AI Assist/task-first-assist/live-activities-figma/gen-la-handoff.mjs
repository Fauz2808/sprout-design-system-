// Generates Mohit's Live Activity handoff from the same DATA list that builds the Figma board.
// node gen-la-handoff.mjs <out.md>
import fs from 'fs';
const src = fs.readFileSync(new URL('./data.js', import.meta.url), 'utf8');
const body = src.slice(src.indexOf('const st2'), src.indexOf('];', src.indexOf('const DATA')) + 2);
const st3 = (a, b, c) => [{label:a, at:0}, {label:b, at:0.5}, {label:c, at:1}];
const DATA = new Function('st3', body + '; return DATA;')(st3);
const ids = JSON.parse(fs.readFileSync(new URL('./la-ids.json', import.meta.url), 'utf8'));
const FILE = 'https://www.figma.com/design/EhpRiGZ5eJnBb132X9zewg/?node-id=';
const link = (id, t) => `[${t}](${FILE}${id.replace(':', '-')})`;
const PUSH = {
  Babysitter: ['**Sam is booked** · Saturday, August 1 · 6–10 PM · 10212 Banks Court (Tony and Dana, when the sitter accepts)'],
  Carpool: ['**Carpool confirmed** · Sat, Aug 1 · Priya drives Jake · 9:30 AM · Home to Soccer (Tony and Dana)'],
  Playdate: ['**Ana and Ben suggested a new time** · Maya and Lily · Sunday, August 2, 3–5 PM. Tap to review. (to Tony)', '**Tony accepted your time** · Maya and Lily · Sunday, August 2, 3–5 PM · 10212 Banks Court (to Ana)'],
  'Date night': ['**Date night is booked** · Saturday, August 1 · Olive & Ember 7:15 PM · Alex is with the kids 6:45–10:15 PM (Tony and Dana, once the table and Alex are both confirmed)'],
  Event: ['None. Registration and checkout keep their own notifications.'],
};
const L = [];
L.push('# Mohit | Live Activities, pushes and Dynamic Island (9 Dec)', '');
L.push(`Everything is on one Figma board, one block per plan: ${link('16946:78694', 'Live Activities board')}. Left: the pushes. Right: one row per phone, moments left to right. Each moment has a Lock Screen card, a compact island and an expanded island; each phone has one minimal island. The 8 Dec Babysitter island section and the v2 section are retired.`, '');
L.push('This note is generated from the same list that draws the board, so the copy below matches Figma exactly.', '');
L.push('## Rules for every plan', '');
L.push('1. **Sizes (Apple HIG, 393 pt iPhone).** Lock Screen and expanded 371 x 160 (Apple allows 84 to 160). Compact: leading and trailing up to 52.33 x 36.67 each, hugging their content, icon at the left end and time at the right end, both against the camera. Minimal 36.67 x 36.67. iOS widens cards to 408 on 430 pt iPhones by itself.');
L.push('2. **Two designs, not one.** Lock Screen: solid cream (`color/background/default`), no transparency, 14 pt sides. Dynamic Island: black (system), expanded uses 20 pt sides. Same parts in the same order: app icon + "Sprout {Plan}", title (one line, cut with an ellipsis), track, buttons, plan art top right.');
L.push('3. **Track.** One solid line with stop dots and labels under them. Green fill = progress. No icon or car on the line.');
L.push('4. **Alert moments.** Rows marked Alert are alerting updates: screen lights up, sound plays once, the expanded island opens by itself for a few seconds (iPhones without the island show the Lock Screen card as a banner). Every other update is silent.');
L.push('5. **No push for the 30-minute reminder.** The Live Activity starting with an alert replaces it (Apple: no push for the same update a Live Activity shows). Pushes are only for news the card does not show (listed per plan below).');
L.push('6. **Fallback.** If Live Activities are turned off for Sprout, or on Android, send each Alert moment as a normal push with the same title and text.');
L.push('7. **Compact time format.** Under an hour "N min", longer "3h" or "2h 45m". Words only for Done, Pay, Now.');
L.push('8. **Buttons.** Text {name}: opens the phone\'s Messages with the number and a short draft (7 Dec rule). I\'m on my way: opens Messages to the other parent with "On my way!" and starts sharing the driver\'s location, which moves the track. Directions: opens Maps to the next stop. Call: phone call. Pay {sitter}: the existing pay flow (pay first, then rating). Add photos: photo picker for the playdate. Chat: the event chat.');
L.push('9. **30 more min (proposal, waiting on Tony).** One tap, no confirm, runs from the Live Activity without opening the app (an App Intent button). Sprout texts the sitter in the booking\'s group text (Sprout, the parent and the sitter), with the new end time and the new pay at the sitter\'s rate. The card says "Asked {sitter} for 30 more min" and drops the 30 more min button. Sprout reads the reply: yes moves the end time, the track and the Pay amount (alert); no shows "{sitter} can\'t stay later" (alert) and keeps the old end; no reply in 10 minutes puts the card back as it was. After a yes the button comes back, so the parent can ask again. Copy is in the Group text list per plan below.', '');
for (const D of DATA) {
  L.push(`## ${D.feature}`, '');
  L.push('**Pushes**', ''); for (const p of PUSH[D.feature]) L.push('- ' + p); L.push('');
  if (D.texts) { L.push(`**Group text when the parent taps 30 more min** (${link(ids._texts[D.feature], 'Figma')})`, ''); for (const m of D.texts.msgs) L.push(`- ${m.label}: ${m.body}`); L.push(''); }
  for (const G of D.groups) {
    L.push(`**${G.side}** · track: ${G.stops.map(s => s.label).join(' → ')}${G.ext ? ' · branch: starts when the parent taps 30 more min' : ''}`, '');
    L.push('| Moment | When | Alert | Title (Lock Screen + expanded) | Compact | Track | Buttons | Figma |');
    L.push('|---|---|---|---|---|---|---|---|');
    G.states.forEach((s, i) => {
      const code = G.code + '-' + String(i + 1).padStart(2, '0'); const n = ids[code] || {};
      const fig = ['Lock Screen', 'Compact', 'Expanded', 'Minimal'].filter(k => n[k]).map(k => link(n[k], k === 'Lock Screen' ? 'Lock' : k)).join(' · ');
      const btn = s.buttons.map(b => b.label + (b.kind === 'primary' ? ' (primary)' : '')).join(', ');
      L.push(`| ${code} | ${s.time} · ${s.trig} | ${s.alert ? 'Alert' : 'silent'} | ${s.title} | ${s.compact} | ${Math.round(s.p * 100)}%${s.stops ? ' (' + s.stops.map(x => x.label).join(' → ') + ')' : ''} | ${btn} | ${fig} |`);
    });
    L.push('');
  }
}
L.push('## Open', '', '- **30 more min** above is a proposal. Build it only after Tony approves; until then leave the button out.', '- When the card clears. Playdate and Date night clear 15 minutes after the end. Babysitter, Carpool and Event have no rule yet; the proposal is the same 15 minutes.', '');
fs.writeFileSync(process.argv[2], L.join('\n'));
console.log('moments', DATA.reduce((a, D) => a + D.groups.reduce((b, G) => b + G.states.length, 0), 0));
