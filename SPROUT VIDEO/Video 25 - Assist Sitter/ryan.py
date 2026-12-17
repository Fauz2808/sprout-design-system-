"""Local Ryan takes using the approved dialogue preset from Video 22."""
import sys,json
from pathlib import Path
import numpy as np
import soundfile as sf
root=Path(__file__).resolve().parent
def lines():
 def read(n):
  return json.loads((root/f'motion/{n}.json').read_text())['captions']
 def line(c,i):
  return ' '.join(x['text'] for x in c if x['b']==i)
 return [line(read(45),i) for i in range(8)]+[line(read(30),6)]+[line(read('hook-'+str(i)),0) for i in (3,5)]
def takes(d,seed,indices):
 sys.path.insert(0,str(root.parent/'Video 22 - Sprout Introduction/source'))
 import ryan_narration as r
 from mlx_audio.tts.utils import load_model
 import mlx.core as mx
 d.mkdir(exist_ok=True,parents=True)
 r.ev.SCRATCH=d/'align'
 model=load_model(str(r.MODEL))
 for i in indices:
  text=lines()[i]
  mx.random.seed(seed)
  prompt=r.INSTRUCT if i in (0,5,7,10) and seed==400 else r.INSTRUCT+' Lively, brisk delivery with tight pauses.'
  if seed>=700:prompt="Speak in a natural everyday American accent. A warm, friendly dad talking straight to another parent in a short social video. Confident and conversational, a little wry, not an announcer. Easy, lively pace. Brisk and punchy, no pauses between phrases."
  parts=list(model.generate_custom_voice(text=r.spoken(text),speaker=r.SPEAKER,language='english',instruct=prompt,max_tokens=230,**r.SAMPLING))
  y=r.ev.trim_edges(np.concatenate([np.array(x.audio) for x in parts]).astype('float64'))
  y=r.tighten(y,24000,max_gap=.32 if i in (0,5,7,10) else .23,keep=.22 if i in (0,5,7,10) else .16)
  y=y*min(.96/abs(y).max(),.115/np.sqrt(np.mean(y*y)))
  f=d/f'take-{i}-{seed}'
  sf.write(f.with_suffix('.flac'),y,24000,subtype='PCM_24')
  said=r.ev.transcribe(y)
  f.with_suffix('.json').write_text(json.dumps(dict(voice=r.SPEAKER,prompt=prompt,seed=seed,text=text,words=said),indent=1))
  print(i,seed,round(len(y)/24000,3),' '.join(x[0] for x in said),flush=True)
if __name__=='__main__':takes(Path(sys.argv[1]),int(sys.argv[2]),list(map(int,sys.argv[3:])) or [0,9,10,2,3,1,4,5,6,8,7])

def plan(n,i=0):
 return json.loads((root/f"motion/ryan-{f'hook-{i}' if i else n}.json").read_text())

def prepare(d,n=45,i=0):
 import subprocess
 from hooks import stamp
 sr=24000
 story=json.loads((root/f'motion/{n}.json').read_text())
 captions=[];story['ryan']=True;story['hook']=i
 copy=lines()
 tag=f'hook-{i}' if i else str(n)
 audio=np.zeros(round(sr*(story['beats'][1]['a'] if i else n)))
 for b,seg in enumerate(story['beats']):
  if i and b:
   base=plan(n)
   seg.update(base['beats'][b])
   captions.extend(c for c in base['captions'] if c['b']==b)
   continue
  if not seg['words']:continue
  ix=9 if i==3 else 10 if i==5 else 8 if n==30 and b==6 else b
  seed=400 if ix==7 else 707
  f=d/f'take-{ix}-{seed}'
  y,rate=sf.read(f.with_suffix('.flac'));assert rate==sr
  times=np.array([w[1] for w in json.loads(f.with_suffix('.json').read_text())['words']])
  if ix==5:times=np.delete(times,3)
  # Refine the short syllables and compound words against the recorded pauses.
  for j,t in {0:{11:5.28},2:{7:3.9,8:4.56,9:4.68,10:4.99},6:{7:2.97,9:4.25,13:6.07,15:7.105},8:{2:1.63,7:3.09},9:{6:1.96,7:2.21,8:2.54},10:{11:4.28}}.get(ix,{}).items():times[j]=t
  assert len(times)==len(copy[ix].split())
  gaps={0:[(1.29,1.53),(3.91,4.05),(4.79,4.90)],1:[(6.61,6.8)],2:[(1.90,2.22),(2.69,3.03),(3.63,3.8),(4.38,4.45),(5.39,5.62)],4:[(1.25,1.64),(4.76,5.23)],6:[(3.43,3.76),(4.65,5.1),(6.49,6.83)],8:[(.98,1.43)],9:[(2.90,3.62)]}
  for lo,hi in reversed(gaps.get(ix,[])):
   k,l=round(lo*sr),round(hi*sr)
   fade=np.linspace(0,1,192)
   y=np.r_[y[:k],y[k:k+192]*(1-fade)+y[l:l+192]*fade,y[l+192:]]
   times-=np.clip(times-lo,0,hi-lo)
  a,z=seg['a'],seg['z']
  start=a+.062
  length=min(z-start-.112,{5:2.63,7:2.8,8:4.23}.get(ix,100))
  tempo=max(.96,len(y)/sr/length)
  y=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-f','f32le','-ar','24000','-i','-','-af',f'atempo={tempo}','-f','f32le','-'],input=y.astype('float32').tobytes()),np.float32)
  y=y*min(.9/max(abs(y)),.116/np.sqrt((y*y).mean()))
  end=start+len(y)/sr; assert end<z-.04
  pos=round(start*sr)
  audio[pos:pos+len(y)]=y
  seg.update(words=np.round(start+times/tempo,3).tolist(),seed=seed,tempo=tempo)
  groups=[c['text'] for c in story['captions'] if c['b']==b] if not i else [c['text'] for c in json.loads((root/f'motion/hook-{i}.json').read_text())['captions']]
  assert ' '.join(groups)==copy[ix]
  j=0
  for text in groups:
   k=j+len(text.split())
   st=max(a,seg['words'][j]-.064)
   fin=seg['words'][k]-.064 if k<len(times) else min(z,end+.165)
   captions.append(dict(start=round(st,3),end=round(fin,3),text=text,words=seg['words'][j:k],b=b))
   j=k
  print(tag,ix,round(tempo,3),round(end,2),seg['words'])
 story['captions']=captions
 sf.write(root/f'assets/ryan-{tag}.flac',audio,sr,subtype='PCM_24')
 (root/f'motion/ryan-{tag}.json').write_text(json.dumps(story,ensure_ascii=False,indent=1)+'\n')
 name=f'Sprout-Assist-Sitter-{n}s-Ryan'+(f'-Hook-{i}' if i else '')
 (root/'out'/(name+'.srt')).write_text('\n'.join(f"{j}\n{stamp(c['start'])} --> {stamp(c['end'])}\n{c['text']}\n" for j,c in enumerate(captions,1)))

