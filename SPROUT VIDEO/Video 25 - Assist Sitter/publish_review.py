"""Build the Assist Sitter static review from original cuts. Run before deploying review/."""
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
import os, re, json, subprocess as sp, shutil
from fractions import Fraction
from html import escape

root=Path(__file__).resolve().parent
site=root/'review'
assets=site/'assets'
for folder in ('assets','out','storyboard','captions'):
    (site/folder).mkdir(parents=True,exist_ok=True)
fonts=root.parent/'Video 5 - Launch/assets/fonts'
icons=root.parent/'Video 22 - Sprout Introduction/A Spot for Us - The Blanket Cut/assets/events/static'
for out,src in [('inter','inter-latin-wght-normal'),('playfair','playfair-display-latin-wght-normal'),('italic','playfair-display-latin-wght-italic')]:
    shutil.copyfile(fonts/(src+'.woff2'), assets/(out+'.woff2'))
for f in ('src_regular_Phosphor.woff2','src_fill_Phosphor-Fill.woff2','Phosphor-LICENSE.txt'):
    shutil.copyfile(icons/f,assets/f)
shutil.copyfile(root/'assets/clover.png',assets/'clover.png')
def frame(src,out,filters,t=0):
    sp.run(['ffmpeg','-loglevel','error','-nostdin','-y','-ss',str(t),'-i',str(src),'-vf',filters,'-frames:v','1','-q:v','2',str(assets/(out+('.png' if out=='mark' else '.jpg')))],check=True)
frame(assets/'clover.png','mark','scale=128:-1')
for key,x,y in [('phone',0,0),('dinner',627,627),('shrug',627,0),('grill',0,627)]:
    frame(root/'assets/family.png',key,f'crop=627:627:{x}:{y}')
for src,name in [('index','index'),('Sprout-Sitter-Motion-Storyboard','motion')]:
    text=(root/f'storyboard/{src}.html').read_text().replace('../../Video%205%20-%20Launch/assets/fonts/inter-latin-wght-normal.woff2','../assets/inter.woff2')
    text=text.replace('<title>','<link rel="icon" href="../assets/mark.png"><title>',1)
    assert not any(x in text for x in ('/Users/', 'localhost', 'file://'))
    (site/f'storyboard/{name}.html').write_text(text)

prefix='Sprout-Assist-Sitter-'
v4='-Ryan-LiveUI-v4'
def film(stem):
    return root/'out'/(prefix+stem+'.mp4')
def series(suffix):
    return [film('30s'+suffix),film('45s'+suffix),film('45s'+suffix+'-Hook-3'),film('45s'+suffix+'-Hook-5'),film('Hook-Comparison'+suffix)]
finals=series(v4)
finals[1]=film('45s'+v4+'-class-chat-paced')
labels=['30s','45s','Hook 3','Hook 5','Compare hooks']
stages=[]
def stage(tag,title,body,files,sec,still=0):
    stages.append((tag,title,body,files,sec,still))
stage('Storyboard','Start with the booking','Could someone follow the request with the sound off? The first pilot tested the date, time, kids and note together before we built the whole story.',[('Booking pilot',root/'storyboard/pilot.mp4')],1.2)
rounds=[
('','First cut','A dad with a question','Tony’s opening asks dads to name their babysitters. We tried two more ways in, a spoiled surprise and a successful booking. The portrait established the dad, but stayed on screen after the joke had landed.',2.58),
('-Ryan','Voice','Give the words the first beat','We brought back Ryan, the male voice from the earlier Sprout films. Letting the question appear with his voice made the still image useful as a reaction shot.',2.77),
('-Ryan-Tempo','Rhythm','Let the wait feel awkward','A quicker sequence of texts built pressure. A pause after “Me neither” gave the joke room. The next problem showed up in the booking sequence, where the fields changed faster than people could read.',3.15),
('-Ryan-Stack','Opening','Keep the question in view','The Holo reference builds a phrase around a steady reading position. We kept earlier words visible as the next ones arrived. That helped the question read as one thought, though the stack felt static on its own.',3.84),
('-Ryan-Booking','Pacing','Slow down where the product matters','We let the opening move into the conversation, then held a single booking form in place. The date, time, kids and note accumulate so viewers can see what it takes to make a request.',15.99),
('-Ryan-LiveUI','Live UI','Give the eye one place to look','A caption at the bottom competed with the phone. We put the spoken idea beside the action and animated Sprout prototype components so text and controls stayed sharp during close-ups.',10.95),
('-Ryan-LiveUI-v2','V2','Let the conversation breathe','Emma’s messages float on the light background with a soft shadow. We restored the earlier conversation with Dana and gave “Bedtime at 8” enough space to stay readable.',11.7),
('-Ryan-LiveUI-v3','V3','Break the repeated upward swipe','We carried floating bubbles through the conversations. A change of speaker can shift sideways, and a selected item can grow into the next view. Each move now has a reason.',16.2)]
for suffix,tag,title,body,t in rounds:
    stage(tag,title,body,list(zip(labels,series(suffix))),t,1)
