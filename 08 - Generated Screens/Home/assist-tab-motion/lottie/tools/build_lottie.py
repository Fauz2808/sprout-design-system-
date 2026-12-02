"""Build assist-clover.json (Lottie) for the docked tab bar's Sprout Assist button.

One file, named segments (markers). The app plays segments; it never re-animates anything.
Comp = 128x128 pt, button (64 pt) centred. Motion keeps the clover WHOLE: leaves only pulse in
scale around the joint (rays through the joint stay on themselves, so no gap can open) and turn
at most 2.5 deg. Inputs: build/layers.json + build/layers/*.png (tools/cut_layers.py).
"""
import json, base64, os, io, subprocess, sys
ART = sys.argv[sys.argv.index('--art')+1] if '--art' in sys.argv else 'knit'   # knit | vector | blender
LBASE = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'build','blender') if ART=='blender' else None
from PIL import Image, ImageDraw, ImageFilter
HERE=os.path.dirname(os.path.abspath(__file__)); ROOT=os.path.dirname(HERE)
M=json.load(open(os.path.join(LBASE or os.path.join(ROOT,'build'),'layers.json'))); S=M['scale']; J=M['joint']
FR=60; W=H=128; CX=CY=64.0
K=(399/460*42)/753.0             # pt per source px: the live clover is 399 px of the 700 crop (460 px = 42 pt box) = 36.4 pt wide; the 1024 source clover is 753 px wide
BOX_C=(512.5,510)                # source px at the button centre = clover bbox centre (same as the 700 crop centre)
SEG=dict(idle=(0,120),suggestion=(120,180),press=(180,188),release=(188,230),working=(240,384),release_reduced=(390,402))
OP=402
def col(h): h=h.lstrip('#'); return [int(h[i:i+2],16)/255 for i in (0,2,4)]+[1]
LIN=(0,0,1,1); EASE=(.42,0,.58,1); OUTE=(.2,.7,.3,1); EOUT=(0,0,.58,1); EIN=(.42,0,1,1)
OVER=(.34,1.56,.64,1); TURN=(.2,.9,.25,1.15)
def st(v): return {'a':0,'k':v}
def anim(kfs, dims=1):
    """kfs: list of (frame, value, ease_to_next|'hold'|None)"""
    out=[]
    for i,(t,v,e) in enumerate(kfs):
        v=v if isinstance(v,list) else [v]
        k={'t':t,'s':v}
        if i<len(kfs)-1:
            if e=='hold': k['h']=1
            else:
                e=e or LIN; n=dims
                k['o']={'x':[e[0]]*n,'y':[e[1]]*n}; k['i']={'x':[e[2]]*n,'y':[e[3]]*n}
        out.append(k)
    return {'a':1,'k':out}
def ks(p=(0,0), a=(0,0), s=None, r=None, o=None):
    return {'o':o or st(100),'r':r or st(0),'p':p if isinstance(p,dict) else st(list(p)+[0]),
            'a':a if isinstance(a,dict) else st(list(a)+[0]),'s':s or st([100,100,100])}
def S3(v): return [v[0],v[1],100] if isinstance(v,list) else [v,v,100]
def sc(kfs): return anim([(t,S3(v),e) for t,v,e in kfs],dims=3)
layers=[]; assets=[]; idx=[0]
def layer(**kw):
    idx[0]+=1; L={'ddd':0,'ind':idx[0],'sr':1,'ao':0,'ip':0,'op':OP,'st':0,'bm':0}; L.update(kw); layers.append(L); return idx[0]
def png_asset(name, im, raw=None):
    if raw is None:
        b=io.BytesIO(); im.save(b,'PNG'); tmp=os.path.join(ROOT,'build','_q.png'); open(tmp,'wb').write(b.getvalue())
        subprocess.run(['pngquant','--force','--quality','70-95','--output',tmp,tmp],check=False); raw=open(tmp,'rb').read(); os.remove(tmp)
    class B: pass
    b=B(); b.getvalue=lambda:raw
    assets.append({'id':name,'w':im.width,'h':im.height,'u':'','p':'data:image/png;base64,'+base64.b64encode(b.getvalue()).decode(),'e':1})

# ---------- motion curves ----------
# button: idle hop + squash, suggestion bump, press, release spring
btn_y=anim([(0,[CX,CY,0],None),(18,[CX,CY,0],EOUT),(36,[CX,CY-7,0],EIN),(46,[CX,CY,0],None),(120,[CX,CY,0],None)])
btn_s=sc([(0,100,None),(18,100,EOUT),(36,[97,104],EIN),(46,[105,94],EASE),(58,[98,102],EASE),(68,100,None),
          (120,100,EASE),(130,104,EASE),(146,100,None),
          (180,100,EOUT),(187,90,'hold'),(188,90,EOUT),(203,110,EASE),(214,97,EASE),(222,102,EASE),(230,100,None),
          (390,90,EASE),(402,100,None)])
