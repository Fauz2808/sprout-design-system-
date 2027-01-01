"""Copied from Video 38. First word is the format: reel (1080 x 1920) or feed (1080 x 1350, like the reference).
   python3 -B motion/rend.py test G out.jpg 0 .3 1.8 ...   contact sheet
   python3 -B motion/rend.py score                          motion/score.json, the list the sound is built from
   python3 -B motion/rend.py G 0|1|2 , then join G              the same render in three parallel parts
   python3 -B motion/rend.py G                              full render (up to three at the same time)"""
import sys
from pathlib import Path
from playwright.sync_api import sync_playwright
DAY=sys.argv.pop(1)
KEYS='A'
import io,os,base64,sys,json,hashlib,subprocess as sp
from PIL import Image,ImageDraw,ImageChops
root=Path(__file__).resolve().parents[1];
shot=lambda p,i,s,q=.985,n=0:base64.b64decode(p.evaluate("([i,s,q,n])=>{seek(i,s,n);return art.toDataURL('image/jpeg',q).split(',')[1]}",[i,s,q,n]))
def movie(p,i,part=None):                                                       # part 0, 1 or 2: a third of the film, joined with  rend.py join E
 o=root/'motion'/(DAY+'-'+KEYS[i]+('' if part is None else f'-part{part}')+'.mp4');keep={}
 pr=sp.Popen(['ffmpeg','-nostdin','-v','error','-y','-f','image2pipe','-framerate','30','-vcodec','mjpeg','-i','pipe:0','-vf','scale=out_color_matrix=bt709:in_range=pc:out_range=tv,format=yuv420p,setsar=1','-color_primaries','bt709','-colorspace','bt709','-color_trc','bt709','-c:v','libx264','-preset','veryfast','-crf','14','-threads','2','-movflags','+faststart',str(o)],stdin=sp.PIPE)
 NF=round(p.evaluate('i=>SHOW[i].len',i)*30)
 F0=int(os.environ.get('FROM','0'));lo,hi=(F0,NF) if part is None else (F0+(NF-F0)*part//3,F0+(NF-F0)*(part+1)//3)       # FROM=420 renders only the end
 for f in range(lo,hi):
  d=shot(p,i,f/30);pr.stdin.write(d)
  if f%36==0:keep[f]=d
 pr.stdin.close();assert pr.wait()==0
 for f,h in reversed(keep.items()):                                               # same moment drawn twice. an image's first draw can round 1 step differently, so allow 6 of 255 after JPEG
  e=shot(p,i,f/30)
  if e!=h:
   m=max(x[1] for x in ImageChops.difference(Image.open(io.BytesIO(e)).convert('RGB'),Image.open(io.BytesIO(h)).convert('RGB')).getextrema());assert m<=6,(f,m)
 print(o.name,o.stat().st_size//1024,'KB, seek OK',flush=True)
if sys.argv[1]=='join':
 k=sys.argv[2];M=root/'motion';l=M/f'{k}.txt';l.write_text(''.join(f"file '{k}-part{n}.mp4'\n" for n in range(3)));sp.run(['ffmpeg','-nostdin','-v','error','-y','-f','concat','-i',str(l),'-c','copy','-movflags','+faststart',str(M/f'{k}.mp4')],check=True);l.unlink()
 for n in range(3):(M/f'{k}-part{n}.mp4').unlink()
 sys.exit()
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless=True,args=['--allow-file-access-from-files','--disable-gpu'])
 p=b.new_page(viewport={'width':393,'height':852});err=[];p.on('pageerror',lambda e:err.append(str(e)));p.on('console',lambda e:err.append(e.text) if e.type=='error' else None)
 p.goto((root/'motion/film.html').as_uri()+'?v='+DAY);assert p.evaluate('window.ready'),err;assert not err,err;a=sys.argv[1:]
 if a[0]=='score':
  d={k:p.evaluate('i=>score(i)',i) for i,k in enumerate(KEYS)};(root/('motion/score-loop.json')).write_text(json.dumps(d));print({k:(v['name'],len(v['cues']),'contacts',len(v['moves']),'moves') for k,v in d.items()})
 elif a[0]=='test':
  T=[float(x) for x in a[3:]];w=300;h=375 if DAY=='feed' else 533;c=min(6,len(T));m=Image.new('RGB',((w+3)*c,(h+15)*-(-len(T)//c)),'#777');d=ImageDraw.Draw(m)
  for j,s in enumerate(T):
   im=Image.open(io.BytesIO(shot(p,KEYS.index(a[1]),s,.92,6))).resize((w,h),Image.LANCZOS);X,Y=(w+3)*(j%c),(h+15)*(j//c);m.paste(im,(X,Y));d.text((X+3,Y+h+2),f'{a[1]} {s:.2f}','white')
  m.save(a[2],quality=92)
 elif a[0]=='still':Image.open(io.BytesIO(shot(p,KEYS.index(a[1]),float(a[3]),.95))).save(a[2],quality=94)
 else:movie(p,KEYS.index(a[0]),int(a[1]) if a[1:] else None)
 assert not err,err;sys.stdout.flush();os._exit(0)      # closing Chrome can hang after a long render; leaving ends it
