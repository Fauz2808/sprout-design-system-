from pathlib import Path
import numpy as np
from PIL import Image
from pymatting import estimate_alpha_cf
from scipy.ndimage import distance_transform_edt, gaussian_filter
# Regenerate the grayscale SVG mask from the approved photo and its Apple Vision cutout.
root = Path(__file__).resolve().parents[1] / 'assets/people/v20'
photo = Image.open(root/'school-morning-clean.webp').convert('RGB')
mask = Image.open(root/'school-morning-people.png').getchannel('A')
bounds = mask.getbbox()
crop = (0,max(0,bounds[1]-18),photo.width,min(photo.height,bounds[3]+18))
rgb = np.asarray(photo.crop(crop), dtype=np.float64) / 255
seed = np.asarray(mask.crop(crop)) >= 128
# Pin known interiors and background; solve only the uncertain band from the photograph.
trimap = np.full(seed.shape, .5)
trimap[distance_transform_edt(~seed) > 8] = 0.
trimap[distance_transform_edt(seed) > 8] = 1.
alpha = estimate_alpha_cf(rgb,trimap)
# Fade the outer edge of the search band to suppress stray patches of wall around fine hair.
outer = np.clip((8.0 - distance_transform_edt(~seed)) / 5.0, 0, 1)
alpha *= outer * outer * (3.0 - 2.0 * outer)
alpha = gaussian_filter(np.clip((alpha - .045) / .955, 0, 1), sigma=.45)
out = Image.new('L',photo.size)
out.paste(Image.fromarray(np.rint(255*alpha).astype('uint8')),crop[:2])
out.save(root/'school-morning-matte.png',optimize=True)
print('matte',out.size,'solved boundary pixels',np.count_nonzero(trimap==.5))
