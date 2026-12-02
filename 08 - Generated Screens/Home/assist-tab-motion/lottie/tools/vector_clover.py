"""Option 1 (1 Dec): Ahmad's knitted clover rebuilt as PURE VECTOR (no pixels).

Geometry in source px (1024 frame, joint 512,471), every shape a closed cubic path, so the same data
writes an SVG (build/vector/clover-vector.svg) and Lottie shape layers (tools/build_lottie.py --art vector).
Rope look: per lobe a fan of ropes from the joint to the edge; each rope = dark groove stroke + slanted
"ply" lenses (2 tones) like a 2-ply twist; each piece is masked by its leaf outline.
"""
import json, math, os, numpy as np
HERE=os.path.dirname(os.path.abspath(__file__)); ROOT=os.path.dirname(HERE)
fit=json.load(open(os.path.join(HERE,'leaf-fit.json'))); C=np.array(fit['C'])
rng=np.random.default_rng(11)
COL=dict(base='#0a3818', groove='#041c0a', ply='#155c2c', plyhi='#2b7f45', rim='#05220d', stem='#0c3e1b')
# ---------- path helpers: a path = list of cubic segments (p0,c1,c2,p3) ----------
def line(a,b): a,b=np.array(a,float),np.array(b,float); return (a,a+(b-a)/3,a+2*(b-a)/3,b)
def quad(a,q,b): a,q,b=map(lambda x:np.array(x,float),(a,q,b)); return (a,a+2/3*(q-a),b+2/3*(q-b),b)
def arc(O,r,a0,d):
    n=max(1,math.ceil(abs(d)/(math.pi/2))); out=[]; t=d/n; k=4/3*math.tan(t/4)
    for i in range(n):
        s=a0+i*t; e=s+t
        p0=O+r*np.array([math.cos(s),math.sin(s)]); p3=O+r*np.array([math.cos(e),math.sin(e)])
        c1=p0+k*r*np.array([-math.sin(s),math.cos(s)]); c2=p3-k*r*np.array([-math.sin(e),math.cos(e)])
        out.append((p0,c1,c2,p3))
    return out
def ang(O,P): return math.atan2(P[1]-O[1],P[0]-O[0])
def far_sweep(O,r,A,B):
    a0,a1=ang(O,A),ang(O,B); best=None
    for d in ((a1-a0)%(2*math.pi), -((a0-a1)%(2*math.pi))):
        M=O+r*np.array([math.cos(a0+d/2),math.sin(a0+d/2)]); dist=np.linalg.norm(M-C)
        if best is None or dist>best[0]: best=(dist,a0,d)
    return best[1],best[2]
def leaf(p, fr=22, grow=3.0, notch=-4.0):
    x1,y1,r1,x2,y2,r2=p; r1+=grow; r2+=grow; O1=np.array([x1,y1]); O2=np.array([x2,y2])
    def tangent(O,r,side):
        v=O-C; d=np.linalg.norm(v); a=math.asin(min(r/d,.999)); b=math.atan2(v[1],v[0])+side*a; L=math.sqrt(d*d-r*r)
        return C+L*np.array([math.cos(b),math.sin(b)])
    axis=(O1+O2)/2-C; cr=lambda a,b:a[0]*b[1]-a[1]*b[0]; s1=-1 if cr(axis,O1-C)<0 else 1
    T1=tangent(O1,r1,s1); T2=tangent(O2,r2,-s1)
    v=O2-O1; d=np.linalg.norm(v); a=(r1*r1-r2*r2+d*d)/(2*d); h=math.sqrt(max(r1*r1-a*a,0)); P=O1+a*v/d
    pp=np.array([-v[1],v[0]])/d; X=max([P+h*pp,P-h*pp],key=lambda q:np.linalg.norm(q-C))
    a01,d1=far_sweep(O1,r1,T1,X); a02,d2=far_sweep(O2,r2,X,T2)
    e1=d1-math.copysign(fr/r1,d1); s2=a02+math.copysign(fr/r2,d2); e2=d2-math.copysign(fr/r2,d2)
    A1=arc(O1,r1,a01,e1); A2=arc(O2,r2,s2,e2)
    E1=A1[-1][3]; S2=A2[0][0]; Q=X+(C-X)/np.linalg.norm(C-X)*notch   # notch>0 pulls the dimple in toward the joint
    segs=[line(C,T1)]+A1+[quad(E1,Q,S2)]+A2+[line(A2[-1][3],C)]
    return segs, dict(O1=O1,r1=r1,O2=O2,r2=r2,T1=T1,T2=T2,X=X,a01=a01,d1=d1,a02=a02,d2=d2)
