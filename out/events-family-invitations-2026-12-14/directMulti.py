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
review('new')
l('#plan .top a').first.click()
wait(1050)
assert g.locator('[data-direct-card]').count()==0
assert a.locator('[data-f=aisha]').get_attribute('aria-pressed')=='true'
click(a,'[data-f=priya]',180)
a.locator('[data-msg]').fill('Meet by the food trucks at 8:15?')
snap('00-compose')
click(a,'[data-send]',900)
assert 'Meet by the food trucks' in txt(g)
assert 'Priya' not in g.locator('[data-direct-card]').inner_text()
snap('11-pending')
wait(2750)
assert detail(a).inner_text().count('Awaiting reply')==2
click(g,'[data-direct=yes]')
tap('[data-to=priya]',850)
click(g,'[data-direct=no]')
assert 'Going with you' in detail(a).inner_text() and 'Going separately' in detail(a).inner_text()
wait(1500)
snap('12-replies')
tap('[data-to=aisha]',700)
assert 'Going with Tony' in detail(g).inner_text()
print('Multi OK')
end()