stage('V3 / V4','Test the busiest twelve seconds','We isolated seconds 12 to 24 and kept the audio fixed. Follow the focus from the request to the sitter replies. The pilot made the handoff clearer, but following every detail was tiring.',[(name,film(key+'-12-24s-60fps')) for name,key in [('V3 reference','V3-Reference'),('V4 pilot','V4-Pilot'),('Side by side','V3-vs-V4')]],4.23,1)
def full(tail):
    return film('45s'+v4+tail)
stage('V4','Keep the handoff, ease the pace','We extended the pilot across the full cut with fewer competing movements. The camera settles while a response comes in, then follows the next action. The voice and sound cues stay in place.',[('First full V4',full(''))],16.2)
stage('V4 / Push','Make confirmation feel familiar','We replaced the generic alert with Sprout’s notification layout. The heavy green surface pulled attention away from the confirmation, so we tried a translucent version with background blur.',[('Sprout push',full('-push')),('Frosted push',full('-glass'))],31.54,1)
stage('V4 / Class chat','Show how a parent shares a sitter','The question in a plain chat bubble left out the answer. We showed the class conversation, the “Share a sitter” action and the contact reaching the list. The first pass moved too fast to see who shared what.',[('First class chat',full('-class-chat')),('Scene only',root/'out/Sitter-class-chat-preview.mp4')],27.45)
stage('V4 / Final','Give the referral time to land','We held the class conversation for 1.84 seconds instead of 1.18. The selection now gets 1.28 seconds and the recipient gets 1.37. We carried this slower rhythm into the short cut and both alternate openings.',[('Slower scene',root/'out/Sitter-class-chat-paced-preview.mp4'),('Final 45s',finals[1]),('Final 30s',finals[0])],27.45,1)
paths=set(finals)|{p for *_,files,t,idx in stages for _,p in files}
assert paths==set((root/'out').glob('*.mp4'))|{root/'storyboard/pilot.mp4'}, [p.name for p in paths if not p.exists()]
def prepare(p):
    target=site/p.relative_to(root)
    if target.exists() and not os.path.samefile(target,p):
        raise RuntimeError('Check changed video before linking '+str(target))
    if not target.exists(): os.link(p,target)
    stream=json.loads(sp.check_output(['ffprobe','-v','error','-show_entries','stream=codec_type,width,height,r_frame_rate:format=duration','-of','json',str(p)]))
    video=next(x for x in stream['streams'] if x['codec_type']=='video')
    item=dict(src=str(p.relative_to(root)),ratio=video['width']/video['height'],duration=float(stream['format']['duration']),fps=float(Fraction(video['r_frame_rate'])),audio=any(x['codec_type']=='audio' for x in stream['streams']))
    if p.with_suffix('.srt').exists():
        item['cc']='captions/'+p.stem+'.vtt'
        vtt=re.sub(r'(\d{2}:\d{2}:\d{2}),(\d{3})',r'\1.\2',p.with_suffix('.srt').read_text().strip())
        (site/item['cc']).write_text('WEBVTT\n\n'+vtt+'\n')
    return p,item
with ThreadPoolExecutor(4) as pool:
    data=dict(pool.map(prepare,sorted(paths)))
print('Inventory',len(paths),'subtitled',sum('cc' in item for item in data.values()),'silent',[p.name for p,d in data.items() if not d['audio']])
print('Top five',[(round(data[p]['duration'],2),data[p]['fps'],data[p]['ratio']) for p in finals])
glyphs=(icons/'src_fill_style.css').read_text()
def icon(name):
    code=re.search(r'\.ph-'+name+r':before\s*\{\s*content:\s*"\\([0-9a-f]+)',glyphs)[1]
    return '<i class="'+('solid' if name=='play' else 'outline')+'" aria-hidden="true">&#x'+code+';</i>' 
