"""Build the Sprout Assist review site from app/ plus the approved SSC Kids demo's CSS.

The SSC demo (ssc-kids-signup-demo/prototype/index.html) is the design authority. Its <style> block is
copied in verbatim at build time, so this prototype can never drift from it. app/app.css only adds the
Assist home (Figma A·1 14892:33659) and thin variants of SSC parts.

    python3 build.py          # writes site/
    cd site && vercel deploy --prod --yes
"""
from pathlib import Path
import json, re, shutil, subprocess, sys
from io import BytesIO
from PIL import Image

HERE = Path(__file__).resolve().parent
APP = HERE / 'app'
SSC = HERE.parent / 'ssc-kids-signup-demo/prototype/index.html'
SITE = HERE / 'site'

# Older cards, History and the standalone maps still request these PNG URLs.
# Generate their artwork from the same masters as the current Daily Brief.
for old_name, illustration in {
    'event': 'week', 'calendar-check': 'week', 'week': 'week',
    'birthday': 'event', 'tutoring': 'tutoring',
}.items():
    legacy_png = APP / 'assets' / 'clay' / f'{old_name}.png'
    png = BytesIO()
    with Image.open(APP / 'assets' / 'illus' / f'{illustration}.webp') as master:
        master.save(png, format='PNG')
    if not legacy_png.exists() or legacy_png.read_bytes() != png.getvalue():
        legacy_png.write_bytes(png.getvalue())

icon_guard = HERE.parents[2] / 'tools' / 'ui_guard.py'
if icon_guard.is_file():
    subprocess.run([sys.executable, str(icon_guard), 'check-icons', str(APP)], check=True)

ROUTES = ['sitter-notifications', 'carpool-notifications', 'assist', 'sports', 'summer-camps', 'own-sitters', 'class-families', 'night-out',
          'birthdays', 'birthday-invite', 'create-event', 'create-club', 'accounts-payments',
          'date-night-a', 'date-night-b', 'date-night-c', 'date-night-v2',
          'sitter-v3', 'sitter-v3-class', 'sitter-v3-none', 'sitter-v3-share', 'sitter-v3-share-saved', 'sitter-v3-share-none', 'date-night-v3',
          'sitter-when-a', 'sitter-when-b', 'sitter-class-chat',
          'sitter-profile',
          'playdate', 'playdate-new-time', 'playdate-cant', 'playdate-invite',
          'ui-a', 'ui-b', 'ui-c', 'pay-todo', 'happening-am', 'happening-pm',
          'book-a-sitter', 'book-a-sitter-saved', 'plan-a-date-night', 'booked-evening', 'chat-history', 'add-account', 'assist-ongoing', 'assist-closing', 'plan-carpool-no-home', 'plan-carpool-home-saved', 'after-school', 'tutoring',
          'carpool-a', 'carpool-b', 'plan-carpool', 'plan-carpool-none', 'plan-carpool-new-time', 'plan-carpool-two-schools']

# The design checkout has the approved SSC demo. The engineering handoff carries its CSS.
ssc_styles = APP / 'assets' / 'ssc-base.css'
if SSC.is_file():
    css = re.search(r'<style>(.*?)</style>', SSC.read_text(), re.S).group(1)
    if not ssc_styles.exists() or ssc_styles.read_bytes() != css.encode('utf-8'):
        ssc_styles.write_bytes(css.encode('utf-8'))
else:
    css = ssc_styles.read_text()
css = css.replace('url(assets/', 'url(/assets/')
page = (APP / 'index.html').read_text().replace('<!--SSC_CSS-->', '<style>\n/* copied from ssc-kids-signup-demo/prototype/index.html */' + css + '</style>')
import time
v = str(int(time.time()))
for f in ['app.css', 'app.js', 'flows.js', 'date-night.js', 'date-night-map.js', 'date-night-map.css', 'sitter-v3.js', 'sitter-v3.css', 'ui-directions.js', 'ui-directions.css', 'assets/navbar-motion.js', 'assets/navbar-motion.css']:
    page = page.replace(f'"/{f}"', f'"/{f}?v={v}"')

# clean rebuild, keep the Vercel project link
keep = SITE / '.vercel'
if SITE.exists():
    for p in SITE.iterdir():
        if p != keep:
            shutil.rmtree(p) if p.is_dir() else p.unlink()
SITE.mkdir(exist_ok=True)
(SITE / 'index.html').write_text(page)
for r in ROUTES:
    (SITE / r).mkdir(exist_ok=True)
    (SITE / r / 'index.html').write_text(page)
# J4: publish only the class chat chrome, without the conversation in the reference.
with Image.open(HERE / 'research/ref-2026-11-18/class-chat-CHAT-10-8728-99165.png') as chat:
    chat.crop((0, 0, 393, 265)).save(SITE / 'sitter-class-chat/header.png')
    chat.crop((0, 750, 393, 852)).save(SITE / 'sitter-class-chat/composer.png')
for f in ['app.css', 'app.js', 'flows.js', 'date-night.js', 'date-night-map.js', 'date-night-map.css', 'sitter-v3.js', 'sitter-v3.css', 'ui-directions.js', 'ui-directions.css']:
    shutil.copy2(APP / f, SITE / f)
