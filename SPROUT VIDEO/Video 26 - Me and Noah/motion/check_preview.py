"""Lightweight, offline preview checks. No encoding or frame sequence export."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json,tempfile
d=Path(__file__).resolve().parent
folder=Path(tempfile.mkdtemp(prefix='sprout26-preview-'))
print(folder,flush=True)
brief=json.loads((d/'brief.json').read_text())
frames=[f for s in brief['scenes'] if s['id'] in ('S01','S06') for f in s['frames']]
with sync_playwright() as p:
    b=p.chromium.launch(channel='chrome',headless=True)
    for w,h in [(1280,840),(393,852)]:
        tab=b.new_page(viewport=dict(width=w,height=h),offline=True)
        tab.set_default_timeout(4000)
        errors=[]
        tab.on('pageerror',lambda e:errors.append(str(e)))
        tab.on('console',lambda e:errors.append(e.text) if e.type=='error' else None)
        tab.goto((d/'preview.html').as_uri())
        tab.wait_for_function('!document.getElementById("play").disabled')
        assert tab.evaluate('cues.filter((c,i)=>i!==4).map(c=>c[2])')==[f['voice'] for f in frames]
        print(w,tab.evaluate('[document.documentElement.scrollWidth,document.documentElement.scrollHeight]'),flush=True)
        assert tab.evaluate('document.documentElement.scrollWidth<=innerWidth')
        tab.screenshot(path=folder/f'{w}.jpg',quality=85)
        for t in [0,1.8,2.9,3.4,4.6,6.3,7.6,8.8,9.9,10.9,11.31,11.52,11.95,12.4,12.59,13.55,14.3,15.8]:
            tab.locator('input').evaluate('(r,t)=>{r.value=t;r.dispatchEvent(new Event("input"))}',t)
            if w==393:tab.locator('#screen').screenshot(path=folder/f'{t}.jpg',quality=90)
        assert tab.locator('#play').inner_text()=='Replay'
        tab.locator('#play').click()
        tab.wait_for_function('time>0.1 && time<1')
        tab.locator('#screen').click()
        assert tab.evaluate('!running')
        tab.locator('#reveal').click()
        tab.wait_for_function('time>7.68 && time<8.5')
        tab.keyboard.press('Space')
        assert tab.evaluate('!running && chapter===1')
        tab.keyboard.press('ArrowRight')
        tab.locator('#open').click()
        tab.wait_for_function('time>0.1 && time<1')
        tab.locator('#play').click()
        assert tab.evaluate('!running && chapter===0')
        tab.evaluate('play(15.65)')
        tab.wait_for_function('!running && time===duration')
        tab.locator('a').click()
        tab.wait_for_url('**/storyboard/index.html')
        tab.locator('.open').first.wait_for()
        assert tab.locator('.open').count()==18
        tab.goto((d/'preview.html').as_uri()+'#reveal')
        tab.wait_for_function('!document.getElementById("play").disabled && time===7.6')
        assert not errors,errors
        tab.close()
    b.close()
