// Group text panels (left column). Messages-style rows cloned from the SMS spouse-invite panel; Sprout's own texts use the Sprout icon as the sender photo. Container cloned from the existing push frame 8 and the SMS spouse-invite panel.
// Run as: common.js + data.js + texts.js. Rebuilds a panel if it already exists.
const board = await figma.getNodeByIdAsync('16946:78694');
const f8 = await figma.getNodeByIdAsync('16839:78180');
const smsItem = await figma.getNodeByIdAsync('13563:25804'); // "A · Casual": Label + Messages notification with a photo
const made = [];
for (const D of DATA.filter(D => D.texts)) {
  const X = D.texts;
  const old = board.children.find(c => c.name === X.name); if (old) old.remove();
  const f = f8.clone(); board.appendChild(f); f.name = X.name;
  const title = f.findOne(n => n.type === 'TEXT' && n.name === 'Title'); await figma.loadFontAsync(title.fontName); title.characters = X.title;
  const note = f.findOne(n => n.type === 'TEXT' && n.name === 'Note'); await figma.loadFontAsync(note.fontName); note.characters = X.note;
  const panel = f.findOne(n => n.name === 'Panel'); for (const c of [...panel.children]) c.remove();
  for (const m of X.msgs) {
    const it = smsItem.clone(); panel.appendChild(it); it.name = m.label;
    const lab = it.findOne(n => n.type === 'TEXT'); await figma.loadFontAsync(lab.fontName); lab.characters = m.label;
    const inst = it.findOne(n => n.type === 'INSTANCE');
    const P = inst.componentProperties; const set = {};
    for (const k of Object.keys(P)) { if (k.startsWith('Title')) set[k] = m.from === 'Sprout' ? 'Sprout' : X.who; if (k.startsWith('Body')) set[k] = m.body; if (k.startsWith('Time')) set[k] = 'now'; if (k.startsWith('Show subtitle')) set[k] = true; if (k.startsWith('Subtitle')) set[k] = 'Sprout, Tony and ' + X.who; }
    inst.setProperties(set);
    const av = inst.findOne(n => 'fills' in n && Array.isArray(n.fills) && n.fills.some(p => p.type === 'IMAGE'));
    if (av) av.fills = m.from === 'Sprout' ? REFICON.children[0].fills.map(p => ({ ...p })) : av.fills.map(p => p.type === 'IMAGE' ? { ...p, imageHash: X.avatar } : p);
    it.layoutSizingHorizontal = 'FILL';
  }
  made.push([f.id, f.name, Math.round(f.height)]);
}
return made;
