"""Review snapshots only. Run the Sprout components against script data in an isolated browser."""
from pathlib import Path
import base64, functools, threading, re
from http.server import SimpleHTTPRequestHandler,ThreadingHTTPServer
from playwright.sync_api import sync_playwright
D=Path(__file__).resolve().parent
V=D.parent
U=V.parent/'08 - Generated Screens/AI Assist/task-first-assist/site'
icons=V/'Video 22 - Sprout Introduction/A Spot for Us - The Blanket Cut/assets/events/static'
font=V/'Video 5 - Launch/assets/fonts'
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
def data(path): return 'data:font/woff2;base64,'+base64.b64encode(path.read_bytes()).decode()
def script(url):
    name=url.split('/')[-1].split('?')[0]
    src=(U/name).read_text()
    if name=='app.js':
        src=src.replace('function makePlan(kind, o){','window.forBoard=makePlan;function makePlan(kind, o){')
        src=src.replace('function renderEight(){','window.forHome=renderEight;function renderEight(){')
    else:
        src=src.replace('function classmatesCard(', 'window.shotParts=()=>({playdateWidget,classmatesCard,PLAYDATE_FAMILIES,DAYS});function classmatesCard(')
    return src
with ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Quiet,directory=str(U))) as server, sync_playwright() as pw:
    threading.Thread(target=server.serve_forever,daemon=True).start()
    browser=pw.chromium.launch(channel='chrome',headless=True)
    page=browser.new_page(viewport={'width':393,'height':852},device_scale_factor=2)
    page.set_default_timeout(5000)
    page.on('pageerror',lambda e:print('Prototype error',e))
    page.route('https://**',lambda r:r.fulfill(body='',content_type='text/css') if r.request.resource_type=='stylesheet' else r.abort())
    for file in ('app.js','sitter-v3.js'):
        page.route('**/'+file+'*',lambda r:r.fulfill(body=script(r.request.url),content_type='application/javascript'))
    page.goto(f'http://127.0.0.1:{server.server_port}/playdate-new-time/',wait_until='domcontentloaded')
    page.wait_for_function('typeof window.shotParts === "function"')
    css=''.join('@font-face{font-family:"'+name+'";font-weight:100 900;src:url("'+data(font/(file+'-latin-wght-normal.woff2'))+'")}' for name,file in [('Playfair Display','playfair-display'),('Inter','inter')])
    for k in ['regular','bold','fill']:
        css+=re.sub(r'src:.*?;', 'src:url("'+data(next(icons.glob('src_'+k+'_*.woff2')))+'");',(icons/('src_'+k+'_style.css')).read_text(),count=1,flags=re.S)
    page.add_style_tag(content=css+'''*{animation:none!important;transition:none!important;scroll-behavior:auto!important}
    body>*:not(#take){display:none!important} #take{position:fixed;top:0;left:0;width:361px;background:#f4f1ea;padding:6px;overflow:hidden;text-align:left}''')
    def snap(name,selector='#take'):
        page.evaluate('''async()=>{await document.fonts.ready;await Promise.all([...document.querySelectorAll("#take img")].map(i=>i.decode()))}''')
        el=page.locator(selector)
        print(name,el.inner_text().replace('\n',' ')[:170])
        el.screenshot(path=str(D/'assets'/(name+'.png')))
    page.evaluate('''()=>{
        const h=window.take=document.createElement('div'); h.id="take";document.body.append(h);
        forHome(); h.append(document.querySelector('.ugrid.ug-m').cloneNode(true));
        const {playdateWidget,classmatesCard,PLAYDATE_FAMILIES,DAYS}=shotParts();
        const family=window.fam={kid:'Noah',n:'Marcus',ask:'Marcus',reply:'Marcus',rel:'Noah’s dad',kids:['Noah']};
        PLAYDATE_FAMILIES.Jake.shift(); PLAYDATE_FAMILIES.Jake.push(family);
        const sat=DAYS.find(d=>d.w==='Sat');
        window.firstTime={day:sat,from:600,to:660};window.newTime={day:sat,from:660,to:720};
        const p=window.plan=forBoard('playdate',{title:'Playdate'});
        p.block=html=>{h.innerHTML=html;return h};p.scroll=()=>{};p.me=()=>{};
    }''')
    snap('assist','#take [data-k="playdate"]')
    page.evaluate('()=>{shotParts().classmatesCard(plan,[{n:"Jake"}])}')
    snap('class','#take .pg-wrap')
    page.locator('#take input').fill('Noah')
    page.locator('#take .pg-t').click()
    snap('found','#take .pg-t')
    page.evaluate('''()=>{window.widget=shotParts().playdateWidget(plan,{w:firstTime,kidNames:'Jake',family:fam,place:'our house',pickup:false})
    widget.message("Hi Marcus! Would Noah like to play with Jake at our house on Saturday at 10?")}''')
    snap('invite')
    page.evaluate('''()=>{widget.time(newTime,firstTime);widget.proposed(fam.ask);
    plan.chips(['Accept','Suggest another time','Reply'],{into:widget.card})}''')
    snap('proposal')
    page.locator('#take .chip').first.click()
    snap('accept')
    page.evaluate('''()=>{widget.card.querySelector(".chips").remove();widget.time(newTime);widget.confirmed("You accepted Marcus’s time · on your calendar")}''')
    snap('confirmed')
    browser.close()
    server.shutdown()
