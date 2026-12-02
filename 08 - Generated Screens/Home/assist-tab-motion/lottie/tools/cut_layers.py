"""Cut Ahmad's knitted clover (assets/assist-clover-ahmad-1024.png) into whole-shape layers.

Each leaf is a full heart (tip at the joint) fitted to the original yarn; neighbours overlap 3 px so no
hairline seam can show. The stem is its own layer, the knot covers the joint. Output: build/layers/*.png
at SCALE of the 1024 source, plus build/layers.json with crop boxes and the joint, in source px.
Re-run: python3 tools/fit_leaves.py <png> tools/leaf-fit.json  (only if the logo changes), then this.
"""
import json, math, subprocess, os, numpy as np
from PIL import Image
HERE=os.path.dirname(os.path.abspath(__file__)); ROOT=os.path.dirname(HERE)
SRC=os.path.join(ROOT,'..','assets','assist-clover-ahmad-1024.png')
OUT=os.path.join(ROOT,'build','layers'); os.makedirs(OUT,exist_ok=True)
SCALE=0.4; GROW=3.0; KNOT_R=24
fit=json.load(open(os.path.join(HERE,'leaf-fit.json'))); C=np.array(fit['C'])

def arcflags(O,r,A,B):
    a0=math.atan2(A[1]-O[1],A[0]-O[0]); a1=math.atan2(B[1]-O[1],B[0]-O[0]); best=None
    for sweep in (0,1):
        d=(a1-a0)%(2*math.pi) if sweep else -((a0-a1)%(2*math.pi))
        M=O+r*np.array([math.cos(a0+d/2),math.sin(a0+d/2)]); dist=np.linalg.norm(M-C)
        if best is None or dist>best[0]: best=(dist,sweep,1 if abs(d)>math.pi else 0)
    return best[2],best[1]
def leaf_path(p, fr=22):
    x1,y1,r1,x2,y2,r2=p; O1=np.array([x1,y1]); O2=np.array([x2,y2])
    def tangent(O,r,side):
        v=O-C; d=np.linalg.norm(v); a=math.asin(min(r/d,.999)); b=math.atan2(v[1],v[0])+side*a; L=math.sqrt(d*d-r*r)
        return C+L*np.array([math.cos(b),math.sin(b)])
    axis=(O1+O2)/2-C; cr=lambda a,b:a[0]*b[1]-a[1]*b[0]; s1=-1 if cr(axis,O1-C)<0 else 1
    T1=tangent(O1,r1,s1); T2=tangent(O2,r2,-s1)
    v=O2-O1; d=np.linalg.norm(v); a=(r1*r1-r2*r2+d*d)/(2*d); h=math.sqrt(max(r1*r1-a*a,0)); P=O1+a*v/d
    pp=np.array([-v[1],v[0]])/d; X=max([P+h*pp,P-h*pp],key=lambda q:np.linalg.norm(q-C))
    def onc(O,r,Q,delta):
        t=math.atan2(Q[1]-O[1],Q[0]-O[0])+delta/r; return O+r*np.array([math.cos(t),math.sin(t)])
    _,sw1=arcflags(O1,r1,T1,X); E1=onc(O1,r1,X,-(1 if sw1 else -1)*fr)
    _,sw2=arcflags(O2,r2,X,T2); S2=onc(O2,r2,X,(1 if sw2 else -1)*fr)
    la1,_=arcflags(O1,r1,T1,E1); lb,_=arcflags(O2,r2,S2,T2)
    f=lambda q:f"{q[0]:.1f} {q[1]:.1f}"
    Q=X-(C-X)/np.linalg.norm(C-X)*4
    return f"M{f(C)} L{f(T1)} A{r1:.1f} {r1:.1f} 0 {la1} {sw1} {f(E1)} Q{f(Q)} {f(S2)} A{r2:.1f} {r2:.1f} 0 {lb} {sw2} {f(T2)} Z"
STEM="M486 471 L484 800 C484 838 464 862 464 890 C464 912 487 926 512 926 C537 926 559 912 559 890 C559 862 547 838 547 800 L540 471 Z"
pieces={'stem':(STEM,0)}
for q,L in fit['leaves'].items(): pieces['leaf-'+q]=(leaf_path(L['p']),GROW)
pieces['knot']=(f"M{C[0]-KNOT_R} {C[1]} a{KNOT_R} {KNOT_R} 0 1 0 {2*KNOT_R} 0 a{KNOT_R} {KNOT_R} 0 1 0 {-2*KNOT_R} 0Z",0)

src=Image.open(SRC).convert('RGBA'); sa=np.array(src).astype(np.float32)
meta={'joint':C.tolist(),'scale':SCALE,'source':'assets/assist-clover-ahmad-1024.png','layers':{}}
for name,(d,grow) in pieces.items():
    svg=f'<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024"><path d="{d}" fill="#fff" stroke="#fff" stroke-width="{2*grow}" stroke-linejoin="round"/></svg>'
    mp=os.path.join(OUT,f'_{name}-mask.png'); open(mp[:-4]+'.svg','w').write(svg)
    subprocess.run(['rsvg-convert',mp[:-4]+'.svg','-o',mp],check=True); os.remove(mp[:-4]+'.svg')
    m=np.array(Image.open(mp).convert('RGBA'))[:,:,3].astype(np.float32)/255; os.remove(mp)
    out=sa.copy(); out[:,:,3]=sa[:,:,3]*m
    ys,xs=np.nonzero(out[:,:,3]>2); pad=4
    x0,y0=max(xs.min()-pad,0),max(ys.min()-pad,0); x1,y1=min(xs.max()+pad+1,1024),min(ys.max()+pad+1,1024)
    im=Image.fromarray(out.clip(0,255).astype(np.uint8)).crop((x0,y0,x1,y1))
    w,h=round((x1-x0)*SCALE),round((y1-y0)*SCALE)
    im=im.resize((w,h),Image.LANCZOS); p=os.path.join(OUT,name+'.png'); im.save(p)
    subprocess.run(['pngquant','--force','--quality','80-95','--output',p,p],check=False)
    meta['layers'][name]={'box':[int(x0),int(y0),int(x1),int(y1)],'px':[w,h],'path':d,'bytes':os.path.getsize(p)}
json.dump(meta,open(os.path.join(ROOT,'build','layers.json'),'w'),indent=1)
print({k:(v['px'],v['bytes']) for k,v in meta['layers'].items()})
