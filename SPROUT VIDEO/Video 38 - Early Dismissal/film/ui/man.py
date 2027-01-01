"""Tony without the kitchen, one PNG per clip frame. python3 -B ui/man.py <folder with masks from v3-look/cutout.swift>
Both masks must agree (drops faucet and lunchbox), then each mask is averaged with its neighbours in time so the hair does not flicker."""
import sys,numpy as np
from pathlib import Path
from PIL import Image,ImageFilter
from concurrent.futures import ThreadPoolExecutor
O=Path(__file__).resolve().parent;M=Path(sys.argv[1]);(O/'man').mkdir(exist_ok=True);N=120
def mask(i):
    a,b=(Image.open(M/f'{i:03d}-{k}.png').convert('L').resize((720,1280)) for k in('fg','person'))
    return np.minimum(np.asarray(a,float),np.asarray(b.filter(ImageFilter.MaxFilter(3)),float))/255
A=list(ThreadPoolExecutor(3).map(mask,range(1,N+1)))
raw=[float(abs(A[i]-A[i-1]).mean()*100) for i in range(1,N)]
B=[(A[max(0,i-1)]+2*A[i]+A[min(N-1,i+1)])/4 for i in range(N)]
# the shot crops his left elbow in a straight line; this rounds it into a sleeve, so it can stand free of the frame
yy=np.arange(1280.);edge=np.where(yy<1000,8*((1000-yy).clip(0,70)/70)**2,46*((yy-1000)/145).clip(0,1.4)**2);edge[yy<930]=-9
SLEEVE=np.clip((np.arange(720)[None]-edge[:,None])/2.2+.5,0,1)
def save(i):
    c=np.asarray(Image.open(O/f'clip/{i+1:03d}.jpg').convert('RGB'),float);a=np.clip((B[i]-.08)/.84,0,1)*SLEEVE
    # edge pixels carry kitchen colour: pull colour from just inside the edge
    e=Image.fromarray((np.dstack([c/255*(a>.92)[...,None],(a>.92)])*255).astype('uint8'),'RGBA').filter(ImageFilter.GaussianBlur(3));e=np.asarray(e,float);w=e[...,3:]/255;ins=np.where(w>.03,e[...,:3]/np.maximum(w,.03),c)
    k=(np.clip((.95-a)/.5,0,1)*(a>0))[...,None]*.8;o=c*(1-k)+np.clip(ins,0,255)*k
    Image.fromarray(np.dstack([o,a*255]).round().astype('uint8'),'RGBA').save(O/f'man/{i+1:03d}.webp',quality=93,method=3)
list(ThreadPoolExecutor(3).map(save,range(N)))
sm=[float(abs(B[i]-B[i-1]).mean()*100) for i in range(1,N)]
area=[float(b.mean()) for b in B];print('mask change per frame, raw median/max %.3f/%.3f'%(np.median(raw),max(raw)),'smoothed %.3f/%.3f at'%(np.median(sm),max(sm)),int(np.argmax(sm))+2,'area min/max %.4f/%.4f'%(min(area),max(area)))
