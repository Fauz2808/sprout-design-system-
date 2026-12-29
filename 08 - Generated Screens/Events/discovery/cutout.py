"""Cut the white background out of the generated clay art and write 480px webp + png, padded like assets/illus.
Run: python3 cutout.py   (reads art/originals/*.png, writes art/*.webp and art/*.png)"""
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
ART = Path(__file__).resolve().parent / 'art'
for src in sorted((ART / 'originals').glob('*.png')):
    a = np.asarray(Image.open(src).convert('RGB')).astype(float)
    lo, hi = a.min(2), a.max(2)
    white = (lo > 243) & (hi - lo < 8)
    lab, n = nd.label(white)
    border = set(np.unique(np.r_[lab[0], lab[-1], lab[:, 0], lab[:, -1]])) - {0}
    keep = np.isin(lab, list(border))
    for i in range(1, n + 1):                      # holes you can see through (ladder, handle, wire)
        m = lab == i
        if i not in border and m.sum() > 350 and np.median(lo[m]) > 249: keep |= m
    alpha = nd.gaussian_filter((~nd.binary_dilation(keep, iterations=2)).astype(float), 1.0)
    # un-mix the white that bled into the edge pixels
    solid = alpha > .98
    idx = nd.distance_transform_edt(~solid, return_distances=False, return_indices=True)
    rgb = np.where(solid[..., None], a, a[idx[0], idx[1]])
    im = Image.fromarray(np.dstack([rgb, alpha * 255]).round().astype('uint8'), 'RGBA')
    im = im.crop(im.getchannel('A').point(lambda v: 255 * (v > 12)).getbbox())
    side = round(max(im.size) / .92)
    sq = Image.new('RGBA', (side, side)); sq.paste(im, ((side - im.width) // 2, (side - im.height) // 2))
    out = sq.resize((480, 480), Image.LANCZOS)
    out.save(ART / f'{src.stem}.webp', quality=92, method=6); out.save(ART / f'{src.stem}.png')
    print(src.stem, 'ok')
