"""Capture vector layers from the local Assist demo with fictional script data. No production requests."""
from pathlib import Path
import threading,http.server,functools,base64,json
from playwright.sync_api import sync_playwright
import pymupdf as pdf
ROOT=Path(__file__).resolve().parent
SITE=ROOT.parents[1]/'08 - Generated Screens/AI Assist/task-first-assist-todo/site'
A=ROOT/'assets'
class Quiet(http.server.SimpleHTTPRequestHandler):
 def log_message(self,*args):pass
with http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=SITE)) as server,sync_playwright() as pw:
 threading.Thread(target=server.serve_forever,daemon=True).start()
 browser=pw.chromium.launch(channel='chrome',headless=True)
 page=browser.new_page(viewport={'width':393,'height':852})
 page.set_default_timeout(13000)
 page.on('pageerror',lambda error:print('page error',error))
 src=(SITE/'sitter-v3.js').read_text()
 tag='/* ======================= C1 · Book a sitter'
 assert tag in src
 code='window.captureSitter=()=>({whenCard,kidsCard,requestCard,whoCard,laHtml,KIDS,SAVED,LEADS,dayAt});\n'
 page.route('**/sitter-v3.js*',lambda route:route.fulfill(body=src.replace(tag,code+tag),content_type='application/javascript'))
 app=(SITE/'app.js').read_text().replace('const uGrid =','window.captureBook=()=>uTile(TILES.nights[0],"w"); const uGrid =')
 page.route('**/app.js*',lambda r:r.fulfill(body=app,content_type='application/javascript'))
 page.route('https://**',lambda r:r.continue_() if 'unpkg.com/@phosphor' in r.request.url else r.abort())
 page.goto(f'http://127.0.0.1:{server.server_port}/sitter-v3/',wait_until='domcontentloaded')
 page.wait_for_function('typeof window.captureSitter==="function"')
 font=ROOT.parent/'Video 5 - Launch/assets/fonts'
 page.add_style_tag(content=''.join('@font-face{font-family:"'+name+'";font-weight:100 900;src:url("data:font/woff2;base64,'+base64.b64encode((font/(file+'-latin-wght-normal.woff2')).read_bytes()).decode()+'")}' for name,file in [('Playfair Display','playfair-display'),('Inter','inter')]))
 page.emulate_media(media='screen')
 page.add_style_tag(content="""* {animation:none!important;transition:none!important;scroll-behavior:auto!important;-webkit-print-color-adjust:exact!important}
 html,body{margin:0!important;background:white!important}body>*:not(#take){display:none!important}
 #take{position:fixed;left:0;top:0;width:361px;overflow:hidden;background:white;z-index:999999}
 #take .lock{position:static!important;display:block!important;inset:auto!important;width:361px!important;height:auto!important;padding:0!important;background:white!important;transform:none!important;opacity:1!important}
 #take .la{margin:0!important;box-shadow:none!important;background:#f4f1ea!important}
 #take .lnote.pn{background:#f4f1ea!important;color:#1e3e2b;border-color:#d0dacf;box-shadow:none}
 #take .pn-tx *{color:#1e3e2b!important}
 #take .sl-row {pointer-events:auto}
 """)
 page.evaluate("""()=>{
 let h=document.createElement('div');h.id='take';document.body.appendChild(h);
 const S=captureSitter(), w={day:S.dayAt(2),from:1110,to:1320}, k=S.KIDS;
 const emma={...S.SAVED[2],n:'Emma'}, olivia={...S.SAVED[0],n:'Olivia'};
 const p={block(html){h.innerHTML=html;return h},scroll(){},me(){}};
 window.captureState=id=>{
 h.replaceChildren();
 if(id==='tile'){h.innerHTML='<div class="ugrid ug-w">'+captureBook()+'</div>'}
 if(id==='class'){p.block('<div class="card"><div class="preview"><small>To Miss Taylor’s class · from Tony</small><p>Hi everyone! Do you have a sitter you trust for Saturday night?</p></div></div>')}
 if(id==='when'||id==='day'||id==='time'){
 S.whenCard(p,{preset:{w:'Fri',from:1080,to:1320}});
 if(id!=='when')[...h.querySelectorAll('.ua-day')].find(b=>b.innerText.toLowerCase().includes('sat')).click();
 if(id==='time'){h.querySelector('[data-start="1110"]').click();h.querySelector('[data-end="1320"]').click()}
 for(let x of h.querySelectorAll('.sel[data-start],.sel[data-end]'))x.parentElement.scrollLeft=x.offsetLeft-x.parentElement.offsetLeft-122;
 }
 if(id==='kids'||id==='one'){S.kidsCard(p);if(id==='one')h.querySelectorAll('.pd-kid')[1].click()}
 if(id==='note'||id==='empty'){
 S.requestCard(p,w,k);h.querySelector('[data-notes]').value=id==='empty'?'':'Bedtime at 8';
 h.querySelector('[data-addr]').value='Home';}
 const statuses={order:['Saved by Dana','Saved by Dana'],asked:['Texting…','Saved by Dana'],busy:['Can’t make it','Texting…'],booked:['Can’t make it','Confirmed'],shared:['Shared by Priya','Shared by Aisha'],asking:['Texting…','Shared by Aisha']};
 if(statuses[id]){const names=['shared','asking'].includes(id)?S.LEADS:[emma,olivia];
 S.whoCard(p,names,{w,kids:k,line:s=>statuses[id][names.indexOf(s)],add:false});
 if(id==='busy'||id==='booked')h.querySelector('.sl-row').style.opacity='.52';
 if(id==='booked')h.querySelectorAll('.ck')[1].innerHTML='<i class="ph-bold ph-check"></i>';
 }
 if(id==='live'||id==='pay'){
 const r={who:olivia,i:2,S:1110,E:id==='pay'?1350:1320,kids:k,amt:100};
 h.innerHTML='<div class="lock fam">'+S.laHtml(r,id==='pay'?1350:1248)+'</div>'}
 if(id==='push')h.innerHTML='<div class="lock fam">'+SproutPush.card({title:'Olivia is confirmed',body:'Saturday, 6:30 PM to 10 PM.'})+'</div>'
 }
}""")
 meta={}
 for key in 'when day time one kids empty note order asked busy booked shared asking live pay push class tile'.split():
  page.evaluate('k=>captureState(k)',key)
  page.evaluate("document.fonts.ready");page.evaluate("Promise.all([...document.querySelectorAll('#take img')].map(i=>i.decode()))")
  page.wait_for_timeout(170 if key!='when' else 850)
  info=page.evaluate("""()=>{const h=document.querySelector('#take');let o={h:h.getBoundingClientRect().height};for(const s of ['.ua-day.on','[data-start].sel','[data-end].sel','.pd-kids','.fields','[data-notes]','.btn','.sl','.ctop','.la-acts','.la-t','.la-s','.lnote']){let el=h.querySelector(s);if(el){const b=el.getBoundingClientRect();o[s]=[b.x,b.y,b.width,b.height]}}return o}""")
  print(key,info,flush=True)
  assert 20<info['h']<850
  doc=pdf.open(stream=page.pdf(width='393px',height='852px',page_ranges='1',print_background=True),filetype='pdf')
  pg=doc[0];pg.set_cropbox(pdf.Rect(0,0,361*.75,info['h']*.75))
  print(pg.get_text().replace('\n',' ')[:205])
  (A/f'{key}.svg').write_text(pg.get_svg_image(text_as_path=True))
  meta[key]=info
 (A/'geometry.json').write_text(json.dumps(meta,indent=1))
 browser.close();server.shutdown()
