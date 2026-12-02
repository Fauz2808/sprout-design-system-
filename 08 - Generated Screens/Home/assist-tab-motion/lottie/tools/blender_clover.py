"""Blender route (1 Dec): Ahmad's knitted clover rebuilt in 3D, rendered as whole-piece layers.

Run (no UI):  blender -b --python tools/blender_clover.py -- [--still] [--layers] [--samples N]
  --still   render build/blender/clover-full.png (all pieces, for the side-by-side with the knit PNG)
  --layers  render each piece alone: build/blender/layers/<piece>.png (1024 frame, transparent)
World units: 1 unit = 100 source px; source (x,y) -> ((x-512)/100, -(y-471)/100), joint at the origin.
The orthographic camera frames exactly the 1024 px source, so renders line up pixel for pixel with
assets/assist-clover-ahmad-1024.png.

Geometry: each leaf = a "pillow" mesh inside its fitted heart outline (height ~ sqrt(distance to edge)),
covered by ropes that fan from the joint to the edge. Each rope = 2 plies twisted around its centreline
(real helices, bevelled), lying on the pillow surface. Stem = 2-ply rope. Knot = a small yarn ball.
"""
import bpy, bmesh, math, os, sys, json
import numpy as np
from mathutils import Vector

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
sys.path.insert(0, HERE)
import importlib.util
spec = importlib.util.spec_from_file_location('vc', os.path.join(HERE, 'vector_clover.py'))
vc = importlib.util.module_from_spec(spec); spec.loader.exec_module(vc)

argv = sys.argv[sys.argv.index('--') + 1:] if '--' in sys.argv else []
SAMPLES = int(argv[argv.index('--samples') + 1]) if '--samples' in argv else 64
ENGINE = 'EEVEE' if os.environ.get('CLOVER_ENGINE') == 'eevee' else 'CYCLES'   # tuned look needs Cycles (contact shadows, fibres)
OUT = os.path.join(ROOT, 'build', 'blender'); os.makedirs(os.path.join(OUT, 'layers'), exist_ok=True)
C = vc.C
rng = np.random.default_rng(5)

def W(p):  # source px -> world xy
    return ((p[0] - 512) / 100.0, -(p[1] - 471) / 100.0)

# ---------- scene ----------
bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.render.engine = 'BLENDER_EEVEE' if 'BLENDER_EEVEE' in [e.identifier for e in bpy.types.RenderSettings.bl_rna.properties['engine'].enum_items] else 'BLENDER_EEVEE_NEXT'
scene.render.resolution_x = scene.render.resolution_y = 1024
scene.render.resolution_percentage = int(os.environ.get('CLOVER_PCT', '100'))
scene.render.film_transparent = True
scene.render.image_settings.file_format = 'PNG'; scene.render.image_settings.color_mode = 'RGBA'
try: scene.eevee.taa_render_samples = SAMPLES
except Exception: pass
if ENGINE == 'CYCLES':
    scene.render.engine = 'CYCLES'; scene.cycles.samples = SAMPLES; scene.cycles.use_denoising = True
    try:
        prefs = bpy.context.preferences.addons['cycles'].preferences; prefs.compute_device_type = 'METAL'; prefs.get_devices()
        for d in prefs.devices: d.use = True
        scene.cycles.device = 'GPU'
    except Exception as e: print('GPU unavailable, CPU render', e)
try: scene.view_settings.view_transform = 'Standard'
except Exception: pass

cam_data = bpy.data.cameras.new('cam'); cam_data.type = 'ORTHO'; cam_data.ortho_scale = 10.24
cam = bpy.data.objects.new('cam', cam_data); scene.collection.objects.link(cam)
cam.location = (0, -0.41, 20); scene.camera = cam

def light(name, kind, loc, energy, size=None, rot=None, color=(1, 1, 1)):
    d = bpy.data.lights.new(name, kind); d.energy = energy; d.color = color
    if size and kind == 'AREA': d.size = size
    o = bpy.data.objects.new(name, d); o.location = loc
    if rot: o.rotation_euler = rot
    else: o.rotation_euler = (Vector((0, 0, 0)) - Vector(loc)).to_track_quat('-Z', 'Y').to_euler()
    scene.collection.objects.link(o); return o
