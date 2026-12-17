"""Check the encoded cuts, PDF lines and timestamps independently."""
from pathlib import Path
import numpy as np,json,re,subprocess,sys,hashlib
import pymupdf as pdf
root=Path(__file__).resolve().parent
script=Path.home()/'Downloads/Sprout Assist sitter video script.pdf'
def probe(file,*args):
 return json.loads(subprocess.check_output(['ffprobe','-v','error',*args,'-of','json',file]))
def run(n,hook=None,revision=False,tempo=False,stack=False,booking=False,liveui=False,chat=False,journey=False,full=False,push=False,glass=False,class_chat=False,paced=False):
 class_chat=class_chat or paced
 glass=glass or class_chat
 push=push or glass
 full=full or push
 if push and (hook or n!=45):raise ValueError('The push and class chat revisions use the original 45s opening')
 journey=journey or full
 liveui=liveui or chat or journey
 booking=booking or liveui
 stack=stack or booking
 revision=revision or tempo or stack
 name=root/f'out/Sprout-Assist-Sitter-{n}s.mp4'
 if revision:name=name.with_stem(name.stem+'-Ryan')
 if liveui:name=name.with_stem(name.stem+'-LiveUI')
 elif booking:name=name.with_stem(name.stem+'-Booking')
 elif stack:name=name.with_stem(name.stem+'-Stack')
 elif tempo:name=name.with_stem(name.stem+"-Tempo")
 if hook:
  import hooks
  name=hooks.target(hook,revision,tempo,stack,booking,liveui)
 if journey:
  old=name.with_name(name.name.replace('LiveUI','LiveUI-v3' if full else 'LiveUI-v2'))
  name=name.with_name(name.name.replace('LiveUI','LiveUI-v4' if full else 'LiveUI-v3'))
  if push:
   old=name
   name=old.with_stem(old.stem+('-glass' if glass else '-push'))
   if class_chat:old,name=name,old.with_stem(old.stem+'-class-chat')
   if paced:old,name=name,name.with_stem(name.stem+'-paced')
  def audio_bytes(f):
   return subprocess.check_output(['ffmpeg','-v','error','-i',f,'-map','0:a','-c','copy','-f','hash','-hash','sha256','-'])
  assert audio_bytes(name)==audio_bytes(old)
  assert name.with_suffix('.srt').read_bytes()==old.with_suffix('.srt').read_bytes()
  print('Audio and captions verified against',old.name)
 elif chat:
  old=name
  name=old.with_name(old.name.replace('LiveUI','LiveUI-v2'))
  def audio_hash(f):
   return subprocess.check_output(['ffmpeg','-v','error','-i',f,'-map','0:a','-c','copy','-f','hash','-hash','sha256','-'])
  assert audio_hash(name)==audio_hash(old)
  assert name.with_suffix('.srt').read_bytes()==old.with_suffix('.srt').read_bytes()
  first,stop=(420,1140) if n==45 else (240,780)
  # The concat demuxer repeats H.264 headers on keyframes. Compare decoded pixels and PTS.
  def decoded(f):
   lines=subprocess.check_output(['ffmpeg','-v','error','-xerror','-i',f,'-map','0:v','-fps_mode','passthrough','-f','framemd5','-']).splitlines()
   return [line for line in lines if not line.startswith(b'#')]
  before,after=decoded(old),decoded(name)
  assert len(before)==len(after)==n*60
  assert before[:first]==after[:first] and before[stop:]==after[stop:]
  print('Identical opening, ending, captions and audio')
 audio=name.with_suffix('.srt')
 v,a=probe(name,'-show_streams')['streams']
 print('video',n,v['width'],v['height'],v['r_frame_rate'],v['nb_frames'],v['duration'],a['duration'])
 assert v['codec_name']=='h264' and (v['width'],v['height'])==(1080,1920) and v['avg_frame_rate']=='60/1'
 assert a['codec_name']=='aac' and a['channels']==2 and a['sample_rate']=='48000'
 assert all(abs(float(r['duration'])-n)<.001 for r in (v,a))
 pts=probe(name,'-select_streams','v','-show_entries','frame=pts_time')['frames']
 assert len(pts)==60*n and all(abs(float(row['pts_time'])-i/60)<1e-6 for i,row in enumerate(pts))
 plan=json.loads((root/f'motion/{n}.json').read_text())
 if revision:
  import ryan
  plan=ryan.stacked(n,hook or 0) if stack else ryan.plan(n,hook or 0)
 elif hook:plan=hooks.variant(hook)
 srt=audio.read_text().strip().split('\n\n')
 assert len(srt)==len(plan['captions'])
 for i,(cue,cap) in enumerate(zip(srt,plan['captions']),1):
  num,time,line=cue.splitlines()
  if stack:
   from hooks import stamp
   assert time==stamp(cap['start'])+' --> '+stamp(cap['end'])
  assert int(num)==i and line==cap['text']
  assert 0<=cap['start']<cap['end']<=n and len(cap['words'])==len(line.split())
  if i>1:assert plan['captions'][i-2]['end']<=cap['start']
 scripttext=' '.join(' '.join(p.get_text().split()) for p in pdf.open(script))
 for b in range(8):
  phrase=' '.join(x['text'] for x in plan['captions'] if x['b']==b)
  if not phrase:assert n==30 and b in (1,4)
  else:assert '“'+phrase+'”' in scripttext,phrase
 print('PDF and SRT verified',len(srt))
 raw=subprocess.check_output(['ffmpeg','-v','error','-xerror','-i',name,'-map','0:v','-vf','scale=90:160,format=gray','-f','rawvideo','-'])
 mat=np.frombuffer(raw,np.uint8).reshape(-1,160,90).astype('int16')
 diff=np.abs(np.diff(mat,axis=0)).mean(axis=(1,2))
 contrast=mat.std(axis=(1,2));print('contrast min',round(contrast.min(),2),'at',round(contrast.argmin()/60,3),'motion',round(np.mean(diff>.08),3),'CTA region change',np.abs(np.diff(mat[-116:,40:119],axis=0)).mean(axis=(1,2)).max())
 assert contrast.min()>1 and np.abs(np.diff(mat[-116:,40:119],axis=0)).mean(axis=(1,2)).max()<.35
 out=subprocess.run(['ffmpeg','-hide_banner','-nostats','-i',name,'-map','0:a','-af','ebur128=peak=true','-f','null','-'],text=True,capture_output=True,check=True).stderr.split('Summary:')[-1]
 I=float(re.search(r'I:\s*([-.0-9]+)',out)[1]);peak=float(re.search(r'Peak:\s*([-.0-9]+)',out)[1]);print('LUFS / dBTP',I,peak)
 assert -14.9<I<-13.1 and peak<=-1.4
 print(name.stat().st_size,hashlib.sha256(name.read_bytes()).hexdigest())
