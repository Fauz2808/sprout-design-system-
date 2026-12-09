// Shared by board.js (full build) and ins.js (insert lanes without touching other node ids).
async function compact(name, label, dot) {
  const f = AL(name, 'HORIZONTAL', {align:'CENTER'}); fill(f, 'color/neutral/black'); radius(f, 'radius/full');
  // Island hugs content (Apple: up to 52.33 per side, snug against the camera): icon at the left end, time at the right end.
  const lead = AL('Leading · hugs icon, max 52.33', 'HORIZONTAL', {pl:12, align:'CENTER', justify:'MAX'}); f.appendChild(lead); lead.appendChild(appIcon()); lead.counterAxisSizingMode = 'FIXED'; lead.resize(lead.width, 36.67); lead.primaryAxisSizingMode = 'AUTO';
  const cam = figma.createFrame(); cam.name = 'TrueDepth camera · system'; cam.fills = []; cam.resize(125.34, 36.67); f.appendChild(cam);
  const trail = AL('Trailing · hugs time, max 52.33', 'HORIZONTAL', {gap:4, pr:12, align:'CENTER', justify:'MIN'}); f.appendChild(trail);
  if (dot) { const d = figma.createEllipse(); d.name = 'Live dot'; d.resize(7, 7); fill(d, 'color/success/300'); trail.appendChild(d); }
  await T(label, 'Subhead/3', 'color/success/300', trail);
  trail.counterAxisSizingMode = 'FIXED'; trail.resize(trail.width, 36.67); trail.primaryAxisSizingMode = 'AUTO';
  if (trail.width > 52.34) trail.paddingRight = Math.max(8, 12 - (trail.width - 52.33));
  return f;
}
function minimal(name) { const f = AL(name, 'HORIZONTAL', {align:'CENTER', justify:'CENTER'}); fill(f, 'color/neutral/black'); radius(f, 'radius/full'); f.appendChild(appIcon()); f.resize(36.67, 36.67); return f; }
async function label(chars, style, color, parent, x, y, w) { const t = await T(chars, style, color, parent); t.x = x; t.y = y; if (w) { t.textAutoResize = 'HEIGHT'; t.resize(w, t.height); } return t; }
const PX = 100, PUSHW = 371, GUT = PX + PUSHW + 120, COL0 = GUT + 230, STEP = 431;
const LANE = { cap:44, lock:72, comp:262, exp:329, h:489, step:570 };
// One lane = one phone (or one branch): caption, Lock Screen, compact, expanded per moment. Returns created node ids.
async function renderLane(board, D, G, ly) {
  const made = [];
  const add = n => { made.push(n.id); return n; };
  add(await label(G.side, 'Heading/5', 'color/text/brand/bold', board, GUT, ly));
  add(await label('Lock Screen', 'Subhead/3', 'color/text/subtle', board, GUT, ly + LANE.lock));
  add(await label('Dynamic Island, compact', 'Subhead/3', 'color/text/subtle', board, GUT, ly + LANE.comp + 9));
  add(await label('Dynamic Island, expanded (long press)', 'Subhead/3', 'color/text/subtle', board, GUT, ly + LANE.exp, 200));
  for (const [i, s] of G.states.entries()) {
    const x = COL0 + i * STEP; const code = G.code + '-' + String(i + 1).padStart(2, '0');
    add(await label(code + ' · ' + when(s), 'Subhead/3', s.alert ? 'color/text/brand/bold' : 'color/text/subtle', board, x, ly + LANE.cap));
    const st = { ...s, stops: s.stops || G.stops };
    const lk = add(await card(st, D.feature, 'light', code + ' · Lock Screen · ' + s.title)); board.appendChild(lk); lk.x = x; lk.y = ly + LANE.lock;
    const cp = add(await compact(code + ' · Compact · ' + s.compact, s.compact)); board.appendChild(cp); cp.x = x; cp.y = ly + LANE.comp;
    if (i === 0 && !G.ext) { const mn = add(minimal(code + ' · Minimal')); board.appendChild(mn); mn.x = x + 250; mn.y = ly + LANE.comp; }
    const ex = add(await card(st, D.feature, 'dark', code + ' · Expanded · ' + s.title)); board.appendChild(ex); ex.x = x; ex.y = ly + LANE.exp;
  }
  return made;
}
// Left column under the push frame: the group text panel, if the plan has one.
function leftColumn(board, D, pf) {
  let bottom = pf.y + pf.height;
  if (D.texts) { const t = board.children.find(c => c.name === D.texts.name); if (t) { t.x = PX; t.y = bottom + 60; bottom = t.y + t.height; } }
  return bottom;
}
