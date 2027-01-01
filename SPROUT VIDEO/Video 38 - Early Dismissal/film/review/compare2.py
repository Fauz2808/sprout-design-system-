"""V3 and the version with the phone, next to each other. Sound is the new version's. python3 -B review/compare2.py"""
import subprocess as sp
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
F=Path(__file__).resolve().parent;V=[F/'v3-behind-tony.mp4',F/'v3-phone.mp4']
w,h,g,top=720,1280,24,76;W=2*w+3*g;H=h+top+g;H+=H%2;bg=Image.new('RGB',(W,H),'#f4f1ea');d=ImageDraw.Draw(bg);f=ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial Bold.ttf',32)
for i,s in enumerate(('V3  Tony in front all the way','New  Switches to the phone')):d.text((g+i*(w+g),22),s,'#1e3e2b',font=f)
b=Path('/tmp/v38-bg2.png');bg.save(b);L=sp.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',str(V[1])],text=True).strip()
fc=''.join(f'[{i}:v]scale={w}:{h}:flags=lanczos,setsar=1,tpad=stop_mode=clone:stop_duration=3[a{i}];' for i in (0,1))+f'[2:v][a0]overlay={g}:{top}[x];[x][a1]overlay={2*g+w}:{top},format=yuv420p[v]'
sp.run(['ffmpeg','-nostdin','-v','error','-y','-i',str(V[0]),'-i',str(V[1]),'-loop','1','-framerate','30','-i',str(b),'-filter_complex',fc,'-map','[v]','-map','1:a','-t',L,'-c:v','libx264','-preset','veryfast','-crf','19','-c:a','copy','-movflags','+faststart',str(F/'v3-and-phone.mp4')],check=True);print('ok',W,H,L)