STEM=[line((486,471),(484,800)),(np.array([484,800.]),np.array([484,838.]),np.array([464,862.]),np.array([464,890.])),
      (np.array([464,890.]),np.array([464,912.]),np.array([487,926.]),np.array([512,926.])),
      (np.array([512,926.]),np.array([537,926.]),np.array([559,912.]),np.array([559,890.])),
      (np.array([559,890.]),np.array([559,862.]),np.array([547,838.]),np.array([547,800.])),line((547,800),(540,471)),line((540,471),(486,471))]
def bez(P0,P1,P2,t): return (1-t)**2*P0+2*(1-t)*t*P1+t*t*P2
def bezd(P0,P1,P2,t): d=2*(1-t)*(P1-P0)+2*t*(P2-P1); return d/np.linalg.norm(d)
def lens(P,A,L,h,B):
    a=P-A*L; b=P+A*L
    return [quad(a,P+B*h*2,b),quad(b,P-B*h*2,a)]
def rope(start,ctrl,end,w_end,twist=1):
    """groove polyline (as a thin closed ribbon) + ply lenses along a quadratic centreline"""
    ts=np.linspace(0,1,160); pts=np.array([bez(start,ctrl,end,t) for t in ts])
    seg=np.r_[0,np.cumsum(np.linalg.norm(np.diff(pts,axis=0),axis=1))]; total=seg[-1]
    width=lambda t: w_end*(0.45+0.55*t)
    # groove ribbon: offset both sides
    L=[];R=[]
    for t in np.linspace(0,1,14):
        P=bez(start,ctrl,end,t); D=bezd(start,ctrl,end,t); N=np.array([-D[1],D[0]]); w=width(t)/2+2.5
        L.append(P+N*w); R.append(P-N*w)
    ribbon=[line(L[i],L[i+1]) for i in range(len(L)-1)]+[line(L[-1],R[-1])]+[line(R[i],R[i-1]) for i in range(len(R)-1,0,-1)]+[line(R[0],L[0])]
    plies=[];his=[]
    s=rng.uniform(0,6)
    while s<total+10:
        t=float(np.interp(min(s,total),seg,ts)); P=bez(start,ctrl,end,t); D=bezd(start,ctrl,end,t); N=np.array([-D[1],D[0]])
        w=width(t); tilt=math.radians(46)*twist
        A=N*math.cos(tilt)+D*math.sin(tilt); A/=np.linalg.norm(A); B=np.array([-A[1],A[0]])
        Lh=w/2/math.cos(tilt)*0.98
        plies.append(lens(P,A,Lh,w*0.23,B))
        his.append(lens(P-B*w*0.05,A,Lh*0.55,w*0.085,B))
        s+=w*0.50
    return ribbon,plies,his
