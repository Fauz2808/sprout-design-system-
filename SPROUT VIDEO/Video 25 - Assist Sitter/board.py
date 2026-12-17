"""Build the original proof board or run board.py --transitions for the LiveUI motion review."""
from pathlib import Path
from io import BytesIO
import base64,sys,json,html
from PIL import Image
root=Path(__file__).resolve().parent
def storyboard_poses(path):
 import film,ryan
 # Use the approved live renderer for stills only. No MP4 encoding or edits to prior storyboards.
 path.mkdir(exist_ok=True,parents=True)
 for n in (45,30):
  poses={
   'compose':(7.41 if n==30 else 12.21,'compose'),'focus':(23.46 if n==45 else 17.91,'focus'),
   'hook':(5.43,''),'draft':(11.15 if n==45 else 6.72,''),'empty':(12.21 if n==45 else 7.41,''),
   'pinch':(12.21 if n==45 else 7.41,'pinch'),'tile':(13.64 if n==45 else 8.82,''),
   'open':(14.7 if n==45 else 9.65,'open'),'form':(16.45 if n==45 else 11.36,''),
   'done':(16.95 if n==45 else 11.9,''),'roster':(17.86 if n==45 else 12.66,'roster'),
   'order':(17.91 if n==45 else 12.7,''),'busy':(20.23 if n==45 else 14.97,''),
   'next':(22.39 if n==45 else 17.15,''),'yes':(23.46 if n==45 else 17.91,''),
   'push':(30.89 if n==45 else 18.98,''),
   'dana':(33.42 if n==45 else 21.33,''),'clock':(36.38 if n==45 else 22.37,'clock'),
   'live':(36.38 if n==45 else 22.37,''),'extend':(39.03 if n==45 else 24.21,''),
   'pay':(40.92 if n==45 else 25.87,''),'window':(42.36 if n==45 else 27.36,'window'),
   'photo':(42.07 if n==45 else 27.05,''),'iris':(42.1 if n==45 else 27.1,'iris'),
   'brand':(44.45 if n==45 else 29.45,'')}
  if n==45:
   poses.update(portrait=(6.75,'portrait'),dad=(6.82,''),pull=(8.62,'pull'),emma=(9.84,''),
                switch=(10.02,'switch'),saved=(23.47,'saved'),question=(24.77,''),ask=(25.97,''),
                group=(27.77,''),shared=(29.39,''))
  # Draw transition poses after clean frames to keep their crops out of the holds.
  poses=dict(sorted(poses.items(),key=lambda pair:(bool(pair[1][1]),pair[1][0])))
  plan=ryan.stacked(n)
  plan.update(booking=True,liveui=True,chat=True,floating=True,poses=list(poses.values()))
  def save(i,data):
   (path/f'{n}-{list(poses)[i]}.png').write_bytes(data)
  film.frames(plan,540,range(len(poses)),save)

