"""Build the Plans tab prototype into the research deploy folder (Events/research/plans/).

The prototype reuses the live Assist prototype's CSS (task-first-assist/app), copied in unchanged except for
asset paths, plus the assets this tab uses. Re-run after the Assist prototype changes so the parts never drift.

    python3 build.py
    cd ../research && vercel deploy --prod --yes
"""
from pathlib import Path
import re, shutil, subprocess, sys

HERE = Path(__file__).resolve().parent                       # 08 - Generated Screens/Events/plans
ASSIST = HERE.parents[1] / 'AI Assist' / 'task-first-assist' / 'app'
OUT = HERE.parent / 'research' / 'plans'
APP = OUT / 'app'

CSS = {'ssc-base.css': ASSIST / 'assets' / 'ssc-base.css', 'app.css': ASSIST / 'app.css', 'sitter-v3.css': ASSIST / 'sitter-v3.css'}
ASSETS = ['tony.webp', 'maya.webp', 'jake.webp', 'priya.webp', 'aisha.webp', 'elena.webp',
          'assist-clover-knit.png', 'gmail.svg', 'app-icon-180.png',
          'illus/week.webp', 'illus/event.webp', 'illus/invitations.webp', 'illus/club.webp', 'illus/carpool.webp', 'illus/sitter.webp',
          'illus/date-night.webp', 'illus/camps.webp', 'illus/tutoring.webp', 'illus/sports.webp', 'illus/afterschool.webp',
          'figma/bday-cover-4.jpg', 'figma/bday-cover-5.jpg', 'figma/club-cover-3.jpg']

if OUT.exists():
    shutil.rmtree(OUT)
(APP / 'assets').mkdir(parents=True)

for name, src in CSS.items():
    css = src.read_text()
    css = re.sub(r'url\((["\']?)/assets/', r'url(\1assets/', css)
    (APP / name).write_text(css)

missing = [a for a in ASSETS if not (ASSIST / 'assets' / a).is_file()]
if missing:
    sys.exit(f'Missing assets in the Assist prototype: {missing}')
for a in ASSETS:
    dst = APP / 'assets' / a
    dst.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(ASSIST / 'assets' / a, dst)

shutil.copy2(HERE / 'app.html', APP / 'index.html')
for f in ['plans.css', 'plans.js']:
    shutil.copy2(HERE / f, APP / f)
shutil.copy2(HERE / 'board.html', OUT / 'index.html')

guard = HERE.parents[2] / 'tools' / 'ui_guard.py'
if guard.is_file():
    subprocess.run([sys.executable, str(guard), 'check', str(OUT)], check=True)
    subprocess.run([sys.executable, str(guard), 'check-icons', str(OUT)], check=True)
print(f'Built {OUT}')