light('key', 'AREA', tuple(float(x) for x in os.environ.get('K_KEYPOS', '-7,7,6').split(',')), float(os.environ.get('K_KEY', '1550')), size=float(os.environ.get('K_KEYSIZE', 5)), color=(0.92, 1, 0.9))
light('fill', 'AREA', (6, -3, 7), float(os.environ.get('K_FILL', 110)), size=9, color=(0.85, 1, 0.88))
light('rim', 'AREA', (0, -8, 3), 120, size=6)
light('front', 'AREA', (0, 0, 14), float(os.environ.get('K_FRONT', 0)), size=14, color=(0.85, 1, 0.88))   # soft frontal fill: edges catch light like the knit photo
world = bpy.data.worlds.new('w'); scene.world = world; world.use_nodes = True
world.node_tree.nodes['Background'].inputs[0].default_value = tuple(float(x) for x in os.environ.get('K_WORLDC', '0.25,0.42,0.28').split(',')) + (1,); world.node_tree.nodes['Background'].inputs[1].default_value = float(os.environ.get('K_WORLD', '0.04'))

# ---------- wool material ----------
def wool(name, base, sheen=(0.15, 0.6, 0.25)):
    m = bpy.data.materials.new(name); m.use_nodes = True; nt = m.node_tree
    bsdf = nt.nodes['Principled BSDF']
    bsdf.inputs['Base Color'].default_value = (*base, 1)
    bsdf.inputs['Roughness'].default_value = 0.92
    for k, v in (('Sheen Weight', float(os.environ.get('K_SHEEN', 0.1))), ('Sheen Roughness', 0.5)):
        if k in bsdf.inputs: bsdf.inputs[k].default_value = v
    if 'Sheen Tint' in bsdf.inputs:
        try: bsdf.inputs['Sheen Tint'].default_value = (*sheen, 1)
        except Exception: pass
    # fine fibre bump
    tex = nt.nodes.new('ShaderNodeTexNoise'); tex.inputs['Scale'].default_value = 140; tex.inputs['Detail'].default_value = 8
    bump = nt.nodes.new('ShaderNodeBump'); bump.inputs['Strength'].default_value = float(os.environ.get('K_BUMP', '1.0')); bump.inputs['Distance'].default_value = 0.01
    nt.links.new(tex.outputs['Fac'], bump.inputs['Height']); nt.links.new(bump.outputs['Normal'], bsdf.inputs['Normal'])
    # darker toward the joint (the knit's deep core where every strand meets): mix by distance from the origin
    geo = nt.nodes.new('ShaderNodeNewGeometry'); ln = nt.nodes.new('ShaderNodeVectorMath'); ln.operation = 'LENGTH'
    mr = nt.nodes.new('ShaderNodeMapRange'); mr.inputs['From Min'].default_value = 0.05; mr.inputs['From Max'].default_value = 1.4
    mix = nt.nodes.new('ShaderNodeMix'); mix.data_type = 'RGBA'
    ca, cb = [i for i in mix.inputs if i.type == 'RGBA'][:2]; cout = [o for o in mix.outputs if o.type == 'RGBA'][0]
    k_c = float(os.environ.get('K_CORE', 1.0)); ca.default_value = (base[0] * k_c, base[1] * k_c, base[2] * k_c, 1); cb.default_value = (*base, 1)
    flat = nt.nodes.new('ShaderNodeVectorMath'); flat.operation = 'MULTIPLY'; flat.inputs[1].default_value = (1, 1, 0)   # x,y only
    nt.links.new(geo.outputs['Position'], flat.inputs[0]); nt.links.new(flat.outputs['Vector'], ln.inputs[0]); nt.links.new(ln.outputs['Value'], mr.inputs['Value'])
    fac = nt.nodes.new('ShaderNodeMath'); fac.operation = 'POWER'; fac.inputs[1].default_value = 0.9
    nt.links.new(mr.outputs['Result'], fac.inputs[0]); nt.links.new(fac.outputs['Value'], mix.inputs['Factor'])
    nt.links.new(cout, bsdf.inputs['Base Color'])
    return m
