"""Look frames for version 3: the man in front, the narration behind him. python3 -B make.py <folder with masks>
Masks come from cutout.swift (macOS Vision, on this Mac): <n>-fg.png and <n>-person.png. The kitchen is only used in frame 1."""
import sys,os
from pathlib import Path
from PIL import Image,ImageChops,ImageFilter
from playwright.sync_api import sync_playwright
H=Path(__file__).resolve().parent;M=Path(sys.argv[1]);UI=H.parent/'film/ui'
def man(n):                                       # both masks agree: drops the faucet and the lunchbox
    im=Image.open(UI/f'clip/{n}.jpg').convert('RGB');a,b=(Image.open(M/f'{n}-{k}.png').convert('L').resize(im.size) for k in('fg','person'))
    im.putalpha(ImageChops.multiply(a,b.filter(ImageFilter.MaxFilter(5))));im.save(M/f'man-{n}.png')
for n in('001','040','110'):man(n)
u=lambda p:Path(p).resolve().as_uri()
mail=lambda k,x,y,r,s=1.15,o=1:f'<div class="mail" style="left:{x}px;top:{y}px;transform:rotate({r}deg) scale({s});opacity:{o}"><img src="{u(UI/f"mail-{k}.png")}"></div>'
todo=lambda k,x,y,r,s=1.05:f'<div class="mail" style="width:361px;left:{x}px;top:{y}px;transform:rotate({r}deg) scale({s})"><img src="{u(UI/f"row-{k}.png")}"></div>'
who=lambda n,s,dy=0:f'<img class="man" style="width:{540*s}px;bottom:{-62*s-dy}px" src="{u(M/f"man-{n}.png")}">'
row=lambda k,on=0:f'<div class="row"><img src="{u(UI/f"row-{k}.png")}">{"<b>✓</b><s></s>" if on else ""}</div>'
lst=lambda rows,y,s:f'<div class="list" style="top:{y}px;transform:scale({s})"><img src="{u(UI/"head.png")}">{rows}<img src="{u(UI/"foot.png")}"></div>'
wall='<div class="wall"></div>'
F=[('1','0 to 2 s','I read every school email.',f'<img class="kit" src="{u(UI/"clip/001.jpg")}">'+mail('trip',-70,120,-5)+mail('paj',235,40,4)+mail('trip',-120,265,3)+mail('paj',-95,400,-4)+mail('trip',300,190,-3)+f'<img class="man" style="width:540px;bottom:0" src="{u(M/"man-001.png")}">'+'<div class="cap low"><i>I read every</i><em>school email.</em></div>'),
('2','2 to 3.2 s','Eventually.',wall+''.join(mail(k,x,y,r) for k,x,y,r in(('paj',-60,40,-4),('trip',150,20,3),('trip',-30,130,2),('trip',210,150,-4),('paj',-80,235,-2),('paj',190,255,3),('trip',-60,335,4),('paj',-90,450,-3),('trip',-70,560,3),('paj',-60,680,-2)))+who('040',.84)+'<div class="cap low side"><em>Eventually.</em></div>'),
('3','3.2 to 5.1 s','Early dismissal... today?',wall+''.join(mail(k,x,y,r,1.15,.5) for k,x,y,r in(('paj',-120,330,-4),('trip',-150,450,4),('paj',-150,570,-3),('trip',-140,690,3)))+mail('pick',46,150,-2,1.4)+who('110',.84)+'<div class="cap low side"><i>Early dismissal...</i><em style="color:#ffb09c">today?</em></div>'),
('4','5.1 to 8.2 s','Now Sprout turns them into one list.',wall+todo('pick',30,196,-2)+todo('trip',30,296,1.5)+mail('paj',40,392,-2,1.1)+who('040',.66)+'<div class="top"><p>Now Sprout turns them</p><p>into <em>one list.</em></p></div>'),
('5','8.2 to 12.8 s','What to sign. What to wear. Pickup at noon.',wall+lst(row('pick')+row('trip')+row('paj'),84,1.2)+who('001',.7)),
('6','12.8 to 16.2 s','I was on time. It felt weird.',wall+lst(row('pick',1)+row('trip')+row('paj'),84,1.1).replace(f'<img src="{u(UI/"foot.png")}">','')+who('110',.84)+'<div class="cap low side"><i>I was on time.</i><em>It felt weird.</em></div>')]
A=H.parent/'film/assets/fonts'
html=f'''<meta charset="utf-8"><style>@font-face{{font-family:Inter;src:url({u(A/"inter.woff2")});font-weight:100 900}}@font-face{{font-family:Playfair;src:url({u(A/"playfair.woff2")});font-style:italic;font-weight:400 900}}@font-face{{font-family:Playfair;src:url({u(A/"playfair-display-latin-wght-normal.woff2")});font-weight:400 900}}
body{{margin:0;background:#fff;width:1740px}}main{{display:flex;flex-wrap:wrap;gap:36px 24px;padding:24px}}figure{{margin:0;width:540px}}figcaption{{font:500 21px/30px Inter;color:#1e3e2b;height:62px}}figcaption span{{color:#7d715e;font-weight:400;display:block;font-size:17px}}
.f{{position:relative;width:540px;height:960px;overflow:hidden;background:#f4f1ea;border-radius:20px}}.f>*{{position:absolute}}.kit{{inset:0;width:540px}}.wall{{inset:0;background:linear-gradient(160deg,#e2ece3,#c9dacc 60%,#bccfc0)}}.man{{right:0;filter:drop-shadow(0 6px 22px rgba(30,62,43,.28))}}
.mail{{width:320px;background:#fff;border-radius:18px;overflow:hidden;box-shadow:0 8px 24px rgba(30,62,43,.2);transform-origin:left top}}.mail img{{display:block;width:100%}}
.cap{{left:0;right:0;text-align:center;color:#fffaf0;text-shadow:0 2px 10px rgba(15,35,24,.7);bottom:165px}}.cap i{{display:block;font:600 27px Inter;font-style:normal}}.cap em{{display:block;font:italic 600 70px/78px Playfair;letter-spacing:-.028em}}.side{{left:120px;bottom:105px}}.side em{{font-size:62px!important}}.low::before{{content:"";position:absolute;inset:-50px 0;background:radial-gradient(closest-side,rgba(15,35,24,.42),transparent);z-index:-1}}
.top{{left:0;right:0;top:62px;text-align:center;font:500 42px/54px Playfair;color:#1e3e2b;letter-spacing:-.028em}}.top p{{margin:0}}.top em{{color:#186338}}
.list{{left:89px;width:361px;background:#fff;border-radius:16px;overflow:hidden;box-shadow:0 10px 30px rgba(30,62,43,.18);transform-origin:top center}}.list img{{display:block;width:361px}}.row{{position:relative}}.row s{{position:absolute;left:90px;top:10px;width:230px;height:23px;background:rgba(255,255,255,.45)}}.row b{{position:absolute;left:12px;top:23.5px;width:20px;height:20px;border-radius:5px;background:#186338;color:#fff;font:700 14px/20px Inter;text-align:center}}</style><main>'''+''.join(f'<figure><figcaption>{w}<span>{t}</span></figcaption><div class="f" id="f{i}">{b}</div></figure>' for i,t,w,b in F)+'</main>'
p=M/'look.html';p.write_text(html)
with sync_playwright() as pw:
    b=pw.chromium.launch(executable_path='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless=True,args=['--allow-file-access-from-files']);g=b.new_page(viewport={'width':1740,'height':1200});g.goto(p.as_uri());g.evaluate('document.fonts.ready');g.wait_for_timeout(400)
    print('missing',g.evaluate("[...document.images].filter(i=>!i.naturalWidth).length"));g.screenshot(path=str(H/'v3-look.jpg'),full_page=True,quality=90,type='jpeg');sys.stdout.flush();os._exit(0)