# The original FLACs stay intact. Move phrases at breaths, including the captions.
def stacked(n,i=0):
 assert not i or n==45
 doc=plan(n,i)
 intro=plan(45,i)
 doc.update(stack=True,tempo=True)
 offsets=[0,1.42,1.24,1.24,1.24,1.24,1.24,.82] if n==30 else [0,1.13,1.13,1.13,1.13,1.13,.84,.84]
 # Source boundary, silence added after it. Hook 3 was compressed by 1.45x in the old edit.
 edits={0:[(.455,.285),(1.20,.40),(3.245,.32)],3:[(2.085,.33)],5:[(3.97,.236)]}[i]
 speed={0:1.,3:.87,5:.86}[i]
 doc.update(breaths=edits,hook_speed=speed,original_starts=[b['a'] for b in doc['beats']])
 def cue(t):return round(t/speed+sum(delay for mark,delay in edits if mark<=t),3)
 for j,b in enumerate(doc['beats']):
  b['a']=round(b['a']+offsets[j],3)
  b['z']=round(b['z']+offsets[j+1],3) if j<7 else n
  b['words']=([cue(x) for x in intro['beats'][0]['words']] if not j else
               [round(x+offsets[j],3) for x in b['words']])
 doc['captions']=[dict(c) for c in intro['captions'] if not c['b']]+[c for c in doc['captions'] if c['b']]
 for c in doc['captions']:
  j=c['b']
  shift=lambda t:round(t+offsets[j],3) if j else cue(t)
  c.update(start=shift(c['start']),end=min(doc['beats'][j]['z'],shift(c['end'])),words=[shift(x) for x in c['words']])
 assert doc['beats'][1]['a']==6
 return doc

def stacked_voice(doc):
 import subprocess
 n=doc['duration'];i=doc['hook']
 src,r=sf.read(root/'assets'/f'ryan-{n}.flac')
 tag=f'hook-{i}' if i else '45'
 head,rate=sf.read(root/'assets'/f'ryan-{tag}.flac')
 assert rate==r==24000
 voice=np.zeros_like(src)
 pos=0;prev=0
 for limit,space in doc['breaths']+[(4.87,0)]:
  end=round(limit*r);part=head[prev:end].copy()
  fade=np.linspace(0,1,round(.006*r))
  part[:len(fade)]*=fade;part[-len(fade):]*=fade[::-1]
  if doc['hook_speed']!=1:
   part=np.frombuffer(subprocess.check_output(['ffmpeg','-v','error','-f','f32le','-ar',str(r),'-i','-','-af',f"atempo={doc['hook_speed']}",'-f','f32le','-'],input=part.astype('float32').tobytes()),np.float32)
  assert pos+len(part)<=6*r
  voice[pos:pos+len(part)]=part
  pos+=len(part)+round(space*r);prev=end
 for j,b in enumerate(doc['beats'][1:],1):
  if not b['words']:continue
  a,z=round(b['a']*r),round(b['z']*r)
  src_a=round(doc['original_starts'][j]*r)
  src_b=round((doc['original_starts']+[n])[j+1]*r)
  count=min(z-a,src_b-src_a)
  assert np.max(np.abs(src[src_a+count:src_b]),initial=0)<.003
  voice[a:a+count]=src[src_a:src_a+count]
 return voice,r

def write_cues(doc,output):
 from hooks import stamp
 output.write_text('\n'.join(f"{j}\n{stamp(c['start'])} --> {stamp(c['end'])}\n{c['text']}\n" for j,c in enumerate(doc['captions'],1)))
