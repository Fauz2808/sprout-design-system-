"""Render the two alternate first beats against the existing 45s master."""
from pathlib import Path
import sys,subprocess as sp,json,shutil,tempfile,numpy as np,soundfile as sf
import film,music
root=film.ROOT
out=root/'out'
master=out/'Sprout-Assist-Sitter-45s.mp4'
def target(i,revision=False,tempo=False,stack=False,booking=False,liveui=False,journey=False):
 liveui=liveui or journey
 booking=booking or liveui
 stack=stack or booking
 revision=revision or tempo or stack
 base=master.with_stem(master.stem+'-Ryan') if revision else master
 if journey:base=base.with_stem(base.stem+'-LiveUI-v3')
 elif liveui:base=base.with_stem(base.stem+'-LiveUI')
 elif booking:base=base.with_stem(base.stem+'-Booking')
 elif stack:base=base.with_stem(base.stem+'-Stack')
 elif tempo:base=base.with_stem(base.stem+'-Tempo')
 return base if not i else out/(base.stem+f'-Hook-{i}.mp4')
def run(*args):
 sp.run(['ffmpeg','-loglevel','error','-nostdin',*args],check=True)
def stamp(t):
 n=round(t*1000)
 return f'00:00:{n//1000:02},{n%1000:03}'
def variant(i):
 plan=json.loads((root/'motion/45.json').read_text())
 ed=json.loads((root/f'motion/hook-{i}.json').read_text())
 plan['hook']=i
 plan['beats'][0]['words']=ed['words']
 plan['captions']=ed['captions']+[c for c in plan['captions'] if c['b']]
 return plan
def v4(i):
 return target(i,journey=True).with_name(target(i,journey=True).name.replace('LiveUI-v3','LiveUI-v4' if i else 'LiveUI-v4-class-chat-paced'))
def make(i,revision=False,tempo=False,stack=False,booking=False,liveui=False,journey=False,paced=False):
 journey=journey or paced
 liveui=liveui or journey
 booking=booking or liveui
 stack=stack or booking
 revision=revision or tempo or stack
 assert i in (3,5) and shutil.disk_usage(root).free>15e9
 master=v4(0) if paced else target(0,revision,tempo,stack,booking,liveui,journey)
 if revision:
  import ryan
  plan=ryan.stacked(45,i) if stack else ryan.plan(45,i)
  if booking:plan['booking']=True
  if liveui:plan['liveui']=True
  if journey:plan.update(chat=True,floating=True,journey=True)
  if paced:plan.update(fullFocus=True,focusPilot=True,nativePush=True,glass=True,paced=True)
  if tempo:plan["tempo"]=True
 else:plan=variant(i)
 with tempfile.TemporaryDirectory(dir=out) as tmp:
  d=Path(tmp)
  # Use the first clean keyframe after the photo has become the chat bubble.
  pts=json.loads(sp.check_output(['ffprobe','-v','error','-select_streams','v','-skip_frame','nokey','-show_entries','frame=pts_time','-of','json',master]))['frames']
  count=next(round(float(x['pts_time'])*60) for x in pts if float(x['pts_time'])>plan['beats'][1]['a']+.1)
  if revision:
   count=420 if stack else 360
   assert count in [round(float(x['pts_time'])*60) for x in pts]
  else:assert count==352
  run('-ss',f'{count/60:.6f}','-i',master,'-map','0:v','-c','copy','-an',d/'body.mp4')
  if paced:audio=target(i,journey=True)
  elif journey:audio=Path(str(target(i,liveui=True)).replace('LiveUI','LiveUI-v2'))
  elif liveui:audio=target(i,booking=True)
  else:
   audio=music.soundtrack(d,plan)
   # Transition back to the original mix at the end of the opening pause.
   edited,sr=sf.read(audio)
   original=np.frombuffer(sp.check_output(['ffmpeg','-v','error','-i',master,'-map','0:a','-f','f32le','-']),np.float32).reshape(-1,2)
   assert sr==48000
   start,end=round(4.798*sr),round(4.854*sr)
   if stack:start,end=round(5.93*sr),round(5.991*sr)
   u=np.linspace(0,1,end-start)[:,None]
   edited[start:end]=edited[start:end]*(1-u)+u*original[start:end]
   edited[end:]=original[end:len(edited)]
   sf.write(audio,edited,sr,subtype='PCM_24')
  cmd=['ffmpeg','-nostdin','-loglevel','error','-f','image2pipe','-framerate','60','-c:v','png','-i','pipe:0','-an','-vf','scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p','-c:v','libx264','-preset','fast','-crf','15','-g','120','-profile:v','high','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709',d/'head.mp4']
  with sp.Popen(cmd,stdin=sp.PIPE) as enc:
   def finish():
    enc.stdin.close()
    if enc.wait():raise RuntimeError('Encoding error')
    (d/'cut.txt').write_text('file head.mp4\nfile body.mp4\n')
    run('-f','concat','-i',d/'cut.txt','-i',audio,'-map','0:v','-map','1:a','-c:v','copy',*(['-c:a','copy'] if liveui else ['-c:a','aac','-ar','48000','-b:a','224k']),'-movflags','+faststart',d/'final.mp4')
    srt='\n'.join(f"{j}\n{stamp(c['start'])} --> {stamp(c['end'])}\n{c['text']}\n" for j,c in enumerate(plan['captions'],1))
    dest=v4(i) if paced else target(i,revision,tempo,stack,booking,liveui,journey)
    if paced:assert srt==audio.with_suffix('.srt').read_text()
    dest.with_suffix('.srt').write_text(srt)
    (d/'final.mp4').replace(dest)
    print('Exported',dest,flush=True)
   film.frames(plan,1080,range(count),lambda j,data:enc.stdin.write(data),finish)
