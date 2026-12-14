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
goto('/events/#invite-pick')
tap('[data-f=aisha]')
l('[data-msg]').fill('Meet at <8:15> & bring blankets!')
tap('[data-send]',3200)
assert 'You invited Aisha' in l('.ev-card[data-k=movie]').inner_text()
print('no automatic answer')
q.set_viewport_size({'width':1100,'height':1100})
wait(450)
link=l('#deskLinks a[href*="review.html?family="]').first
print(link.get_attribute('href'))
assert 'family=live' in link.get_attribute('href')
link.click()
wait(1150)
a=q.frame_locator('#sender');g=q.frame_locator('#receiver')
assert 'Meet at <8:15> & bring blankets!' in g.locator('[data-direct-card]').inner_text()
g.locator('[data-direct-card] a').tap()
wait(720)
assert 'Meet at <8:15> & bring blankets!' in g.locator('.bsheet.on').inner_text()
g.locator('.bsheet.on [data-direct=yes]').tap()
wait(650)
assert 'Going with you' in a.locator('.bsheet.on').inner_text()
q.reload();wait(1120)
assert 'Going with Tony' in g.locator('.bsheet.on').inner_text()
print('live review and reload OK')
q.set_viewport_size({'width':393,'height':852})
for url in ['/events/#timeline','/events/?as=aisha#timeline']:
 goto(url)
 assert l('.ev-card[data-k=movie]').count()==1
for url in ['/?day=2026-07-31#brief-today','/?as=aisha&day=2026-07-31#brief-today']:
 goto(url)
 assert 'Movie in the park' in l('[data-attendance]').inner_text()
 assert l('.brief-event-row[role=link]').count()==0
print('occurrence sync OK')
goto('/events/?as=aisha#list')
assert l('.ev-card[data-k=movie] [data-open]').count()>=1
tap('[data-view]')
assert l('.dnpin[data-pin=movie]').is_visible()
tap('[data-view]')
tap('.ev-card[data-k=movie] .dn3go')
tap('.bsheet.on [data-direct=no]')
goto('/events/#timeline')
assert 'just your family' in l('.ev-card[data-k=movie]').inner_text()
goto('/events/?as=aisha#list')
assert not l('[data-cat=plans]').count()
print('direct card and map OK')
end()