def transition_board(path):
 import subprocess,film
 from playwright.sync_api import sync_playwright
 spec=json.loads((root/'motion/brief.json').read_text())['transition_review']
 target=root/'storyboard/Sprout-Sitter-Motion-Storyboard.html'
 def data(mime,b):
  return 'data:'+mime+';base64,'+base64.b64encode(b).decode()
 def jpeg(f):
  with Image.open(f) as im:
   b=BytesIO();im.convert('RGB').save(b,'JPEG',quality=94,subsampling=0,optimize=True)
   return data('image/jpeg',b.getvalue())
 def key(n,i):return f'{n}-{i}'
 shots={key(n,i):jpeg(path/f'{n}-{i}.png') for n,v in spec['cuts'].items() for row in v for i in row['shots']}
 audio={}
 for n in (45,30):
  src=root/f'out/Sprout-Assist-Sitter-{n}s-Ryan-LiveUI-v2.mp4'
  audio[str(n)]=data('audio/mp4',subprocess.check_output(['ffmpeg','-v','error','-i',src,'-map','0:a','-c:a','copy','-movflags','frag_keyframe+empty_moov','-f','mp4','-']))
 typeface=film.uri(root.parent/'Video 5 - Launch/assets/fonts/inter-latin-wght-normal.woff2')
 # Keep the real mark from the existing art renderer, including its knit mask.
 out=['''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
 <title>Sprout Assist • Sitter motion storyboard</title><style>
 @font-face{font-family:Inter;src:url('''+typeface+''');font-weight:100 900}
 *{box-sizing:border-box}html{background:#f4f1ea;color:#1e3e2b;scroll-padding-top:85px}
 body{font:16px/1.47 Inter,system-ui,sans-serif;margin:0;letter-spacing:-.014em}
 main{width:min(1330px,92vw);margin:auto}header,nav,.row,.controls,.tag,.links{display:flex;align-items:center;gap:12px}
 header,.row{justify-content:space-between}header{padding:25px 0 20px;border-bottom:1px solid #d0dacf;font-weight:650}
 .tag img{width:38px;height:38px;object-fit:contain}small,.mono,figcaption,.ref span{font-size:13px;line-height:1.38;color:#186338;font-weight:640;font-variant-numeric:tabular-nums}
 .mono{font-size:12px;letter-spacing:.08em;text-transform:uppercase}
 h1,h2,h3,p,figure,blockquote{margin:0}h1,h2,h3{font-weight:665;line-height:1.04;letter-spacing:-.053em}
 h1{font-size:clamp(46px,5.5vw,81px);margin:15px 0 22px;max-width:11ch}
 h2{font-size:clamp(31px,3.0vw,46px);margin:12px 0 19px}
 p{max-width:55ch;text-wrap:pretty}strong{font-weight:645}
 button,a,select{color:inherit;font:inherit;cursor:pointer;text-underline-offset:4px}
 button,select{background:transparent;border:1px solid #186338;padding:10px 17px;border-radius:99px;font-weight:610;font-size:14px}
 button:hover,select:hover{background:#e2e9e3}button[aria-pressed=true],button.on{background:#186338;color:white}
 :focus-visible{outline:3px solid #186338;outline-offset:4px}
 .hero,article{display:grid;grid-template-columns:34fr 66fr;align-items:center;gap:4.3%;padding:45px 0}
 .hero{padding:34px 0 24px}.hero .strip{grid-template-columns:repeat(3,1fr)}
 .hero img{display:block;width:100%;height:auto;border-radius:20px}
 .hero p{font-size:clamp(16px,1.35vw,20px);line-height:1.42}
 .hero .aside{margin-top:18px;font-size:14px}
 nav{position:sticky;top:0;z-index:2;padding:14px 0;background:#f4f1ea;border-block:1px solid #d0dacf}
 nav .links{margin-left:auto}nav a{font-weight:600;font-size:14px}
 .strip{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;align-items:start}
 article{border-bottom:1px solid #d0dacf;min-height:515px}
 .strip button{display:block;width:100%;padding:0;border:0;border-radius:20px;background:none;cursor:zoom-in}
 .strip img{width:100%;height:auto;aspect-ratio:9/16;border-radius:20px;display:block;background:#e2e9e3}
 figcaption{padding:11px 0 0;display:flex;gap:7px;align-items:baseline}
 figcaption b{font-weight:470}
 blockquote{font-size:clamp(17px,1.5vw,21px);font-weight:590;line-height:1.28;letter-spacing:-.03em;color:#186338;margin:0 0 18px}
 .notes{font-size:clamp(15px,1.2vw,17px);line-height:1.46}
 .timing{margin-top:15px;padding-top:14px;border-top:1px solid #d0dacf;font-size:14px}
 .listen{margin-top:20px;min-height:43px;display:inline-flex;align-items:center;gap:9px}
 .listen svg{width:14px;height:14px;fill:currentColor}
 .num{font-weight:710;color:#186338;font-size:14px}
 .summary{padding-top:22px;display:flex;justify-content:space-between;gap:30px;font-size:14px}
 .summary p{max-width:62ch}
 .foot{padding:55px 0 72px}.sources{display:grid;grid-template-columns:repeat(2,1fr);gap:22px 40px;margin-top:25px}
 .ref{border-top:1px solid #d0dacf;padding-top:15px}.ref p{font-size:15px;margin-top:8px}.ref a{font-weight:650;font-size:18px}.ref span{display:block;margin:5px 0}
 .fine{font-size:14px;margin-top:27px;max-width:85ch}
 [hidden],.print{display:none!important}
 dialog{width:min(94vw,455px);border:0;padding:13px;border-radius:24px;background:#f4f1ea;color:inherit}
 dialog::backdrop{background:#141f1be6}
 dialog img{display:block;width:100%;height:auto;max-height:72dvh;object-fit:contain;border-radius:16px}
 dialog .row{margin:10px 0 0;gap:4px}dialog small{display:block;margin:6px 0 10px;text-align:center}dialog button{padding:9px 13px}
 @media(max-width:900px){.hero,article{grid-template-columns:1fr;gap:20px}h1{max-width:none;margin:8px 0 16px}p{max-width:none}article{padding:28px 0}.hero .strip{max-width:620px}.summary{gap:15px}.hero{padding:20px 0}}
 @media(max-width:620px){header{padding:14px 0;font-size:14px}.tag{gap:6px}.tag img{width:32px;height:32px}header .mono{font-size:10px;letter-spacing:.045em}.hero h1{font-size:44px}
 .hero .aside,nav a{display:none}.strip{gap:6px}.strip img,.strip button{border-radius:11px}
 .summary{display:block}.summary p+p{margin-top:8px}.sources{grid-template-columns:1fr}
 nav{gap:6px;padding:10px 0}nav button,nav select{padding:9px 12px;font-size:13px;min-width:0}nav select{max-width:36vw;text-overflow:ellipsis}
 .controls{gap:5px}.notes{font-size:16px}figcaption{font-size:12px;line-height:1.28;display:block;padding-top:7px}figcaption b{display:none}h2{margin-bottom:12px}
 .listen{margin-top:14px}.row{gap:6px}.mono{font-size:11px}.foot{padding:32px 0}dialog .row{justify-content:space-around}}
 @page{size:1200px 725px;margin:0}
 @media print{
 *{-webkit-print-color-adjust:exact;print-color-adjust:exact}html,body{width:1200px;margin:0}main{width:100%}
 nav,dialog,.listen,.summary,.screen,header{display:none!important}section.cut[hidden],.print{display:block!important}
 article,.hero,.foot{height:725px;padding:48px 56px;margin:0;break-inside:avoid;break-after:page;border:0;position:relative}
 article,.hero{grid-template-columns:34fr 66fr;gap:36px}
 .print{position:absolute;top:32px;left:56px;right:56px;font-size:14px;font-weight:650;border-bottom:1px solid #d0dacf;padding-bottom:13px}
 .print b{float:right;font-weight:560}h2{font-size:37px}.notes{font-size:16px}
 .foot{padding-top:101px;break-after:auto}.sources{margin-top:36px}.fine{max-width:110ch}
 .hero h1{font-size:61px}.hero p{font-size:18px}.hero .aside{font-size:15px}
 figcaption{font-size:12px}.strip{gap:10px}.hero .strip{gap:10px}
 .strip button{border:none}article small{font-size:12px}
 }
 </style></head><body><main>
 <header><div class="tag"><img id="mark" alt=""> Sprout Assist &nbsp; / &nbsp; Sitter</div><div class="mono">Motion review &nbsp; 03</div></header>
 <div class="hero">
 <div class="print">Sprout Assist &nbsp; / &nbsp; Sitter <b>Motion review &nbsp; 03</b></div>
 <div><small class="mono">Storyboard for review</small><h1>Sitter, handled.</h1>
 <p>Follow the conversation. Let the messages move when Dad changes his mind. Hold the camera still when someone answers.</p>
 <p class="aside">Every conversation uses the same spacing and soft shadows as Emma’s messages. The booking form and notification keep their own shapes.</p>
 <p class="aside screen"><a href="#sources">See the motion references</a></p>
 </div><div class="strip">''']
 def strip(n,keys,labels):
  for index,(shot,label) in enumerate(zip(keys,labels)):
   sid=key(n,shot)
   out.append(f'<figure><button type="button" data-frame="{sid}" aria-label="Enlarge {html.escape(label)}"><img alt="{html.escape(label)}" data-src="{sid}" width="540" height="960"></button><figcaption><b>0{index+1}</b>{html.escape(label)}</figcaption></figure>')
 strip(45,['emma','group','dana'],['Emma’s reply','Class recommendations','Dana’s reaction'])
 out.append('''</div></div>
 <nav><div class="controls"><button data-cut="45" aria-pressed="true">45 seconds</button><button data-cut="30" aria-pressed="false">30 seconds</button></div><div class="links"><a href="#sources">References</a><select aria-label="Jump to scene" id="jump"></select></div></nav>
 <div class="summary"><p><strong>Read each row from left to right.</strong> Tap a still to enlarge it. Play the original voice and music for that scene.</p>
 <p>These stills show proposed transitions. The timings below use the approved 60 fps cuts. Send feedback by scene number.</p></div>''')
 for n,rows in spec['cuts'].items():
  out.append(f'<section class="cut" id="cut{n}"'+(' hidden' if n=='30' else '')+'>')
  for r in rows:
   title=html.escape(r['title'])
   out.append(f'''<article id="s{n}-{r['code']}" data-label="{r['code']} · {title}">
   <div class="print">Sprout Assist &nbsp; / &nbsp; Sitter <b>{n} seconds &nbsp; / &nbsp; Scene {r['code']}</b></div>
   <div class="notes"><div class="row"><span class="mono">{r['code']} &nbsp; / &nbsp; {r['mode']}</span><small>{r['start']:.2f} – {r['end']:.2f} s</small></div>
   <h2>{title}</h2><blockquote>“{html.escape(r['voice'])}”</blockquote>
   <p>{html.escape(r['move'])}</p><p class="timing">{html.escape(r['timing'])}</p>
   <button type="button" class="listen" data-start="{r['start']}" data-end="{r['end']}"><svg aria-hidden="true" viewBox="0 0 14 14"><path d="M2 1L13 7 2 13Z"/></svg><span>Hear scene {r['code']}</span></button></div>
   <div class="strip">''')
   strip(n,r['shots'],r['labels'])
   out.append('</div></article>')
  out.append('</section>')
 out.append('''<div class="foot" id="sources"><div class="print">Sprout Assist &nbsp; / &nbsp; Sitter <b>Motion references</b></div><small class="mono">Reference notes</small><h2>Where the moves come from</h2><div class="sources">''')
 for ref,url,subject,detail in spec['references']:
  out.append(f'<div class="ref"><a href="{url}" target="_blank" rel="noopener">{ref} ↗</a><span>{subject}</span><p>{detail}</p></div>')
 out.append('''</div><p class="fine">The stills use Sprout’s interactive design prototype, the existing photos and the LiveUI v2 script. The messages are examples. The shape changes are editorial transitions. Ryan’s recording, music, sound effects and the closing hold stay intact.</p><p class="fine">The short cut goes from the opening answer to Dana’s draft and from Olivia’s yes to the notification. Shared scenes keep their numbers. Hooks 3 and 5 retain their wording and use the same transition into the main story.</p></div></main>
 <dialog><small></small><img alt=""><div class="row"><button id="prev">Previous</button><button id="close">Close</button><button id="next">Next</button></div></dialog>
 <script>const shots='''+json.dumps(shots)+''',tracks='''+json.dumps(audio)+''';
 document.querySelectorAll('[data-src]').forEach(el=>el.src=shots[el.dataset.src]);
 const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)],dialog=$('dialog'),jump=$('#jump');
 const mark=new Image();mark.onload=()=>{const c=document.createElement('canvas');c.width=c.height=120;const g=c.getContext('2d');g.drawImage(mark,0,0,120,120);g.globalCompositeOperation='destination-in';let mask=new Image();mask.onload=()=>{g.drawImage(mask,0,0,120,120);$('#mark').src=c.toDataURL()};mask.src='''+json.dumps(film.uri(root/'assets/knit-mask.svg'))+'''};mark.src='''+json.dumps(film.uri(root/'assets/clover.png'))+''';
 let cut='45',current=null,sound=null,timer=0;
 function stop(){
   if(sound)sound.pause();clearInterval(timer);
   if(current){current.classList.remove('on');current.querySelector('span').textContent='Hear scene '+current.closest('article').id.split('-')[1];current=null}
 }
 function select(n){
   stop();cut=n;sound=new Audio(tracks[cut]);sound.onended=stop;
   for(const el of all('[data-cut]'))el.setAttribute('aria-pressed',String(el.dataset.cut===n));
   for(const el of all('.cut'))el.hidden=el.id!=='cut'+n;
   jump.replaceChildren(new Option('Jump to…',''));
   for(const el of all('#cut'+n+' article'))jump.add(new Option(el.dataset.label,el.id));
   jump.add(new Option('References','sources'));
 }
 for(const el of all('[data-cut]'))el.onclick=()=>{select(el.dataset.cut);$('.summary').scrollIntoView()};
 jump.onchange=()=>{if(jump.value){stop();document.getElementById(jump.value).scrollIntoView();jump.selectedIndex=0}};
 for(const el of all('.listen'))el.onclick=async()=>{
   const pause=el===current;stop();if(pause)return;
   current=el;el.classList.add('on');el.querySelector('span').textContent='Stop audio';
   const end=Number(el.dataset.end);sound.currentTime=Number(el.dataset.start);
   try{await sound.play();if(current===el)timer=setInterval(()=>{if(sound.currentTime>=end)stop()},20)}
   catch{if(current===el){stop();el.querySelector('span').textContent='Audio unavailable'}}
 };
 let group=[],index=0;
 function show(i){
   index=(i+group.length)%group.length;const el=group[index],img=el.querySelector('img');
   dialog.querySelector('img').src=img.src;dialog.querySelector('img').alt=img.alt;
   dialog.querySelector('small').textContent=(index+1)+' / 3   ·   '+img.alt;
 }
 for(const el of all('[data-frame]'))el.onclick=()=>{group=[...el.closest('.strip').querySelectorAll('button')];show(group.indexOf(el));dialog.showModal()};
 $('#prev').onclick=()=>show(index-1);$('#next').onclick=()=>show(index+1);$('#close').onclick=()=>dialog.close();
 dialog.onkeydown=e=>{if(e.key==='ArrowLeft')show(index-1);if(e.key==='ArrowRight')show(index+1)};
 select('45');
 </script></body></html>''')
 target.write_text(''.join(out))
 with sync_playwright() as pw:
  b=pw.chromium.launch(channel='chrome',headless=True)
  page=b.new_page(viewport={'width':1200,'height':725})
  page.goto(target.as_uri())
  page.evaluate("document.fonts.ready")
  page.evaluate("Promise.all([...document.querySelectorAll('figure img')].map(i=>i.decode()))")
  page.emulate_media(media='print')
  page.pdf(path=target.with_suffix('.pdf'),print_background=True,prefer_css_page_size=True)
  print(target,flush=True)
  b.close()

