"""Build this review from the Sprout script, existing captures and direction notes."""
from pathlib import Path
import base64, json, html, subprocess
D=Path(__file__).resolve().parent
V=D.parent
def script(file):
    return next(x for x in json.loads((V/'Video Scripts'/file).read_text()) if x['title']=='Me and Noah')
s=script('scripts-01-10.json')
assert s['lines']==script('scripts-04-10.json')['lines']
def url(p,kind='image/png'):
    return 'data:'+kind+';base64,'+base64.b64encode(p.read_bytes()).decode()
font=V/'Video 5 - Launch/assets/fonts'
fonts=''.join('@font-face{font-family:'+name+';font-style:'+style+';font-weight:100 900;src:url('+url(font/(file+'-latin-wght-'+style+'.woff2'),'font/woff2')+')}' for name,file,style in [('Story','playfair-display','normal'),('Story','playfair-display','italic'),('Inter','inter','normal')])
def recall(*args):
    return json.loads(subprocess.check_output(['cliplab','memory',*args,'--limit','100']))['lessons']
lessons={l['id']:l for l in recall('here',str(D))+recall('recall','--brand','sprout','--format','product') if l['brand']=='sprout'}
groups=[
('Same two boys','Start close enough to see the wax on the paper. Pull back on the boys’ names, then stay with the one in yellow.','A crayon catches on paper. Dad reads the title in his son’s rhythm.'),
('A familiar name','Follow the search from a class full of names to one relationship. Give “Noah’s dad” a full second to register.','Leave a beat between Noah and Marcus. Bring in the schoolyard under the pause.'),
('The dad at drop-off','Let the backpack strap explain why Dad knows that face. Cut from the school gate to the treehouse on Playdate.','A quiet piano phrase begins as the backpack zips shut. Let Dad’s voice lift slightly on “ten?”'),
('Eleven works','Keep the card anchored. Strike through ten, show eleven, then let the word “Accept” land exactly with the tap.','One soft tap. Let the door knock come in just before we leave the confirmation.'),
('He stays for coffee','Follow the yellow shirt through the green door. Match the two dads leaning in over coffee to the boys under the blanket.','Two mugs touch the table. A muffled laugh carries us under the blanket.'),
('One more drawing','Come back to the same two boys. Wait until “our dads” to show the whole page. Give all four a quiet beat together.','Bring back the crayon. Let the music drop out for “And our dads.” End on Dad’s voice alone.')]
# Duration in tenths of a second, composition, proposed on-screen emphasis, camera direction.
poses=[
(33,'detail','Every <i>drawing</i>','Start on two hands joined in brown crayon. Keep the rest of the page outside the frame.'),
(18,'boys','Me and <i>Noah.</i>','Open out to the sun, the tree and the boys. Read the title over the drawing.'),
(25,'noah','','Stay on Noah’s curls and yellow shirt. Give Dad a breath before the cut.'),
(26,'brand','Sprout.','Let the name stand on its own, then bring in the rest of the line beneath it.'),
(25,'class','Our class<br><i>directory.</i>','Start with the search field and class list. Search for Noah. The class picker stands in for the directory here.'),
(29,'found','There’s <i>Noah.</i>','Move in on the selected result. Let the relationship under Marcus’s name supply the answer.'),
(51,'gate','At <i>drop-off.</i>','Hold Marcus fixing Noah’s backpack. Let the eye travel from the dad to his son as the narrator recognizes them.'),
(29,'assist','Sprout <i>Assist</i>','Settle on the Playdate treehouse. Select it as Dad says “playdate.”'),
(21,'invite','Saturday<br>at <i>ten?</i>','Show the invitation already sent. Hold on the start time and the waiting state.'),
(23,'proposal','<i>Eleven.</i>','Keep the original time crossed out above the new one. Leave the choices in view.'),
(17,'accept','','Show Accept turning green. Keep the card still for the tap.'),
(31,'confirmed','','Stay on the confirmed time and calendar line through “And on his.” We stay on Dad’s side.'),
(31,'door','Saturday at <i>eleven.</i>','Match the time on the card to the front door opening. Meet Noah at the boys’ eye level.'),
(24,'coffee','He stays for <i>coffee.</i>','Widen to include both mugs. This is the first time we see Dad and Marcus together.'),
(35,'fort','','Cut to the same two faces leaning in, one generation down. Let their laughter finish.'),
(22,'echo','Next week’s<br><i>drawing?</i>','Repeat the opening close-up of the joined hands. Hold the question for half a second.'),
(40,'family','Me and Noah.<br><i>And our dads.</i>','Start with the boys framed as before. Reveal the two dads on the second phrase. Hold the full drawing for 1.2 seconds.'),
(20,'end','Sprout.','Keep the four figures together under the name. End on paper with no extra call to action.')]
assert len(poses)==len(s['lines'])==len(groups)*3
def tc(t):return f'{t//600:02}:{t//10%60:02}.{t%10}'
t=0
scenes=[]
for i,(title,edit,sound) in enumerate(groups):
    scene=dict(id=f'S{i+1:02}',title=title,start=tc(t),edit=edit,sound=sound,frames=[])
    for j in range(3):
        n=i*3+j
        dur,visual,caption,direction=poses[n]
        scene['frames'].append(dict(id=scene['id']+'ABC'[j],state=['Start','Action','Result'][j],start=tc(t),end=tc(t+dur),voice=s['lines'][n],visual=visual,caption=caption,direction=direction))
        t+=dur
    scene['end']=tc(t)
    scenes.append(scene)
