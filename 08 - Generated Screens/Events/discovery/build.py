"""Discovery prototype (Tony, 29 Dec 2026): events + local services your neighbors recommend.
Starts from the BUILT Events tab (Events/research/nearby/app, read only), patches the header and tab label, and adds
discovery.js / discovery.css / art. Nothing in Events/nearby or the live Assist prototype changes.

    python3 build.py        -> out/        (open over http, map tiles need a referer)
"""
from pathlib import Path
import re, shutil, subprocess, sys, time
from PIL import Image, ImageDraw
HERE = Path(__file__).resolve().parent
SRC, OUT = HERE.parent / 'research' / 'nearby' / 'app', HERE / 'out'
ILLUS = HERE.parents[1] / 'AI Assist' / 'task-first-assist' / 'app' / 'assets' / 'illus'
if OUT.exists(): shutil.rmtree(OUT)
APP = OUT / 'app'; shutil.copytree(SRC, APP); (APP / 'phone.html').unlink()

def patch(text, pairs):
    for old, new in pairs:
        if text.count(old) != 1: sys.exit(f'Patch point found {text.count(old)} times, expected 1:\n{old[:120]}')
        text = text.replace(old, new)
    return text

js = patch((APP / 'events.js').read_text(), [
    ('<span class="me" aria-hidden="true"></span>\n  <div class="mid"><b>Events</b>', '${DISC.lead()}\n  <div class="mid"><b>${DISC.title()}</b>'),
    ("${head()}${S.timeline ? '' : strip()}</header>", "${head()}${DISC.tabs('events')}${S.timeline ? '' : strip()}</header>"),
    ("location.assign('/create-event/?' + query);", "location.assign('https://sprout-assist-tasks.vercel.app/create-event/?' + query);"),
    ('\nboot();\n})();', '''
boot();
DISC.start({ sheet, toast, av, stack, esc, names, FAM, msgRow, events:EVENTS, render, dates:e => WEEK.filter(iso => onDate(e, iso)),
  week:() => new Set(WEEK.flatMap(iso => dayEvents(iso).map(e => e.id))).size, shortDay, startTxt,
  open:(id, iso) => { S.week = false; S.sel = iso; S.focus = id; render(); detail(id); } });
})();'''),
])
(APP / 'events.js').write_text(js)
page = (APP / 'index.html').read_text()
page = patch(page, [
    ('<title>Sprout · Events</title>', '<title>Sprout · Discovery</title>'),
    ('</i>Events</span>', '</i>Discovery</span>'),
    ('<div class="plans-scroll ev-scroll" id="ev"></div>', '<div class="plans-scroll ev-scroll" id="ev"></div>\n  <main class="dc" id="disc" hidden></main>'),
])
page = re.sub(r'<aside class="desk".*?</aside>\n?', '', page, flags=re.S)
page = re.sub(r'(<script src="events\.js)', r'<script src="discovery.js"></script>\n\1', page)
page = page.replace('</head>', '<link rel="stylesheet" href="discovery.css">\n</head>')
s = int(time.time())
page = re.sub(r'(discovery\.(?:js|css)|events\.js)(\?v=\d+)?"', rf'\1?v={s}"', page)
(APP / 'index.html').write_text(page)
for f in ('discovery.js', 'discovery.css'): shutil.copy2(HERE / f, APP / f)
art = APP / 'assets' / 'disc'; art.mkdir()
for n in ('neighborhood', 'plumber', 'roofer', 'electrician', 'lawn', 'renovation'): shutil.copy2(HERE / 'art' / f'{n}.webp', art)
for n in ('sitter', 'tutoring', 'week', 'messages'): shutil.copy2(ILLUS / f'{n}.webp', art)
# the round neighborhood avatar: same proportions as the Figma component Avatar / Neighborhood 17862:149176
W = 240; c = Image.new('RGBA', (W * 2, W * 2)); ImageDraw.Draw(c).ellipse((0, 0, W * 2 - 1, W * 2 - 1), fill='#e2e9e3')
i = Image.open(HERE / 'art' / 'neighborhood.png').resize((int(W * 1.6),) * 2, Image.LANCZOS); c.paste(i, (int(W * .2),) * 2, i)
c.resize((W, W), Image.LANCZOS).save(art / 'neighborhood-avatar.webp', quality=92)
shutil.copy2(HERE / 'board.html', OUT / 'index.html')
shutil.copy2(HERE.parent / 'research' / 'vercel.json', OUT / 'vercel.json')  # noindex
guard = HERE.parents[2] / 'tools' / 'ui_guard.py'
for c in ('check', 'check-icons'): subprocess.run([sys.executable, str(guard), c, str(OUT)], check=True)
print('Built', OUT)
