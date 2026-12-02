"""Blender route: crop the per-piece renders (build/blender/layers/*.png, any size, 1024-frame aligned) into the
same layer format cut_layers.py writes, so build_lottie.py --art blender can use them unchanged.
Output: build/blender/layers.json + build/blender/cut/<piece>.png at SCALE of the 1024 frame."""
import json, os, subprocess, numpy as np
from PIL import Image
HERE=os.path.dirname(os.path.abspath(__file__)); ROOT=os.path.dirname(HERE)
B=os.path.join(ROOT,'build','blender'); OUT=os.path.join(B,'cut'); os.makedirs(OUT,exist_ok=True)
SCALE=0.4; base=json.load(open(os.path.join(ROOT,'build','layers.json')))
meta={'joint':base['joint'],'scale':SCALE,'source':'build/blender/layers (Cycles)','layers':{}}
for name in ['stem','leaf-tl','leaf-tr','leaf-bl','leaf-br','knot']:
    im=Image.open(os.path.join(B,'layers',name+'.png')).convert('RGBA'); f=im.width/1024
    a=np.array(im)[:,:,3]; ys,xs=np.nonzero(a>2); pad=3
    x0,y0=max(xs.min()-pad,0),max(ys.min()-pad,0); x1,y1=min(xs.max()+pad+1,im.width),min(ys.max()+pad+1,im.height)
    box=[x0/f,y0/f,x1/f,y1/f]                                      # in 1024-frame px
    w,h=round((box[2]-box[0])*SCALE),round((box[3]-box[1])*SCALE)
    c=im.crop((x0,y0,x1,y1)).resize((w,h),Image.LANCZOS); p=os.path.join(OUT,name+'.png'); c.save(p)
    subprocess.run(['pngquant','--force','--quality','80-95','--output',p,p],check=False)
    meta['layers'][name]={'box':[round(v,2) for v in box],'px':[w,h],'bytes':os.path.getsize(p)}
json.dump(meta,open(os.path.join(B,'layers.json'),'w'),indent=1)
print({k:(v['px'],v['bytes']) for k,v in meta['layers'].items()})
