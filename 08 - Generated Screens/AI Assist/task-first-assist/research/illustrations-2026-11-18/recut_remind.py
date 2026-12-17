"""Re-cut the reminder clock from its raw render, keeping the note card so no part of the clock is missing.
Output matches the illus set: 480x480 RGBA webp, subject's long side 428 px centered (26 px margin)."""
import sys
from PIL import Image
from rembg import remove, new_session
raw, out, preview = sys.argv[1:4]
im = Image.open(raw).convert('RGB')
cut = remove(im, session=new_session('isnet-general-use'), alpha_matting=True,
             alpha_matting_foreground_threshold=240, alpha_matting_background_threshold=15, alpha_matting_erode_size=6)
a = cut.split()[3]
# drop faint shadow / haze so the bbox is the object
a = a.point(lambda v: 0 if v < 24 else v)
cut.putalpha(a)
# keep the clock + note card; drop the floating ring marks (separate small blobs), as the old cut did
import numpy as np
from scipy import ndimage
arr = np.array(a); lab, n = ndimage.label(arr > 24)
sizes = ndimage.sum(np.ones_like(arr), lab, range(1, n + 1))
keep = [i + 1 for i, s_ in enumerate(sizes) if s_ >= 0.05 * sizes.max()]
arr[~np.isin(lab, keep)] = 0
a = Image.fromarray(arr); cut.putalpha(a)
print('blobs', n, 'kept', len(keep))
bb = a.getbbox(); obj = cut.crop(bb)
k = 428 / max(obj.size)
obj = obj.resize((round(obj.width * k), round(obj.height * k)), Image.LANCZOS)
canvas = Image.new('RGBA', (480, 480), (0, 0, 0, 0))
canvas.alpha_composite(obj, ((480 - obj.width) // 2, (480 - obj.height) // 2))
canvas.save(out, 'WEBP', quality=90, method=6)
print('bbox raw', bb, 'out', canvas.split()[3].getbbox())
# preview: magenta (shows bad edges), cream, and 44 px on white card as in the header
pv = Image.new('RGB', (1440, 480), (255, 255, 255))
for i, col in enumerate([(255, 0, 255), (244, 241, 234)]):
    b = Image.new('RGBA', (480, 480), col + (255,)); b.alpha_composite(canvas); pv.paste(b.convert('RGB'), (i * 480, 0))
small = canvas.resize((132, 132), Image.LANCZOS)  # 44 px at 3x
b = Image.new('RGBA', (480, 480), (255, 255, 255, 255)); b.alpha_composite(small, (174, 174)); pv.paste(b.convert('RGB'), (960, 0))
pv.save(preview)