M_YARN = wool('yarn', tuple(float(x) for x in os.environ.get('K_BASE', '0.0006,0.14,0.018').split(',')))
M_CORE = wool('core', tuple(float(x) for x in os.environ.get('K_COREC', '0.006,0.05,0.012').split(',')))

# ---------- helpers ----------
def sample_path(segs, n_per=24):
    pts = []
    for p0, c1, c2, p3 in segs:
        for t in np.linspace(0, 1, n_per, endpoint=False):
            pts.append((1 - t) ** 3 * p0 + 3 * (1 - t) ** 2 * t * c1 + 3 * (1 - t) * t * t * c2 + t ** 3 * p3)
    return np.array(pts)

def inside(poly, P):
    x, y = P[:, 0], P[:, 1]; res = np.zeros(len(P), bool); n = len(poly); j = n - 1
    for i in range(n):
        xi, yi = poly[i]; xj, yj = poly[j]
        cond = ((yi > y) != (yj > y)) & (x < (xj - xi) * (y - yi) / (yj - yi + 1e-12) + xi)
        res ^= cond; j = i
    return res

def edge_dist(poly, P):
    d = np.full(len(P), 1e9)
    for k in range(0, len(poly)):
        a = poly[k]; b = poly[(k + 1) % len(poly)]; ab = b - a; L = (ab ** 2).sum() + 1e-12
        t = np.clip(((P - a) @ ab) / L, 0, 1); q = a + t[:, None] * ab
        d = np.minimum(d, np.sqrt(((P - q) ** 2).sum(1)))
    return d

class Pillow:
    """height field inside a leaf outline (source px in, world z out)"""
    def __init__(self, segs, h=float(os.environ.get('K_H', 0.8)), r0=float(os.environ.get('K_R0', '80'))):   # small r0 = steep rolled edge, full top (the knit's profile)
        self.poly = sample_path(segs); self.h = h; self.r0 = r0
    def z(self, pts):
        pts = np.atleast_2d(pts); ins = inside(self.poly, pts); d = edge_dist(self.poly, pts)
        z = self.h * np.sqrt(np.clip(d / self.r0, 0, 1))
        rc = np.sqrt(((pts - C) ** 2).sum(1)); z = z + float(os.environ.get('K_DOME', '0.6')) * np.exp(-(rc / 150.0) ** 2)   # centre dome: the knit's joint is raised, not a pit
        z[~ins] = 0; return z

def pillow_mesh(name, pil, step=3):
    xs, ys = pil.poly[:, 0], pil.poly[:, 1]
    gx = np.arange(xs.min() - step, xs.max() + step, step); gy = np.arange(ys.min() - step, ys.max() + step, step)
    GX, GY = np.meshgrid(gx, gy); P = np.c_[GX.ravel(), GY.ravel()]
    ins = (inside(pil.poly, P) & (edge_dist(pil.poly, P) > 5)).reshape(GX.shape); Z = pil.z(P).reshape(GX.shape)   # inset: the body stays under the ropes
    bm = bmesh.new(); idx = {}
    for (i, j), v in np.ndenumerate(ins):
        if v: idx[(i, j)] = bm.verts.new((*W((GX[i, j], GY[i, j])), Z[i, j] * 0.85 - 0.04))
    for (i, j) in list(idx):
        q = [(i, j), (i, j + 1), (i + 1, j + 1), (i + 1, j)]
        if all(k in idx for k in q): bm.faces.new([idx[k] for k in q])
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free()
    o = bpy.data.objects.new(name, me); o.data.materials.append(M_CORE)
    for f in o.data.polygons: f.use_smooth = True
    return o

