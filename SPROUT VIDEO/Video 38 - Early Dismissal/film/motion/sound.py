"""Copied from Video 37 sday.py. ~/.cache/sprout-ryan-v10a/venv/bin/python -B motion/sound.py open
Sound for the three openings. ~/.cache/sprout-ryan-v10a/venv/bin/python -B motion/sound.py A B   (no keys = all three)
Reads the picture's own event list (motion/score.json) and places real recordings on it: trim, place, fade, level. Nothing here makes a sound."""
import sys
DAY=sys.argv.pop(1)
import json,hashlib,subprocess as sp,numpy as np,soundfile as sf
from pathlib import Path
from scipy.signal import butter,sosfiltfilt
root=Path(__file__).resolve().parents[1];V=root.parents[1];LIB=V/'_Kit/real-sounds';AUD=root/'assets/audio';R=48000;db=lambda x:10**(x/20)
SRC={x['name']:x for x in json.loads((LIB/'sources.json').read_text())}
def load(p):
    raw=sp.run(['ffmpeg','-v','error','-i',str(p),'-f','f32le','-ar',str(R),'-ac','2','-'],capture_output=True,check=True).stdout;return np.frombuffer(raw,'f4').reshape(-1,2).astype(float)
def rec(n):
    p=AUD/'mixkit-1125.wav' if n=='type-click' else LIB/SRC[n]['file']
    if n in SRC:assert hashlib.sha256(p.read_bytes()).hexdigest()==SRC[n]['sha256'] and SRC[n]['licence']=='CC0 1.0',n
    return load(p)
env=lambda x,ms=4:np.sqrt(np.convolve((x**2).mean(1),np.ones(int(R*ms/1000))/int(R*ms/1000),'same'))
# name: (start in the recording, length kept, speed, level dB)
HIT={'block':[('wood-blocks-touch',0,.2,1,-16),('wood-block-a',0,.2,1,-18),('wood-hit',.09,.2,1,-17),('wood-block-b',0,.22,1,-18)],'key':[('type-click',.05,.13,1,-20)],
 'land':[('pillow-soft',0,.38,.88,-12)],'bear':[('pillow-hit',.2,.6,.82,-11)],'stop':[('wood-hit',.09,.36,.8,-13)],
 'cork':[('cork-open',.05,.2,1,-15),('cork-wine',0,.2,1,-15),('cork-brush',.05,.2,1,-15),('cork-gin',.84,.15,1,-15),('cork-gin',2.94,.11,1,-15)]}
