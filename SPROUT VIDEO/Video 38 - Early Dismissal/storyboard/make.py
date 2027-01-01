"""Video 38 storyboard frames, 1080x1920. Run: python3 -B storyboard/make.py
Current UI only. To-do card = Figma 15866:59839, rows = DB / Reminder Row 13149:19270, Daily Brief = Figma 15866:59799,
email card = joinsprout.co "Connect your email" (.m-mail in home-v3-carpool.html). Text on those parts is changed for this story."""
import subprocess,shutil
from pathlib import Path
from PIL import Image
from playwright.sync_api import sync_playwright
H=Path(__file__).resolve().parent;V=H.parent;V37=V.parent/'Video 37 - What Is Sprout/film';UI=V37/'assets/ui';SRC=V37/'screens/src'
CLIP=V/'assets/flow/opening-take1-flow-720p.mp4';W=H/'_work';W.mkdir(exist_ok=True);OUT=H/'frames';CAL=V.parents[1]/'08 - Generated Screens/AI Assist/task-first-assist/app/assets/clay/calendar-check.png';u=lambda p:Path(p).resolve().as_uri()
for n,t in (('c1',.5),('c2',2.1),('c3',4.2)):subprocess.run(['ffmpeg','-v','error','-y','-ss',str(t),'-i',str(CLIP),'-frames:v','1',str(W/f'{n}.png')],check=True)
Image.open(W/'c3.png').crop((120,70,700,650)).save(W/'face.png')             # avatar = the man in the clip
D=Image.open(UI/'day.webp').convert('RGB')                                     # small pieces of the current brief, 3x
for n,b in dict(status=(130,60,1090,125),bell=(1060,192,1130,268),sun=(724,362,800,436)).items():D.crop(b).save(W/f'{n}.png')
CSS=f"""@font-face{{font-family:Inter;src:url({u(V37/'assets/fonts/inter.woff2')});font-weight:100 900}}
@font-face{{font-family:Playfair;src:url({u(V37/'assets/fonts/playfair-display-latin-wght-normal.woff2')});font-weight:400 900}}
@font-face{{font-family:Playfair;font-style:italic;src:url({u(V37/'assets/fonts/playfair.woff2')});font-weight:400 900}}
*{{box-sizing:border-box;margin:0;padding:0}}body{{width:1080px;height:1920px;overflow:hidden;position:relative;background:#f4f1ea;font-family:Inter;-webkit-font-smoothing:antialiased;color:#1e3e2b}}
.clip{{position:absolute;inset:0;width:1080px;height:1920px;object-fit:cover}}
.shade{{position:absolute;left:0;right:0;top:1180px;height:560px;background:linear-gradient(#0f231800,#0f231866 45%,#0f231800)}}
.cap{{position:absolute;left:72px;width:900px;top:1330px;text-align:center;color:#fffaf0;text-shadow:0 2px 18px #0f2318a6}}.cap b{{display:block;font:600 50px/60px Inter}}.cap i{{display:block;font:italic 600 140px/160px Playfair;letter-spacing:-.01em}}.bad i{{color:#ffb09c}}
.head{{position:absolute;left:90px;width:900px;top:196px;text-align:center;font:500 92px/104px Playfair;letter-spacing:-.015em}}.head i{{font:italic 600 124px/136px Playfair;color:#186338;display:block}}.head i.sm{{display:inline;font-size:92px;line-height:104px}}
.wall{{position:absolute;left:0;right:0;top:560px;bottom:0;background:linear-gradient(100deg,#d8e6da,#c5d7c8 60%,#b9cebd);border-radius:72px 72px 0 0}}
.ph{{position:absolute;left:0;top:0;width:393px;height:760px;transform-origin:0 0;transform:translate(98px,612px) scale(2.25);background:#f4f1ea;border-radius:44px;box-shadow:0 0 0 7px #fffdf8,0 18px 40px #1e3e2b33}}
.ph .st{{position:absolute;left:43px;top:20px;width:320px}}.ph .av{{position:absolute;left:16px;top:52px;width:40px;height:40px}}.ph .dt{{position:absolute;left:0;right:0;top:65px;text-align:center;font:500 18px/25px Playfair}}.ph .bl{{position:absolute;left:353px;top:58px;width:23.3px}}
.ph .gr{{position:absolute;left:16px;top:119px;font:500 21px/29px Playfair}}.wx{{position:absolute;right:16px;top:116px;height:34px;padding:0 12px 0 5px;border-radius:17px;background:linear-gradient(110deg,#ffe8bd,#ffd798);display:flex;align-items:center;gap:5px;font:600 15px Inter;color:#5a3a05}}.wx img{{width:25px;-webkit-mask:radial-gradient(circle,#000 62%,#0000 70%)}}.wx s{{font:500 13px Inter;text-decoration:none;color:#77500f}}
.card{{position:absolute;left:16px;top:166px;width:361px;background:#fff;border-radius:16px}}
.f{{display:block;border-radius:50%;background:url({u(W/'face.png')}) center/cover}}
.h{{height:64px;padding:12px;display:flex;align-items:center;gap:8px;position:relative}}.h .f{{width:40px;height:40px}}.h b{{font:500 18px/25px Playfair}}.h:after{{content:"";position:absolute;left:8px;right:8px;bottom:0;height:1px;background:#e6e7ea}}.pl{{position:absolute;right:8px;top:12px;width:40px;height:40px;background:url({u(SRC/'todo-15866-59839.png')}) -313px -12px/361px 300px}}
.row{{height:67px;padding:12px;display:flex;gap:10px;align-items:center;border-bottom:.5px solid #e6e7ea}}.cb{{flex:none;width:20px;height:20px;border:1px solid #dfe1e7;border-radius:6px;display:grid;place-items:center;background:#fff}}.d .cb{{background:#186338;border-color:#186338}}.cb img{{width:14px;display:block}}
.fs{{position:relative}}.fs .f{{width:40px;height:40px;border:2px solid #fff;background-origin:border-box}}.gm{{position:absolute;right:-2px;bottom:-2px;width:18px;height:18px;border-radius:9px;background:#fff;border:2px solid #f4f1ea;display:grid;place-items:center}}.gm img{{width:11px;display:block}}
.tx b{{display:block;font:500 14px/22.4px Playfair;white-space:nowrap}}.m{{display:flex;gap:6px;align-items:center;margin-top:2px}}.m em{{font:600 10px/15.5px Inter;color:#186338;background:#e2e9e3;border-radius:99px;padding:2px 7px;white-space:nowrap}}.m u{{font-size:12px;line-height:18.6px;color:#7d715e;text-decoration:none;white-space:nowrap}}.d b{{color:#7d715e}}.d .m u{{color:#186338}}
.gap{{height:67px;margin:0 8px;border-radius:12px;background:#eef3ee}}.ft{{height:35px;padding:0 12px;display:flex;align-items:center;gap:8px;font:500 12px Inter}}.ft:after{{content:"";width:6px;height:6px;border:solid #1e3e2b;border-width:1px 1px 0 0;transform:rotate(45deg)}}
.lift{{position:relative;z-index:3;background:#fff;border-radius:16px;border:0;transform:scale(1.13);box-shadow:0 12px 30px #1e3e2b40}}.dim .row:not(.lift),.dim .h,.dim .ft{{opacity:.38}}
.sec{{position:absolute;left:16px;right:16px;display:flex;align-items:center;gap:6px;font:600 14px Inter}}.sec img{{width:27px}}.sec s{{margin-left:auto;font:400 12px Inter;color:#7d715e;text-decoration:none}}.ev{{position:absolute;left:16px;width:361px;height:170px;background:#fff;border-radius:16px;padding:15px 16px;font:500 13px Inter;color:#186338}}.et{{display:flex;gap:12px;align-items:center}}.et span{{width:48px;height:48px;border-radius:10px;background:#f4f1ea;display:grid;place-items:center}}.et img{{width:36px}}.et em{{display:block;width:max-content;margin-top:5px;font:500 11px/15px Inter;color:#1e3e2b;background:#e2e9e3;border-radius:99px;padding:2px 8px}}.ev h4{{font:500 19px/26px Playfair;color:#1e3e2b;margin-top:11px}}.ev q{{quotes:none;font:400 14px/22px Inter;color:#7d715e}}
.em{{position:absolute;width:320px;background:#fff;border-radius:18px;padding:13px 15px 14px;transform-origin:50% 50%;box-shadow:0 14px 30px #1e3e2b38;font-size:12.5px;line-height:1.38;color:#7d715e}}.em div{{display:flex;align-items:center;gap:7px;margin-bottom:4px}}.em div img{{width:17px}}.em div b{{font:600 13px Inter;color:#1e3e2b}}.em div s{{margin-left:auto;text-decoration:none;font-size:11px}}.em strong{{display:block;font:500 16px/22px Playfair;color:#1e3e2b}}
.tap{{position:absolute;border-radius:50%;border:5px solid #186338;background:#18633826}}
.end{{position:absolute;left:0;right:0;text-align:center}}"""
ROWS=dict(pick=('Pickup at noon','Due today','From office@lincolnelem.org'),trip=('Sign the field trip form','Due Wed','From ktaylor@lincolnelem.org'),paj=('Pajamas for Friday','Due Fri','From pta@lincolnelem.org'))
MAIL=dict(pick=('School Office','8:52 AM','Early dismissal today','All students go home at noon.'),trip=('Ms. Taylor','Mon','Science museum field trip Thursday','Please sign the attached permission slip by Wednesday.'),paj=('Lincoln PTA','Mon','Pajama day is Friday','Students can wear pajamas to school.'))
def row(k,done=0,lift=0):
    a,b,c=ROWS[k];return f'<div class="row {"d" if done else ""} {"lift" if lift else ""}"><span class="cb">'+(f'<img src="{u(SRC/"check.svg")}">' if done else '')+f'</span><span class="fs"><i class="f"></i><span class="gm"><img src="{u(SRC/"gmail.png")}"></span></span><span class="tx"><b>{a}</b><span class="m"><em>{b}</em><u>{c}</u></span></span></div>'
