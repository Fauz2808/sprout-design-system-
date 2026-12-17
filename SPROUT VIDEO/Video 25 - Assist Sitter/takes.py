"""Optional. Regenerate the dad takes before prepare.py. Existing FLACs are ready for film.py."""
import dataclasses,json,sys
from pathlib import Path
import soundfile as sf
if len(sys.argv)!=3: raise SystemExit("takes.py KOKORO_MODEL_DIRECTORY SCRATCH_DIRECTORY")
models,d=map(Path,sys.argv[1:])
sys.path.insert(0,str(models/'lib'))
from kokoro_onnx import Kokoro
k=Kokoro(str(models/'timed.onnx'),str(models/'voices-v1.0.bin'))
k.has_timings=True
d.mkdir(exist_ok=True,parents=True)
phrases=[
"Dads, be honest. Can you name your family’s babysitters? Yeah. Me neither.",
"So planning date night meant texting one sitter, waiting, texting the next. Or asking my wife, which kills the surprise.",
"Now I open Sprout Assist. Date, time, kids, a quick note. Done.",
"Sprout texts our sitters in order. First one’s busy? It moves to the next until someone says yes.",
"No sitters saved? It asks your class group chats for recommendations, then texts those sitters for you.",
"One notification. Sitter confirmed.",
"At dinner, I can see the time left, text her, ask for more time, and pay, right from my lock screen.",
"Sitter, handled. That’s Sprout Assist.",
"At dinner, I can add time and pay from my lock screen."
]
(d/'phrases.json').write_text(json.dumps(phrases,ensure_ascii=False))
for i,(a,speed) in enumerate(zip(phrases,[1.00,1.16,1.07,1.10,1.12,.94,1.06,.94,1.03])):
 name=d/f'T{i}'
 if name.with_suffix('.wav').exists() and name.with_suffix('.json').exists(): continue
 audio,sr,t=k.create_timed(a.replace('’',"'"),'am_michael',speed=speed,trim=True,sentence_pause=.105,clause_pause=.052)
 sf.write(str(name)+'.wav',audio,sr)
 timing=[round(x.start,3) for j,x in enumerate(t) if not j or t[j-1].phoneme==' ']
 print(i,round(len(audio)/sr,3),len(a.split()),len(timing),timing,flush=True)
 name.with_suffix('.json').write_text(json.dumps([dataclasses.asdict(x) for x in t],default=float))
