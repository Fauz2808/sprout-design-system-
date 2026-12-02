"""Score a Blender render against Ahmad's knit clover (both in the 1024 frame, pixel aligned).
  python3 tools/score_render.py build/blender/clover-full.png
Reports: SSIM + mean abs error at 72 px (36 pt @2x, what parents see), colour percentiles inside the clover,
luminance contrast (std), fine-texture energy (high-pass std), edge darkness (rim vs interior) and centre darkness."""
import sys, numpy as np
from PIL import Image, ImageFilter
SRC='../assets/assist-clover-ahmad-1024.png'
def load(p, size):
    im=Image.open(p).convert('RGBA').resize((size,size),Image.LANCZOS)
    bg=Image.new('RGBA',im.size,(244,241,234,255)); bg.alpha_composite(im); return np.array(bg)[:,:,:3].astype(float), np.array(im)[:,:,3]/255
def lum(a): return a@[0.2126,0.7152,0.0722]
def ssim(a,b):
    a,b=lum(a),lum(b); from scipy.ndimage import uniform_filter as U
    C1,C2=(0.01*255)**2,(0.03*255)**2; ma,mb=U(a,7),U(b,7); va=U(a*a,7)-ma*ma; vb=U(b*b,7)-mb*mb; cab=U(a*b,7)-ma*mb
    return float((((2*ma*mb+C1)*(2*cab+C2))/((ma*ma+mb*mb+C1)*(va+vb+C2))).mean())
def stats(p):
    rgb,a=load(p,1024); m=a>0.9; L=lum(rgb)
    hp=L-np.array(Image.fromarray(L.astype(np.uint8)).filter(ImageFilter.GaussianBlur(4))).astype(float)
    from scipy.ndimage import distance_transform_edt as dt
    d=dt(m); rim=(d>0)&(d<14); core=d>40
    yy,xx=np.mgrid[0:1024,0:1024]; cen=((xx-512)**2+(yy-471)**2<60**2)&m
    return dict(p10=np.percentile(rgb[m],10,0).round(), p50=np.percentile(rgb[m],50,0).round(), p90=np.percentile(rgb[m],90,0).round(),
                L_std=round(float(L[m].std()),1), texture=round(float(hp[m].std()),1),
                rim_vs_core=round(float(L[rim].mean()-L[core].mean()),1), centre_vs_core=round(float(L[cen].mean()-L[core].mean()),1),
                area=int(m.sum()))
r=sys.argv[1]
a72,_=load(SRC,72); b72,_=load(r,72)
print(f'36pt  SSIM {ssim(a72,b72):.3f}   MAE {np.abs(a72-b72).mean():.1f}')
S,R=stats(SRC),stats(r)
for k in S: print(f'{k:14s} knit {str(S[k]):22s} render {R[k]}')