def phone(rows,n=0,cls=''):
    h=64+67*(rows.count('class="row')+rows.count('class="gap'))+35;y=166+h+16
    return f'''<div class="wall"></div><div class="ph"><img class="st" src="{u(W/'status.png')}"><i class="f av"></i><div class="dt">Tuesday, March 9</div><img class="bl" src="{u(W/'bell.png')}"><div class="gr">Morning, Tony</div><div class="wx"><img src="{u(W/'sun.png')}">48–61°<s>Sunny</s></div>
<div class="card {cls}"><div class="h"><i class="f"></i><b>To-Do List</b><span class="pl"></span></div>{rows}<div class="ft">Done ({n})</div></div>
<div class="sec" style="top:{y}px"><img src="{u(CAL)}">Happening today<s>1 thing</s></div><div class="ev" style="top:{y+38}px"><div class="et"><span><img src="{u(CAL)}"></span><p>3:15 PM<em>Jake · Soccer</em></p></div><h4>Soccer practice</h4><q>Field 2. Cleats and water</q></div></div>'''
def mail(k,x,y,r,z=2.45):
    a,t,s,p=MAIL[k];return f'<div class="em" style="left:{x-160}px;top:{y-55}px;transform:rotate({r}deg) scale({z})"><div><img src="{u(SRC/"gmail.png")}"><b>{a}</b><s>{t}</s></div><strong>{s}</strong>{p}</div>'