play=icon('play')
keys={}
catalog={}
def watch(p,key,name,inside,cls='clip'):
    key=keys.setdefault(p,key)
    catalog.setdefault(key,dict(**data[p],name=name))
    return f'<a class="{cls}" href="#watch/{key}" aria-label="Play {escape(name,quote=True)}">{inside}</a>'
def duration(p):
    m,s=divmod(round(data[p]['duration']),60)
    return f'{m}:{s:02d}'
features=''
for p,key,label,sec in [(finals[0],'30','30s',5.30),(finals[1],'45','45s',26.10)]:
    frame(p,'final'+key,'scale=576:-2',sec)
    big=watch(p,key,'Final · '+label+' cut',icon('arrows-out')+' Enlarge','expand')
    features+=f'''<div class="feature"><video controls playsinline preload="metadata" aria-label="Final {label} film" poster="assets/final{key}.jpg" src="{data[p]['src']}"><track kind="captions" label="English" srclang="en" src="{data[p]['cc']}"></video>
    <div class="legend"><h3>{label} <span>· Final</span></h3>{big}</div></div>'''
alternates=''
for p,key,label,photo,line in [
    (finals[2],'hook-3','Hook 3','shrug','“I wanted to surprise my wife with date night.”'),
    (finals[3],'hook-5','Hook 5','grill','“I booked a sitter without asking my wife a single question.”'),
    (finals[4],'compare','Compare all three','phone','Watch the original, Hook 3 and Hook 5 back to back.')]:
    content=f'<span class="thumb"><img src="assets/{photo}.jpg" alt=""><span class="circle">{play}</span></span><span><b>{label}</b><small> · {duration(p)}</small><span class="line">{line}</span></span>'
    alternates+=watch(p,key,'V4 · '+label,content,'hook')
# Register the original review URLs before regrouping the cuts by duration.
posters={}
for i,(tag,title,body,files,sec,idx) in enumerate(stages):
    for j,(label,p) in enumerate(files):
        key=keys.setdefault(p,f'round-{i+1}-{j+1}')
        catalog.setdefault(key,dict(**data[p],name=f'{tag} · {label}'))
        if p in posters:
            continue
        t=sec
        if label=='30s' and i>=5:
            t={5:9.5,6:10.7,7:13.7,8:18.9}[i]
        if label in ('Hook 3','Hook 5','Compare hooks'):
            t={'Hook 3':4.6,'Hook 5':4.5,'Compare hooks':2.9}[label]
        if i==3 and label=='30s':
            t=3.85
        if i>=4 and label in ('Hook 3','Compare hooks'):
            t=5.45 if label=='Hook 3' else 4.05
        if 'scene' in label.lower():
            t=2.0
        posters[p]=(f'stage{i}' if j==idx else key,t)
for p,t in zip(finals,[5.3,26.1,5.45,4.5,4.05]):
    posters[p]=(keys[p],t)
assert set(posters)==paths
def poster(p):
    name,t=posters[p]
    width=864 if data[p]['ratio']>1 else 432
    frame(p,name,'scale='+str(width)+':-2',min(t,data[p]['duration']*.85))
with ThreadPoolExecutor(4) as pool:
    list(pool.map(poster,sorted(paths)))
history=''
displayed=set()
def card(p,label,note='',anchor=''):
    displayed.add(p)
    d=data[p]
    key=keys[p]
    name=catalog[key]['name']
    big=watch(p,key,name,icon('arrows-out')+' Enlarge','expand')
    cc=f'<track kind="captions" label="English" srclang="en" src="{d["cc"]}">' if 'cc' in d else ''
    classes='feature step'+(' approved' if p in finals else '')+(' pair' if d['ratio']>1 else '')
    target=f' id="{anchor}"' if anchor else ''
    return f'''<article class="{classes}"{target}>
    <video controls playsinline preload="none" aria-label="{escape(name,quote=True)}" poster="assets/{posters[p][0]}.jpg" src="{d['src']}">{cc}</video>
    <div class="legend"><h4>{label}</h4><small>{duration(p)}</small></div>
    {f'<p>{note}</p>' if note else ''}{big}</article>'''
def row(anchor,heading,sub,cards):
    return f'''<section class="versions" id="{anchor}" aria-labelledby="{anchor}-title">
    <div class="rowhead"><h3 id="{anchor}-title">{heading}</h3>
    <div class="directions" hidden><button aria-label="Previous {heading}" aria-controls="{anchor}-track">{icon('arrow-left')}</button><button aria-label="Next {heading}" aria-controls="{anchor}-track">{icon('arrow-right')}</button></div></div>
    <p class="context">{sub}</p>
    <div class="track" id="{anchor}-track" role="group" aria-labelledby="{anchor}-title">{''.join(cards)}</div></section>'''

