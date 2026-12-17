"""Check storyboard review interactions in an isolated browser with no network."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json,tempfile
D=Path(__file__).resolve().parent
shots=Path(tempfile.mkdtemp(prefix="noah-check-"))
print(shots,flush=True)
brief=json.loads((D/'motion/brief.json').read_text())
lines=[f['voice'] for s in brief['scenes'] for f in s['frames']]
with sync_playwright() as pw:
    browser=pw.chromium.launch(channel='chrome',headless=True)
    for w,h in [(1360,950),(393,852)]:
        page=browser.new_page(viewport={'width':w,'height':h},offline=True)
        page.set_default_timeout(3500)
        errors=[]
        page.on('pageerror',lambda e: errors.append(str(e)))
        page.on('console',lambda e: errors.append(e.text) if e.type=='error' else None)
        page.goto((D/'storyboard/index.html').as_uri())
        page.evaluate('document.fonts.ready')
        page.screenshot(path=str(shots/f'{w}.jpg'),quality=88)
        if w==1360:
            page.locator('main').screenshot(path=str(shots/'all.jpg'),quality=85)
            page.add_style_tag(content='main{zoom:.52}')
            page.locator('main').screenshot(path=str(shots/'mini.jpg'),quality=88)
            page.reload()
        assert page.evaluate('document.documentElement.scrollWidth<=innerWidth')
        assert page.locator('main blockquote').all_text_contents()==['“'+s+'”' for s in lines]
        assert page.evaluate('Array.from(document.images).every(i=>i.complete && i.naturalWidth>0)')
        assert page.locator('audio,video,canvas').count()==0
        assert page.evaluate('document.getAnimations().length')==0
        assert page.locator('main .open').count()==18
        for n in range(6):
            page.locator('nav a').nth(n).click()
            assert page.url.endswith('#S0'+str(n+1))
        page.locator('footer a').click()
        page.locator('.open').first.click()
        assert page.locator('#prev').is_disabled()
        page.keyboard.press('ArrowRight')
        assert page.locator('#text b').inner_text().startswith('S01B')
        page.keyboard.press('ArrowLeft')
        page.keyboard.press('Escape')
        for i,l in enumerate(lines):
            page.locator('.open').nth(i).click()
            assert page.locator('#text blockquote').text_content()=='“'+l+'”'
            assert page.evaluate('review.scrollWidth<=review.clientWidth')
            if i==10:page.screenshot(path=str(shots/f'accept{w}.jpg'))
            if i==17:assert page.locator('#next').is_disabled()
            page.locator('#close').click()
        page.locator('#S06B button').click()
        page.locator('#note').fill('Test note.')
        page.locator('#next').click()
        page.locator('#prev').click()
        page.locator('#close').click()
        page.reload()
        page.locator('#S06B button').click()
        assert page.locator('#note').input_value()=='Test note.'
        page.locator('#close').click()
        with page.expect_download() as dl:page.locator('#export').click()
        assert 'S06B' in dl.value.path().read_text() and 'Test note.' in dl.value.path().read_text()
        page.locator('summary').click()
        assert not errors,errors
        print(w,'ok')
        if w==1360:
            page.evaluate("""()=>{
                const frames=['S01B','S05B','S06B'].map(id=>document.getElementById(id));
                const preview=document.createElement('div');
                preview.className='strip'; preview.style.cssText='background:#f4f1ea;padding:22px;width:1020px;gap:20px';
                for(let f of frames){f.querySelector('blockquote').remove();f.querySelector('.direction').remove();preview.append(f)}
                document.body.replaceChildren(preview)
            }""")
            page.mouse.move(1300,940)
            page.locator('.strip').screenshot(path=str(D/'storyboard/preview.jpg'),quality=92)
        page.close()
    browser.close()