total=f'{t/10:g}'
brief=dict(title=s['title'],brand='Sprout',script='Video Scripts/scripts-01-10.json #06',version=1,stage='Proposed static storyboard. Design, motion and timings pending review.',aspect='9:16',seconds=t/10,
 sources={'art':'assets/story-art.png, new crayon concept sheet for review only', 'prototype':'08 - Generated Screens/AI Assist/task-first-assist/site/playdate-new-time/ · sitter-v3.js parentGrid, classmatesCard and playdateWidget, app.js renderEight and chips. Review snapshots 2026-12-17. No Daily Brief shot.',
 'data':'Noah and Marcus from the script. Jake is the existing demo child. Directory is represented by the class picker. Prototype invite and confirmation copy adjusted for this family. Saturday and one-hour slots are example data. No view of Marcus’s calendar.',
 'type':'Video 5 - Launch/assets/fonts. Sprout is set as a title, no traced logo used.', 'sound':'Suggested cues only. No performance, music or effects rendered.'},
 memory=dict(reviewed=list(lessons),applied=['S01 + S06 match the opening and answer','S02 real search and selected parent','S03 + S04 the spoken action and native control coincide, with at least 0.8s to read each settled UI state','S04 hold the form still through the reply, one change per clause, no notification over the confirmation','S05 yellow shirt and two matching pairs across cuts'],deferred='Check rhythm against voice before timing approval. No alternate cuts, Daily Brief, comedy messages or reference-specific transitions required.'),
 scenes=scenes)
# Keep the motion review and cue evidence intact when rebuilding the static board.
brief_path=D/'motion/brief.json'
prior=json.loads(brief_path.read_text()) if brief_path.exists() else {}
if prior.get('schema')=='motion-design/v1':
    if [s['frames'] for s in prior['scenes']] != [s['frames'] for s in scenes]:
        raise ValueError('Storyboard changed. Reconcile motion/brief.json with the revised frames before rebuilding.')
else:
    brief_path.write_text(json.dumps(brief,ensure_ascii=False,indent=2)+'\n')
print(total,'seconds',len(lessons),'Sprout lessons')
def art(pos,alt):
    return f'<span class="art {pos}" role="img" aria-label="{alt}"></span>'