# whole clover: press shrink, release turn, working spin
clv_s=sc([(0,100,None),(180,100,EOUT),(187,90,'hold'),(188,90,EOUT),(206,106,EASE),(230,100,None),
          (240,100,EASE),(276,97,EASE),(312,100,EASE),(348,97,EASE),(384,100,None)])
clv_r=anim([(0,0,None),(188,0,TURN),(224,360,'hold'),(240,0,LIN),(384,360,None)])
# leaves: staggered pulse around the joint, clockwise tl -> tr -> br -> bl
ORDER=['tl','tr','br','bl']; TILT={'tl':-1,'tr':1,'br':-1,'bl':1}
def leaf_curves(i,q):
    a=24+i*5; b=120+i*4
    s=sc([(0,100,None),(a,100,EASE),(a+12,110,EASE),(a+24,98,EASE),(a+34,100,None),
          (b,100,OUTE),(b+16,114,EASE),(b+40,100,None)])
    d=TILT[q]*2.5
    r=anim([(0,0,None),(a,0,EASE),(a+12,d,EASE),(a+24,-d*.4,EASE),(a+34,0,None),(b,0,EASE),(b+16,d*.6,EASE),(b+40,0,None)])
    return s,r

# ---------- layers (first = top) ----------
# null parents are appended last so their ind is known; we pre-assign ids
BTN, CLV = 900, 901
def img_layer(name):
    L=M['layers'][name]; x0,y0=L['box'][:2]
    fp=os.path.join(LBASE,'cut',name+'.png') if LBASE else os.path.join(ROOT,'build','layers',name+'.png'); im=Image.open(fp); png_asset(name,im,open(fp,'rb').read())
    anchor=[(J[0]-x0)*S,(J[1]-y0)*S]                      # every piece pivots on the joint
    pos=[(J[0]-BOX_C[0])*K,(J[1]-BOX_C[1])*K]             # joint relative to the clover null
    scl=K/S*100
    if name.startswith('leaf-'):
        q=name[-2:]; s,r=leaf_curves(ORDER.index(q),q)
        s={'a':1,'k':[dict(k,s=[k['s'][0]*scl/100,k['s'][1]*scl/100,100]) for k in s['k']]}
    else: s=st([scl,scl,100]); r=None
    layer(ty=2,nm=name,refId=name,parent=CLV,ks=ks(p=pos,a=anchor,s=s,r=r))
def vec_layer(name):
    """Option 1: the piece as Lottie shape paths (no pixels), masked by its outline; same pivot and motion."""
    import importlib.util
    spec=importlib.util.spec_from_file_location('vc',os.path.join(HERE,'vector_clover.py')); vc=importlib.util.module_from_spec(spec); spec.loader.exec_module(vc)
    global VEC
    if 'VEC' not in globals(): VEC=vc.all_pieces()
    outline,sh=VEC[name]; COLV=vc.COL
    r1=lambda v:[round(float(v[0]),1),round(float(v[1]),1)]
    def lpath(path):
        v=[r1(p0) for p0,_,_,_ in path]; o=[r1(c1-p0) for p0,c1,_,_ in path]
        i=[r1(path[k-1][2]-path[k-1][3]) for k in range(len(path))]
        return {'c':True,'v':v,'i':i,'o':o}
    def grp(paths,color,op=100,stroke=None):
        it=[{'ty':'sh','ks':st(lpath(p))} for p in paths]
        if stroke: it.append({'ty':'st','c':st(col(color)),'o':st(op),'w':st(stroke),'lc':2,'lj':2})
        else: it.append({'ty':'fl','c':st(col(color)),'o':st(op),'r':1})
        it.append({'ty':'tr','p':st([0,0]),'a':st([0,0]),'s':st([100,100]),'r':st(0),'o':st(100)})
        return {'ty':'gr','it':it}
    def radial(cx,cy,r,stops,opac=None):
        g=[]; [g.extend([o]+col(c)[:3]) for o,c in stops]
        if opac: [g.extend([o,a]) for o,a in opac]
        return {'ty':'gr','it':[{'ty':'el','d':1,'p':st([cx,cy]),'s':st([2*r,2*r])},
            {'ty':'gf','t':2,'o':st(100),'r':1,'s':st([cx,cy]),'e':st([cx+r,cy]),'h':st(0),'a':st(0),'g':{'p':len(stops),'k':st(g)}},
            {'ty':'tr','p':st([0,0]),'a':st([0,0]),'s':st([100,100]),'r':st(0),'o':st(100)}]}
    items=[]                                                    # bottom → top, reversed at the end
    items.append(radial(J[0],J[1],440,[(0,'#06280f'),(.6,COLV['base']),(1,'#145a2b')]))
    for rb,pl,hi in sh['ropes']:
        items.append(grp([rb],COLV['groove'])); items.append(grp(pl,COLV['ply'])); items.append(grp(hi,COLV['plyhi'],85))
    for O,r in sh.get('puff',[]):
        items.append(radial(float(O[0]),float(O[1]-r*0.15),float(r*0.95),[(0,'#9fdcab'),(.7,'#9fdcab'),(1,'#9fdcab')],[(0,.22),(.7,.06),(1,0)]))
    for w in (64,40,22,10): items.append(grp([outline],vc.COL['rim'],16,stroke=w))
    items.reverse()
    pos=[(J[0]-BOX_C[0])*K,(J[1]-BOX_C[1])*K]; scl=K*100
    if name.startswith('leaf-'):
        q=name[-2:]; s_,r_=leaf_curves(ORDER.index(q),q)
        s_={'a':1,'k':[dict(k,s=[k['s'][0]*scl/100,k['s'][1]*scl/100,100]) for k in s_['k']]}
    else: s_=st([scl,scl,100]); r_=None
    mask=[{'inv':False,'mode':'a','pt':st(lpath(outline)),'o':st(100),'x':st(0),'nm':'outline'}]
    layer(ty=4,nm=name,parent=CLV,hasMask=True,masksProperties=mask,ks=ks(p=pos,a=list(J),s=s_,r=r_),shapes=items)
