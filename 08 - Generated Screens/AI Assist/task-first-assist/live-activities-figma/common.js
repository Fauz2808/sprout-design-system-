const PAGE = await figma.getNodeByIdAsync('0:1'); await figma.setCurrentPageAsync(PAGE);
const vars = [...await figma.variables.getLocalVariablesAsync('COLOR'), ...await figma.variables.getLocalVariablesAsync('FLOAT')];
const V = n => { const v = vars.find(x => x.name === n); if (!v) throw new Error('var ' + n); return v; };
const TS = await figma.getLocalTextStylesAsync(); const S = n => { const s = TS.find(x => x.name === n); if (!s) throw new Error('style ' + n); return s.id; };
for (const f of [{family:'Playfair Display',style:'Medium'},{family:'Inter',style:'Regular'},{family:'Inter',style:'Medium'}]) await figma.loadFontAsync(f);
const solid = n => figma.variables.setBoundVariableForPaint({type:'SOLID',color:{r:0,g:0,b:0}}, 'color', V(n));
const fill = (node, n) => { node.fills = [solid(n)]; };
const radius = (node, n) => { for (const k of ['topLeftRadius','topRightRadius','bottomLeftRadius','bottomRightRadius']) node.setBoundVariable(k, V(n)); };
async function T(chars, style, color, parent) { const t = figma.createText(); await t.setTextStyleIdAsync(S(style)); t.characters = chars; fill(t, color); if (parent) parent.appendChild(t); return t; }
function AL(name, dir, o = {}) { const f = figma.createFrame(); f.name = name; f.layoutMode = dir; f.fills = []; f.itemSpacing = o.gap || 0; f.paddingTop = o.pt || 0; f.paddingBottom = o.pb || 0; f.paddingLeft = o.pl || 0; f.paddingRight = o.pr || 0; f.primaryAxisSizingMode = 'AUTO'; f.counterAxisSizingMode = 'AUTO'; if (o.align) f.counterAxisAlignItems = o.align; if (o.justify) f.primaryAxisAlignItems = o.justify; f.clipsContent = false; return f; }
const LOGO20 = await figma.getNodeByIdAsync('1942:68468');
const REFICON = await figma.getNodeByIdAsync('17022:78809');
function appIcon() { const i = LOGO20.createInstance(); i.name = 'Sprout app icon'; i.children[0].fills = REFICON.children[0].fills.map(f => ({...f})); return i; }
const ICONSETS = { chat:'25:4413', pin:'25:9714', phone:'25:5877', camera:'25:12334', dollar:'25:54169', more:'25:18083', nav:'25:10255' };
const iconCache = {};
async function icon(key, color) {
  if (!iconCache[key]) { const set = await figma.getNodeByIdAsync(ICONSETS[key]); iconCache[key] = set.children.find(c => c.name === 'Format=Stroke, Weight=Regular'); }
  const i = iconCache[key].createInstance(); i.name = 'Icon · ' + key; i.rescale(15 / i.width); i.fills = [];
  for (const v of i.findAll(n => n.type === 'VECTOR')) { if (v.strokes.length) v.strokes = [solid(color)]; if (v.fills.length) v.fills = [solid(color)]; }
  return i;
}
// One theme table: Lock Screen (light) and Dynamic Island (dark) differ only in color.
const THEME = {
  light: { rest:'color/border/subtlest', done:'color/background/brand/default', dotOff:'color/neutral/white', ringOff:'color/border/subtle', ringOn:'color/brand/500', label:'color/text/subtle',
           btnBg:'color/background/brand/subtle', btnFg:'color/brand/500', btnIcon:'color/border/brand/default', primBg:'color/background/brand/default', primFg:'color/text/stable/white' },
  dark:  { rest:'color/success/800', done:'color/success/300', dotOff:'color/neutral/black', ringOff:'color/success/800', ringOn:'color/success/300', label:'color/text/inverse/default',
           btnBg:'color/success/800', btnFg:'color/success/300', btnIcon:'color/success/300', primBg:'color/success/300', primFg:'color/neutral/black' },
};
async function button(b, th) {
  const C = THEME[th]; const prim = b.kind === 'primary';
  const el = AL('Button · ' + b.label, 'HORIZONTAL', {gap:4, pl:10, pr:10, align:'CENTER', justify:'CENTER'});
  fill(el, prim ? C.primBg : C.btnBg); radius(el, 'radius/full');
  if (b.icon) el.appendChild(await icon(b.icon, prim ? C.primFg : C.btnIcon));
  await T(b.label, 'Subhead/3', prim ? C.primFg : C.btnFg, el);
  el.resize(100, 34); return el;
}
const CAR = '1a3c136e07daa9da70043c5d74ebc0f3b9bf4b74';
function imgFrame(name, w, h, hash, mode) { const f = figma.createFrame(); f.name = name; f.resize(w, h); f.fills = [{type:'IMAGE', imageHash:hash, scaleMode:mode || 'FIT'}]; return f; }
// THE track. Solid 5 pt line, green fill, 13 pt stop dots, Caption/3 labels. tr.car = live position marker (carpool only).
async function lineTrack(tr, W, th) {
  const C = THEME[th]; const p = tr.p; const f = figma.createFrame(); f.name = 'Track'; f.fills = []; f.resize(W, 30); f.clipsContent = false;
  const base = figma.createRectangle(); base.name = 'Track · rest'; base.resize(W, 5); base.y = 6; fill(base, C.rest); radius(base, 'radius/sm'); f.appendChild(base);
  if (p > 0) { const pr = figma.createRectangle(); pr.name = 'Track · done'; pr.resize(Math.max(5, W * p), 5); pr.y = 6; fill(pr, C.done); radius(pr, 'radius/sm'); f.appendChild(pr); }
  for (const [i, s] of tr.stops.entries()) {
    const x = s.at * (W - 13); const reached = p >= s.at && p > 0;
    const e = figma.createEllipse(); e.name = 'Stop · ' + s.label; e.resize(13, 13); e.x = x; e.y = 2;
    e.fills = [solid(reached ? C.done : C.dotOff)];
    e.strokes = [solid(reached || (i === 0 && p === 0) ? C.ringOn : C.ringOff)]; e.strokeWeight = 2; e.strokeAlign = 'INSIDE'; f.appendChild(e);
    const t = await T(s.label, 'Caption/3', C.label, f); t.name = 'Label · ' + s.label; t.y = 17;
    t.x = s.at === 0 ? 0 : s.at === 1 ? W - t.width : x + 6.5 - t.width / 2;
  }
  if (tr.car) { const c = imgFrame('Car · live position', 36, 36, CAR, 'FIT'); c.x = p * (W - 13) + 6.5 - 18; c.y = -11; f.appendChild(c); }
  return f;
}
const st3 = (a, b, c) => [{label:a, at:0}, {label:b, at:0.5}, {label:c, at:1}];