short_notes=[
    'The portrait introduces Dad, but the joke ends before the photo leaves.',
    'Ryan’s voice sets the pace. The portrait becomes a reaction shot.',
    'A pause gives “Me neither” time to land.',
    'The question stays on screen as the words build.',
    'The date, kids and note stay together on one form.',
    'The spoken idea sits beside the action in the Sprout interface.',
    'Floating replies and a full note keep the conversation readable.',
    'The camera follows the action instead of repeating an upward swipe.',
    'The handoffs slow down so the request and confirmation are easy to follow.']
for j in [0,1]:
    cards=[]
    for i,(tag,title,body,files,sec,idx) in enumerate(stages[1:9],1):
        cards.append(card(files[j][1],tag,body if j else short_notes[i-1],f'round-{i+1}' if j else ''))
    if j==1:
        cards.extend([card(full(''),'V4',stages[10][2],'round-11'),
            card(full('-push'),'Sprout push','The new notification matches Sprout’s layout. The dark fill still draws the eye away from the message.','round-12'),
            card(full('-glass'),'Frosted push','A translucent surface lets the confirmation sit over the lock screen.'),
            card(full('-class-chat'),'Class chat',stages[12][2],'round-13')])
    cards.append(card(finals[j],'V4 · Final',stages[13][2] if j else short_notes[-1],'round-14' if j else ''))
    history+=row('cuts-'+labels[j],['30s iterations','45s iterations'][j],['Follow the opening question into the booking form.','Compare the full story, including the class referral and the notification.'][j],cards)
history+=row('round-10','V3 and V4 comparison',stages[9][2],[card(p,label) for label,p in stages[9][3]])
history+=row('class-chat','Class chat timing','Compare the first pass with the longer hold on the referral.',[
    card(stages[12][3][1][1],'First pass','The class conversation holds for 1.18 seconds.'),
    card(stages[13][3][0][1],'Slower pass','The conversation now holds for 1.84 seconds.'),
    card(full('-class-chat'),'First full cut','Watch the original referral in context.'),
    card(finals[1],'V4 · Final','Watch the slower referral in context.')])
for j,headline,sub in [(2,'Hook 3','“I wanted to surprise my wife with date night.”'),
                       (3,'Hook 5','“I booked a sitter without asking my wife a single question.”'),
                       (4,'Opening comparisons','Each reel plays the original, Hook 3 and Hook 5 back to back.')]:
    cards=[card(s[3][j][1],s[0]) for s in stages[1:9]]
    cards.append(card(finals[j],'V4 · Final'))
    history+=row(['hook-3','hook-5','openings'][j-2],headline,sub,cards)