boys=art('two','Two boys in green stripes and yellow holding hands under a crayon sun')
family=art('four','Both boys now hold hands with their dads')
images={'boys':boys,'noah':boys,'detail':boys,'echo':boys,'family':family,'end':family,
'gate':art('school','Marcus fixes Noah’s backpack at the school gate'),'door':art('welcome','Noah and Marcus arrive at the green front door'),'coffee':art('dads','Two dads talking over coffee'),'fort':art('tent','Two boys whispering under a blanket fort')}
alts={'assist':'The Playdate tile in Sprout Assist','class':'Class list with parent and child search','found':'Selected Marcus, Noah’s dad','invite':'Jake and Noah, Saturday 10 AM. Waiting on Marcus.','proposal':'Ten crossed out. Eleven is proposed. Accept is available.','accept':'Accept is selected in green.','confirmed':'Eleven confirmed and added to your calendar.'}
def frame(f):
    k=f['visual']
    cap='<span class="type">'+f['caption']+'</span>' if f['caption'] else ''
    if k=='brand':
        content='<span class="promise">One app for<br>school families.</span>'
    elif k in images:
        content='<span class="crop">'+images[k]+'</span>'
    else:
        content=f'<img class="ui" alt="{alts[k]}" src="{url(D/"assets"/(k+".png"))}">'
    return '<span class="still '+k+'">'+cap+content+'</span>'
def shot(f):
    return f'''<figure id="{f['id']}"><button class="open" type="button" aria-label="Enlarge {f['id']}" data-id="{f['id']}">{frame(f)}</button>
    <figcaption><div class="small"><b>{f['id']} &nbsp; {f['state']}</b><time>{f['start']}</time></div>
    <blockquote>“{html.escape(f['voice'])}”</blockquote><p class="direction">{f['direction']}</p></figcaption></figure>'''
def section(row):
    return f'''<section id="{row['id']}"><aside><div class="small">{row['id']} &nbsp; / &nbsp; {row['start']} – {row['end']}</div>
    <h2>{row['title']}</h2><p>{row['edit']}</p><p class="sound"><strong>Sound</strong> &nbsp;{row['sound']}</p></aside>
    <div class="strip">{''.join(shot(f) for f in row['frames'])}</div></section>'''