SUB = int(os.environ.get('K_SUB', 4))            # fibres per ply (0 = smooth plies)
def rope_curve(name, centre, z_of, width_of, pitch=34, plies=3, twist=1, mat=M_YARN):
    """centre: (N,2) source px polyline. Rope = `plies` helices around the centreline lying on the surface;
    with SUB>0 each ply is itself SUB thinner fibres twisted the other way (real plied yarn)."""
    # resample to ~3 px steps so the fibre twist is smooth
    seg0 = np.r_[0, np.cumsum(np.linalg.norm(np.diff(centre, axis=0), axis=1))]
    n_s = max(20, int(seg0[-1] / 3)); ss = np.linspace(0, seg0[-1], n_s)
    centre = np.c_[np.interp(ss, seg0, centre[:, 0]), np.interp(ss, seg0, centre[:, 1])]; seg = ss
    cd = bpy.data.curves.new(name, 'CURVE'); cd.dimensions = '3D'; cd.bevel_resolution = 2 if SUB else 3; cd.resolution_u = 1
    cd.use_fill_caps = True; cd.bevel_depth = 1.0
    phase0 = rng.uniform(0, math.tau)
    PO = float(os.environ.get('K_PLYOFF', 0.24)); PR = float(os.environ.get('K_PLYR', 0.21))
    for k in range(plies):
        P = []; R = []
        for i, p in enumerate(centre):
            t = seg[i] / seg[-1]; w = width_of(t); r = w * PO
            d = centre[min(i + 1, len(centre) - 1)] - centre[max(i - 1, 0)]; d = d / (np.linalg.norm(d) + 1e-9)
            n = np.array([-d[1], d[0]])
            th = phase0 + twist * math.tau * seg[i] / pitch + k * math.tau / plies
            q = p + n * r * math.cos(th); z = z_of(q) + (r * 1.15 + r * math.sin(th)) / 100.0
            x, y = W(q); P.append((x, y, z)); R.append(w * PR / 100.0)
        P = np.array(P); R = np.array(R)
        strands = []
        if SUB:
            T = np.gradient(P, axis=0); T /= np.linalg.norm(T, axis=1)[:, None] + 1e-9
            N1 = np.cross(T, [0, 0, 1]); N1 /= np.linalg.norm(N1, axis=1)[:, None] + 1e-9; N2 = np.cross(T, N1)
            for j in range(SUB):
                ph = -twist * math.tau * seg / (pitch * 0.45) + j * math.tau / SUB + k
                rs = R * 0.55
                strands.append((P + (np.cos(ph)[:, None] * N1 + np.sin(ph)[:, None] * N2) * rs[:, None], R * 0.52))
        else:
            strands.append((P, R))
        for pts, rad in strands:
            sp = cd.splines.new('POLY'); sp.points.add(len(pts) - 1)
            co = np.c_[pts, np.ones(len(pts))].ravel(); sp.points.foreach_set('co', co); sp.points.foreach_set('radius', rad)
    o = bpy.data.objects.new(name, cd); o.data.materials.append(mat)
    return o, cd

def taper_bevel(cd, centre, width_of):
    pass   # radii are set per point inside rope_curve now

def bez(P0, P1, P2, t): return (1 - t) ** 2 * P0 + 2 * (1 - t) * t * P1 + t * t * P2

TRACED = json.load(open(os.path.join(OUT, 'rope-paths.json'))) if os.environ.get('K_TRACE', '0') == '1' else None
FIELD = None
if os.environ.get('K_CURL', '1') == '1':
    _f = np.load(os.path.join(OUT, 'rope-field.npz')); FIELD = (_f['c2'], _f['s2'])
CURLT = float(os.environ.get('K_CURLT', '0.75'))
def field_dir(p):
    c2, s2 = FIELD; i = int(np.clip(p[1] / 2, 0, c2.shape[0] - 1)); j = int(np.clip(p[0] / 2, 0, c2.shape[1] - 1))
    a = 0.5 * math.atan2(s2[i, j], c2[i, j]); return np.array([math.cos(a), math.sin(a)])
