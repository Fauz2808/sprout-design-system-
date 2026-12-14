"""Links tab empty state: three options next to what ships today.

Reuses class-links.html (LINKS-11, node 17150:138616) for every part: fonts, header, clay tabs,
wallpaper, tile and Add a link templates. Run: python3 build.py  ->  index.html

Picked 14 Dec 2026: A (starter tiles), now built into class-links.html and Figma LINKS-11 16/17.
index.html is the snapshot Ahmad reviewed. Rebuilding now would show the new state in the 'Now' column,
because class-links.html no longer has the old empty markup.
"""
import re
from pathlib import Path

HERE = Path(__file__).parent
src = (HERE.parent / 'class-links.html').read_text()

head = src[:src.index('</style>')]
templates = src[src.index('<template id="phone">'):src.index('<div aria-live')]
generic = re.search(r"const generic='([^']+)'", src).group(1)

css = """
/* review page */
body{padding:28px 32px 48px;min-width:max-content}
.top-intro h1{font:500 28px/1.25 Playfair,serif;margin:0 0 6px}
.top-intro p{color:var(--hint);font-size:14px;max-width:980px}
.board{display:grid;grid-template-columns:auto repeat(4,var(--w));column-gap:28px;row-gap:22px;margin-top:22px;align-items:start}
.colhead h2{font:500 19px/1.3 Playfair,serif}
.colhead p{font-size:12.5px;color:var(--hint);margin-top:4px;max-width:var(--w)}
.rowhead{writing-mode:vertical-rl;transform:rotate(180deg);font:500 15px Playfair,serif;color:var(--hint);align-self:center}
.slot{width:var(--w);height:calc(852px * var(--k));position:relative}
.slot .phone{width:393px;position:absolute;left:0;top:0;transform:scale(var(--k));transform-origin:0 0;box-shadow:0 0 0 3px #d6d2c9}
/* option parts, all from the LINKS-11 tile system */
.starter{position:relative;height:136px;border-radius:16px;border:1.5px dashed var(--border);display:flex;flex-direction:column;justify-content:space-between;padding:14px;text-align:left}
.starter .favicon{background:var(--mint)}
.starter b{font-weight:500;line-height:1.55;display:block}
.starter small{display:block;font-size:12px;color:var(--brand);font-weight:500;margin-top:2px}
.msgcard{grid-column:1/-1;display:flex;gap:12px;align-items:center;padding:14px;border-radius:16px;background:#fefefd;box-shadow:1px 4px 25px 2px #0d0d120d}
.msgcard .favicon{flex:none;width:48px;height:48px;border-radius:12px}
.msgcard .favicon img{width:30px;height:30px}
.msgcard b{display:block;font:500 16px/1.4 Playfair,serif}
.msgcard span span{display:block;font-size:12.5px;line-height:1.5;color:var(--hint);margin-top:2px}
.calm{text-align:center;padding:28px 12px 20px}
.calm img{width:64px;height:64px;margin:0 auto 10px}
.calm h2{font-size:20px;margin-bottom:4px}
.calm p{font-size:13px;color:var(--hint);max-width:300px;margin:0 auto}
"""