reel=out/'Sprout-Assist-Sitter-Hook-Comparison.mp4'
def compare(revision=False,tempo=False,stack=False,booking=False,liveui=False,chat=False,journey=False,paced=False):
 journey=journey or paced
 liveui=liveui or chat or journey
 booking=booking or liveui
 stack=stack or booking
 revision=revision or tempo or stack
 dest=reel.with_stem(reel.stem+'-Ryan') if revision else reel
 if liveui:dest=dest.with_stem(dest.stem+'-LiveUI')
 elif booking:dest=dest.with_stem(dest.stem+'-Booking')
 elif stack:dest=dest.with_stem(dest.stem+'-Stack')
 elif tempo:dest=dest.with_stem(dest.stem+'-Tempo')
 def version(f):
  if journey:return f.with_name(f.name.replace("LiveUI","LiveUI-v3"))
  return f.with_name(f.name.replace('LiveUI','LiveUI-v2')) if chat else f
 dest=version(dest)
 if paced:dest=dest.with_name(dest.name.replace('LiveUI-v3','LiveUI-v4'))
 length=8.65 if stack else 7.50 if revision else 7.30
 # Match the same words from the following beat, ending just before "waiting".
 import base64
 with tempfile.TemporaryDirectory(dir=out) as tmp, film.sync_playwright() as pw:
  d=Path(tmp)
  browser=pw.chromium.launch(channel='chrome',headless=True)
  pg=browser.new_page()
  args=[];filters=[];segments=''
  for j,i in enumerate([0,3,5]):
   args.extend(['-t',str(length),'-i',v4(i) if paced else version(target(i,revision,tempo,stack,booking,liveui))])
  for j,label in enumerate(['Current opening','Hook 3','Hook 5']):
   png=pg.evaluate("""txt=>{
    const el=document.createElement('canvas');el.width=1080;el.height=100;
    const g=el.getContext('2d');g.font='600 42px -apple-system,BlinkMacSystemFont,system-ui,sans-serif';
    g.fillStyle='#186338';g.textAlign='center';g.fillText(txt,540,65);
    return el.toDataURL().split(',')[1]}""",label)
   path=d/f'label-{j}.png';path.write_bytes(base64.b64decode(png))
   args.extend(['-i',path])
   # Hold the complete first sitter line before the next caption starts rising.
   extra_hold=6 if chat or journey else 0
   filters.extend([f'[{j}:v][{j+3}:v]overlay=0:1728:repeatlast=1,trim=end_frame={round(length*60)-extra_hold},setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop={15+extra_hold}[v{j}]',
                   f'[{j}:a]atrim=end={length},asetpts=PTS-STARTPTS,afade=t=out:st={length-.065}:d=0.065,apad=whole_dur={length+.25}[a{j}]'])
   segments+=f'[v{j}][a{j}]'
  filters.append(segments+'concat=n=3:v=1:a=1[v][a]')
  run(*args,'-filter_complex',';'.join(filters),'-map','[v]','-map','[a]','-c:v','libx264','-preset','veryfast','-crf','16','-pix_fmt','yuv420p','-colorspace','bt709','-color_trc','bt709','-color_primaries','bt709','-r','60','-c:a','aac','-b:a','224k','-movflags','+faststart',d/'reel.mp4')
  if journey:
   original=dest.with_name(dest.name.replace('LiveUI-v4','LiveUI-v3') if paced else dest.name.replace('LiveUI-v3','LiveUI-v2'))
   run('-i',d/'reel.mp4','-i',original,'-map','0:v','-map','1:a','-c','copy','-movflags','+faststart',d/'comparison.mp4')
   (d/'comparison.mp4').replace(dest)
  else:(d/'reel.mp4').replace(dest)
  print('Exported',dest,flush=True)
  pg.close()
if __name__=='__main__':
 if sys.argv[1]=='compare':compare('--ryan' in sys.argv,'--tempo' in sys.argv,'--stack' in sys.argv,'--booking' in sys.argv,'--liveui' in sys.argv,'--chat' in sys.argv,'--journey' in sys.argv,'--paced' in sys.argv)
 else:make(int(sys.argv[1]),'--ryan' in sys.argv,'--tempo' in sys.argv,'--stack' in sys.argv,'--booking' in sys.argv,'--liveui' in sys.argv,'--journey' in sys.argv,'--paced' in sys.argv)
