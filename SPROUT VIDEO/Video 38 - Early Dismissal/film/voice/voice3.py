"""Joins the picked takes per film, trims dead air, writes the time of every word. ~/.cache/sprout-ryan-v10a/venv/bin/python -B voice/voice3.py"""
import json,sys,subprocess as sp,numpy as np,soundfile as sf
from pathlib import Path
from scipy.signal import resample_poly
here=Path(__file__).resolve().parent;R=48000;MODEL=str(Path.home()/'Data Trainning/astra-film/.models/ggml-base.en.bin')
# (take, pause after it, longest silence kept inside it)
# optional 4th and 5th value: cut the take to this range first (laughs at the start or end). Everything runs 7% faster.
# version 3, "Eventually"
F={'behind':(.2,[('v3w77-1',.42,.5),('v3d31-2',.62,.34),('v3w58-3',.75,.16),('v3l12-4',.62,.36),('v3d77-5',.0,.4)])}
F['phone']=(.2,[('v3w77-1',.55,.5),('v3d31-2',.85,.34),('v3w58-3',1.0,.16),('v3l12-4',.95,.36),('v3d77-5',.0,.4)])   # the same takes with longer pauses, so the slower moves have room
F['phone2']=(.2,[('v3w77-1',.55,.5),('v3d31-2',.85,.34),('v3w58-3',1.0,.16),('v3l12-4',.62,.36),('v3d77-5',.0,.4)])
# when each word starts, read off the sound level of this exact cut. The aligner runs about .2 s late. Empty it after changing a take.
HEARD={"i": 0.29, "read": 0.55, "every": 1.1, "school": 1.74, "email": 2.04, "eventually": 2.9, "early": 4.25, "dismissal": 4.72, "today": 5.85, "now": 7.17, "sprout": 7.76, "turns": 8.35, "them": 8.7, "into": 8.9, "one": 9.27, "list": 9.47, "what1": 10.85, "to1": 11.08, "sign": 11.25, "what2": 11.9, "to2": 12.1, "wear": 12.25, "pickup": 12.98, "at": 13.25, "noon": 13.4, "i2": 14.5, "was": 14.6, "on": 14.83, "time": 15.1, "it": 15.65, "felt": 15.83, "weird": 16.45}
LINE=dict(zip('early dismissal today now sprout turns them into one list what1 to1 sign what2 to2 wear pickup at noon i2 was on time it felt weird'.split(),[1]*3+[2]*7+[3]*9+[4]*7))
def heard(k):                                                       # longer pauses move the later lines by the same amount
    g=[p[1] for p in F['behind'][1]];h=[p[1] for p in F[k][1]];return {w:round(v+sum(h[:LINE.get(w,0)])-sum(g[:LINE.get(w,0)]),2) for w,v in HEARD.items()}
KEYS='i read every school email eventually early dismissal today now sprout turns them into one list what1 to1 sign what2 to2 wear pickup at noon i2 was on time it felt weird'.split()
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
    sf.write(here/f'Voice-{k}.wav',y,R,subtype='PCM_24');w=f'/tmp/v38-{k}'
    sp.run(['ffmpeg','-nostdin','-v','error','-y','-i',str(here/f'Voice-{k}.wav'),'-ar','16000','-ac','1',w+'.wav'],check=True)
    sp.run(['whisper-cli','-ng','-np','-m',MODEL,'-f',w+'.wav','-dtw','base.en','-nfa','-ojf','-of',w],capture_output=True,check=True);W=[]
    for s in json.loads(Path(w+'.json').read_text())['transcription']:
        for q in s['tokens']:
            if q['text'].startswith('['):continue
            if q['text'].startswith(' ') or not W:W.append([q['text'].strip(),q['t_dtw']/100])
            else:W[-1][0]+=q['text']
    import re
    WANT=[re.sub(r'\d','',k) for k in KEYS];got=[]
    for a,b in W:
        a=re.sub(r"[^a-z]",'',a.lower())
        if a=='up' and got and got[-1][0]=='pick':got[-1][0]='pickup';continue
        if a=='that':a='at'                         # the aligner writes "pickup that noon"; read alone the take is clean
        if a:got.append([a,round(b,2)])
    print(' '.join(f'{a}@{b}' for a,b in got));assert [g[0] for g in got]==WANT,[(g,w) for g,w in zip(got,WANT) if g[0]!=w][:3]
    print(k,round(t,2),L)
    # times: first and last word of each line come from the sound itself, the rest from the word aligner
    e=np.sqrt(np.convolve(y**2,np.ones(480)/480,'same'));th=.12*np.percentile(e[e>0],97)
    O={q:b for q,(a,b) in zip(KEYS,got)}
    for (a,b),q in zip(L,('i','early','now','what1','i2')):i=int(a*R);O[q]=round(a+float(np.argmax(e[i:int(b*R)]>th))/R,2)
    O=heard(k) if HEARD else O
    O['end']=round(float(np.ceil((O['weird']+(5.1 if 'phone' in k else 4.3))*10)/10),1);(here/f'words-{k}.json').write_text(json.dumps(O,indent=1));(here.parent/f'motion/words-{k}.js').write_text('const WORDS='+json.dumps({k:O})+';');print(O)