history+=row('round-1','Original booking pilot',stages[0][2],[card(stages[0][3][0][1],'Storyboard')])
assert displayed==paths and len(catalog)==len(paths)
page="""<!DOCTYPE html>
<html lang="en"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex,nofollow,noarchive"><meta name="referrer" content="no-referrer">
<title>Sitter, handled. | Sprout Assist film review</title>
<meta name="description" content="Watch the final Sprout Assist sitter films, compare the opening lines and follow the edits from storyboard to V4.">
<meta property="og:title" content="Sitter, handled. | Sprout Assist"><meta property="og:description" content="The 30s and 45s films, alternate openings and the edits behind them.">
<meta property="og:image" content="https://sprout-sitter-review.vercel.app/assets/dinner.jpg">
<link rel="icon" href="assets/mark.png"><link rel="preload" href="assets/inter.woff2" as="font" type="font/woff2" crossorigin>
<style>
@font-face{font-family:Inter;src:url(assets/inter.woff2);font-weight:100 900;font-display:swap}
@font-face{font-family:Playfair;src:url(assets/playfair.woff2);font-weight:400 900;font-display:swap}
@font-face{font-family:Playfair;src:url(assets/italic.woff2);font-style:italic;font-weight:400 900;font-display:swap}
@font-face{font-family:Regular;src:url(assets/src_regular_Phosphor.woff2);font-display:block}.outline{font-family:Regular}@font-face{font-family:Ph;src:url(assets/src_fill_Phosphor-Fill.woff2);font-display:block}
:root{--green:#186338;--paper:#f4f1ea;--ink:#1f2a22;--muted:#5f6b62;--line:#e2dccf;--white:#fffdf8;--head:Playfair,Georgia,serif}
*{box-sizing:border-box}html{scroll-padding-top:24px}body{margin:0;color:var(--ink);background:var(--paper);font:16px/1.55 Inter,Arial,sans-serif;letter-spacing:-.015em}
h1,h2,h3,p{margin:0}h1,h2{font-family:var(--head);line-height:1.1;font-weight:600;letter-spacing:-.045em}
a,button{color:inherit;text-decoration:none;cursor:pointer;font:inherit;letter-spacing:inherit}button{border:0;background:none;padding:0}
a:focus-visible,button:focus-visible{outline:3px solid var(--green);outline-offset:4px}
i{font:normal 1.2em/1 Ph}img{display:block;width:100%}p,.line,small{color:var(--muted)}
.wrap{width:min(1120px,90%);margin:auto}
header,nav,.brand,.copy,.sectionhead,.intro,.meta,.hook,.boards a,footer,.bar,.bar a,.bar button{display:flex;align-items:center}
header,.sectionhead,.intro,footer,.bar{justify-content:space-between}
header{min-height:84px;border-bottom:1px solid var(--line)}
.brand{font:700 28px var(--head);color:var(--green);letter-spacing:-.045em;gap:7px}.brand img{width:38px}
nav,.copy,.boards a,footer{font-size:14px;font-weight:550}nav{gap:34px;color:var(--muted)}nav a{padding:10px 0}
nav a:hover,footer a:hover,.boards a:hover,.hook:hover b{color:var(--green);text-decoration:underline;text-underline-offset:5px}
.copy{gap:8px;color:var(--green);border-radius:100px;border:1px solid var(--line);background:var(--white);padding:9px 16px;font-weight:600}
.copy:hover{background:var(--green);color:var(--white);border-color:var(--green)}
.intro{padding:44px 0 32px;align-items:flex-end}.eyebrow,.meta{color:var(--green);font-size:12px;line-height:1.4;font-weight:700;letter-spacing:.12em;text-transform:uppercase}
h1{font-size:clamp(54px,6.3vw,88px);margin:6px 0 0}em{color:var(--green);font-weight:550}
.meta{gap:10px;color:var(--muted);letter-spacing:.04em;font-weight:550;margin-bottom:6px;text-transform:none;font-size:14px}
.screening{display:grid;grid-template-columns:1.66fr 1fr;gap:5%;align-items:start}
.features,.boards{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:22px}
.feature{background:var(--white);border:2px solid var(--green);border-radius:20px;padding:11px}
.feature video{width:100%;aspect-ratio:9/16;display:block;border-radius:12px;object-fit:contain;background:var(--paper)}
.legend,.expand{display:flex;align-items:center;justify-content:space-between}
.legend{padding:13px 4px 4px}.legend h3{font:650 22px var(--head);letter-spacing:-.03em}.legend span{color:var(--green)}
.expand{gap:5px;padding:6px 0;font-size:14px;font-weight:600;color:var(--green)}.expand:hover{text-decoration:underline}
.thumb{display:block;position:relative;overflow:hidden;border-radius:14px;background:var(--line)}
.thumb img{height:100%;object-fit:cover;object-position:50% 18%}
.circle{position:absolute;display:grid;place-items:center;border-radius:50%;background:var(--white);color:var(--green)}
.circle i{margin-left:2px}.hook:hover .circle{background:var(--green);color:var(--white)}
h3{font-size:24px;line-height:1.24;letter-spacing:-.035em;font-weight:650}

h2{font-size:clamp(36px,4.2vw,56px)}.sub{font-size:32px;margin:6px 0 9px}
.hook{padding:20px 0;border-bottom:1px solid var(--line)}.aside{font-size:14px;padding-top:20px}
.hook{gap:15px;font-size:16px;line-height:1.4}.hook small{font-size:13px}
.thumb{flex:none;width:88px;aspect-ratio:1;border-radius:14px}.thumb .circle{width:29px;height:29px;bottom:7px;left:7px;font-size:12px}
.line{display:block;font-size:14px;margin-top:5px}
section+section{border-top:1px solid var(--line);margin-top:62px;padding-top:54px}
.sectionhead{margin:8px 0 16px}.sectionhead a,footer a{color:var(--green);font-size:14px;font-weight:600}
.summary{max-width:67ch;margin:0 0 34px}
#boards{margin-top:24px}.boards{margin:25px 0 44px}.boards a{justify-content:space-between;border-block:1px solid var(--line);font-size:18px;padding:20px 0;color:var(--green)}
.notes{display:grid;grid-template-columns:1fr 1fr;gap:44px;font-size:15px}.notes h3{font-size:19px;margin-bottom:8px}
footer{border-top:1px solid var(--line);margin:52px 0 0;padding:24px 0 38px;color:var(--muted)}
dialog{background:none;border:0;color:white;width:100%;max-width:100%;height:100%;max-height:100%;padding:0}
dialog::backdrop{background:rgba(10,14,12,.94)}body:has(dialog[open]){overflow:hidden}
dialog[open]{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:10px}
.bar{width:min(92%,660px);gap:10px;font-size:14px;min-height:45px}
.bar button,.bar a{gap:7px;padding:10px 0;font-size:14px}.bar button:hover,.bar a:hover{text-decoration:underline}
.bar :focus-visible{outline-color:white}#close{font-size:21px;padding:9px}
dialog video{display:block;max-height:calc(100dvh - 140px);max-width:96vw;background:black;border-radius:12px;aspect-ratio:var(--aspect);width:calc((100dvh - 140px)*var(--aspect))}
#issue{color:white}#fallback{font:14px Inter;width:65%}
@media(max-width:1000px){
.screening{gap:3%;grid-template-columns:1.5fr 1fr}.features{gap:12px}.feature{padding:7px;border-radius:16px}
.legend h3{font-size:18px}.expand{font-size:12px}.legend{padding:8px 2px 0}.sub{font-size:26px}.aside{font-size:13px;padding-top:12px}
.thumb{width:68px}.hook{padding:12px 0;gap:10px}.line{font-size:13px}
.intro{padding:32px 0 24px}
.meta{font-size:13px}}
@media(max-width:780px){
.screening{display:block}.sub{margin:28px 0 8px}.thumb{width:76px}.line,.aside{font-size:14px}}
@media(max-width:700px){
.wrap{width:90%}header{flex-wrap:wrap;min-height:0;padding-top:13px}.brand{font-size:24px}.brand img{width:33px}
nav{order:3;flex-basis:100%;justify-content:space-between;gap:4px;margin:9px 0 3px;font-size:13px}
.copy{font-size:13px;padding:8px 12px}.intro{display:block;padding:24px 0 18px}.eyebrow{font-size:11px}
h1{font-size:clamp(36px,10.8vw,62px)}.meta{margin:12px 0 0;font-size:12px}
.boards,.notes{grid-template-columns:1fr;gap:23px}.features{gap:10px}
.feature{border-width:1.5px;padding:6px;border-radius:13px}.feature video{border-radius:8px}
.legend h3{font-size:16px}.legend{padding:5px 2px 0}.expand{font-size:12px;padding:8px 0;gap:3px}
.hook{gap:14px}.sub{font-size:27px}.thumb{width:72px}
section+section{margin-top:40px;padding-top:34px}.sectionhead{display:block}.sectionhead a{display:none}
.summary,.detail p{font-size:15px}.summary{margin-bottom:24px}
.boards{gap:0;margin:20px 0 28px}.boards a{font-size:16px}.boards a+a{border-top:none}footer{font-size:12px;margin-top:36px}
.bar{font-size:13px}.bar button,.bar a{font-size:13px}}
@media(max-width:380px){.legend{flex-direction:column}.legend h3{font-size:17px}}
.versions{--gap:18px;--cols:4;--width:calc((100% - (var(--cols) - 1)*var(--gap))/var(--cols));margin:0;padding:32px 0 24px}
.rowhead,.directions{display:flex;align-items:center;gap:10px}.rowhead{justify-content:space-between}
.rowhead h3{font:600 30px/1.15 var(--head);letter-spacing:-.035em}
.directions[hidden]{display:none}.directions button{display:grid;place-items:center;width:42px;height:42px;border:1px solid var(--line);background:var(--white);border-radius:50%;color:var(--green)}
.directions button:disabled{opacity:.4;cursor:default}.directions button:enabled:hover{background:var(--green);color:var(--white)}
.context{max-width:76ch;margin:8px 0 18px;font-size:15px}
.track{display:flex;align-items:stretch;gap:var(--gap);overflow-x:auto;scroll-snap-type:x mandatory;overscroll-behavior-x:contain;padding:0 0 12px;scrollbar-width:thin;scrollbar-color:var(--green) var(--line)}
.step{flex:0 0 var(--width);min-width:0;scroll-snap-align:start;border:1px solid var(--line);display:flex;flex-direction:column}
.step.approved{border-color:var(--green)}.step.approved h4{color:var(--green)}
.step.pair{flex-basis:calc(2*var(--width) + var(--gap))}.pair video{aspect-ratio:9/8}
.step .legend{gap:4px;padding:10px 2px 4px}.step h4{margin:0;font:650 19px/1.25 var(--head);letter-spacing:-.025em}
.step small{font-size:13px;font-variant-numeric:tabular-nums}.step p{font-size:14px;margin:5px 2px 10px}
.step .expand{align-self:flex-start;margin-top:auto;padding:8px 2px}
@media(max-width:1000px){.versions{--gap:14px;--cols:3}}
@media(max-width:710px){.versions{--gap:10px;--cols:2;padding:22px 0 12px}.rowhead h3{font-size:24px}.directions{gap:6px}
.step .legend{flex-wrap:wrap}.step h4{font-size:17px}.step p{font-size:13px;line-height:1.5}.context{font-size:14px}
.step .legend{flex-direction:row}.step .expand{font-size:13px}.step small{font-size:12px}}
</style></head>
<body id="top"><div class="wrap">
<header><a class="brand" href="#top"><img src="assets/mark.png" alt="">Sprout</a>
<nav aria-label="Review"><a href="#final">Final cuts</a><a href="#iterations">Iterations</a><a href="#boards">Storyboards</a></nav>
<button class="copy" type="button">@link <span aria-live="polite">Copy link</span></button></header>
<main><section id="final" aria-label="Final cuts">
<div class="intro"><div><div class="eyebrow">Sprout Assist &nbsp; / &nbsp; Film review</div><h1>Sitter, <em>handled.</em></h1></div>
<div class="meta">Final V4 &nbsp; · &nbsp; 60 fps &nbsp; · &nbsp; Dec 17, 2026</div></div>
<div class="screening"><div class="features">@features</div>
<div class="openings"><h2 class="sub">Alternate openings</h2><div class="hooks">@alternates</div>
<p class="aside">The 30s cut goes straight to booking. The 45s cut adds the class chat referral. Both alternate openings use the longer story.</p></div></div>
</section>
<section id="iterations"><div class="eyebrow">Iterations &nbsp; / &nbsp; First to last</div>
<div class="sectionhead"><h2>How the cut changed</h2><a href="#final">Back to final cuts @up</a></div>
<p class="summary">Play any cut here. Each row runs from earliest to latest. Swipe or use the arrows to compare versions, or jump to the <a style="text-decoration:underline" href="#round-10">V3 and V4 comparison</a>.</p>
@history</section>
<section id="boards"><div class="eyebrow">Production notes</div><div class="sectionhead"><h2>Behind the scenes</h2></div>
<div class="boards"><a href="storyboard/index.html" target="_blank" rel="noopener">Original storyboard @external</a><a href="storyboard/motion.html" target="_blank" rel="noopener">Motion storyboard @external</a></div>
<div class="notes"><div><h3>Listen for the change</h3><p>Ryan’s temporary narration carries Tony’s script. A pulse builds while Dad waits. Taps mark the handoffs, then one chime ends the chase. Listen for the glasses at dinner. We kept the V3 audio in V4 so the motion was easier to compare.</p></div>
<div><h3>What’s on screen</h3><p>The family portraits are generated stills. The booking, group chat and notifications use animated Sprout prototype components with sample data. The lock screen illustrates the flow. No one booked or paid a sitter for this demo.</p></div></div>
</section></main><footer>Sprout Assist &nbsp; / &nbsp; December 2026 <a href="#top">Back to top @up</a></footer></div>
<dialog aria-labelledby="title"><div class="bar"><b id="title"></b><button id="close" aria-label="Close player">@close</button></div>
<video controls playsinline preload="none"></video><p hidden id="issue">Playback failed. Try the MP4 below.</p>
<div class="bar"><button class="copyclip">@link <span aria-live="polite">Copy video link</span></button><a id="save" download>@save Download MP4</a></div></dialog>
<script type="application/json" id="catalog">@catalog</script>
<script>
for(const track of document.querySelectorAll('.track')){
 const group=track.parentElement.querySelector('.directions');
 const [back,next]=group.querySelectorAll('button');
 function update(){
   const end=track.scrollWidth-track.clientWidth;
   group.hidden=end<2;
   back.disabled=track.scrollLeft<2;
   next.disabled=track.scrollLeft>=end-2;
 }
 function shift(step){
   const offset=track.firstElementChild.getBoundingClientRect().width+parseFloat(getComputedStyle(track).gap);
   track.scrollBy({left:step*offset,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'instant':'smooth'});
 }
 back.onclick=()=>shift(-1);
 next.onclick=()=>shift(1);
 track.addEventListener('scroll',update,{passive:true});
 new ResizeObserver(update).observe(track);
 update();
}
const items=JSON.parse(document.querySelector('#catalog').textContent);
const modal=document.querySelector('dialog'),player=document.querySelector('dialog video'),issue=document.querySelector('#issue');
let origin=null,active=null;
const previews=document.querySelectorAll('.feature video');
function quiet(except){for(const v of previews)if(v!==except)v.pause()}
for(const v of previews){
 v.addEventListener('play',()=>quiet(v));
 // Start a cold player from the poster. Leave swipes and the control bar to the browser.
 if(v.preload==='none'){
   function start(event){
     if(v.readyState || !v.paused)return;
     event.preventDefault();
     v.play().catch(()=>{ /* Native controls remain available for retry. */ });
   }
   v.addEventListener('click',start);
   v.addEventListener('pointerup',event=>{
     if(event.pointerType==='touch' && event.isPrimary && event.clientY<v.getBoundingClientRect().bottom-80)start(event);
   });
 }
}
function stop(){
  const source=origin?.closest('.feature')?.querySelector('video');
  if(source && player.readyState && player.currentTime>0)source.currentTime=player.currentTime;
  player.pause();player.removeAttribute('src');player.replaceChildren();player.load();
  active=null;modal.close();if(origin)origin.focus({preventScroll:true});origin=null;
}
function sync(user=false){
 const id=location.hash.split('#watch/')[1];
 if(!Object.hasOwn(items,id)){if(modal.open)stop();return}
 if(active===id)return;
 const film=items[id];active=id;
 const source=origin?.closest('.feature')?.querySelector('video');
 const resume=user&&source&&!source.ended?source.currentTime:0;
 quiet();issue.hidden=true;
 document.querySelector('#title').textContent=film.name;
 document.querySelector('#save').href=film.src;
 player.style.setProperty('--aspect',film.ratio);
 player.replaceChildren();
 if(film.cc){
  const track=document.createElement('track');track.kind='captions';track.label='English';track.srclang='en';track.src=film.cc;
  player.append(track)
 }
 player.src=film.src;player.preload='metadata';if(resume)player.currentTime=resume;modal.showModal();
 if(user)player.play().catch(()=>{if(player.error)issue.hidden=false});
}
player.onerror=()=>{if(active&&player.error)issue.hidden=false};
document.querySelectorAll('a[href^="#watch/"]').forEach(a=>a.addEventListener('click',e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;
 e.preventDefault();origin=a;history.pushState({watch:true},'',a.hash);sync(true)
}));
function dismiss(){
 if(history.state?.watch)history.back();
 else {history.replaceState(null,'',location.pathname);stop()}
}
document.querySelector('#close').onclick=dismiss;
modal.addEventListener('cancel',e=>{e.preventDefault();dismiss()});
modal.onclick=e=>{if(e.target===modal)dismiss()};
window.addEventListener('popstate',()=>sync());window.addEventListener('hashchange',()=>sync());sync();
for(const btn of document.querySelectorAll('.copy,.copyclip'))btn.onclick=async()=>{
 const url=modal.open?location.href:location.origin+location.pathname;
 try{await navigator.clipboard.writeText(url)}catch{window.prompt('Copy this link',url);return}
 const text=btn.querySelector('span');text.textContent='Copied';
 clearTimeout(btn.timer);btn.timer=setTimeout(()=>text.textContent=btn.matches('.copy')?'Copy link':'Copy video link',1600)
};
</script></body></html>"""
for name,val in dict(features=features,alternates=alternates,history=history,catalog=json.dumps(catalog,ensure_ascii=False),link=icon('link'),up=icon('arrow-up'),external=icon('arrow-up-right'),close=icon('x'),save=icon('download-simple')).items():
    page=page.replace('@'+name,val)
(site/'index.html').write_text(page)
(site/'vercel.json').write_text(json.dumps({'headers':[{'source':'/(.*)','headers':[{'key':'X-Robots-Tag','value':'noindex, nofollow, noarchive'},{'key':'Referrer-Policy','value':'no-referrer'}]}]},indent=2))
(site/'.gitignore').write_text('.vercel\nassets/\ncaptions/\nout/\nstoryboard/\n')
