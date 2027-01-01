"""V4 voice: takes one read, shortens the silences, runs it a little faster, places the four lines, writes the time of every word.
   ~/.cache/sprout-ryan-v10a/venv/bin/python -B voice/voice4.py v4-Eryn-7 [film name]"""
import sys,json,re,subprocess as sp,numpy as np,soundfile as sf
from pathlib import Path
from scipy.signal import resample_poly
H=Path(__file__).resolve().parent;R=48000;MODEL=str(Path.home()/'Data Trainning/astra-film/.models/ggml-base.en.bin')
take=sys.argv[1];film=sys.argv[2] if sys.argv[2:] else None
TEMPO=1.06;KEEP=[.18,.16,.24,.16];AT=[.12,3.80,7.20,9.50];LEN=12.6     # silence kept inside each line, where each line starts
KEYS='field trip pajama day early dismissal today | sprout turns school emails into one simple list | no1 digging no2 surprises | school2 emails2 sorted'
KEYS=[k.split() for k in KEYS.split('|')]
x,r=sf.read(H/f'takes/{take}.wav');x=resample_poly(x,R,r);a=json.loads((H/f'takes/{take}.json').read_text());W=[];new=True
for c,t,e in zip(a['characters'],a['character_start_times_seconds'],a['character_end_times_seconds']):
    if c.isspace():new=True;continue
    if new:W.append([c,t,e]);new=False
    else:W[-1][0]+=c;W[-1][2]=e
e=np.sqrt(np.convolve(x**2,np.ones(960)/960,'same'));q=e<.07*np.percentile(e,97);out=[];O={};n=0;raw=[]
for li,ks in enumerate(KEYS):
    w=W[n:n+len(ks)];n+=len(ks);a0=int(w[0][1]*R);b0=int(min(len(x),(W[n][1] if n<len(W) else len(x)/R+.3)*R))
    if n<len(W):                                               # stop at the silence before the next line, or its first letter leaks in
        b0=int(W[n][1]*R)+int(.02*R)
        while not q[b0]:b0-=1
    lo=max(0,a0-int(.25*R)) if li else 0
    on=np.where(~q[lo:b0])[0];
    if li:                                                     # start after the silence that precedes this line
        s=a0
        while s>lo and not q[s]:s-=1
        on=on[on>=s-lo]
    s0=max(0,lo+on[0]-int(.03*R));s1=min(len(x),lo+on[-1]+int(.10*R));seg=[];i=s0;s=s0
    while i<s1:
        if q[i]:
            j=i
            while j<s1 and q[j]:j+=1
            g=(j-i)/R;K=.34 if li==0 and abs(j/R-w[6][1])<.25 else KEEP[li]
            if g>.12:raw.append((li+1,round(i/R,2),round(g,2)))
            if g>K and j<s1:h=int(K*R/2);seg.append((s,i+h));s=j-h
            i=j
        else:i+=1
    seg.append((s,s1));y=[];M=[];p=0
    for u,v in seg:
        z=x[u:v].copy();f=int(.006*R);z[:f]*=np.linspace(0,1,f);z[-f:]*=np.linspace(1,0,f);y.append(z);M.append((u,v,p));p+=v-u
    y=np.concatenate(y)
    y=np.frombuffer(sp.run(['ffmpeg','-v','error','-f','f64le','-ar',str(R),'-ac','1','-i','pipe:0','-af',f'atempo={TEMPO}','-f','f64le','-'],input=y.tobytes(),capture_output=True,check=True).stdout).copy()
    for k,(_,t,_e) in zip(ks,w):
        t=t*R;m=next(((u,v,p) for u,v,p in M if t<v),M[-1]);O[k]=round(float(AT[li]+((max(t,m[0])-m[0]+m[2])/TEMPO)/R),2)
    out.append((AT[li],y));print('line',li+1,'from',AT[li],'to',round(AT[li]+len(y)/R,2),'gap to next',round((AT[li+1] if li<3 else LEN)-AT[li]-len(y)/R,2))
T=max(t+len(y)/R for t,y in out);o=np.zeros(round(LEN*R))
for t,y in out:i=round(t*R);y=y[:len(o)-i];o[i:i+len(y)]+=y
ee=np.sqrt(np.convolve(o**2,np.ones(960)/960,'same'));o*=.09/np.sqrt((o[ee>.1*ee.max()]**2).mean());print('peak',round(abs(o).max(),2),'silences in the take (line, at, s):',raw)
w=f'/tmp/v4-{take}';sf.write(w+'.wav',resample_poly(o,1,3),16000)
s=sp.run(['whisper-cli','-ng','-np','-nt','-t','2','-m',MODEL,'-f',w+'.wav'],capture_output=True,text=True).stdout.strip();print(take,'HEARD:',s)
def f0(x,r=16000):
    z=[];n=640
    for i in range(0,len(x)-n,320):
        c=x[i:i+n]*np.hanning(n)
        if (c**2).mean()<2e-4:continue
        a=np.correlate(c,c,'full')[n-1:];lo,hi=int(r/420),int(r/120);k=lo+int(a[lo:hi].argmax())
        if a[k]>.45*a[0]:z.append(r/k)
    return np.array(z or [0])
p=f0(resample_poly(o,1,3));print('pitch',round(np.median(p)),'range',round(np.percentile(p,90)-np.percentile(p,10)));print(O)
if film:
    sf.write(H/f'Voice-{film}.wav',np.repeat(o[:,None],2,1),R,subtype='PCM_24');O['end']=LEN;(H.parent/f'motion/words-{film}.js').write_text('const WORDS='+json.dumps({film:O})+';');print('wrote',film)