# B3 review: the three date night directions side by side
(SITE / 'date-night').mkdir(exist_ok=True)
# The self-contained review phones use the same lock-screen component as the app.
push_js = (APP / 'sitter-v3.js').read_text().split('/* SPROUT_PUSH_MARKUP_START */')[1].split('/* SPROUT_PUSH_MARKUP_END */')[0]
push_css = (APP / 'sitter-v3.css').read_text().split('/* Ahmad, 22 Nov: lock-screen push')[1]
push_css = push_css.split('*/', 1)[1].split('/* Ahmad, 22 Nov: the Live Activity track')[0]
def push_demo(filename):
    return (APP / filename).read_text().replace('<!--SHARED_PUSH-->', f'<style>{push_css}</style>\n<script>{push_js}</script>')

(SITE / 'date-night-live').mkdir(exist_ok=True)
(SITE / 'date-night-live' / 'index.html').write_text(push_demo('live-night.html'))
(SITE / 'assist-map').mkdir(exist_ok=True)
(SITE / 'assist-map' / 'index.html').write_text((APP / 'assist-map.html').read_text())
if (APP / 'sprout-map.html').exists():   # I1 (17 Nov): whole-Sprout map; data is generated by tools/build-sprout-map.py
    (SITE / 'sprout-map').mkdir(exist_ok=True)
    (SITE / 'sprout-map' / 'index.html').write_text((APP / 'sprout-map.html').read_text())
    if (APP / 'sprout-map-data.js').exists(): shutil.copy2(APP / 'sprout-map-data.js', SITE / 'sprout-map-data.js')
# 20 Nov (Ahmad): both sides of a request, for presenting; /receiver/?v=... is the other parent's (or sitter's) phone
(SITE / 'other-side').mkdir(exist_ok=True)
(SITE / 'other-side' / 'index.html').write_text((APP / 'other-side.html').read_text())
(SITE / 'receiver').mkdir(exist_ok=True)
(SITE / 'receiver' / 'index.html').write_text(push_demo('receiver.html'))
(SITE / 'sitter-reply').mkdir(exist_ok=True)
(SITE / 'sitter-reply' / 'index.html').write_text((APP / 'sitter-reply.html').read_text())
(SITE / 'sitter-profile' / 'index.html').write_text((APP / 'sitter-profile.html').read_text())
# Ahmad, 22 Nov (A): the payout link Sprout texts a booked sitter, booking first
(SITE / 'pay').mkdir(exist_ok=True)
(SITE / 'pay' / 'index.html').write_text((APP / 'sitter-pay.html').read_text())
# Ahmad, 22 Nov: the whole sitter sign-up side by side, for review
(SITE / 'sitter-signup').mkdir(exist_ok=True)
(SITE / 'sitter-signup' / 'index.html').write_text((APP / 'sitter-signup.html').read_text())
(SITE / 'ui-directions').mkdir(exist_ok=True)
(SITE / 'ui-directions' / 'index.html').write_text((APP / 'ui-review.html').read_text())
(SITE / 'brief-date-options').mkdir(exist_ok=True)
shutil.copy2(APP / 'brief-date-options.html', SITE / 'brief-date-options' / 'index.html')
# K1 (18 Nov): Assist home, Uber-style services grid, current vs A vs B
(SITE / 'assist-home').mkdir(exist_ok=True)
(SITE / 'assist-home' / 'index.html').write_text((APP / 'home-review.html').read_text())
# L2 (19 Nov): the one link for Tony, every flow from its start
(SITE / 'review').mkdir(exist_ok=True)
(SITE / 'review' / 'index.html').write_text((APP / 'review.html').read_text())
# M3 (19 Nov): carpool directions A + B side by side, review only until Ahmad picks one
(SITE / 'carpool').mkdir(exist_ok=True)
(SITE / 'carpool' / 'index.html').write_text((APP / 'carpool-review.html').read_text())
# Ahmad (19 Nov): the pre-M2 page with every review state, private, not linked from /review/
(SITE / 'review-all').mkdir(exist_ok=True)
(SITE / 'review-all' / 'index.html').write_text((APP / 'review-all.html').read_text())
(SITE / 'sitter-date-night').mkdir(exist_ok=True)
(SITE / 'sitter-date-night' / 'index.html').write_text((APP / 'sitter-review.html').read_text())
(SITE / 'date-night' / 'index.html').write_text((APP / 'date-night-review.html').read_text().replace('?v=0', '?v=' + v))
shutil.copytree(APP / 'assets', SITE / 'assets')
# A1 (1 Dec): the Lottie clover, copied from its source so the two can never drift; /nav-compare/ = current vs Lottie in the real tab bar
shutil.copy2(HERE.parent.parent / 'Home' / 'assist-tab-motion' / 'lottie' / 'assist-clover.json', SITE / 'assets' / 'assist-clover-lottie.json')
shutil.copy2(HERE.parent.parent / 'Home' / 'assist-tab-motion' / 'lottie' / 'assist-clover-vector.json', SITE / 'assets' / 'assist-clover-vector-lottie.json')
shutil.copy2(HERE.parent.parent / 'Home' / 'assist-tab-motion' / 'lottie' / 'assist-clover-blender.json', SITE / 'assets' / 'assist-clover-blender-lottie.json')
(SITE / 'nav-compare').mkdir(exist_ok=True)
(SITE / 'nav-compare' / 'index.html').write_text((APP / 'nav-compare.html').read_text())
(SITE / 'vercel.json').write_text(json.dumps({'cleanUrls': True, 'trailingSlash': True,
    'headers': [{'source': '/(.*)', 'headers': [{'key': 'X-Robots-Tag', 'value': 'noindex, nofollow'}]}]}))
print(f'Built {SITE}: {len(ROUTES) + 1} routes')
