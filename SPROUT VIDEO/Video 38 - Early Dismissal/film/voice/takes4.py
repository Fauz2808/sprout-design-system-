"""V4, "School emails, sorted". One read of all four lines per seed, so it stays one woman. ElevenLabs, Tony's key through Video 9's el.py.
   python3 -B voice/takes4.py Eryn 7 21 34      writes takes/v4-<voice>-<seed>.wav and .json (time of every letter)"""
import sys,json,base64,numpy as np,soundfile as sf
from pathlib import Path
H=Path(__file__).resolve().parent;sys.path.insert(0,str(H.parents[2]/'Video 9 - Pajama Day/tools'));import el
ID=dict(Eryn='kdnRe2koJdOK4Ovxn2DI',Sarah='EXAVITQu4vr4xnSDxMaL',Matilda='XrExE9yKIg1WjnnlVkGX',Laura='FGY2WhTYpPnrIDTdsKH5',Clara='EIsgvJT3rwoPvRFG6c4n',Rachel='21m00Tcm4TlvDq8ikWAM',Jessica='cgSgspJ2msm6clMCkdW9',Aria='9BWtsMINqrJLrRacOk9x')
TEXT="Field trip. Pajama day. Early dismissal... today?\n\nSprout turns school emails into one simple list.\n\nNo digging. No surprises.\n\nSchool emails, sorted."
v=sys.argv[1]
for s in map(int,sys.argv[2:]):
    f=H/f'takes/v4-{v}-{s}'
    if f.with_suffix('.wav').exists():continue
    r=el.call(f'/v1/text-to-speech/{ID[v]}/with-timestamps?output_format=pcm_24000',dict(text=TEXT,model_id='eleven_v4',voice_settings=dict(stability=.5,similarity_boost=.75,style=0.,use_speaker_boost=True),seed=s))
    x=np.frombuffer(base64.b64decode(r['audio_base64']),'<i2')/32768;sf.write(str(f)+'.wav',x,24000,subtype='PCM_24')
    a=r['alignment'];Path(str(f)+'.json').write_text(json.dumps(a));W=[];new=True
    for c,t,e in zip(a['characters'],a['character_start_times_seconds'],a['character_end_times_seconds']):
        if c.isspace():new=True;continue
        if new:W.append([c,t,e]);new=False
        else:W[-1][0]+=c;W[-1][2]=e
    print(f.name,round(len(x)/24000,2),' '.join(f'{w}@{t:.2f}-{e:.2f}' for w,t,e in W),flush=True)