def playback(f,output):
 import time,base64
 from playwright.sync_api import sync_playwright
 folder=output/f.stem;folder.mkdir(exist_ok=True,parents=True)
 with sync_playwright() as pw:
  b=pw.chromium.launch(channel='chrome',headless=True,args=['--autoplay-policy=no-user-gesture-required','--allow-file-access-from-files'])
  p=b.new_page(viewport={'width':393,'height':852})
  errors=[]
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.on('console',lambda e:errors.append(e.text[:155]) if e.type=='error' else None)
  p.goto(f.as_uri())
  p.wait_for_function('document.querySelector("video").readyState>=2')
  p.evaluate("""()=>{let v=document.querySelector('video');v.pause();v.controls=false;v.style.cssText='width:393px;height:852px;object-fit:contain';v.currentTime=0;v.muted=false;v.playbackRate=1;
  window.views=[];const c=document.createElement('canvas');c.width=393;c.height=699;const g=c.getContext('2d');
  function step(_,m){if(m.mediaTime>=views.length/4-.005){g.drawImage(v,0,0,393,699);views.push(c.toDataURL('image/jpeg',.91).split(',')[1])}if(!v.ended)v.requestVideoFrameCallback(step)}
  v.requestVideoFrameCallback(step)}""")
  start=time.monotonic()
  p.evaluate("document.querySelector('video').play()")
  p.wait_for_function("document.querySelector('video').ended",timeout=60000)
  print(f.name,round(time.monotonic()-start,2),p.evaluate("""()=>{const v=document.querySelector('video'),q=v.getVideoPlaybackQuality();return [v.ended,v.playbackRate,v.muted,q.totalVideoFrames,q.droppedVideoFrames,views.length]}"""),errors)
  assert not errors and p.evaluate('''()=>{let v=document.querySelector("video");return v.ended && v.playbackRate===1 && !v.muted && v.getVideoPlaybackQuality().droppedVideoFrames===0}''')
  for i,x in enumerate(p.evaluate('views')):(folder/f'{i:04}.jpg').write_bytes(base64.b64decode(x))
  p.close()
