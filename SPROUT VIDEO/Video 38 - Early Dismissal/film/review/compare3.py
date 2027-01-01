"""V1, V2 and V3 next to each other. V1 and V2 are half as long, so they play twice. Sound is V3's. python3 -B review/compare3.py"""
import subprocess as sp
from pathlib import Path
from PIL import Image,ImageDraw,ImageFont
F=Path(__file__).resolve().parents[1];V=[F/'versions/v1-land-in-the-list/v1.mp4',F/'versions/v2-flip-into-to-dos/v2.mp4',F/'review/v3-behind-tony.mp4']
w,h,g,top=594,1056,24,76;W=3*w+4*g;H=h+top+g;bg=Image.new('RGB',(W,H),'#f4f1ea');d=ImageDraw.Draw(bg);f=ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial Bold.ttf',30)
for i,s in enumerate(('V1  Land in the list','V2  Flip into to-dos','V3  Story behind Tony')):d.text((g+i*(w+g),24),s,'#1e3e2b',font=f)
b=Path('/tmp/v38-bg.png');bg.save(b);L=sp.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',str(V[2])],text=True).strip()
fc=''.join(f'[{i}:v]fps=30,scale={w}:{h}:flags=lanczos,setsar=1,tpad=stop_mode=clone:stop_duration=3[a{i}];' for i in range(3))+f'[3:v][a0]overlay={g}:{top}[x];[x][a1]overlay={2*g+w}:{top}[y];[y][a2]overlay={3*g+2*w}:{top},format=yuv420p[v]'
sp.run(['ffmpeg','-nostdin','-v','error','-y','-stream_loop','1','-i',str(V[0]),'-stream_loop','1','-i',str(V[1]),'-i',str(V[2]),'-loop','1','-framerate','30','-i',str(b),'-filter_complex',fc,'-map','[v]','-map','2:a','-t',L,'-c:v','libx264','-preset','veryfast','-crf','19','-c:a','copy','-movflags','+faststart',str(F/'review/v1-v2-v3.mp4')],check=True);print('ok',W,H,L)