clip=lambda n,a,b,c='':f'<img class="clip" src="{u(W/f"{n}.png")}"><div class="shade"></div><div class="cap {c}"><b>{a}</b><i>{b}</i></div>'
F={
'1A':clip('c1','Field trip','Thursday.'),
'1B':clip('c2','Pajama day','Friday.'),
'1C':clip('c3','Early dismissal...','today?','bad'),
'2A':'<div class="head">Sprout turns<i>school emails</i></div><div class="wall"></div>'+mail('trip',512,800,-3,2.6)+mail('paj',566,1115,2.4,2.6)+mail('pick',528,1430,-1.6,2.6),
'2B':'<div class="head">Sprout turns<i>school emails</i></div>'+phone('<div class="gap" style="margin-top:0"></div>'+row('trip')+row('paj'))+mail('pick',600,1196,-4,2.25),
'2C':'<div class="head">into<i>one list.</i></div>'+phone(row('pick')+row('trip')+row('paj')),
'3A':'<div class="head">So you know</div>'+phone(row('pick')+row('trip',1)+row('paj'),1)+'<div class="tap" style="left:127px;top:1299px;width:112px;height:112px"></div>',
'3B':'<div class="head">So you know<i>before noon.</i></div>'+phone(row('pick',0,1)+row('trip',1)+row('paj'),1,'dim'),
'4A':f'<div class="wall" style="top:0;border-radius:0;background:linear-gradient(160deg,#f4f1ea 30%,#dfe9df)"></div><img class="end" style="left:330px;width:420px;top:470px" src="{u(UI/"knit.webp")}"><div class="end" style="top:910px;font:500 190px/210px Playfair;color:#186338;letter-spacing:-.02em">Sprout</div><div class="end" style="top:1180px"><span style="display:inline-block;background:#186338;color:#fff;font:500 50px/60px Playfair;padding:30px 72px;border-radius:99px">Get Sprout</span></div><div class="end" style="top:1350px;font:500 46px Inter">joinsprout.co</div>'}
CHK="""()=>[...document.querySelectorAll('.cap b,.cap i,.head,.tx b,.m u,.em strong,.dt,.gr')].map(e=>{const r=document.createRange();r.selectNodeContents(e);const q=r.getBoundingClientRect();return [e.textContent.slice(0,30),Math.round(q.left),Math.round(q.right),Math.round(q.top),Math.round(q.bottom)]}).filter(a=>a[1]<72||a[2]>990||a[4]>1659)"""
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless=True,args=['--allow-file-access-from-files']);g=b.new_page(viewport=dict(width=1080,height=1920));T=W/'t.html'
    for k,h in F.items():
        T.write_text(f'<!doctype html><meta charset="utf-8"><style>{CSS}</style><body>{h}');g.goto(T.as_uri());g.evaluate('document.fonts.ready');g.wait_for_timeout(250);g.screenshot(path=str(W/f'{k}.png'));Image.open(W/f'{k}.png').convert('RGB').save(OUT/f'{k}.webp',quality=90);print(k,g.evaluate(CHK))
    b.close()
shutil.rmtree(W)