def links(output):
 from playwright.sync_api import sync_playwright
 r=root
 with sync_playwright() as pw:
  b=pw.chromium.launch(channel='chrome',headless=True,args=['--allow-file-access-from-files'])
  p=b.new_page(viewport={'width':393,'height':852})
  p.set_default_timeout(8000);errors=[]
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.on('console',lambda m:errors.append(m.text[:150]) if m.type=='error' else None)
  p.goto((r/'storyboard/index.html').as_uri())
  p.wait_for_function("document.fonts.ready")
  for n in [45,30]:
   p.click(f'[data-cut="{n}"]')
   assert p.evaluate('document.documentElement.scrollWidth')<=393
   p.screenshot(path=output/f'board{n}.png')
   cards=p.locator('section:visible .strip button')
   assert cards.count()==(24 if n==45 else 21)
   for i in range(cards.count()):
    card=cards.nth(i)
    card.scroll_into_view_if_needed()
    card.locator("img").evaluate("i=>i.decode()")
    card.click()
    p.wait_for_function("document.querySelector('video').readyState>=2 && !document.querySelector('video').seeking")
    assert p.evaluate("document.querySelector('video').duration")==n
    seek=p.evaluate("document.querySelector('video').currentTime")
    assert abs(seek-float(card.get_attribute("data-t")))<.7,(i,n,seek)
    if i==0:p.keyboard.press('Escape')
    else:p.click("dialog button")
    p.wait_for_function("!document.querySelector('dialog').open && document.querySelector('video').paused")
   print(n,cards.count(),'preview paths passed')
   p.click('nav a');p.wait_for_function('document.querySelector("video").readyState>0')
   assert p.evaluate("document.querySelector('video').duration")==n
   p.go_back()
  p.click("footer a")
  p.wait_for_function("document.querySelector('video').readyState>=2")
  print('pilot seconds',p.evaluate("document.querySelector('video').duration"))
  p.go_back()
  print('console errors',errors)
  assert not errors
  p.close()

if __name__=='__main__':
 import argparse
 parser=argparse.ArgumentParser(description=__doc__)
 parser.add_argument('duration',type=int,choices=[30,45])
 parser.add_argument('--hook',type=int,choices=[3,5])
 parser.add_argument('--phone',type=Path,help='Save 1x playback samples and storyboard screenshots in this directory')
 parser.add_argument('--ryan',action='store_true')
 parser.add_argument('--tempo',action='store_true')
 parser.add_argument('--stack',action='store_true')
 parser.add_argument('--paced',action='store_true')
 parser.add_argument('--class-chat',action='store_true')
 parser.add_argument('--glass',action='store_true')
 parser.add_argument('--push-revision',action='store_true')
 parser.add_argument('--full-focus',action='store_true')
 parser.add_argument('--journey',action='store_true')
 parser.add_argument('--chat',action='store_true')
 parser.add_argument('--liveui',action='store_true')
 parser.add_argument('--booking',action='store_true')
 args=parser.parse_args()
 if args.hook:assert args.duration==45
 run(args.duration,args.hook,args.ryan,args.tempo,args.stack,args.booking,args.liveui,args.chat,args.journey,args.full_focus,args.push_revision,args.glass,args.class_chat,args.paced)
 if args.phone:
  if args.ryan or args.tempo or args.stack or args.booking or args.liveui or args.chat or args.journey or args.full_focus or args.push_revision or args.glass or args.class_chat or args.paced:
   name='Sprout-Assist-Sitter-'+str(args.duration)+'s-Ryan'+('-LiveUI-v4-class-chat-paced' if args.paced else '-LiveUI-v4-class-chat' if args.class_chat else '-LiveUI-v4-glass' if args.glass else '-LiveUI-v4-push' if args.push_revision else '-LiveUI-v4' if args.full_focus else '-LiveUI-v3' if args.journey else '-LiveUI-v2' if args.chat else '-LiveUI' if args.liveui else '-Booking' if args.booking else '-Stack' if args.stack else '-Tempo' if args.tempo else '')+(f'-Hook-{args.hook}' if args.hook else '')
   playback(root/'out'/(name+'.mp4'),args.phone)
   sys.exit()
  if args.hook:
   import hooks
   playback(hooks.target(args.hook),args.phone)
   sys.exit()
  playback(root/f'out/Sprout-Assist-Sitter-{args.duration}s.mp4',args.phone)
  links(args.phone)
