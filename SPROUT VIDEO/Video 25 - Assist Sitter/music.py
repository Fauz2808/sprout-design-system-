"""Local score for Sprout Assist. Instruments and mix adapted from Daily Brief V4."""
import json, math, re, subprocess
from pathlib import Path
import numpy as np
from scipy.signal import resample_poly
from scipy.ndimage import uniform_filter1d
import soundfile as sf

import sys
ROOT=Path(__file__).resolve().parent
sys.path.insert(0,str(ROOT.parent/'Video 24 - Daily Brief'))
from score30 import db,samples,hz,filt,edge,R,KIT
def soundtrack(work,plan):
    N=plan['duration']
    rng=np.random.default_rng(3390)
    tag='ryan' if plan.get('ryan') else 'dad'
    stack=plan.get('stack',False)
    if stack:
        import ryan
        voice,sr=ryan.stacked_voice(plan)
    else:
        voice,sr=sf.read(ROOT/f'assets/{tag}-{N}.flac')
        if plan.get('hook'):
            prefix='ryan-hook' if plan.get('ryan') else 'hook'
            take,rate=sf.read(ROOT/f"assets/{prefix}-{plan['hook']}.flac")
            assert rate==sr and len(take)==round(plan['beats'][1]['a']*sr)
            voice[:len(take)]=take
    voice=filt(resample_poly(voice,R,sr),60,'high')
    voice=np.tanh(1.65*voice)/1.65
    assert len(voice)==R*N
    bed=np.zeros((N*R,2));fx=bed.copy()
    lib={Path(a['file']).stem:a for a in json.loads((KIT/'library.json').read_text())['one_shots']}
    def add(start,x,level,pan=0,bus=bed):
        i=round(start*R);a=max(-i,0);b=min(len(bus)-i,len(x))
        if b<=a:return
        v=x[a:b]*db(level)/max(abs(x).max(),1e-8)
        bus[i+a:i+b]+=v[:,None]*np.sqrt([1-pan,1+pan])
    def one(id,t,level,pan=0,speed=1):
        desc=lib[id];a,sr=sf.read(KIT/desc['file'])
        if a.ndim==2:a=a.mean(axis=1)
        a=resample_poly(a,100,round(sr*speed*100/R))
        add(t-desc['alignment_offset_seconds']/speed,a,level,pan,fx)
    def key(start,n,vol=-22,pan=0,dec=.78,bus=bed):
        t=samples(dec);p=t*math.tau*hz(n)
        y=np.sin(p+.91*np.exp(-21*t)*np.sin(2.001*p))+.29*np.sin(2.006*p)*np.exp(-10*t)
        y+=.18*np.sin(3.016*p)*np.exp(-23*t)+.078*np.sin(5.94*p)*np.exp(-52*t)
        y*=(1-np.exp(-t*660))*np.exp(-t*5.8/dec)*(1-edge(t,dec-.05,.05))
        add(start,y,vol,pan,bus)
        for offset,atten in [(.094,17),(.166,21),(.27,26)]:add(start+offset,y,vol-atten,-pan,bus)
    def pad(start,notes,length,level=-32,attack=.31,release=.49):
        t=samples(length)
        for i,n in enumerate(notes):
            p=t*math.tau*hz(n); phi=rng.uniform(0,6.28)
            y=np.sin(p+phi+.11*np.sin(t*9.1))+.43*np.sin(1.003*p+phi)+.24*np.sin(2.001*p+phi)
            y*=edge(t,0,attack)*(1-edge(t,length-release,release))
            add(start+i*.012,y,level,(-1)**i*.46)
    def bass(start,n,d,level=-19):
        t=samples(d);p=math.tau*hz(n)*t
        y=np.tanh(1.35*np.sin(p)+.47*np.sin(2*p)+.22*np.sin(3*p))
        y*=(1-np.exp(-t*94))*np.exp(-t*1.55/d)*(1-edge(t,.74*d,.26*d))
        add(start,y,level)
    def drum(start,level=-18):
        t=samples(.34)
        y=np.sin(math.tau*(51*t+2.1*(1-np.exp(-t*48))))+.32*np.sin(math.tau*(102*t+3*(1-np.exp(-t*56))))
        y+=.07*rng.standard_normal(len(t))*np.exp(-512*t)
        add(start,y*(1-np.exp(-950*t))*np.exp(-t*19),level)
    def rim(start,level,pan=0):
        t=samples(.155)
        y=np.sin(2*np.pi*t*371)*np.exp(-t*56)+.98*filt(rng.normal(size=len(t)),[830,5400],'bandpass')*np.exp(-t*33)
        add(start,y*(1-np.exp(-t*1220)),level,pan)
    def air(start,d,low,high,level,pan=0,reverse=False):
        t=samples(d)
        y=filt(rng.normal(size=len(t)),[low,high],'bandpass')
        y*=np.sin(t/d*np.pi)**1.8*edge(t,0,.025)*(1-edge(t,d-.03,.03))
        if reverse:y*=np.exp(7*t/d)
        add(start,y,level,pan,fx)
    def stress(start,base,d,level):
        t=samples(d);phase=math.tau*(base*t+2.34*(1-np.exp(-t*31)))
        y=(np.sin(phase)+.61*np.sin(phase*2.01)+.24*np.sin(3*phase))*(1-np.exp(-t*210))*np.exp(-6*t/d)
        add(start,y,level,0,fx)
    # The motif starts on the two spoken nouns. Its rests are filled with
    # shorter answers as the three lines fold over, then paper replaces percussion.
    def pluck(start,note,length,level,pan=0):
        t=samples(length);a=math.tau*hz(note)*t
        y=sum(amp*np.sin(a*k)*np.exp(-t*decay/length)
              for k,amp,decay in [(1,1,5),(2.002,.56,6),(3.008,.3,11),(4.017,.11,19)])
        y+=.09*filt(rng.normal(size=len(t)),[870,5200],'bandpass')*np.exp(-t*232)
        y*=edge(t,0,.002)*(1-edge(t,length-.03,.03))
        add(start,y,level,pan)
        add(start+.126,y,level-17,-pan)

    B=plan['beats']
    start=lambda i:B[i]['a']
    word=lambda i,k:B[i]['words'][k]
    cut=start(2);win=word(3,17);note=start(5);table=start(6);end=start(7)
    tempo=plan.get('tempo',False)
    booking=plan.get('booking',False)
    if stack:
        # The line breaks are breaths. A soft low swell opens behind the
        # question, clearing before the answer and the first phone sound.
        hook=plan.get('hook')
        pivot=word(0,9 if hook==3 else 4 if hook==5 else 3)
        answer=word(0,16 if hook==3 else 11 if hook==5 else 9)
        stress(.035,78,.47,-20)
        air(pivot-.45,.54,160,860,-29,.12,True)
        pad(pivot-.38,[38,45,52,53],answer-pivot+.28,-27,.87,.51)
        bass(pivot+.02,38,.91,-23)
        air(answer-.83,.58,275,1080,-29,-.1,True)
        stress(answer-.056,67,.37,-21)
        if booking:
            # The moving underline becomes a typing indicator, then an answer.
            underline=1.84 if hook==3 else .82 if hook==5 else 1.02
            air(underline-.025,.34,920,3080,-31,-.14,True)
            one('tick',underline+.269,-24,-.08,1.17)
            response=4.524 if hook==3 else 4.89 if hook==5 else 4.265
            one('card-land-soft',response+.048,-20,-.13,1.09)
            if not hook:one('paper-touch',4.907,-22,.18,1.24)
            air(start(1)-.325,.449,370,1400,-23,.08)
        else:one('paper-touch',start(1)-.257,-22,.07,.98)
    else:
        # Confession. Leave the shrug almost dry.
        pad(0,[50,57,64,65],3.76,-32,.2,.56)
        for i,n in enumerate([62,57,65,69,62,65,69,64]):
            a=([word(0,0),.54,.966,1.29,1.736,2.08,2.397,2.645][i] if tempo else .14+i*.449)
            if i%4==0:drum(a,-19);bass(a,38,.83,-20)
            if i in (1,5):rim(a,-24,.12)
            pluck(a,n,.59,-20 if i%3==0 else -25,.21*(-1)**i)
        one('key',word(0,0),-20,-.14,.89)
        hook=plan.get('hook')
        turn=word(0,9 if hook==3 else 5)
        answer=word(0,12 if hook==3 else 11 if hook==5 else 9)
        tick=word(0,7)+.16 if hook==3 else word(0,1)+.15 if hook==5 else word(0,8)+.47
        if plan.get('ryan'):
            turn=word(0,9 if hook==3 else 4 if hook==5 else 3)
            tick=word(0,7 if hook==3 else 2 if hook==5 else 8)+.11
            answer=word(0,12 if hook==3 else 11 if hook==5 else 9)
            one('tap',word(0,3 if hook==3 else 1),-22,.15,1.18)
            one('tick',word(0,16 if hook==3 else 10),-21,.16,.97)
            one('paper-touch',start(1)-.09,-22,.02,1.35)
        if tempo:
            answer=word(0,9 if hook==3 else 11 if hook==5 else 9)
            if hook==3:
                # Resume with a short answer on the babysitter reveal.
                key(word(0,14),65,-23,-.2)
                pluck(word(0,16),69,.41,-20,.12)
        air(turn-.29,.34,340,2020,-23,.24)
        one('tick',tick,-21,.14,1.19)
        stress(answer,84,.55,-18)
        one('hit-soft-1',answer,-21,.17,.85)
    # Message waits gradually compress. Erase the keyboard into silence.
    a=start(1)
    if booking:
        draft=word(1,12)-.102 if N==45 else a
        if N==45:
            first=word(1,5);last=word(1,9)
            pad(a,[46,53,60,62],2.58,-29,.15,.45)
            drum(a+.095,-19);bass(a+.095,34,1.1,-18)
            one('paper-touch',a+.112,-20,.14,1.06)
            air(first-.536,.476,285,1573,-25,-.19)
            bass(first-.14,33,1,-18)
            for j,d in enumerate([.10,.66,1.17,1.56,1.87,2.13,2.35]):
                pluck(a+d,[62,65,69,65,69,72,74][j],.51,-22,.18*(-1)**j)
            one('card-land-soft',last-.206,-18,-.19,.89)
            one('paper-touch',last+.115,-19,.25,1.14)
            drum(last+.132,-20);bass(last+.13,33,.82,-20)
            air(draft-.384,.32,240,1330,-24,.17)
        for j,d in enumerate([.061,.144,.211,.265,.346,.445,.508]):
            one('key',draft+d,-25-j%3,-.14+.043*j,.94+.068*(j%4))
        bass(draft+.022,33,.77,-21)
        for j in range(4):one('tick',cut-.711+j*.058,-22-j,.11,1.23-j*.096)
        stress(cut-.465,66,.39,-20)
        air(cut-.415,.425,233,1440,-22,.075,True)
    else:
        if N==45:
            pad(a-.06,[46,53,60,62],3.03,-31)
            pad(a+2.49,[45,52,58,61],3.43,-31)
            for j,d in enumerate([.02,.49,.94,1.23,1.466,1.82,2.11,2.38,3.062,3.31,3.52,3.71] if tempo else [0,.46,.88,1.31,1.58,1.94,2.24,2.57,2.94,3.16,3.38,3.61]):
                if j%4==0:bass(a+d,34 if j<8 else 33,.68,-19);drum(a+d)
                pluck(a+d,[62,65,69,72,65,69,72,74,69,73,76,79][j],.47,-22,.25*(-1)**j)
            for i,(x,y) in enumerate([(.02,1.056),(1.466,3.062),(3.31,3.896)] if tempo else [(0,.77),(1.55,2.45),(2.8,3.99)]):
                one('paper-touch',a+x,-19,.26,.9+i*.13)
                for j in range(3):rim(a+x+.22+.19*j,-29+j,-.13)
                one('card-land-soft',a+y,-20,-.2,.9-i*.07)
            air(a+(4.12 if tempo else 3.87),.407,230,1500,-20,-.14)
        else:one('paper-touch',a+.04,-19,.26,.9)
        draft=word(1,12)-.082 if N==45 else a+.02
        if tempo:
            draft=word(1,12)-.09 if N==45 else a+.028
            bass(draft,33,.91,-21)
            for j,offset in enumerate([.072,.31,.551]):
                pluck(draft+offset,[57,61,64][j],.35,-22+j,.14*(-1)**j)
            strokes=draft+np.array([.072,.154,.223,.31,.39,.467,.526,.56,.629,.705,.763])
        else:strokes=np.linspace(draft+.12,cut-.89,11)
        for i,x in enumerate(strokes):
            one('key',x,-27-.5*(i%3),-.21+.04*i,.89+(i%4)*.1)
        for i in range(5):
            when=cut-.616+i*.053 if tempo else cut-.73+i*.091
            one('tick',when,-23-i*.66,.14,1.29-.1*i)
        stress(cut-.339,63,.38,-19)
        air(cut-.175,.426,202,1420,-22,.06,True)
    # D major. The same notes move between fingertip, reply and lock screen.
    for j,a in enumerate(np.arange(cut+(.05 if booking else .235),end-.394,2.32 if booking else 2.056)):
        chord,root=[([50,57,61,66],38),([47,54,57,62],35),([43,50,57,62],43),([45,52,59,62],45)][j%4]
        pad(a-.12,chord,min(2.63,end-a+.91),-31,.41,.66)
        if note-.2<a<table+.05:continue
        bass(a,root,.846,-20)
        drum(a,-18.7)
        pluck(a,chord[3],.76,-21.1,-.18)
        for k in range(4):
            beat=a+k*(.58 if booking else .514)
            if beat>=end-.27 or note-.2<beat<table:continue
            if k%2:rim(beat,-25,.19*(-1)**j)
            if k==2 and not booking:key(beat,chord[2]+12,-24,.13,.79)
            if (k==1 or k==3) and (not booking or k==1):pluck(beat+.26,chord[1]+12,.45,-24,.22)
            air(beat+.2,.066,5500,9900,-31,.24*(-1)**k)
        if j%3!=2 and not booking:drum(a+1.284,-20);bass(a+1.284,root+7,.48,-23)
    if booking:
        # Stable shots get one landing each. Four quiet touches belong to the
        # single form. The next downbeat follows the actual Ask Emma button.
        day=word(2,5);tap=word(3,1)+.175
        one('card-land-soft',cut+.019,-19,-.06,.93)
        key(cut+.073,66,-19,0,1.35,fx)
        one('tap',day-.49,-18,.1,1.01)
        one('paper-slide-long',day-.259,-24,-.13,1.36)
        for j,k in enumerate([5,6,7,10]):
            one('tick' if j%2 else 'tap',word(2,k),-22,.14*(-1)**j,1+j*.071)
        one('paper-touch',start(3)-.048,-21,.025,.97)
        one('click',tap,-18,.03,.98)
        one('paper-touch',tap+.454,-20,.19,1.11)
        busy=word(3,8);handoff=word(3,13);yes=win-.474
        one('card-land-soft',busy-.102,-19,-.16,.82)
        stress(busy-.095,73,.448,-19)
        air(handoff-.646,.453,260,1270,-23,.156)
        one('tap',handoff-.109,-21,.075,1.15)
        for j,d in enumerate([.016,.343,.607,.813]):
            if handoff+d<yes-.233:rim(handoff+d,-26+j,.1)
        one('card-land-soft',yes+.042,-19,-.14,1.11)
        for j,n in enumerate([69,74]):key(yes+.047+j*.111,n,-18.5-j,.15,1.18,fx)
        pad(yes,[50,57,62,66],1.67,-27,.083,.68);bass(yes,38,.91,-19)
        if N==45:
            air(start(4)+.026,.41,440,1655,-26,-.1)
            one('paper-touch',word(4,3)+.09,-20,.16,.9)
            for j,o in enumerate([-.52,.077]):one('tap',word(4,9)+o,-21,-.2+.39*j,1+j*.18)
            one('paper-slide-long',word(4,12)-.226,-23,-.13,1.31)
            one('tick',word(4,12)+.068,-22,.21,1.07)
        chime=note+(.426 if N==30 else .122)
        key(chime,78,-15,-.08,1.25,fx);key(chime+.029,85,-22,.08,.68,fx)
        for j,o in enumerate([1.076,1.441]):one('paper-touch',note+o,-20,.18,.98+j*.18)
        reply=table-1.197
        one('card-land-soft',reply+.022,-18,-.18,.9)
        stress(reply,92,.42,-18)
        air(table-.137,.39,351,1537,-24,.21)
        pluck(table+.216,69,.85,-20,.21);bass(table+.216,38,1.06,-20)
        text=table+.654 if N==30 else word(6,8)
        ask=table+.89 if N==30 else word(6,10)-.378
        pay=word(6,7 if N==30 else 15)
        one('tap',text,-20,.14,1.09)
        one('paper-touch',ask,-22,.16,1.2)
        one('tick',pay-(.87 if N==30 else 1.023),-20,-.12,1.21)
        one('paper-touch',pay,-20,.17,.84)
        one('click',pay+.609,-21,-.12,1.16)
        key(pay+.633,74,-21,-.08,.92,fx)
    else:
        one('tap',word(2,5)-.667 if tempo else word(2,3)+.19,-20,.11,1.04)
        one('paper-slide-long',word(2,5)-.46,-24,-.16,1.53)
        for j,k in enumerate([5,6,7,10]):
            t0=word(2,k)
            one('tick' if j%2 else 'tap',t0,-20,.24*(-1)**j,1+j*.095)
            if not stack:pluck(t0,[62,66,69,74][j],.48,-22,.2*(-1)**j)
        one('click',word(2,11),-18,.08,.94)
        air(start(3)-.01,.55,286,1554,-23,-.16)
        one('paper-touch',word(3,1),-20,.16,1.22)
        if plan.get('ryan'):
            one('paper-touch',start(3)+1.43,-20,.17,1.09)
            one('tick',word(3,8)-.09,-21,-.2,.93)
            one('paper-touch',word(3,13)-.035,-20,.17,1.14)
            one('card-land-soft',min(win-.128,start(4)-.574) if tempo else min(win-.19,start(4)-.52),-19,-.12,1.1)
        one('hit-soft-2',word(3,8),-20,-.12,1.19)
        one('paper-slide-long',word(3,13)-.138,-23,.17,1.47)
        if tempo:
            busy=word(3,8);handoff=word(3,13);yes=min(win-.128,start(4)-.574)
            stress(busy,78,.42,-19)
            for j,t in enumerate(np.linspace(handoff+.15,yes-.32,5)):
                u=j/4
                rim(t+.12*u*(1-u),-26+j,-.12+.06*j)
            # Let the reply ring through the rest, then open out the harmony.
            pad(yes,[50,57,62,66],1.52,-27,.09,.63)
            bass(yes,38,.75,-19)
        for j,n in enumerate([69,74]):key((yes if tempo else win)+j*.096,n,-18.5-j,.15,.998,fx)
        if N==45:
            one('paper-touch',word(4,3),-20,.16,.84)
            for j,o in enumerate([-.39,.21]):one('tap',word(4,9)+o,-21,-.2+.39*j,1+j*.18)
            one('paper-whoosh-short',word(4,11)-.218,-23,-.13,1.24)
            one('tick',word(4,12),-22,.21,1.07)
        # Confirmation and a half-beat of quiet for the punchline.
        key(note+.32,78,-15,-.08,1.25,fx);key(note+.339,85,-22,.08,.68,fx)
        for j,o in enumerate([1.22,1.525] if tempo else [1.37,1.76]):one('paper-touch',note+o,-20,.23,.97+j*.23)
        reply=table-(1.071 if stack and N==45 else 1.227)
        one('card-land-soft',reply if tempo else table-1.172,-18,-.25,.91)
        if tempo:
            for j,lead in enumerate([.49,.315,.18]):one('key',reply-lead,-27+j,.11,.94+.16*j)
            stress(reply,93,.37,-18)
            key(reply+.022,62,-20,-.15,.39,fx)
            pluck(table+.166,69,.85,-21,.21)
            bass(table+.166,38,1.06,-20)
        else:
            pluck(table-1.165,62,.66,-19);pluck(table-1.006,69,.55,-21)
        air(table-.26,.43,356,1660,-24,.26)
        text=table+.73 if N==30 else word(6,8)
        pay=table+2.485 if N==30 else word(6,15)
        if tempo:
            if N==30:text=table+.784;pay=word(6,7)
            ask=table+.993 if N==30 else word(6,10)-.414
            one('paper-touch',ask,-23,.18,1.2)
        one('tap',text,-19,.1,1.09)
        one('tick',pay-(.62 if N==30 else .706),-20,-.12,1.25)
        one('paper-touch',pay,-19,.2,.84)
        key(pay+.155,74,-21,-.08,.79,fx)
    # Two resonant glasses, then the V4 knit cadence.
    air(end-.428,.43,265,1320,-23,-.09)
    for j,h in enumerate([1319,1568]):
        t=samples(1.31);p=math.tau*h*t
        y=(np.sin(p)+.45*np.sin(2.61*p)*np.exp(-10*t)+.23*np.sin(3.2*p)*np.exp(-22*t))*np.exp(-5.1*t)*(1-np.exp(-2600*t))
        add(end+.169+j*.044,y,-22-j,.29*(-1)**j,fx)
    pad(end+.03,[50,57,62,66],4.04,-29,.64,1.38)
    bass(end+.54,38,1.71,-20)
    one('card-land-soft',end+(.89 if stack else 1.256),-24,0,.82)
    if stack:
        key(N-2.10,74,-21,.04,1.55,fx)
    else:
        for j,n in enumerate([62,69,74,78]):key(N-2.284+j*.061,n,-19-j*1.78,(j-1)*.19,1.75,fx)
    if tempo:
        # Short musical rests framed by the animation. Keep the voice and
        # physical sounds independent of the rhythm section.
        def rest(begin,resume,depth=.97,fall=.1,rise=.12):
            lo=max(0,round((begin-fall)*R));hi=min(len(bed),round((resume+rise)*R))
            t=np.arange(lo,hi)/R
            bed[lo:hi]*=(1-depth*edge(t,begin-fall,fall)*(1-edge(t,resume,rise)))[:,None]
        if not stack:rest(answer-.215,word(0,14)-.06 if hook==3 else start(1)-.075)
        if N==45:rest(start(1)+2.56,start(1)+2.99,.995,.083,.067)
        rest(draft+.866,cut-.183,.986,.088,.26)
        if booking:
            rest(cut+.45,word(2,5)-.398,.53,.3,.36)
            rest(word(2,11)-.114,start(3)+.119,.86,.18,.32)
            rest(yes+.226,start(4)+.103,.59,.16,.29)
        else:rest(word(2,11)+.11,start(3)-.085,.81)
        rest(busy+.043,handoff-.48,.94,.09,.19)
        rest(yes-.244,yes-.043,.99,.045,.082)
        rest(note-.066,note+.826,.91,.23,.47)
        rest(reply-.522,table-.065,.998,.15,.225)
        rest(end-.12,end+.19,.86,.16,.39)
    bed*=(1-edge(samples(N),N-.63,.61))[:,None]
    fx*=(1-edge(samples(N),N-.58,.57))[:,None]

    # Speech-controlled music trim. One smooth gain envelope for both channels.
    rms=np.sqrt(np.maximum(0,uniform_filter1d(voice**2,int(.18*R))))
    trim=uniform_filter1d(np.clip(rms/.060,0,1),int(.16*R))
    bed*=db(-3.7*trim)[:,None]
    mix=voice[:,None]+bed+fx
    raw=work/'music-dub.wav';master=work/'master.wav'
    sf.write(raw,mix,R,subtype='FLOAT')
    spec='loudnorm=I=-14:LRA=8:TP=-2.65'
    args=['ffmpeg','-nostdin','-hide_banner','-y','-i',str(raw),'-af']
    res=subprocess.run(args+[spec+':print_format=json','-f','null','-'],capture_output=True,text=True,check=True)
    src=json.loads(re.search(r'\{[^{}]*"input_i"[^{}]*\}',res.stderr)[0])
    spec+=':linear=true:measured_I={input_i}:measured_LRA={input_lra}:measured_TP={input_tp}:measured_thresh={input_thresh}:offset={target_offset}'.format(**src)
    subprocess.run(args+[spec,'-ar',str(R),'-c:a','pcm_s24le',str(master)],capture_output=True,check=True)
    return master
