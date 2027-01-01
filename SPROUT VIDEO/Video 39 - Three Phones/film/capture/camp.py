import sys,http.server,threading,time
from playwright.sync_api import sync_playwright
root,out=sys.argv[1:3]
class Q(http.server.SimpleHTTPRequestHandler):
  def __init__(s,*a,**k):super().__init__(*a,directory=root,**k)
  def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),Q);threading.Thread(target=srv.serve_forever,daemon=True).start()
# same buttons a parent taps, same order as campsAt() in flows.js
TAP="""()=>{const used=window.__u=window.__u||new WeakSet(),free=b=>b&&!b.disabled&&!used.has(b)&&b.style.pointerEvents!=='none'&&!b.closest('.done');
 const sheet=[...document.querySelectorAll('#overlays .bsheet.on')].pop(),chat=[...document.querySelectorAll('.card.login:not(.done)')].pop();
 if(chat){const s=chat.querySelector('.btn');if(s&&!s.disabled&&!used.has(chat)){used.add(chat);chat.querySelector('[data-m=create]')?.click();chat.querySelector('[data-pw]').value='sample-only';s.click();return 'login'}}
 const all=[...document.querySelectorAll('button')].filter(free);const T=['Next ·','Youth M','Nothing to add','Dana and me','Not yet','I agree to the waiver','Approve $'];
 const b=sheet?[...sheet.querySelectorAll('[data-save],[data-go]')].find(free):T.map(t=>all.filter(x=>x.textContent.trim().startsWith(t)).pop()).find(Boolean)||[...document.querySelectorAll('.campc[data-k=pinecrest] [data-go]')].find(free);
 if(b){used.add(b);const t=b.textContent.trim();b.click();return t}return ''}"""
with sync_playwright() as pw:
  b=pw.chromium.launch(executable_path='/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',headless=True)
  p=b.new_page(viewport={'width':393,'height':798},device_scale_factor=3);p.goto(f'http://127.0.0.1:{srv.server_port}/summer-camps/');time.sleep(3)
  p.evaluate("document.querySelector('[data-w=jun21]').click()");t0=time.time();n=0
  while time.time()-t0<100:
    r=p.evaluate(TAP)
    if r:print(round(time.time()-t0,1),r,flush=True)
    if 'Approve $' in r:
      p.get_by_text('Every week you picked is covered').wait_for(timeout=30000);time.sleep(4)
      # TikTok bans AI pictures of children, so the two small portraits become the kids' initials here
      n=p.evaluate("""()=>{const t=[...document.querySelectorAll('*')].filter(x=>x.children.length<8&&/are in$/.test(x.textContent.trim())&&x.classList.contains('ttl')).pop();const card=t.closest('.card');let k=0;
       [...card.querySelectorAll('*')].filter(x=>/(maya|jake)\.webp/.test(getComputedStyle(x).backgroundImage+(x.src||''))).forEach(x=>{const m=/maya/.test(getComputedStyle(x).backgroundImage+(x.src||''))?'M':'J',r=x.getBoundingClientRect();
        const y=document.createElement('span');y.className=x.className;y.style.cssText=(x.getAttribute('style')||'')+';background:#dfe7df;color:#186338;display:inline-flex;align-items:center;justify-content:center;font:500 15px "Playfair Display",serif;width:'+r.width+'px;height:'+r.height+'px;border-radius:50%;box-sizing:border-box;font-style:normal';y.textContent=m;x.replaceWith(y);k++});
       const rec=[...document.querySelectorAll('*')].filter(x=>/^Registered · Maya/.test(x.textContent.trim())).sort((a,b)=>b.getBoundingClientRect().height-a.getBoundingClientRect().height).pop();
       let sc=rec;while(sc&&!(sc.scrollHeight>sc.clientHeight+20&&/auto|scroll/.test(getComputedStyle(sc).overflowY)))sc=sc.parentElement;
       let box=rec;while(box.parentElement&&box.getBoundingClientRect().height<36)box=box.parentElement;
       sc.style.paddingBottom='420px';sc.style.scrollBehavior='auto';sc.scrollTop+=box.getBoundingClientRect().top-78;return [k,sc.className,box.getBoundingClientRect().top,card.getBoundingClientRect().toJSON()]}""")
      print(n);time.sleep(.6);p.screenshot(path=out+'/camp-body.png');break
    time.sleep(.5)
