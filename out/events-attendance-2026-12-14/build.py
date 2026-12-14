"""Rebuild the attendance comparison from the Events prototype without changing the live routes."""
from pathlib import Path
import re

out = Path(__file__).resolve().parent
events = out.parents[1] / '08 - Generated Screens/Events'
app = events / 'research/nearby/app'
base = '../../08%20-%20Generated%20Screens/Events/research/'
source = (events / 'nearby/events.js').read_text()
board = (events / 'nearby/board.html').read_text()
phone = (events / 'nearby/app.html').read_text()
def replace(old, new):
    global source
    assert source.count(old) == 1, old
    source = source.replace(old,new)

# Keep the original paintChat implementation for comparison, changing only its two attendance rows.
summary = next(line for line in source.splitlines() if 'Nobody yet. Yeses show here.' in line)
updates = next(line for line in source.splitlines() if 'class="jc-shared jc-sys"' in line)
replace('function paintChat(){', """const layout = new URLSearchParams(location.search).get('layout');
function attendanceRow(ids){
  if (!ids.length) return '';
  const first = ids.slice(0,2).map(id => FAM[id].n);
  const label = ids.length > 2 ? first.join(', ') + ' and ' + (ids.length-2) + ' more' : names(first);
  const text = label + (layout === 'thread' ? ' joined' : ids.length === 1 ? ' is going' : ' are going');
  return `<div class="faces ev-attendance"><span aria-hidden="true">${stack(ids,2)}</span><span>${text}</span></div>`;
}
function paintChat(){""")
replace("  const inNames = t.in.map", """  // Your own answer already has a dedicated confirmation.
  const attendance = attendanceRow(t.in.filter(p => p !== 'me'));
  const original = layout === 'original';
  const inThread = layout === 'thread';
  const inNames = t.in.map""")
replace(summary, "      ${original ? `" + summary.strip() + "` : inThread ? '' : attendance}")
replace(updates, "    ${original ? `"+updates.strip()+"` : inThread ? attendance : ''}")
replace("  const want = location.hash.slice(1) || 'week';","""  const joined = location.hash === '#joined-chat';
  const want = joined ? 'theirs-chat' : location.hash.slice(1) || 'theirs-chat';""")
replace("  if (want === 'water')", """  if (joined) {
    const k = 'creek@' + SAT;
    S.tog[k].in.push('me');
    S.plan[k] = {mode:'joined'};
  }
  if (want === 'water')""")
style = """<style>
.ev-attendance{gap:8px;font-size:13.5px}
.ev-attendance span:first-child{flex:none}
.ev-attendance span i{width:24px;height:24px}
.ride .ev-attendance{margin:10px 0 0;color:var(--strong)}
.jc-log>.ev-attendance{margin:-4px 0 8px;justify-content:center}
</style>"""
phone=phone.replace('<head>', '<head>\n<base href="'+base+'nearby/app/">').replace('</head>',style+'\n</head>')
phone=phone.replace('<script src="events.js"></script>', '<script>\n'+source+'\n</script>')
phone=re.sub('<aside class="desk".*?</aside>', '',phone,flags=re.S)
assert 'function attendanceRow' in phone and (app/'thread.js').exists()
(out/'phone.html').write_text(phone)

head=board.split('</head>')[0].replace('Events tab: go alone or together','Event invitations · Attendance').replace('href="app/assets/', 'href="'+base+'nearby/app/assets/').replace('../style.css', base+'style.css')
head=head.split('  .concept{')[0]+"""
  .band{padding-block:18px;display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px}
  @media(min-width:960px){
    body{--scale:clamp(.64,min(calc((100dvh - 165px)/874px),calc((90vw - 56px)/1245px)),1);--total:calc(1245px * var(--scale) + 56px)}
    .band,.board{margin:auto;width:min(96vw,var(--total));padding-inline:0;overflow:visible}
    .panel{width:calc(415px * var(--scale))}
    .panel p{font-size:13px}
    .board .frame{margin:0;transform-origin:top left;transform:scale(var(--scale));position:relative;left:calc(11px * var(--scale));top:calc(11px * var(--scale))}
    .panel{height:calc(874px * var(--scale) + 79px)}
    .board{padding-bottom:0}
  }
  .band h2{margin-bottom:8px}
  .band p{margin:0}
  @media(max-width:959px){.board{padding-bottom:52px}}
  .panel p{min-height:0;margin-bottom:20px}
  .panel h3 span{color:var(--green)}
  .panel h3 a{color:inherit;text-decoration:none}
  .panel h3 a:hover{text-decoration:underline}
  .band nav{display:flex;gap:18px;flex-wrap:wrap;font-size:14px}
  @media(max-width:480px){.board{padding-inline:0;scroll-snap-type:x mandatory}.panel{width:100vw}.frame{margin:0 auto;width:min(393px,100vw);box-shadow:none;border-radius:0}.panel h3,.panel p{padding-inline:16px}}
</style></head><body>"""
options=[
 ('card','A','Inside the invitation','Names stay with the event.'),
 ('thread','B','Below the invitation','One shared update.'),
 ('original','Current','Individual updates','One update per person.')]
for state,filename in [('joined-chat','index'),('theirs-chat','invite'),('chat','host')]:
    nav=''.join(f'<a href="{file}.html">{title}</a>' if file!=filename else f'<strong>{title}</strong>' for file,title in [('invite','Before replying'),('index','After joining'),('host','Host view')])
    panels=''
    for key,letter,title,desc in options:
        url=f'phone.html?layout={key}#{state}'
        panels+=f'<figure class="panel"><h3><span>{letter}</span> <a href="{url}">{title}</a></h3><p>{desc}</p><div class="frame"><iframe src="{url}" title="{title}"></iframe></div></figure>\n'
    (out/f'{filename}.html').write_text(head+f'<header class="band"><h2>Who’s coming?</h2><nav>{nav}</nav></header><main class="board">{panels}</main></body></html>')
