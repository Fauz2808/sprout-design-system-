from playwright.sync_api import sync_playwright
from pathlib import Path
import sys
p=sync_playwright().start()
b=p.chromium.launch(channel='chrome',headless=True)
q=b.new_page(viewport={'width':393,'height':852},is_mobile=True,has_touch=True,device_scale_factor=1)
q.set_default_timeout(6800)
errors=[]
def fail(msg):
 errors.append(msg);print('ERROR',msg,flush=True)
q.on('pageerror',lambda e:fail(str(e)))
q.on('console',lambda m: fail(m.text[:165]) if m.type=='error' else None)
import tempfile
w=Path(tempfile.mkdtemp())
l=q.locator
wait=q.wait_for_timeout
def goto(path):
 q.goto('http://127.0.0.1:41739'+path,wait_until='domcontentloaded'); wait(270)
def snap(fn):
 q.evaluate('document.fonts.ready');wait(440);q.screenshot(path=w/(fn+'.png'))
def tap(sel,ms=245):
 l(sel).first.tap();wait(ms)
def pick():
 if q.url.endswith('#pilates'): q.reload(wait_until='domcontentloaded');wait(300)
 else: goto('/events/#pilates')
 tap('.bsheet [data-go]',630)
def end():
 print('errors',errors); b.close();p.stop();assert not errors
q.set_viewport_size({'width':1120,'height':1100})
goto('/events/')
l('#deskLinks a[href*="state=loading"]').click()
for n in ('loading','filtered','nearby','community','preparing','error'):
 if n!='loading': l('.states a[href*="='+n+'#"]').click()
 l('.states [aria-current][href*="='+n+'#"]').wait_for()
 for i,frame in enumerate(('#sender','#receiver')):
  f=q.frame_locator(frame)
  f.locator('.ev-list' if i else '.ev-map').wait_for()
  print(n,frame, f.locator('.ev-none,.ev-notice').all_text_contents(),f.locator('.ev-card[data-k]').count())
 wait(460)
 assert abs(l('.frame').first.bounding_box()['y']-l('.frame').last.bounding_box()['y'])<=1
 assert f.locator('.ev-card[data-k]').count()==(3 if n in ['community','preparing'] else 0)
 snap('pair'+n)
 if n=='loading':
  for j in range(2):
   l('#restart-plan').click()
   f.locator('.spinner').first.wait_for()
   f.locator('.ev-card[data-k]').first.wait_for()
   print('played',j)
q.set_viewport_size({'width':1320,'height':780})
wait(420)
assert abs(l('.frame').first.bounding_box()['y']-l('.frame').last.bounding_box()['y'])<=1
end()
