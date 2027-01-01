"""Ryan's lines. ~/.cache/sprout-ryan-v10a/venv/bin/python -B film/voice/takes.py [line ...]"""
import os,sys
from pathlib import Path
os.environ['HF_HUB_OFFLINE']=os.environ['TRANSFORMERS_OFFLINE']='1'
import numpy as np, soundfile as sf, mlx.core as mx
from mlx_audio.tts.utils import load_model
here=Path(__file__).resolve().parent
L=["Field trip Thursday. Pajama day Friday. Early dismissal... today?","Sprout turns school emails into one list."]
STORY=dict(d="American dad reading his phone out loud, half distracted, relaxed and dry. On the last word his voice goes up in real surprise.",
 b="Excited, friendly American dad telling another parent a great tip. Enthusiastic, warm and fun. Bright tone, brisk pace, never sad or flat.",
 c="Funny, animated storyteller, amused and full of energy. Big expressive intonation, comic timing, smiling. Fast and confident.")
want=[int(a) for a in sys.argv[1:]] or range(1,len(L)+1)
model=load_model(str(Path.home()/'Data Trainning/astra-film/.models/Qwen3-TTS-12Hz-1.7B-CustomVoice-4bit'))
for seed in (31,58,77):
  for i in want:
    for k in (('d','c') if i==1 else ('b','c')):
        f=here/f'takes/{k}{seed}-{i}.wav'
        if f.exists():continue
        mx.random.seed(seed*10+i)
        p=list(model.generate(text=L[i-1],voice='Ryan',lang_code='english',instruct=STORY[k],temperature=.85,top_p=.95,max_tokens=130))
        x=np.concatenate([np.array(q.audio).reshape(-1) for q in p]);sf.write(str(f),x,p[0].sample_rate,subtype='PCM_24');print(f.name,round(len(x)/p[0].sample_rate,2),flush=True)
print('done',flush=True)
