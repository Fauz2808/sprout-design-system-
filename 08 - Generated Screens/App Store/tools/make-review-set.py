"""Package one exported version for review: named PNGs per size, a labelled contact sheet per size, and one ZIP.

python3 -I "08 - Generated Screens/App Store/tools/make-review-set.py" 39
Reads exports/vNN/{1..6}.png and exports/vNN/iphone-6.3/0{1..6}.png (from export-v22.mjs --version NN [--device iphone63])
and writes exports/vNN/full-set/ with "Sprout App Store - iPhone Review VNN.zip" inside.
"""
import shutil
import sys
import zipfile
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

version = sys.argv[1]
root = Path(__file__).resolve().parents[1]
src = root / "exports" / f"v{version}"
dest = src / "full-set"
names = ["Community", "Gmail", "Family Daily Brief", "Assist", "Class Chat", "Parent Profile"]
if int(version) >= 41:  # V41 (Tony, 26 Nov US): the directory before the chat
    names = ["Community", "Gmail", "Family Daily Brief", "Assist", "Parent Profile", "Class Chat"]
sizes = {"iPhone 6.9": lambda i: src / f"{i}.png", "iPhone 6.3": lambda i: src / "iphone-6.3" / f"0{i}.png"}

def font(px):
    for f in ("/System/Library/Fonts/SFNS.ttf", "/System/Library/Fonts/Helvetica.ttc"):
        try:
            return ImageFont.truetype(f, px)
        except OSError:
            pass
    return ImageFont.load_default()

if dest.exists():
    shutil.rmtree(dest)
files = []
for size, path_of in sizes.items():
    (dest / size).mkdir(parents=True)
    shots = []
    for i, name in enumerate(names, 1):
        out = dest / size / f"{i:02d} - {name}.png"
        shutil.copyfile(path_of(i), out)
        files.append(out)
        shots.append((name, Image.open(out).convert("RGB")))
    # contact sheet: six phones in a row with a label under each, like the V38 review sheets
    w, gap, top, bottom = 430, 40, 70, 70
    h = round(shots[0][1].height * w / shots[0][1].width)
    sheet = Image.new("RGB", (len(shots) * w + (len(shots) + 1) * gap, top + h + bottom), (244, 241, 234))
    draw = ImageDraw.Draw(sheet)
    draw.text((gap, 22), f"{size}″  ·  V{version}", font=font(30), fill=(30, 50, 38))
    for k, (name, im) in enumerate(shots):
        x = gap + k * (w + gap)
        sheet.paste(im.resize((w, h), Image.LANCZOS), (x, top))
        draw.text((x, top + h + 18), f"{k + 1:02d} - {name}", font=font(26), fill=(30, 50, 38))
    review = dest / f"{size} - Review.png"
    sheet.save(review, optimize=True)
    files.append(review)

zip_path = dest / f"Sprout App Store - iPhone Review V{version}.zip"
with zipfile.ZipFile(zip_path, "w", zipfile.ZIP_DEFLATED) as z:
    for f in files:
        z.write(f, f.relative_to(dest))
print(zip_path, len(files), "files")
