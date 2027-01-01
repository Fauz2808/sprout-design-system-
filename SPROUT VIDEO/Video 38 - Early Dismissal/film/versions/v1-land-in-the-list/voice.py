"""Joins the picked takes per film, trims dead air, writes the time of every word. ~/.cache/sprout-ryan-v10a/venv/bin/python -B voice/voice.py"""
import json,subprocess as sp,numpy as np,soundfile as sf
from pathlib import Path
from scipy.signal import resample_poly
here=Path(__file__).resolve().parent;R=48000;MODEL=str(Path.home()/'Data Trainning/astra-film/.models/ggml-base.en.bin')
# (take, pause after it, longest silence kept inside it)
# optional 4th and 5th value: cut the take to this range first (laughs at the start or end). Everything runs 7% faster.
F={'open':(.12,[('c31-1',.5,.22),('c77-2',2.0,.14)])}
def tidy(x,keep):
    e=np.sqrt(np.convolve(x**2,np.ones(960)/960,'same'));q=e<.085*np.percentile(e,97);i=0;P=[];n=len(x)
    a=int(np.argmax(~q));b=n-int(np.argmax(~q[::-1]));a=max(0,a-int(.11*R));b=min(n,b+int(.09*R));o=[];s=a;i=a;K=int(max(keep,.17)*R)
    while i<b:
        if q[i]:
            j=i
            while j<b and q[j]:j+=1
            if j-i>K and j<b:o.append((s,i+K//2));s=j-K//2
            i=j
        else:i+=1
    o.append((s,b));y=[]
    for u,v in o:
        z=x[u:v].copy();f=int(.008*R);z[:f]*=np.linspace(0,1,f);z[-f:]*=np.linspace(1,0,f);y.append(z)
    y=np.concatenate(y);e=np.sqrt(np.convolve(y**2,np.ones(960)/960,'same'));return y*(.09/np.sqrt((y[e>.1*e.max()]**2).mean()))
fast=lambda x:np.frombuffer(sp.run(['ffmpeg','-v','error','-f','f64le','-ar',str(R),'-ac','1','-i','pipe:0','-af','atempo=1.07','-f','f64le','-'],input=x.tobytes(),capture_output=True,check=True).stdout).copy()
T={}
import sys
for k,(at,parts) in F.items():
    if sys.argv[1:] and k not in sys.argv[1:]:continue
    o=[];t=at;L=[]
    for n,gap,keep,*c in parts:
        x,r=sf.read(here/f'takes/{n}.wav');c+=[0,99][len(c):];x=fast(tidy(resample_poly(x[int(c[0]*r):int(c[1]*r)],R,r),keep));L.append([round(t,3),round(t+len(x)/R,3)]);o.append((t,x));t+=len(x)/R+gap
    y=np.zeros(round(t*R)+1)
    for a,x in o:i=round(a*R);y[i:i+len(x)]+=x[:len(y)-i]
    sf.write(here/f'Voice-{k}.wav',y,R,subtype='PCM_24');w=f'/tmp/v38{k}'
    sp.run(['ffmpeg','-nostdin','-v','error','-y','-i',str(here/f'Voice-{k}.wav'),'-ar','16000','-ac','1',w+'.wav'],check=True)
    sp.run(['whisper-cli','-ng','-np','-m',MODEL,'-f',w+'.wav','-dtw','base.en','-nfa','-ojf','-of',w],capture_output=True,check=True);W=[]
    for s in json.loads(Path(w+'.json').read_text())['transcription']:
        for q in s['tokens']:
            if q['text'].startswith('['):continue
            if q['text'].startswith(' ') or not W:W.append([q['text'].strip(),q['t_dtw']/100])
            else:W[-1][0]+=q['text']
    import re
    WANT="field trip thursday pajama day friday early dismissal today sprout turns school emails into one list".split();got=[]
    for a,b in W:
        a=re.sub(r"[^a-z]",'',a.lower())
        if not a:continue
        got.append([a,round(b,2)])
    print(' '.join(f'{a}@{b}' for a,b in got));print('words match',[g[0] for g in got]==WANT, [g for g,w in zip(got,WANT) if g[0]!=w][:3]);assert [g[0] for g in got]==WANT
    n={};O={}
    for a,b in got:n[a]=n.get(a,0)+1;O[a+(str(n[a]) if n[a]>1 else '')]=b
    O['end']=round(np.ceil((t)*10)/10,1);T[k]=O;print(k,round(t,2),L);print(O)
(here/'words.json').write_text(json.dumps(T,indent=1));(here.parent/'motion/words.js').write_text('const WORDS='+json.dumps(T)+';')
