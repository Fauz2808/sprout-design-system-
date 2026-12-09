// Insert the ext (branch) lanes and group text panels into the existing board, pushing later blocks down.
// Keeps every other node id. Run once as: common.js + data.js + lanes.js + ins.js
const board = await figma.getNodeByIdAsync('16946:78694');
const byName = n => board.children.find(c => c.name === n);
const made = []; let grow = 0;
for (const D of DATA) {
  const ext = D.groups.filter(G => G.ext); if (!ext.length) continue;
  if (byName(ext[0].code + '-01 · Lock Screen · ' + ext[0].states[0].title)) continue; // already inserted
  const pf = await figma.getNodeByIdAsync(D.frame);
  const lys = D.groups.filter(G => !G.ext).map(G => byName(G.code + '-01 · Lock Screen · ' + G.states[0].title).y - LANE.lock);
  const lastLy = Math.max(...lys);
  const oldBottom = Math.max(pf.y + pf.height, lastLy + LANE.h);
  const panel = D.texts ? byName(D.texts.name) : null;
  const leftBottom = pf.y + pf.height + (panel ? 60 + panel.height : 0);
  const lastExtLy = lastLy + ext.length * LANE.step;
  const newBottom = Math.max(leftBottom, lastExtLy + LANE.h);
  const delta = newBottom - oldBottom;
  for (const c of board.children) if (c !== panel && c.y > oldBottom + 1) c.y += delta;
  leftColumn(board, D, pf);
  let ly = lastLy;
  for (const G of ext) { ly += LANE.step; made.push(...await renderLane(board, D, G, ly)); }
  grow += delta;
}
board.resizeWithoutConstraints(board.width, board.height + grow);
const s18 = await figma.getNodeByIdAsync('16174:364145');
let sb = 0; for (const c of s18.children) sb = Math.max(sb, c.y + c.height);
s18.resizeWithoutConstraints(s18.width, sb + 200);
return { made: made.length, grow, board: [board.width, board.height], s18: [s18.width, s18.height] };