script = """
<script>
'use strict';
const $=(s,el=document)=>el.querySelector(s), $$=(s,el=document)=>[...el.querySelectorAll(s)];
const copy=id=>$('#'+id).content.firstElementChild.cloneNode(true);
const GENERIC='__GENERIC__';
const clay=()=>$$('.tabs img',copy('phone'))[3].getAttribute('src');   // the Links tab's own clay icon
const NOTE='Only admins can add or change links.';
const plus=()=>copy('plus');
function starter(title){
  const b=document.createElement('button'); b.className='starter';
  b.innerHTML=`<span class="favicon"><img width="22" height="22" src="${GENERIC}" alt=""></span><span><b>${title}</b><small>+ Add</small></span>`;
  return b;
}
const OPTIONS=[
 { name:'Now', ctx:'What Syed built: the old prod frame 8766:108914 that our demo carried over. Glow art, a generic headline, a half-width Add tile, and a drag hint with nothing to drag.',
   admin(p){ old(p,true); p.grid.append(plus()); p.note.textContent='Only admins can add or change links. Hold and drag a tile to reorder.'; },
   member(p){ old(p,false); p.note.textContent=NOTE; } },
 { name:'A · Starter tiles', ctx:'Admins see the grid already, with three dashed suggestions next to Add a link. A tap opens Add with the title filled in; they paste the URL. Members get a short calm message.',
   admin(p){ p.grid.append(plus(), starter('School website'), starter('Teacher wish list'), starter('Class donations')); p.note.textContent='Suggestions only fill in the title. '+NOTE; },
   member(p){ calm(p,'Your room parent will pin links here, like the school website or a wish list.'); p.note.textContent=NOTE; } },
 { name:'B · One message card', ctx:'One white card in the tile style says what Links is for, with the tab\\'s clay icon. Admins get Add a link in the first grid slot, where the first link will land.',
   admin(p){ p.grid.append(card('Pin the school website, a wish list or donations. Everyone in the class sees them here.'), plus()); p.note.textContent=NOTE; },
   member(p){ p.grid.append(card('Your room parent pins links here, like the school website or a wish list.')); p.note.textContent=NOTE; } },
 { name:'C · Today, cleaned up', ctx:'Same centered layout as now, but the tab\\'s clay icon instead of the glow art, plain copy, Add a link in the grid, and no drag hint until there is a link.',
   admin(p){ calm(p,'Pin what the class needs, like the school website, a wish list or donations.'); p.grid.append(plus()); p.note.textContent=NOTE; },
   member(p){ calm(p,'Your room parent will pin links here, like the school website or a wish list.'); p.note.textContent=NOTE; } },
];
function old(p,admin){ const e=$('.empty',p.phone); e.hidden=false; $('p',e).hidden=!admin; }
function card(text){
  const c=document.createElement('div'); c.className='msgcard';
  c.innerHTML=`<span class="favicon"><img src="${clay()}" alt=""></span><span><b>No links yet</b><span>${text}</span></span>`;
  return c;
}
function calm(p,text){
  const c=document.createElement('div'); c.className='calm';
  c.innerHTML=`<img src="${clay()}" alt=""><h2>No links yet</h2><p>${text}</p>`;
  $('.empty',p.phone).before(c);
}
function phone(fill){
  const phone=copy('phone');
  $('.mode',phone).hidden=true;                 // Edit stays hidden until a link exists
  const p={phone,grid:$('.grid',phone),note:$('.note',phone)};
  fill(p);
  const slot=document.createElement('div'); slot.className='slot'; slot.append(phone);
  return slot;
}
function fit(){
  const k=Math.max(0.55,Math.min(0.78,(document.documentElement.clientWidth-64-40-4*28)/(4*393)));
  document.documentElement.style.setProperty('--k',k);
  document.documentElement.style.setProperty('--w',393*k+'px');
}
fit(); addEventListener('resize',fit);
const board=$('.board');
board.append(document.createElement('span'));
for(const o of OPTIONS){ const h=document.createElement('div'); h.className='colhead'; h.innerHTML=`<h2>${o.name}</h2><p>${o.ctx}</p>`; board.append(h); }
for(const role of ['admin','member']){
  const r=document.createElement('div'); r.className='rowhead'; r.textContent=role==='admin'?'Admin (room parent)':'Member (parent)'; board.append(r);
  for(const o of OPTIONS) board.append(phone(o[role]));
}
</script>
"""

page = (head + css + '</style>\n</head>\n<body>\n'
        '<div class="top-intro"><h1>Class chat · Links · Empty state</h1>'
        '<p>Zero links in a class. Syed asked which empty state to build. Every option reuses LINKS-11 parts: header, clay tabs, wallpaper, the tile and the Add a link tile. '
        'Edit stays hidden until a link exists. Top row is what a room parent sees, bottom row a parent.</p></div>\n'
        '<div class="board"></div>\n' + templates + script.replace('__GENERIC__', generic) + '</body>\n</html>\n')
out = HERE / 'index.html'
out.write_text(page)
print(out, round(len(page) / 1e6, 2), 'MB')