def leaf_art(q,p):
    outline,g=leaf(p)
    shapes={'ropes':[]}
    ends=[]
    for O,r,a0,d in ((g['O1'],g['r1'],g['a01'],g['d1']),(g['O2'],g['r2'],g['a02'],g['d2'])):
        n=7; arcw=abs(d)*r/n
        for i in range(n):
            a=a0+d*(i+0.5)/n; B=O+(r+18)*np.array([math.cos(a),math.sin(a)])
            ends.append((B,O,arcw*1.12))
    # draw from the leaf's sides inward so centre ropes sit on top (like the knit)
    order=sorted(range(len(ends)),key=lambda i:-abs(i-(len(ends)-1)/2))
    for i in order:
        B,O,w=ends[i]
        start=C+(B-C)*0.03+rng.normal(0,2,2); ctrl=(C+B)/2+(O-(C+B)/2)*0.38+rng.normal(0,4,2)
        rb,pl,hi=rope(start,ctrl,B,w,twist=1)
        shapes['ropes'].append((rb,pl,hi))
    shapes['puff']=[(g['O1'],g['r1']),(g['O2'],g['r2'])]
    return outline,shapes
def stem_art():
    shapes={'ropes':[]}
    for x in (499,525):
        rb,pl,hi=rope(np.array([x,480.]),np.array([x,700.]),np.array([x+(x-512)*0.6,915.]),34,twist=-1)
        shapes['ropes'].append((rb,pl,hi))
    return STEM,shapes
def all_pieces():
    P={'stem':stem_art()}
    for q,L in fit['leaves'].items(): P['leaf-'+q]=leaf_art(q,L['p'])
    return P
# ---------- SVG writer (for stills) ----------
def d_of(path):
    s=f"M{path[0][0][0]:.1f} {path[0][0][1]:.1f}"
    for p0,c1,c2,p3 in path: s+=f"C{c1[0]:.1f} {c1[1]:.1f} {c2[0]:.1f} {c2[1]:.1f} {p3[0]:.1f} {p3[1]:.1f}"
    return s+"Z"
def svg(pieces, vb="94 94 836 836", size=1024):
    out=[f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}" width="{size}" height="{size}"><defs>'
         f'<radialGradient id="g" gradientUnits="userSpaceOnUse" cx="512" cy="471" r="420"><stop offset="0" stop-color="#06280f"/><stop offset=".6" stop-color="{COL["base"]}"/><stop offset="1" stop-color="#145a2b"/></radialGradient>'
         f'<radialGradient id="puff"><stop offset="0" stop-color="#9fdcab" stop-opacity=".22"/><stop offset=".7" stop-color="#9fdcab" stop-opacity=".06"/><stop offset="1" stop-color="#9fdcab" stop-opacity="0"/></radialGradient></defs>']
    for name in ['stem','leaf-bl','leaf-br','leaf-tl','leaf-tr']:
        outline,sh=pieces[name]; cid='c-'+name
        out.append(f'<clipPath id="{cid}"><path d="{d_of(outline)}"/></clipPath><g id="{name}">'
                   f'<path d="{d_of(outline)}" fill="url(#g)"/><g clip-path="url(#{cid})">'
                   + ''.join(f'<path d="{d_of(rb)}" fill="{COL["groove"]}"/><path d="{"".join(d_of(x) for x in pl)}" fill="{COL["ply"]}"/><path d="{"".join(d_of(x) for x in hi)}" fill="{COL["plyhi"]}" fill-opacity=".85"/>' for rb,pl,hi in sh['ropes'])
                   + ''.join(f'<circle cx="{O[0]:.1f}" cy="{O[1]-r*0.15:.1f}" r="{r*0.95:.1f}" fill="url(#puff)"/>' for O,r in sh.get('puff',[]))
                   + ''.join(f'<path d="{d_of(outline)}" fill="none" stroke="{COL["rim"]}" stroke-width="{w}" stroke-opacity=".16"/>' for w in (64,40,22,10)) + '</g></g>')
    out.append('</svg>'); return '\n'.join(out)
if __name__=='__main__':
    os.makedirs(os.path.join(ROOT,'build','vector'),exist_ok=True)
    P=all_pieces(); s=svg(P); p=os.path.join(ROOT,'build','vector','clover-vector.svg'); open(p,'w').write(s)
    n=sum(len(r[1]) for v in P.values() for r in v[1]['ropes']); print('wrote',p,len(s),'bytes,',n,'plies')
