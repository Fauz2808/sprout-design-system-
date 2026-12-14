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
cards='.ev-card[data-k]'
def count():return l(cards).count()
def visit(key):
 goto('/events/#'+key+suffix)
 assert l('.ev-list' if suffix else '.ev-map').is_visible()
def loaded():return l('.ev-none,.ev-notice').count()==0 and count()>0
def check(key):
 assert l('#ev').evaluate('(el)=>el.scrollWidth<=el.clientWidth')
 for sel in ('.ev-none','.ev-notice'):
  if l(sel).count():
   box=l(sel).bounding_box()
   assert box['y']>=180 and box['y']+box['height']<762,box
   assert l(sel).evaluate('(el)=>el.scrollWidth<=el.clientWidth')
 print('OK',suffix,key,count())
for suffix in ('','-list'):
 visit('loading')
 assert count()==0 and l('.spinner').first.is_visible()
 tap('[data-view]');tap('[data-view]')
 l(cards).first.wait_for()
 assert loaded()
 check('load')
 visit('filtered')
 assert 'Thursday' in l('.ev-none').inner_text()
 check('filtered')
 if not suffix:
  tap('.dnrecenter')
 tap('.ev-none [data-cat]')
 assert loaded() and l('.ev-day.on').get_attribute('data-day')=='2026-07-30'
 tap('[data-cat=arts]');tap('.ev-none [data-week]')
 assert loaded() and l('.ev-chips .sel').inner_text()=='Arts'
 check('arts week')
 visit('nearby')
 assert count()==0
 check('distance')
 tap('.ev-none [data-area]')
 for mi in (10,15,25,5,10):
  tap('[data-mi="'+str(mi)+'"]')
  assert loaded()==(mi>5),(mi,count())
 tap('.bsheet [data-x]')
 check('radius')
 visit('community')
 assert loaded() and count()==3
 check('community')
 tap('.ev-card[data-k=bash] [data-open]',450)
 assert l('.bsheet.on').is_visible()
 visit('preparing')
 assert count()==3 and 'still finding' in l('.ev-notice').inner_text()
 check('preparing')
 tap('[data-day="2026-07-29"]')
 assert count()==0 and 'Wednesday' in l('.ev-none').inner_text()
 tap('[data-week]')
 tap('.ev-card[data-k=bash] [data-open]',420)
 assert l('.bsheet.on').is_visible()
 visit('error')
 assert count()==0
 check('error')
 tap('[data-retry]')
 assert l('.spinner').first.is_visible()
 l(cards).first.wait_for()
 assert loaded() and l('.ev-day.on').get_attribute('data-day')=='2026-07-28'
 check('retry')
 visit('empty')
 check('fallback')
 tap('.ev-none [data-week]')
 assert loaded() and count()==3
 tap('[data-day="2026-07-27"]')
 tap('.ev-none [data-create]',470)
 assert '/create-event/' in q.url and 'day=2026-07-27' in q.url
 visit('error')
 tap('[data-week]')
 assert count()>=5
 keys=l(cards).evaluate_all('es=>es.map(e=>e.dataset.k)')
 tap('[data-retry]')
 assert l('.ev-notice .spinner').count() and keys==l(cards).evaluate_all('es=>es.map(e=>e.dataset.k)')
 wait(1200)
 assert loaded() and count()>len(keys)
 check('cache kept')
goto('/events/')
wait(1200)
assert count()==16
goto('/events/#list')
assert count()==32
tap('[data-k=pilates] [data-go]',500)
tap('[data-frequency=weekly]');tap('[data-next]');tap('[data-way=solo]',520)
for key in ['error','preparing','community','loading','nearby','filtered']:
 visit(key)
 tap('[data-cat=plans]')
 assert l('.ev-list [data-k=pilates]').count()==8 and loaded()
 check('My plans '+key)
goto('/#brief-events-title')
assert 'Pilates' in l('.brief-event-title').first.inner_text()
end()