def curl_to_edge(centre, pil, step=3.0, stop=float(os.environ.get('K_CURLSTOP', 24))):
    k = int(len(centre) * CURLT); head = centre[:k]; p = head[-1].astype(float); v = head[-1] - head[-2]; v = v / np.linalg.norm(v)
    out = [*head]
    for _ in range(int(float(os.environ.get('K_CURLLEN', 90)) / step)):
        d = field_dir(p); d = d if d @ v >= 0 else -d
        mom = float(os.environ.get('K_CURLMOM', 0.75)); v = (1 - mom) * d + mom * v; v = v / np.linalg.norm(v)                 # keep some momentum: a smooth bend, not a kink
        q = p + v * step
        if not inside(pil.poly, q[None])[0] or edge_dist(pil.poly, q[None])[0] < stop: break
        p = q; out.append(p.copy())
    return np.array(out)
BANDS = int(os.environ.get('K_BANDS', 2)); BANDW = float(os.environ.get('K_BANDW', 34))
# ---------- build pieces ----------
pieces = {}
def collect(name):
    col = bpy.data.collections.new(name); scene.collection.children.link(col); pieces[name] = col; return col

for q, L in vc.fit['leaves'].items():
    col = collect('leaf-' + q)
    segs, g = vc.leaf(L['p'], grow=float(os.environ.get('K_GROW', 3.0)), fr=44, notch=34)
    pil = Pillow(segs)
    col.objects.link(pillow_mesh('body-' + q, pil))
    ends = []
    for O, r, a0, d in ((g['O1'], g['r1'], g['a01'], g['d1']), (g['O2'], g['r2'], g['a02'], g['d2'])):
        n = int(os.environ.get('K_ROPES', 6)); arcw = abs(d) * r / n
        for i in range(n):
            a = a0 + d * (i + 0.5) / n; B = O + (r - 17 - BANDS * BANDW * 0.4) * np.array([math.cos(a), math.sin(a)])
            ends.append((B, O, arcw * float(os.environ.get('K_RW', '1.0'))))   # < 1: a dark groove shows between ropes
    # fill the leaf's middle (towards the notch) and both straight sides, like the knit has no gaps there
    X = g['X']; Om = (g['O1'] + g['O2']) / 2
    ends.insert(len(ends) // 2, (C + (X - C) * 0.93, Om, 40.0))
    for T, O in ((g['T1'], g['O1']), (g['T2'], g['O2'])):
        ends.insert(0 if T is g['T1'] else len(ends), (C + (T - C) * 0.95, O, 34.0))
    order = sorted(range(len(ends)), key=lambda i: -abs(i - (len(ends) - 1) / 2))
    if TRACED:   # ropes on the paths traced from the knit photo (tools/trace_ropes.py) instead of the generic fan
        TW = float(os.environ.get('K_TW', 32))
        for k, path in enumerate(TRACED['leaf-' + q]):
            centre = np.array(path, float)
            if len(centre) < 6: continue
            wof = lambda t, TW=TW: TW * (0.75 + 0.25 * min(1.0, t * 5, (1 - t) * 5))
            zf = lambda p, k=k, pil=pil: float(pil.z(np.array(p))[0]) + (k % 3) * 0.006
            o, cd = rope_curve(f'rope-{q}-{k}', centre, zf, wof, pitch=float(os.environ.get('K_PITCH', '2.0')) * TW)
            col.objects.link(o)
        order = []
    for k, i in enumerate(order):
        B, O, w_end = ends[i]
        f = i / max(1, len(ends) - 1); side = g['T1'] if f < 0.5 else g['T2']
        start = C + (side - C) * float(os.environ.get('K_SPREAD', 0.55)) * abs(1 - 2 * f) + (B - C) * 0.02   # starts spread along the inner sides
        ctrl = (start + B) / 2 + (O - (start + B) / 2) * 0.15 + rng.normal(0, 3, 2)
        centre = np.array([bez(start, ctrl, B, t) for t in np.linspace(0, 1, 90)])
        if FIELD is not None:   # version C: fan for the inner part, then bend along the knit's traced direction to the edge
            centre = curl_to_edge(centre, pil)
        wof = lambda t, w_end=w_end: w_end * (0.45 + 0.55 * t)
        # ropes later in the order sit a hair higher so the centre ropes overlap the side ropes, like the knit
        zf = lambda p, k=k, pil=pil: float(pil.z(np.array(p))[0]) + k * 0.004
        o, cd = rope_curve(f'rope-{q}-{k}', centre, zf, wof, pitch=float(os.environ.get('K_PITCH', '2.0')) * w_end)
        taper_bevel(cd, centre, wof); col.objects.link(o)
    # edge band: K_BANDS ropes that wrap the lobes along the outline (the knit's edge is rolled cord running
    # along the contour, not rope ends), inset by a true inward offset; skip the tip
    poly = pil.poly; d0 = np.linalg.norm(poly - C, axis=1); keep = d0 > 80
    idx = np.where(keep)[0]; border = poly[idx[0]: idx[-1] + 1][::2]
    tang = np.gradient(border, axis=0); tang /= np.linalg.norm(tang, axis=1)[:, None] + 1e-9
    nrm = np.c_[-tang[:, 1], tang[:, 0]]
    probe = border + nrm * 6
    if inside(pil.poly, probe).mean() < 0.5: nrm = -nrm                     # make it point inward
    for b in range(BANDS):
        dist = 17 + b * BANDW
        inset = border + nrm * dist
        inset = inset[inside(pil.poly, inset)]
        if len(inset) < 10: continue
        zb = lambda p, pil=pil, b=b: float(pil.z(np.array(p))[0]) + float(os.environ.get('K_BANDZ', 0.025)) - b * 0.01
        o, cd = rope_curve(f'band-{q}-{b}', inset, zb, lambda t: BANDW * 1.05, pitch=1.5 * BANDW)
        taper_bevel(cd, inset, lambda t: BANDW * 1.05); col.objects.link(o)

# stem: 2-ply rope down the stem path, knob at the end
col = collect('stem')
stem_centre = np.array([[512 + 2 * math.sin(t * 2.4), 470 + t * 440] for t in np.linspace(0, 1, 120)])
SW = float(os.environ.get('K_STEMW', '84')); wst = lambda t: SW + SW * 0.4 * max(0, (t - 0.8) / 0.2) ** 2
o, cd = rope_curve('stem-rope', stem_centre, lambda p: (-0.25 if p[1] < 640 else 0.0), wst, pitch=44, twist=-1)
taper_bevel(cd, stem_centre, wst); col.objects.link(o)

# knot: a small yarn ball at the joint
col = collect('knot')
bpy.ops.mesh.primitive_uv_sphere_add(radius=0.2, location=(0, 0, 0.32), segments=24, ring_count=12)
ball = bpy.context.active_object; ball.scale = (1, 1, 0.55); ball.data.materials.append(M_YARN)
for c in list(ball.users_collection): c.objects.unlink(ball)
col.objects.link(ball)
# centre star: short ropes from the joint across the four seams, so the centre reads as one convergence point
# (the knit's soft star) instead of a hard cross where the leaves meet
NSTAR = int(os.environ.get('K_STAR', '16'))
if NSTAR:
    SL = float(os.environ.get('K_STARL', '70')); SWD = float(os.environ.get('K_STARW', '20'))
    for k in range(NSTAR):
        ax = k * math.tau / NSTAR + math.pi / NSTAR          # evenly spread, never exactly on a seam
        endp = C + SL * np.array([math.cos(ax), math.sin(ax)])
        cen = np.array([C + (endp - C) * t for t in np.linspace(0.04, 1, 30)])
        zc = lambda p: float(os.environ.get('K_STARZ', 1.25)) * (0.75 + 0.25 * (1 - min(1, np.linalg.norm(np.array(p) - C) / SL)))
        o, cd = rope_curve(f'star-{k}', cen, zc, lambda t: SWD * (1 - 0.35 * t), pitch=2.0 * SWD)
        col.objects.link(o)
# seam filler: a dark yarn disc under the joint so the gaps between leaves read as creases, not background
SEAMR = float(os.environ.get('K_SEAMR', 1.3))
if SEAMR > 0:
    bpy.ops.mesh.primitive_circle_add(vertices=48, radius=SEAMR, fill_type='NGON', location=(0, 0, -0.05))
    disc = bpy.context.active_object; disc.data.materials.append(M_CORE)
    for c in list(disc.users_collection): c.objects.unlink(disc)
    col.objects.link(disc)

# ---------- wool fuzz: short hair fibres on every rope (real strands in Cycles) ----------
FUZZ = int(os.environ.get('K_FUZZ', '150000'))      # parent hairs per piece; 0 = off
if FUZZ:
    M_FUZZ = wool('fuzz', tuple(float(x) for x in os.environ.get('K_FUZZC', '0.02,0.26,0.05').split(',')))
    dg = bpy.context.evaluated_depsgraph_get()
    for pname, col in pieces.items():
        if pname == 'knot': continue
        bm = bmesh.new()
        for ob in list(col.objects):
            if ob.type != 'CURVE': continue
            me = ob.evaluated_get(dg).to_mesh(); bm.from_mesh(me); ob.evaluated_get(dg).to_mesh_clear()
        me = bpy.data.meshes.new('fuzz-' + pname); bm.to_mesh(me); bm.free()
        em = bpy.data.objects.new('fuzz-' + pname, me); col.objects.link(em)
        # fibres built directly as a Curves object (exact length/count; the particle system's length
        # setting is unreliable from a background script): FUZZ strands, 3 points each, along the surface normal
        em.hide_render = True
        me.calc_loop_triangles() if hasattr(me, 'calc_loop_triangles') else None
        n = len(me.vertices)
        if n == 0: continue
        co = np.empty(n * 3); me.vertices.foreach_get('co', co); co = co.reshape(-1, 3)
        nr = np.empty(n * 3); me.vertices.foreach_get('normal', nr); nr = nr.reshape(-1, 3)
        k = FUZZ if pname != 'stem' else FUZZ // 5
        pick = rng.integers(0, n, k); base = co[pick]; nn = nr[pick]
        L = rng.uniform(0.03, 0.09, k)[:, None] * float(os.environ.get('K_FUZZL', '1.4'))   # 3-9 px
        jit = rng.normal(0, 0.35, (k, 3)); d = nn + jit; d /= np.linalg.norm(d, axis=1)[:, None]
        bend = rng.normal(0, 0.25, (k, 3))
        p0 = base - nn * 0.004; p1 = base + d * L * 0.5; p2 = base + (d + bend) / np.linalg.norm(d + bend, axis=1)[:, None] * L
        hc = bpy.data.hair_curves.new('fibres-' + pname); hc.add_curves([3] * k)
        pts = np.stack([p0, p1, p2], 1).reshape(-1, 3)
        hc.position_data.foreach_set('vector', pts.ravel())
        rad = np.tile([1.0, 0.7, 0.2], k) * float(os.environ.get('K_FUZZR', '0.0011'))
        try: hc.attributes['radius'].data.foreach_set('value', rad)
        except Exception:
            a = hc.attributes.new('radius', 'FLOAT', 'POINT'); a.data.foreach_set('value', rad)
        hc.materials.append(M_FUZZ)
        fo = bpy.data.objects.new('fibres-' + pname, hc); col.objects.link(fo)

# ---------- render ----------
def solo(names):
    for n, c in pieces.items():
        lc = bpy.context.view_layer.layer_collection.children[n]; lc.exclude = n not in names

if '--still' in argv or not argv:
    solo(list(pieces)); scene.render.filepath = os.path.join(OUT, 'clover-full.png'); bpy.ops.render.render(write_still=True)
if '--layers' in argv:
    for n in pieces:
        solo([n]); scene.render.filepath = os.path.join(OUT, 'layers', n + '.png'); bpy.ops.render.render(write_still=True)
    solo(list(pieces))
if '--save' in argv:
    bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, 'assist-clover.blend'))
print('BLENDER_CLOVER_DONE', OUT)
