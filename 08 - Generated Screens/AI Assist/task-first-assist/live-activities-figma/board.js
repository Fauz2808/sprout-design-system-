// Section 18 board: one block per plan. Left: the plan's push frame. Right: one lane per phone,
// one column per moment: Lock Screen (light), compact island, expanded island (dark).
// Run as: common.js + data.js + lanes.js + board.js
const board = await figma.getNodeByIdAsync('16946:78694');
const pushIds = DATA.map(D => D.frame); const keepNames = DATA.filter(D => D.texts).map(D => D.texts.name);
for (const c of [...board.children]) if (!pushIds.includes(c.id) && !keepNames.includes(c.name)) c.remove();
const maxCols = Math.max(...DATA.flatMap(D => D.groups.map(G => G.states.length)));
const BW = COL0 + (maxCols - 1) * STEP + W_CARD + PX;

await label('Live Activities, pushes and Dynamic Island', 'Heading/1', 'color/text/brand/bold', board, PX, 80);
const LEG = [
  ['How to read', 'One block per plan. Left: the pushes it sends. Right: one row per phone, moments in time order from left to right.'],
  ['Each moment', 'Top: Lock Screen card. Middle: compact Dynamic Island. Bottom: expanded Dynamic Island (long press). Minimal shows once per phone, for when another app holds the island.'],
  ['Alert', 'Moments marked Alert light up the screen and play the sound once; the others update silently. The 30-minute reminder is the Live Activity starting with an alert, never a separate push (Apple HIG). Fallback: with Live Activities turned off, or on Android, the Alert moments are sent as normal pushes with the same text.'],
  ['Sizes, Apple HIG (393 pt iPhone)', 'Lock Screen and expanded 371 x 84 to 160 (ours 160). Compact: up to 52.33 x 36.67 on each side of the camera; the island hugs its content, so the icon sits at the left end and the time at the right end, both against the camera. Minimal 36.67 x 36.67. iOS widens cards to 408 on 430 pt iPhones. The island background is always black.'],
];
const LW = (BW - 2 * PX - 3 * 48) / 4; let legBottom = 0;
for (const [i, [h, b]] of LEG.entries()) {
  const x = PX + i * (LW + 48);
  await label(h, 'Heading/5', 'color/text/brand/bold', board, x, 150);
  const t = await label(b, 'Paragraph/2', 'color/text/default', board, x, 182, LW); legBottom = Math.max(legBottom, t.y + t.height);
}
let Y = legBottom + 80; const out = [];
for (const D of DATA) {
  const div = figma.createRectangle(); div.name = 'Divider'; div.resize(BW - 2 * PX, 1); fill(div, 'color/border/subtle'); board.appendChild(div); div.x = PX; div.y = Y;
  await label('Sprout ' + D.feature, 'Heading/2', 'color/text/brand/bold', board, PX, Y + 40);
  const pf = await figma.getNodeByIdAsync(D.frame); pf.x = PX; pf.y = Y + 110;
  let ly = Y + 110, n = 0;
  const leftBottom = leftColumn(board, D, pf);
  for (const G of D.groups) { await renderLane(board, D, G, ly); n += G.states.length; ly += LANE.step; }
  const bottom = Math.max(leftBottom, ly - LANE.step + LANE.h);
  out.push([D.feature, n]); Y = bottom + 140;
}
board.resizeWithoutConstraints(BW, Y);
const s18 = await figma.getNodeByIdAsync('16174:364145');
let sb = 0; for (const c of s18.children) sb = Math.max(sb, c.y + c.height);
s18.resizeWithoutConstraints(s18.width, sb + 200);
return { out, board: [BW, Y], s18: [s18.width, s18.height] };