if sys.argv[1]=='--transitions':
 import tempfile
 with tempfile.TemporaryDirectory() as tmp:
  cache=Path(tmp)
  storyboard_poses(cache)
  transition_board(cache)
 sys.exit()
scratch=Path(sys.argv[1])
def img(n,t):
 i=round(4*t)*15
 with Image.open(scratch/f'proof{n}/{i:04d}.png') as im:
  b=BytesIO();im.convert('RGB').save(b,'JPEG',quality=88,optimize=True)
  return 'data:image/jpeg;base64,'+base64.b64encode(b.getvalue()).decode()
head="""<!doctype html><html lang=en><meta charset=utf-8><meta name=viewport content="width=device-width,initial-scale=1"><title>Sprout Assist · Sitter</title>
<style>
@font-face{font-family:Inter;src:url('../../Video%205%20-%20Launch/assets/fonts/inter-latin-wght-normal.woff2')}
*{box-sizing:border-box}body{font:16px/1.4 Inter,system-ui,sans-serif;background:#f4f1ea;color:#1e3e2b;margin:0}main{max-width:1200px;padding:4vw 4vw 8vh;margin:auto}
header{display:flex;align-items:center;gap:12px;margin-bottom:36px;font-weight:650}header img{width:44px}
h1,h2,h3,p,figure{margin:0}h1{font-size:clamp(46px,7vw,90px);line-height:1;letter-spacing:-.066em;font-weight:680;max-width:760px}
p{max-width:670px;margin:16px 0 20px}nav{position:sticky;top:0;display:flex;gap:10px;z-index:2;background:#f4f1ea;padding:16px 0;border-bottom:1px solid #cdcfd6;align-items:center}
button,a{color:inherit;font:inherit;cursor:pointer}nav button{border-radius:99px;border:1px solid #186338;padding:9px 18px;font-weight:600;background:none}nav button[aria-pressed=true]{color:white;background:#186338}nav a{font-weight:600;margin-left:auto;font-size:14px}
article{padding:36px 0;display:grid;grid-template-columns:1fr 2fr;gap:28px;border-bottom:1px solid #cdcfd6}
small{font-size:13px;font-variant-numeric:tabular-nums;color:#186338;font-weight:600}h2{font-size:clamp(24px,3vw,35px);font-weight:645;line-height:1.12;letter-spacing:-.05em;margin-top:12px}blockquote{margin:22px 0 12px;font-size:17px;letter-spacing:-.015em}
.strip{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;align-items:start}.strip button{padding:0;border:0;background:none;display:block;text-align:left}.strip img{display:block;width:100%;border-radius:14px;border:1px solid #1e3e2b14}.strip button:focus-visible{outline:3px solid #186338}.strip small{display:block;margin-top:8px}
dialog{border:0;padding:12px;border-radius:24px;background:#f4f1ea;max-width:min(94vw,460px)}dialog::backdrop{background:#141f1be6}video{width:100%;display:block;max-height:78vh;border-radius:15px}dialog button{padding:12px 0 0;background:none;border:0;width:100%;font-weight:600}
footer{padding:24px 0;font-size:14px;max-width:760px}footer a{font-weight:600}
@media(max-width:720px){main{padding:24px 15px}article{grid-template-columns:1fr;gap:16px;padding:26px 0}header{margin-bottom:25px}nav button{font-size:14px;padding:9px 12px}.strip img{border-radius:8px}.strip{gap:5px}blockquote{margin:10px 0 4px;font-size:16px}small{font-size:12px}}
</style>
<main><header><img src="../assets/clover.png" alt="">Sprout Assist &nbsp; / &nbsp; Sitter</header>
<h1>Sitter, handled.</h1><p>Dad wants to surprise Dana with dinner. Asking her for the sitter’s number would give it away.</p>
<nav><button data-cut="45" aria-pressed="true">45 seconds</button><button data-cut="30" aria-pressed="false">30 seconds</button><a id="play" href="../out/Sprout-Assist-Sitter-45s.mp4">Play full cut ↗</a></nav>
"""
out=[head]
titles=['Name one babysitter','The unsent text','Book a sitter','One at a time','No saved sitters','The surprise','One more half hour','A toast']
marks={45:[[1,2.5,4.25],[6.5,8.5,10.5],[12.5,14.0,15.5],[17.5,19.75,22.25],[23.5,26.5,28.5],[30,31.25,32.5],[34.75,37.5,39.25],[41.25,42.25,44]],30:[[1,2.75,4.25],[5,5.5,6.25],[7.5,9,10.25],[12,14.5,16.75],[],[18,19,20],[21.25,22.75,24.5],[26.25,27.25,29]]}
for n in [45,30]:
 plan=json.loads((root/f'motion/{n}.json').read_text())
 out.append(f'<section id="cut{n}"'+(' hidden' if n==30 else '')+'>')
 for i,times in enumerate(marks[n]):
  if not times:continue
  line=' '.join(c['text'] for c in plan['captions'] if c['b']==i)
  b=plan['beats'][i]
  out.append(f'<article><div><small>0{i+1} &nbsp; / &nbsp; {b["a"]:05.2f} – {b["z"]:05.2f} s</small><h2>{titles[i]}</h2><blockquote>'+('“'+html.escape(line)+'”' if line else 'The draft to Dana is deleted in silence.')+'</blockquote></div><div class="strip">')
  for t in times:
   out.append(f'<button data-t="{t}" aria-label="Play {titles[i]} at {t} seconds"><img loading=lazy width=324 height=576 style="height:auto" src="{img(n,t)}" alt=""><small>{t:.2f} s</small></button>')
  out.append('</div></article>')
 out.append('</section>')
out.append("""<footer>Review cuts with a temporary voice and generated stills. The booking flow combines captured Sprout prototype layers and sample messages. Dad asks by text for more time. Pay appears at the end of the booking. <a href="pilot.mp4">Booking pilot</a></footer></main>
<dialog><video controls playsinline></video><button>Close</button></dialog>
<script>
const d=document.querySelector('dialog'),v=d.querySelector('video'),link=document.getElementById('play');
for(const b of document.querySelectorAll('[data-cut]'))b.onclick=()=>{
 for(const a of document.querySelectorAll('[data-cut]')){a.setAttribute('aria-pressed',String(a===b));document.getElementById('cut'+a.dataset.cut).hidden=a!==b}
 link.href='../out/Sprout-Assist-Sitter-'+b.dataset.cut+'s.mp4'
}
for(const b of document.querySelectorAll('[data-t]'))b.onclick=()=>{
 if(v.src!==link.href)v.src=link.href;v.currentTime=Number(b.dataset.t);d.showModal();v.play()
}
d.querySelector('button').onclick=()=>d.close();d.onclose=()=>v.pause()
</script></html>""")
(root/'storyboard/index.html').write_text(''.join(out))
