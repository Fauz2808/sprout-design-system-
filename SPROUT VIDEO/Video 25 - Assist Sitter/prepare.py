"""Rebuild the two voice timelines from timed Kokoro am_michael takes."""
from pathlib import Path
import numpy as np, json,sys,soundfile as sf,subprocess
R=24000
root=Path(__file__).resolve().parent; inputs=root/'assets'
V=root.parent/'Video 24 - Daily Brief'
sys.path.insert(0,str(V))
import motion_v3,base64
for item in ['clover','knit-mask']:
 out=inputs/(item+('.png' if item=='clover' else '.svg'))
 if not out.exists(): out.write_bytes(base64.b64decode(motion_v3.assets()[item].split(',')[1]))
D=Path(sys.argv[1]);phrases=json.loads((D/'phrases.json').read_text())
groups=[[3,4,2,3],[5,3,1,3,4,4],[5,3,3,1],[6,3,5,4],[3,6,2,6],[2,2],[2,6,2,4,2,5],[2,3],[2,4,2,4]]
def stamp(t):
 n=round(t*1000);return f'00:00:{n//1000:02},{n%1000:03}'
story=[
('Dad cannot name a sitter','A direct look','The question steps up with the voice','His shrug answers it','family'),
('The surprise nearly slips','Saturday request','Waits stack and the draft to Dana is erased','The cursor survives','family'),
('How to ask','Book a sitter','Select Saturday, time, kids and note','Send in order','tile time kids note'),
('Sprout works through the list','Emma is first','A decline passes the focus to Olivia','Olivia confirms while Dad cooks','order busy booked family'),
('A family without a list','Empty roster','Ask the class and show two referrals','Start with Taylor','class asking'),
('The surprise survives','A single push','Dinner text goes to Dana','Her incredulous reply lands','push'),
('What the lock screen does','Time left and Text','Ask by text and show the end-of-session state','Pay is available','live pay'),
('Dad made it happen','A toast','Toast resolves to the fabric mark','Hold the URL','family clover')]
for duration,bounds in [(45,[0,4.87,11.52,16.18,22.7,29.08,33.15,40.72,45]),(30,[0,4.58,6.58,10.94,17.05,17.05,20.7,25.7,30])]:
 audio=np.zeros(R*duration);caps=[];scenes=[];beats=[]
 for b,(a,z) in enumerate(zip(bounds,bounds[1:])):
  index=8 if duration==30 and b==6 else b
  seg=dict(i=b,a=a,z=z,words=[])
  beats.append(seg)
  if z==a:continue
  if duration==30 and b==1:continue
  text=phrases[index]
  wave,sr=sf.read(D/f'T{index}.wav');assert sr==R
  ph=json.loads((D/f'T{index}.json').read_text())
  on=[x['start'] for i,x in enumerate(ph) if not i or ph[i-1]['phoneme']==' ']
  words=text.split();assert len(on)==len(words)==sum(groups[index]),(index,words,groups[index])
  delay=.05 if b!=7 else .015
  length=min(z-a-delay-.065,[4.71,6.47,4.41,6.27,6.23,2.65,6.98,2.58,4.05][index])
  rate=max(.91,len(wave)/R/length)
  if abs(rate-1)>.01:
   wave=np.frombuffer(subprocess.check_output(['ffmpeg','-loglevel','error','-f','f32le','-ar',str(sr),'-i','-','-af',f'atempo={rate}','-f','f32le','-'],input=wave.astype('float32').tobytes()),np.float32)
  else:rate=1
  start=a+delay;end=start+len(wave)/R
  print(duration,b,round(start,2),round(end,3),round(rate,2))
  assert end<z+.015
  offset=round(start*R)
  audio[offset:offset+len(wave)]=wave*min(.90/max(abs(wave)),.125/np.sqrt(np.mean(wave**2)))
  seg['words']=[round(start+x/rate,3) for x in on]
  cues=[dict(word=w,time_s=t,source='Kokoro duration output, adjusted for the final tempo') for w,t in zip(words,seg['words'])]
  k=0
  for n in groups[index]:
   st=seg['words'][k]-.067; fin=seg['words'][k+n]-.067 if k+n<len(words) else min(z,end+.16)
   caps.append(dict(start=round(st,3),end=round(fin,3),text=' '.join(words[k:k+n]),words=seg['words'][k:k+n],b=b));k+=n
  why,before,action,after,ids=story[b]
  scenes.append(dict(id=f'B{b+1}',start_s=a,end_s=z,spoken_phrase=text,viewer_takeaway=why,treatment='motion',asset_ids=ids.split(),before=before,action=action,after=after,word_cues=cues,direction=dict(design_reference='Daily Brief V4 class party exports and the local Assist demo',animation=action,design_evidence='Ahmad requested the same workflow after Tony liked both finished cuts.',animation_evidence='V4 reading axis, rounded photo reveals, voice-led taps, staggered rows, still brand hold.')))
 assert ' '.join(c['text'] for c in caps)==' '.join(x['spoken_phrase'] for x in scenes)
 sf.write(inputs/f'dad-{duration}.flac',audio,R,subtype='PCM_24')
 (root/f'motion/{duration}.json').write_text(json.dumps(dict(duration=duration,beats=beats,captions=caps),ensure_ascii=False,indent=1))
 (root/f'out/Sprout-Assist-Sitter-{duration}s.srt').write_text('\n'.join(f"{i}\n{stamp(c['start'])} --> {stamp(c['end'])}\n{c['text']}\n" for i,c in enumerate(caps,1)))
 if duration==45:
  assets=[]
  for name in sorted({k for row in scenes for k in row['asset_ids']}):
   photo=name=='family';logo=name=='clover'
   assets.append(dict(id=name,usage='artwork' if photo else 'brand_mark' if logo else 'native_ui',origin='project',source='Original generated contact sheet' if photo else 'Daily Brief V4 knit artwork' if logo else 'task-first-assist-todo/site, local sitter-v3.js and app.js. See capture.py.',specific_state=name,status='ready',file=f'assets/{name}.'+('png' if photo or logo else 'svg'),verification='Inspected photo quadrants and brand asset' if photo or logo else '393 by 852 prototype capture. Sample content from script. Roster statuses are editorial.'))
  brief=dict(schema='motion-design/v1',duration_s=45,benchmark=dict(source='Approved Daily Brief 30s and 45s class party MP4s',reason='Light backgrounds, continuity of action and the approved CTA.'),assets=assets,scenes=scenes,pilot=dict(scene_ids=['B3','B4'],style_frame='storyboard/preview.png',clip='storyboard/pilot.mp4',review=dict(decision='pending',evidence='',checks={key:'pending' for key in ['source_fidelity','phone_legibility','causal_clarity','speech_pacing']})),notes=['The 30s trim uses the silent deleted message in place of B2, skips B5 and substitutes the shorter B7.','Generated character stills, guide voice and animated prototype layers. No physical device recording. A text request replaces the unsupported extension control. Payment appears after the booking ends.'])
  (root/'motion/brief.json').write_text(json.dumps(brief,ensure_ascii=False,indent=2))
