"""Ryan's lines for version 3, "Eventually". ~/.cache/sprout-ryan-v10a/venv/bin/python -B film/voice/takes3.py [line ...]"""
import os,sys
from pathlib import Path
os.environ['HF_HUB_OFFLINE']=os.environ['TRANSFORMERS_OFFLINE']='1'
import numpy as np, soundfile as sf, mlx.core as mx
from mlx_audio.tts.utils import load_model
here=Path(__file__).resolve().parent
L=["I read every school email. Eventually.","Early dismissal... today?","Now, Sprout turns them into one list.","What to sign. What to wear. Pickup at noon.","I was on time. It felt weird."]
STORY=dict(d="American dad, thinking out loud. Dry, deadpan and a little amused at himself. Relaxed, natural, close to the microphone. Never sad.",
 w="Warm, friendly American dad telling another parent a funny story about himself. Light, smiling, natural comic timing, lively pitch.")
STORY["l"]="Warm, relaxed American dad calmly reading a short list out loud. Very clear words, natural pace, pleased. Each item is a statement and ends going down, never a question."
SURP="American dad reading his phone, half distracted. On the last word his voice jumps up in real surprise."
want=[int(a) for a in sys.argv[1:]] or range(1,len(L)+1)
model=load_model(str(Path.home()/'Data Trainning/astra-film/.models/Qwen3-TTS-12Hz-1.7B-CustomVoice-4bit'))
for seed in (12,23,34,45,56,67):
  for i in want:
    for k in 'l':
        f=here/f'takes/v3{k}{seed}-{i}.wav'
        if f.exists():continue
        mx.random.seed(seed*10+i)
        p=list(model.generate(text=L[i-1],voice='Ryan',lang_code='english',instruct=SURP if i==2 and k=='d' else STORY[k],temperature=.85,top_p=.95,max_tokens=130))
        x=np.concatenate([np.array(q.audio).reshape(-1) for q in p]);sf.write(str(f),x,p[0].sample_rate,subtype='PCM_24');print(f.name,round(len(x)/p[0].sample_rate,2),flush=True)
print('done',flush=True)
