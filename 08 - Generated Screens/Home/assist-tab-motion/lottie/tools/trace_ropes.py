"""Trace the knit photo's rope layout into rope centre paths (Blender route, 1 Dec).

1. Direction field: structure tensor of the knit PNG at rope scale -> yarn direction at every pixel
   (perpendicular to the dominant gradient; the long rope grooves dominate at sigma ~ 9 px).
2. Per leaf (fitted heart outlines, same as every other route): evenly spaced streamlines of that field
   (Jobard-Lefer style seeding, separation DSEP px), so ropes run where the knit's ropes run.
Output: build/blender/rope-paths.json {leaf-xx: [[x,y],...] polylines in 1024 source px}
        build/blender/rope-paths-overlay.png (paths drawn over the knit, for checking).
  python3 tools/trace_ropes.py [--dsep 30] [--sigma 9]
"""
import json, math, os, sys, importlib.util
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as ndi

HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.dirname(HERE)
spec = importlib.util.spec_from_file_location('vc', os.path.join(HERE, 'vector_clover.py'))
vc = importlib.util.module_from_spec(spec); spec.loader.exec_module(vc)
arg = lambda k, d: float(sys.argv[sys.argv.index(k) + 1]) if k in sys.argv else d
DSEP = arg('--dsep', 30.0); SIGMA = arg('--sigma', 9.0); STEP = 2.0
SRC = os.path.join(ROOT, '..', 'assets', 'assist-clover-ahmad-1024.png')
OUT = os.path.join(ROOT, 'build', 'blender'); os.makedirs(OUT, exist_ok=True)

im = np.array(Image.open(SRC).convert('RGBA')).astype(float)
L = im[:, :, :3] @ [0.2126, 0.7152, 0.0722]; A = im[:, :, 3] / 255
L = ndi.gaussian_filter(L, 1.2)
gx = ndi.sobel(L, 1); gy = ndi.sobel(L, 0)
J11 = ndi.gaussian_filter(gx * gx, SIGMA); J22 = ndi.gaussian_filter(gy * gy, SIGMA); J12 = ndi.gaussian_filter(gx * gy, SIGMA)
# doubled-angle field of the ROPE direction (gradient angle + 90 deg)
phi = 0.5 * np.arctan2(2 * J12, J11 - J22) + math.pi / 2
C2, S2 = np.cos(2 * phi), np.sin(2 * phi)
coh = np.sqrt((J11 - J22) ** 2 + 4 * J12 ** 2) / (J11 + J22 + 1e-9)

def field(x, y):
    c = ndi.map_coordinates(C2, [[y], [x]], order=1)[0]; s = ndi.map_coordinates(S2, [[y], [x]], order=1)[0]
    a = 0.5 * math.atan2(s, c); return np.array([math.cos(a), math.sin(a)])

def leaf_mask(segs):
    pts = vc_sample(segs); from matplotlib.path import Path
    yy, xx = np.mgrid[0:1024, 0:1024]; m = Path(pts).contains_points(np.c_[xx.ravel(), yy.ravel()]).reshape(1024, 1024)
    return m, pts
def vc_sample(segs, n=24):
    out = []
    for p0, c1, c2, p3 in segs:
        for t in np.linspace(0, 1, n, endpoint=False):
            out.append((1 - t) ** 3 * p0 + 3 * (1 - t) ** 2 * t * c1 + 3 * (1 - t) * t * t * c2 + t ** 3 * p3)
    return np.array(out)

paths = {}; overlay = Image.open(SRC).convert('RGBA'); bg = Image.new('RGBA', overlay.size, (244, 241, 234, 255)); bg.alpha_composite(overlay)
draw = ImageDraw.Draw(bg)
for q, Lf in vc.fit['leaves'].items():
    segs, g = vc.leaf(Lf['p'], grow=0.0)
    mask, poly = leaf_mask(segs)
    inner = ndi.binary_erosion(mask, iterations=5)
    occ = np.zeros((1024 // 4 + 1, 1024 // 4 + 1), np.int32) - 1          # occupancy grid (4 px cells) -> line id
    lines = []
    def near(p, d, own=-1):
        r = int(math.ceil(d / 4)); cx, cy = int(p[0] // 4), int(p[1] // 4)
        for yy in range(max(0, cy - r), min(occ.shape[0], cy + r + 1)):
            for xx in range(max(0, cx - r), min(occ.shape[1], cx + r + 1)):
                lid = occ[yy, xx]
                if lid >= 0 and lid != own:
                    for qpt in lines[lid][::2]:
                        if (qpt[0] - p[0]) ** 2 + (qpt[1] - p[1]) ** 2 < d * d: return True
        return False
    def trace2(seed, lid):
        halves = []
        for sgn in (1, -1):
            p = np.array(seed, float); v = field(*p) * sgn; pts = []
            for _ in range(600):
                k1 = field(*p); k1 = k1 if k1 @ v >= 0 else -k1
                mid = p + k1 * STEP / 2; k2 = field(*mid); k2 = k2 if k2 @ k1 >= 0 else -k2
                p = p + k2 * STEP; v = k2
                xi, yi = int(round(p[0])), int(round(p[1]))
                if not (0 <= xi < 1024 and 0 <= yi < 1024) or not inner[yi, xi]: break
                if near(p, DSEP * float(os.environ.get('T_STOP', 0.5)), lid): break
                pts.append(p.copy())
            halves.append(pts)
        return halves[1][::-1] + [np.array(seed, float)] + halves[0]
    # first seed: the leaf's lobe-centre midpoint (well inside)
    queue = [(g['O1'] + g['O2']) / 2]
    for O in (g['O1'], g['O2']): queue.append(O)
    while queue:
        sd = queue.pop(0); xi, yi = int(sd[0]), int(sd[1])
        if not (0 <= xi < 1024 and 0 <= yi < 1024) or not inner[yi, xi] or near(sd, DSEP * 0.9): continue
        lid = len(lines); line = trace2(sd, lid)
        if len(line) * STEP < 50: continue
        line = np.array(line); lines.append(line)
        for pt in line: occ[int(pt[1] // 4), int(pt[0] // 4)] = lid
        # new seeds at +-DSEP perpendicular along the line
        for i in range(0, len(line), 6):
            t = line[min(i + 1, len(line) - 1)] - line[max(i - 1, 0)]; t = t / (np.linalg.norm(t) + 1e-9); n = np.array([-t[1], t[0]])
            queue.append(line[i] + n * DSEP); queue.append(line[i] - n * DSEP)
    # smooth + thin each line for Blender
    out = []
    for ln in lines:
        sm = np.c_[ndi.gaussian_filter1d(ln[:, 0], 3, mode='nearest'), ndi.gaussian_filter1d(ln[:, 1], 3, mode='nearest')][::2]
        out.append([[round(float(a), 1), round(float(b), 1)] for a, b in sm])
        draw.line([tuple(p) for p in sm], fill=(255, 40, 160, 255), width=3)
    paths['leaf-' + q] = out
    print(q, len(out), 'ropes, mean length', round(float(np.mean([len(o) * STEP * 2 for o in out])), 1), 'px')
json.dump(paths, open(os.path.join(OUT, 'rope-paths.json'), 'w'))
# the direction field itself (doubled-angle form, 2 px grid) for blender_clover.py's edge curl (version C)
np.savez_compressed(os.path.join(OUT, 'rope-field.npz'), c2=C2[::2, ::2].astype(np.float32), s2=S2[::2, ::2].astype(np.float32))
bg.save(os.path.join(OUT, 'rope-paths-overlay.png'))
print('coherence inside clover (median):', round(float(np.median(coh[A > 0.9])), 2))
