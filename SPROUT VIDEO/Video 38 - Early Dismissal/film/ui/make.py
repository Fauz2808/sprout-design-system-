"""App and email layers for the film, 3x, from the same code as the approved storyboard. python3 -B film/ui/make.py"""
from pathlib import Path
O=Path(__file__).resolve().parent;S=O.parents[1]/'storyboard/make.py';src=S.read_text()
G=dict(__file__=str(S),__name__='sb');exec(compile(src[:src.index('clip=lambda')],str(S),'exec'),G)
import io,os,sys,shutil,subprocess
from PIL import Image
C=O/'clip';C.mkdir(exist_ok=True)
subprocess.run(['ffmpeg','-nostdin','-v','error','-y','-i',str(G['CLIP']),'-q:v','2',str(C/'%03d.jpg')],check=True);print(len(list(C.glob('*.jpg'))),'clip frames',flush=True)
P=G['phone']('',0);P=P.replace('<div class="wall"></div>','')
X="body{background:none!important}.ph{transform:none!important;box-shadow:none!important;border-radius:0!important}"
with G['sync_playwright']() as p:
    b=p.chromium.launch(executable_path='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless=True,args=['--allow-file-access-from-files']);g=b.new_page(viewport=dict(width=1080,height=1920),device_scale_factor=3);T=G['W']/'l.html'
    def snap(n,h,sel,css=''):
        T.write_text(f'<!doctype html><meta charset="utf-8"><style>{G["CSS"]}{X}{css}</style><body>{h}');g.goto(T.as_uri());g.evaluate('document.fonts.ready');g.wait_for_timeout(200)
        g.locator(sel).first.screenshot(path=str(O/f'{n}.png'),omit_background=True);print(n,Image.open(O/f'{n}.png').size,flush=True)
    snap('screen',P,'.ph','.card,.sec,.ev{display:none}');snap('head',P,'.h','.card{position:absolute;top:166px}');snap('foot',P,'.ft');snap('today',P,'.sec');snap('event',P,'.ev')
    for k in ('pick','trip','paj'):
        snap('row-'+k,f'<div class="card" style="left:0;top:0;background:none">{G["row"](k)}</div>','.row')
        snap('mail-'+k,G['mail'](k,300,300,0,1),'.em','.em{box-shadow:none!important;background:none!important}')
    shutil.rmtree(G['W']);print('done',flush=True);sys.stdout.flush();os._exit(0)      # closing Chrome can hang