if ART=='vector':
    for q in ['tr','tl','br','bl']: vec_layer('leaf-'+q)
    vec_layer('stem')
else:
    img_layer('knot')
    for q in ['tr','tl','br','bl']: img_layer('leaf-'+q)
    img_layer('stem')
def ellipse(d,fill=None,stroke=None,w=0):
    it=[{'ty':'el','d':1,'p':st([0,0]),'s':st([d,d])}]
    if fill: it.append({'ty':'fl','c':st(col(fill)),'o':st(100),'r':1})
    if stroke: it.append({'ty':'st','c':st(col(stroke)),'o':st(100),'w':st(w),'lc':2,'lj':2})
    it.append({'ty':'tr','p':st([0,0]),'a':st([0,0]),'s':st([100,100]),'r':st(0),'o':st(100)})
    return {'ty':'gr','it':it}
layer(ty=4,nm='face',parent=BTN,ks=ks(),shapes=[ellipse(56,fill='#e2e9e3'),ellipse(64,fill='#eae6db')])
layer(ty=4,nm='ripple',parent=BTN,ks=ks(s=sc([(0,100,None),(120,100,OUTE),(174,180,None)]),
      o=anim([(0,0,None),(119,0,'hold'),(120,50,OUTE),(174,0,None)])),shapes=[ellipse(64,stroke='#186338',w=2)])
# shadow: 0 6 16 rgba(24,99,56,.18), 0 2 4 rgba(0,0,0,.06), rendered 3x
R=2; sh=Image.new('RGBA',(W*R,H*R),(0,0,0,0))
def blob(dy,blur,rgba):
    m=Image.new('L',sh.size,0); d=ImageDraw.Draw(m); c=W*R/2; rr=32*R
    d.ellipse([c-rr,c-rr+dy*R,c+rr,c+rr+dy*R],fill=255); m=m.filter(ImageFilter.GaussianBlur(blur*R/2))
    layer_=Image.new('RGBA',sh.size,rgba[:3]+(0,)); layer_.putalpha(m.point(lambda v:int(v*rgba[3]))); return layer_
sh.alpha_composite(blob(6,16,(24,99,56,.18))); sh.alpha_composite(blob(2,4,(0,0,0,.06)))
png_asset('shadow',sh)
layer(ty=2,nm='shadow',refId='shadow',parent=BTN,ks=ks(a=[W*R/2,H*R/2],s=st([100/R,100/R,100])))
# nulls
layers.append({'ddd':0,'ind':CLV,'ty':3,'nm':'clover','parent':BTN,'sr':1,'ao':0,'ip':0,'op':OP,'st':0,'bm':0,
               'ks':ks(p=(0,0),s=clv_s,r=clv_r)})
layers.append({'ddd':0,'ind':BTN,'ty':3,'nm':'button','sr':1,'ao':0,'ip':0,'op':OP,'st':0,'bm':0,
               'ks':ks(p=btn_y,s=btn_s)})
doc={'v':'5.7.4','fr':FR,'ip':0,'op':OP,'w':W,'h':H,'nm':'Sprout Assist button','ddd':0,'assets':assets,'layers':layers,
     'markers':[{'tm':a,'cm':n,'dr':b-a} for n,(a,b) in SEG.items()]}
p=os.path.join(ROOT,{'knit':'assist-clover.json','vector':'assist-clover-vector.json','blender':'assist-clover-blender.json'}[ART]); json.dump(doc,open(p,'w'),separators=(',',':'))
print('wrote',p,os.path.getsize(p),'bytes; segments',SEG)