css='''
*{box-sizing:border-box}html{background:#f4f1ea;color:#1e3e2b;font-family:Inter,sans-serif;--line:#dbd5c8;--green:#186338;--paper:#f4f1ea;--sage:#e2e9e3}body,h1,h2,figure,blockquote,p{margin:0}
main{max-width:1510px;width:91%;margin:auto}header,nav,.small,.actions,.bar{display:flex;justify-content:space-between;align-items:center;gap:10px}
header{height:74px;border-bottom:1px solid var(--line)}header strong{font:600 27px Story,serif;letter-spacing:-1.3px}
.small,nav,button,summary{font:600 11px/1.45 Inter,sans-serif;letter-spacing:.075em;text-transform:uppercase;color:var(--green);font-variant-numeric:tabular-nums}
header .small{gap:22px}.hero{display:grid;grid-template-columns:55% 45%;align-items:center;padding:1.6% 4% 1.6% 2%;min-height:350px}
h1,h2,blockquote{font-family:Story,serif;font-weight:500;text-wrap:balance}h1{font-size:clamp(64px,7.5vw,118px);line-height:1.12;letter-spacing:-.055em;margin:15px 0 23px}
i{font-weight:500;color:var(--green)}p{font:400 15px/1.6 Inter,sans-serif;text-wrap:pretty}
.hero p{max-width:420px;font-size:clamp(16px,1.35vw,21px);line-height:1.5}.hero .art{width:min(84%,425px);justify-self:center}
.art{display:block;aspect-ratio:1;width:100%;background-image:url(ARTSOURCE);background-size:200% 300%;filter:brightness(1.115);mix-blend-mode:darken}
.two{background-position:0 0}.four{background-position:100% 0}.school{background-position:0 50%}.welcome{background-position:100% 50%}.dads{background-position:0 100%}.tent{background-position:100% 100%}
nav{border-block:1px solid var(--line);padding:14px 0;flex-wrap:wrap;letter-spacing:.035em}
a,button,summary{cursor:pointer;color:var(--green)}a{text-underline-offset:4px}nav a{text-decoration:none}nav a:hover,button:hover{text-decoration:underline;text-underline-offset:4px}nav div{display:flex;gap:20px;flex-wrap:wrap}
button{background:none;padding:0;border:0}button:focus-visible,a:focus-visible,summary:focus-visible{outline:3px solid var(--green);outline-offset:3px}
section{display:grid;grid-template-columns:24% 1fr;gap:4%;padding:48px 0 54px;border-bottom:1px solid var(--line)}
.strip{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:clamp(12px,1.55vw,24px)}
aside{padding-top:3px}aside .small{display:block}h2{font-size:clamp(30px,3vw,46px);line-height:1.08;letter-spacing:-.045em;margin:17px 0 22px}
.sound{margin-top:18px;color:var(--green);font-size:14px}.sound strong{font-weight:600}
.open{display:block;width:100%;cursor:zoom-in;text-transform:none;letter-spacing:normal;text-align:initial}
.open:hover{text-decoration:none;outline:1px solid var(--green);outline-offset:3px}
.still{container-type:inline-size;display:block;width:100%;aspect-ratio:9/16;position:relative;overflow:hidden;isolation:isolate;background:var(--paper);outline:1px solid var(--line);outline-offset:-1px}
.crop,.ui,.type,.promise{position:absolute;display:block;left:50%;transform:translate(-50%,-50%);text-align:center}
.crop{width:100%;top:50%;overflow:hidden;mix-blend-mode:darken}.crop .art{margin:auto}.type,.promise{width:96%;font:500 11cqw/1.06 Story,serif;letter-spacing:-.035em;word-spacing:.035em;top:21%;color:#1e3e2b}
.detail .crop,.echo .crop,.noah .crop{height:65%;top:55%}.detail .art,.echo .art,.noah .art{position:absolute;width:295%;left:-91%;top:-105%}
.detail .type,.echo .type{top:14%;font-size:11cqw}.noah .art{width:236%;left:-93%;top:-43%}.noah .crop{height:88%;top:50%}
.boys .crop,.family .crop{top:56%}.boys .type,.family .type{top:20%;font-size:12cqw}
.brand{background:var(--green)}.brand .type{top:43%;font-size:20cqw;color:var(--paper)}.promise{top:60%;font:450 6cqw/1.3 Inter,sans-serif;letter-spacing:-.02em;color:var(--paper)}
.ui{width:98%;top:52%}.class .ui{width:92%;top:55%}.class .type{top:18%}.found .ui{width:77%}.found .type{top:31%}
.assist .ui{width:53%;top:54%}.assist .type{top:24%}.gate .type,.door .type,.coffee .type{font-size:9.8cqw;top:17%}
.gate .crop,.door .crop,.coffee .crop{top:54%}.fort .crop{width:119%;top:50%}
.invite .ui,.proposal .ui,.accept .ui,.confirmed .ui{top:25%;transform:translateX(-50%)}.invite .type,.proposal .type{top:14%;font-size:10cqw}
.end .type{font-size:19cqw;top:34%}.end .crop{width:60%;top:61%}
figcaption .small{margin:15px 0 10px;font-size:10px;letter-spacing:.045em}time{font-weight:500}blockquote{font-size:clamp(19px,1.55vw,24px);line-height:1.34;letter-spacing:-.02em}.direction{font-size:14px;margin-top:12px}
details{padding:28px 0;border-bottom:1px solid var(--line)}details p{max-width:820px;margin-top:12px}footer{padding:28px 0 64px}
dialog{width:min(90vw,960px);background:var(--paper);border:none;padding:24px;max-height:94dvh;color:inherit}dialog::backdrop{background:rgba(30,62,43,.78)}
#view{display:grid;grid-template-columns:min(40vw,39vh) 1fr;gap:5%;align-items:center}#view .still{width:100%}#view blockquote{font-size:clamp(23px,2.4vw,34px);margin:16px 0}
#view .direction{font-size:16px}.bar{margin-bottom:17px}.actions{margin-top:18px;border-top:1px solid var(--line);padding-top:12px}.actions button,.bar button{min-height:32px}
button:disabled{opacity:.38;cursor:default}label{display:block;margin:24px 0 8px}textarea{background:transparent;border:1px solid var(--line);font:400 15px/1.45 Inter;width:100%;padding:10px;color:inherit;resize:vertical}#saved{display:block;font-size:12px;margin:5px 0}
@media(max-width:1050px){section{display:block}aside{margin-bottom:26px}aside p{max-width:720px}h2{margin:10px 0 14px}.sound{margin-top:9px}nav div{gap:12px}.hero{min-height:300px}.hero .art{width:100%}}
@media(max-width:720px){header{height:60px}header .small{gap:10px;font-size:10px}.hero{grid-template-columns:1fr;text-align:center;padding:40px 0 15px}.hero .small{justify-content:center}.hero p{max-width:320px;margin:auto}.hero .art{width:74%;margin-top:6px}h1{font-size:14vw;margin:12px 0 16px}nav{justify-content:center;gap:12px}nav div{gap:15px;justify-content:center}nav,nav button{font-size:10px}.strip{grid-template-columns:1fr;gap:36px}figure{width:min(100%,360px);margin:auto}section{padding:32px 0}h2{font-size:36px}.direction{margin-top:8px}blockquote{font-size:23px}
dialog{width:96vw;padding:14px}#view{display:block}#view .still{width:min(100%,42dvh);margin:0 auto 12px}#view blockquote{font-size:20px;margin:6px 0}#view .direction{font-size:14px}label{margin:10px 0 5px}textarea{height:54px;font-size:16px}.bar,.actions{margin:4px 0}.actions{padding-top:5px}.small{font-size:10px}footer.small{display:block}footer a{display:block;margin-top:15px}}
'''
out=f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Me and Noah · Sprout storyboard</title><style>{fonts}{css.replace('ARTSOURCE',url(D/'assets/story-art.png'))}</style></head>
<body><main id="top"><header><strong>Sprout</strong><div class="small"><span>Video 26</span><span>Storyboard 01</span><span>For review</span></div></header>
<div class="hero"><div><div class="small">A father’s story &nbsp; / &nbsp; {total} seconds &nbsp; / &nbsp; 9:16</div>
<h1>Me and <i>Noah</i></h1><p>Dad can pick Noah out of any drawing his son brings home. Could he pick Noah’s dad out of the crowd at school?</p></div>{boys}</div>
<nav aria-label="Storyboard scenes"><div>{''.join('<a href="#'+r['id']+'">'+r['id']+' '+label+'</a>' for r,label in zip(scenes,['Drawing','Search','Invite','Accept','Saturday','Reveal']))}</div>
<button type="button" id="export">Save notes (0)</button></nav>
<p style="margin-top:20px;font-size:14px">Select a frame to review it and add notes. The quoted lines are Dad’s narration. All timings and sound cues are proposed.</p>
{''.join(map(section,scenes))}
<details id="sources"><summary>Design decisions and sources</summary>
<p><strong>Sprout Creative Memory</strong> · The opening asks whose family we are missing. The last page answers it. The yellow shirt links the drawings, school gate and front door. Hold each product change for at least 0.8 seconds after it settles. Let the voice lead the cut.</p>
<p><strong>Script 06</strong> · All 18 lines come from “Me and Noah.” The crayon drawings are new proposals. The two Sprout titles use Playfair Display. No audio has been recorded for this board.</p>
<p><strong>Product stills</strong> · The Sprout Assist prototype supplies the class picker, Playdate tile, time change, Accept and confirmation. The class picker stands in for the directory. Jake is the demo child. The invitation and confirmation use example copy for Noah and Marcus. Only Dad’s calendar confirmation is shown.</p>
<p><strong>Review notes</strong> · Notes stay in this browser when local storage is available. Save notes downloads a text file with the corresponding frame IDs. Nothing is sent automatically.</p></details>
<footer class="small"><span>Sprout &nbsp; / &nbsp; Me and Noah &nbsp; / &nbsp; Static storyboard</span><a href="#top">Back to the drawing</a></footer></main>
<dialog id="review" aria-label="Frame review"><div class="bar"><span class="small" id="where"></span><button id="close">Close</button></div>
<div id="view"><div id="visual"></div><div><div id="text"></div><label for="note" class="small">Frame notes</label><textarea rows="3" id="note" placeholder="What should stay or change?"></textarea>
<span id="saved" role="status"></span><div class="actions"><button type="button" id="prev">Previous</button><button type="button" id="next">Next</button></div></div></div></dialog>'''
out+='''
<script>
const el=id=>document.getElementById(id), board=el('review'), shots=[...document.querySelectorAll('.open')], key='sprout.video26.me-and-noah.storyboard.1';
let notes={},pos=0,local=true;
try{notes=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch(e){local=false}
const count=()=>{let n=shots.filter(b=>notes[b.dataset.id]?.trim()).length;el('export').textContent='Save notes ('+n+')';el('export').disabled=!n};
function show(i){
 if(i<0||i>=shots.length)return;
 pos=i;const btn=shots[i],id=btn.dataset.id;
 el('where').textContent=(i+1)+' / '+shots.length+'   ·   '+btn.closest('section').querySelector('h2').textContent;
 el('visual').replaceChildren(btn.firstElementChild.cloneNode(true));
 el('text').replaceChildren(btn.nextElementSibling.cloneNode(true));
 el('prev').disabled=i===0;el('next').disabled=i===shots.length-1;
 el('note').value=notes[id]||'';el('saved').textContent=local?'Notes stay in this browser.':'Save notes before closing this page.';
 if(!board.open)board.showModal();board.scrollTop=0;
}
el('note').oninput=()=>{const id=shots[pos].dataset.id;notes[id]=el('note').value;
 try{localStorage.setItem(key,JSON.stringify(notes));local=true}catch(e){local=false}
 el('saved').textContent=local?'Saved in this browser.':'Save notes before closing this page.';count()};
shots.forEach((b,i)=>b.onclick=()=>show(i));
el('prev').onclick=()=>show(pos-1);el('next').onclick=()=>show(pos+1);el('close').onclick=()=>board.close();
board.onkeydown=e=>{if(e.target===el('note'))return;if(e.key==='ArrowLeft')show(pos-1);if(e.key==='ArrowRight')show(pos+1)};
el('export').onclick=()=>{
 const full=shots.filter(b=>notes[b.dataset.id]?.trim()).map(b=>b.dataset.id+'   '+b.nextElementSibling.querySelector('time').textContent+'   '+b.nextElementSibling.querySelector('blockquote').textContent+'\\n'+notes[b.dataset.id].trim());
 const a=document.createElement('a');a.download='Me and Noah - storyboard 01 notes.txt';a.href=URL.createObjectURL(new Blob(['Sprout | Me and Noah | Storyboard 01\\n\\n'+full.join('\\n\\n')],{type:'text/plain'}));a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1000)
};count();
</script></body></html>'''
(D/'storyboard/index.html').write_text(out)
