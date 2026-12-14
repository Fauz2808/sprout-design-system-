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
def assert_sender(status,total):
 content=detail(a).inner_text()
 assert status in content and str(total)+' Lincoln families going' in content,content[:290]
def shot(name):
 for f in (a,g):
  assert f.locator('#phone').evaluate('(p)=>p.clientWidth===393 && p.clientHeight===852')
  assert f.locator('body').evaluate("()=>!Array.from(document.querySelectorAll('.ev-detail .bbody,.dn3cta,[data-direct-card],.ev-foot2')).some(e=>e.scrollWidth>e.clientWidth+1)")
 wait(1250)
 snap(name)
def change(tab):
 l('.states a[href*="='+tab+'#"]').click()
 wait(900)
def upcoming(n):
 assert g.locator('.brief-event-row[role=link]').count()==n,txt(g)[:480]
 assert not n or 'Movie in the park' in g.locator('.brief-event-row[role=link]').first.inner_text()
def calendar(n):
 click(g,'a.tab:has(.ph-compass)')
 if n:
  click(g,'[data-cat=plans]')
  assert g.locator('.ev-card[data-k=movie]').count()==1
 else:
  assert not g.locator('[data-cat=plans]').count()
review('new')
assert_sender("Awaiting reply",7)
upcoming(0)
shot('01-new')
click(g,'[data-direct-card] a')
assert 'Tony invited you' in detail(g).inner_text()
shot('02-details')
g.locator('#bscrim').tap(position={'x':50,'y':64});wait(510)
assert_sender("Awaiting reply",7)
click(g,'.ev-card[data-k=movie] [data-direct=yes]')
assert_sender('Going with you',8)
click(g,'a.tab:has(.ph-sun-horizon)')
upcoming(1)
assert not g.locator('[data-direct-card]').count()
shot('03-accepted')
calendar(1)
shot('04-plans')
change('going')
assert_sender("Awaiting reply",7)
upcoming(1)
shot('05-already')
click(g,'[data-direct-card] [data-direct=yes]')
assert_sender('Going with you',7)
upcoming(1)
shot('06-together')
click(g,'.brief-event-row[role=link]')
click(g,'.bsheet.on [data-direct=no]')
assert_sender('Going separately',7)
click(g,'a.tab:has(.ph-sun-horizon)')
upcoming(1)
assert 'With Tony' not in txt(g)
tap('#restart-plan',1050)
click(g,'[data-direct-card] [data-direct=no]')
assert_sender('Going separately',7)
upcoming(1)
shot('07-separate')
calendar(1)
change('change')
assert_sender('Awaiting reply',7)
shot('08-reply')
click(g,'.bsheet.on [data-direct=no]')
assert_sender('Can’t make it',7)
assert not g.locator('[data-cat=plans]').count()
shot('09-declined')
click(g,'.ev-card[data-k=movie] .dn3go')
click(g,'.bsheet.on [data-direct=yes]')
assert_sender('Going with you',8)
click(g,'[data-cat=plans]')
assert g.locator('.ev-card[data-k=movie]').count()==1
shot('10-changed')
click(g,'.ev-card[data-k=movie] .dn3go')
click(g,'.bsheet.on [data-direct=no]')
assert_sender('Can’t make it',7)
assert not g.locator('[data-cat=plans]').count()
print('All three passed')
end()