MOVE={'swing':('swing-stick',.9,-21),'bamboo':('swing-bamboo',.8,-20),'envelope':('envelope-slide',1,-18),'roll':('chair-roll',1,-21)}
def speed(x,q):return x if q==1 else np.stack([np.interp(np.arange(0,len(x)-1,q),np.arange(len(x)),x[:,c]) for c in (0,1)],1)
def hit(n,a,d,q):
    x=speed(rec(n)[int(a*R):int((a+d)*R)],q);e=env(x);k=int(np.argmax(e>.45*e.max()));b=max(0,k-int(.012*R));x=x[b:].copy();m=min(len(x)//3,int(.05*R));x[-m:]*=np.linspace(1,0,m)[:,None];x[:96]*=np.linspace(0,1,96)[:,None];return x/env(x,12).max(),k-b
def place(o,x,i,g,pan):
    if i<0:x=x[-i:];pan=pan[-i:] if np.ndim(pan) else pan;i=0
    x=x[:max(0,len(o)-i)];pan=pan[:len(x)] if np.ndim(pan) else pan;th=(np.clip(pan,-1,1)+1)*np.pi/4;o[i:i+len(x)]+=x*g*np.stack(np.broadcast_arrays(np.cos(th),np.sin(th)),-1)[...,:]*np.sqrt(2)
def ff(x,*a):return sp.run(['ffmpeg','-nostats','-hide_banner','-y','-f','f32le','-ar',str(R),'-ac','2','-i','-',*a],input=x.astype('f4').tobytes(),capture_output=True,check=True).stderr.decode()
def meter(x):s=ff(x,'-af','loudnorm=I=-14:LRA=7:TP=-1.5:print_format=json','-f','null','-');return json.loads(s[s.rfind('{'):s.rfind('}')+1])
rms=lambda x:float(20*np.log10(np.sqrt((x**2).mean())+1e-9))
HIT.update(down=[('type-click',.05,.13,.9,-14)],up=[('type-click',.05,.13,1.15,-14)],tap=[('type-click',.05,.13,.8,-15)],tick=[('clock-tick',.05+.3*i,.16,1,-20) for i in range(5)],bell=[('desk-bell',.78,1.6,1,-17)])
HIT.update(msg=[('pop-mouth',0,.2,1,-13)])
MOVE['paper']=('paper-draw',1,-16);MOVE['print']=('receipt-print',1,-15);HIT['stamp']=[('stamp-rubber',.4,.4,1,-11)]
HIT['soft']=[('wood-block-soft',0,.25,1,-15)];HIT['touch']=[('wood-blocks-touch',0,.2,1,-15)]
MUSIC={'phone4':('mixkit-1076.mp3',45.332),'behind':('mixkit-1076.mp3',45.332),'phone':('mixkit-1076.mp3',45.332),'phone2':('mixkit-1076.mp3',45.332),'open':('mixkit-1076.mp3',45.332),'full':('mixkit-1076.mp3',45.332),'wis':('mixkit-1076.mp3',45.332),'mon':('mixkit-1076.mp3',45.332),'tue':('mixkit-1072.mp3',23.832),'wed':('mixkit-1076.mp3',45.332),'thu':('mixkit-1076.mp3',45.332),'fri':('mixkit-1072.mp3',23.832)}                        # start points put the strong beats on the 0.6 s grid
LIFT={'phone4':[],'behind':[],'phone':[],'phone2':[],'open':[(5.36,5.62,3)],'full':[(4.6,4.86,6),(12.32,12.72,4),(14.98,15.56,4)],'wis':[(4.6,4.86,6),(12.32,12.72,4),(14.98,15.56,4)],'mon':[(16.3,16.74,5),(18.52,18.9,8)]}                                            # Ryan says "ink" quietly both times
DIP={'A':(2.75,3.72,-14) if DAY=='phone4' else (5.5,6.5,-14) if DAY=='behind' else (5.63,6.75,-14) if 'phone' in DAY else (3.62,4.4,-14)}                                                 # the music holds its breath before and under "today?"
rep={}
for key,D in json.loads((root/'motion'/f'score-{DAY}.json').read_text()).items():
    if sys.argv[1:] and key not in sys.argv[1:]:continue
    L=D['length'];N=round(L*R);fx=np.zeros((N,2));C={};log=[]
    for c in D['cues']:
        b=HIT[c['sound']];s=b[c.get('take',0)%len(b)]
        if s not in C:C[s]=hit(*s[:4])
        x,a=C[s];place(fx,x,round(c['at']*R)-a,db(s[4]+c['gain']),c['pan']);log.append(dict(at=round(c['at'],3),recording=s[0]))
    for m in D['moves']:
        n,q,g=MOVE[m['kind']];x=speed(rec(n),q);e=env(x,60);v=np.array(m['v']);k=int(e.argmax())
        if n=='chair-roll':k=int(1.35*R)
        if n=='envelope-slide':k=int(.52*R)
        if n=='receipt-print':x=x[:int(1.12*R)];k=int(.55*R)                # the motor only, the tear at the end is cut
        peak=int(np.argmax(v)/len(v)*m['dur']*R);pre,post=int(.05*R),int(.10*R);T=int(m['dur']*R);i=k-peak-pre;y=np.zeros((T+pre+post,2));j=np.arange(len(y))+i;ok=(j>=0)&(j<len(x));y[ok]=x[j[ok]]
        ride=np.interp((np.arange(len(y))-pre)/R,np.linspace(0,m['dur'],len(v)),v,right=0);ride=sosfiltfilt(butter(2,20,fs=R,output='sos'),ride).clip(0)**.55
        y*=ride[:,None];y/=env(y,30).max();a,b=m['pan'];place(fx,y,round(m['at']*R)-pre,db(g+m['gain']),np.linspace(a,b,len(y)));log.append(dict(at=round(m['at'],3),recording=n,move=m['kind']))
    fx*=db(-2);fx[-int(.12*R):]*=np.linspace(1,0,int(.12*R))[:,None]
    talk=D['film'] in ('open','behind','phone','phone2','phone4','mon','tue','thu','wis','full');voice=load(root/f"voice/Voice-{D['film']}.wav")[:N] if talk else np.zeros((N,2));voice=np.pad(voice,((0,N-len(voice)),(0,0)))
    e=np.convolve(env(voice,20)>db(-38),np.ones(int(.36*R)),'same')>0;act=rms(voice[env(voice,20)>db(-38)]) if talk else -21.;duck=sosfiltfilt(butter(1,2.2,fs=R,output='sos'),e.astype(float)).clip(0,1)
    fx*=db(0 if talk else 5)
    fx*=db(-6*duck)[:,None]                                                              # effects step back 6 dB while Ryan speaks
    for x0,x1,g in LIFT.get(D['film'],[]):n=np.arange(N)/R;voice=voice*db(g*np.clip(np.minimum((n-x0)/.04,(x1-n)/.04)+1,0,1))[:,None]
    if talk:                                                                              # where a hit would still cover a word, it steps back further (up to 18 dB) so the word stays 9 dB above it
        band=butter(2,[300,4000],btype='band',fs=R,output='sos');H=480;fr=lambda x,w,f:np.array([f(z) for z in np.lib.stride_tricks.sliding_window_view(np.pad(x,(w//2,w//2),mode='edge'),w)[::1]]);lev=lambda x:20*np.log10(np.sqrt((sosfiltfilt(band,x,axis=0)[:N//H*H].reshape(-1,H,2)**2).mean((1,2)))+1e-6)
        vo=fr(lev(voice),21,np.max);need=np.where(vo>-45,np.clip(lev(fx)-vo+9,0,18),0);need=fr(fr(need,5,np.max),5,np.mean);fx*=db(-np.interp(np.arange(N),np.arange(len(need))*H+H/2,need))[:,None]
    f,st=MUSIC[D['film']];bed=load(AUD/f)[round(st*R):][:N].copy();bed[:480]*=np.linspace(0,1,480)[:,None];bed*=db(act-(9.5 if talk else 6)-rms(bed));bed*=db(-6*duck)[:,None];
    if key in DIP:x0,x1,g=DIP[key];n=np.arange(N)/R;bed*=db(g*np.clip(np.minimum((n-x0)/.2,(x1-n)/.35)+1,0,1))[:,None]
    bed[-int(.35*R):]*=np.linspace(1,0,int(.35*R))[:,None]**1.4
    mix=voice+bed+fx;out=root/f'motion/Mix-{DAY}-{key}.wav'
    for _ in range(3):
        mix=mix*db(-14-float(meter(mix)['input_i']))
        if abs(mix).max()>db(-3.8):ff(mix,'-af','alimiter=limit=%.5f:attack=4:release=75:level=false:latency=true'%db(-3.8),'-t',str(L),'-c:a','pcm_s24le',str(out));mix=load(out)
        else:sf.write(out,mix,R,subtype='PCM_24')
    m=meter(load(out));off=[]
    for c in D['cues']:
        b=HIT[c['sound']];s=b[c.get('take',0)%len(b)];x,a=C[s];o=np.zeros((round(3*R),2));place(o,x,R-a,1,c['pan']);z=env(o);off.append(abs(np.argmax(z>.45*z.max())/R-1)*1000)
    rep[key]=dict(name=D['name'],lufs=float(m['input_i']),peak=float(m['input_tp']),hits=len(off),sync_median_ms=round(float(np.median(off)),1),sync_worst_ms=round(float(max(off)),1),voice_over_effects=round(act-rms(fx),1),used=log);print(key,{k:v for k,v in rep[key].items() if k!='used'})
for k,v in rep.items():(root/f'motion/sound-{DAY}-{k}.json').write_text(json.dumps(v,indent=1))
