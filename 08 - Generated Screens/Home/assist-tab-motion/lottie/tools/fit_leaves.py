import numpy as np, json, sys
from PIL import Image
from scipy.optimize import minimize
SRC=sys.argv[1]
A=np.array(Image.open(SRC))[:,:,3]>128
H,W=A.shape
C=np.array([512.0,471.0])
yy,xx=np.mgrid[0:H,0:W].astype(float)
stemband=(np.abs(xx-513)<40)&(yy>C[1])
def in_leaf(p,X,Y):
    x1,y1,r1,x2,y2,r2=p
    m=((X-x1)**2+(Y-y1)**2<=r1*r1)|((X-x2)**2+(Y-y2)**2<=r2*r2)
    # polygon tip-T1-O1-O2-T2 approximated by triangle fan: tip,O1,O2 plus tangent wedges
    pts=geom(p)
    poly=[C,pts['T1'],np.array([x1,y1]),np.array([x2,y2]),pts['T2']]
    from matplotlib.path import Path
    path=Path(np.array(poly))
    sub=path.contains_points(np.c_[X.ravel(),Y.ravel()]).reshape(X.shape)
    return m|sub
def tangent(O,r,side):
    v=O-C; d=np.linalg.norm(v); a=np.arcsin(min(r/d,0.999)); base=np.arctan2(v[1],v[0])
    ang=base+side*a; L=np.sqrt(max(d*d-r*r,1e-6))
    return C+L*np.array([np.cos(ang),np.sin(ang)])
def geom(p):
    x1,y1,r1,x2,y2,r2=p; O1=np.array([x1,y1]); O2=np.array([x2,y2])
    # side: circle1's outer tangent is away from circle2
    v=O2-O1; axis=(O1+O2)/2-C
    cross=lambda a,b:a[0]*b[1]-a[1]*b[0]
    s1=-1 if cross(axis,O1-C)<0 else 1
    T1=tangent(O1,r1,s1); T2=tangent(O2,r2,-s1)
    # outer intersection of circles
    d=np.linalg.norm(v); a=(r1*r1-r2*r2+d*d)/(2*d); h=np.sqrt(max(r1*r1-a*a,0)); P=O1+a*v/d
    perp=np.array([-v[1],v[0]])/d; X1=P+h*perp; X2=P-h*perp
    X=X1 if np.linalg.norm(X1-C)>np.linalg.norm(X2-C) else X2
    return dict(T1=T1,T2=T2,X=X,s1=s1)
quads={'tl':(xx<C[0])&(yy<C[1]),'tr':(xx>=C[0])&(yy<C[1]),'bl':(xx<C[0])&(yy>=C[1]),'br':(xx>=C[0])&(yy>=C[1])}
# subsample grid for speed
st=4; X=xx[::st,::st]; Y=yy[::st,::st]
out={}
for q,qm in quads.items():
    tgt=(A&qm)[::st,::st]; dc=(stemband[::st,::st]) if q[0]=='b' else np.zeros_like(tgt)
    dx=-1 if q[1]=='l' else 1; dy=-1 if q[0]=='t' else 1
    # init: two lobes along the quadrant's two axes-ish
    p0=[C[0]+dx*110,C[1]+dy*260,105, C[0]+dx*260,C[1]+dy*110,105]
    def loss(p):
        m=in_leaf(p,X,Y)
        # restrict to quadrant to measure; outside-quadrant coverage penalised lightly
        inter=(m&tgt&~dc).sum(); uni=((m|tgt)&~dc).sum()
        spill=(m&~quads[q][::st,::st]).sum()
        return -(inter/uni)+0.0005*spill/100
    r=minimize(loss,p0,method='Nelder-Mead',options=dict(maxiter=1500,xatol=0.5,fatol=1e-5))
    p=r.x; g=geom(p)
    print(q,'IoU',-r.fun,np.round(p,1))
    out[q]=dict(p=[float(v) for v in p],T1=g['T1'].tolist(),T2=g['T2'].tolist(),X=g['X'].tolist(),s1=int(g['s1']))
json.dump(dict(C=C.tolist(),leaves=out),open(sys.argv[2],'w'),indent=1)
