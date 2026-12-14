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
q.set_viewport_size({'width':1100,'height':1100})
a=q.frame_locator('#sender');g=q.frame_locator('#receiver')
def review(key):
 goto('/events/review.html?family='+key+'#plan')
 wait(800)
def click(f,sel,t=600):
 f.locator(sel).first.tap()
 wait(t)
def detail(f):return f.locator('.bsheet.on')
def txt(f):return f.locator('body').inner_text()
review('going&compose=1')
assert g.locator('.brief-event-row[role=link]').count()==1
click(a,'[data-send]',850)
click(g,'[data-direct=yes]')
assert 'With Tony' in g.locator('.brief-event-row[role=link]').inner_text()
click(a,'.bsheet.on [data-quit]')
assert g.locator('.brief-event-row[role=link]').count()==1
assert 'With Tony' not in g.locator('.brief-event-row[role=link]').inner_text()
print("Prior attendance remains after Tony cancels")
goto('/events/review.html?family=new#plan')
q.set_viewport_size({'width':1280,'height':800})
wait(1000)
assert abs(l('.frame').first.bounding_box()['y']-l('.frame').last.bounding_box()['y'])<=1
snap('shortfamily')
q.set_viewport_size({'width':393,'height':852})
goto('/events/?as=aisha&family=new#list')
tap('.ev-card[data-k=movie] [data-direct=no]')
assert 'declined' in l('.ev-card[data-k=movie]').inner_text()
goto('/events/?as=aisha&family=new#timeline')
assert not l('[data-cat=plans]').count()
goto('/events/?as=aisha&family=new#list')
tap('.ev-card[data-k=movie] .dn3go')
tap('.bsheet.on [data-direct=yes]')
assert 'Going with Tony' in l('.ev-card[data-k=movie]').inner_text()
print('Card reply changed')
end()
