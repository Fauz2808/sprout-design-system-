"""Build the Sprout Assist review site from app/ plus the approved SSC Kids demo's CSS.

The SSC demo (ssc-kids-signup-demo/prototype/index.html) is the design authority. Its <style> block is
copied in verbatim at build time, so this prototype can never drift from it. app/app.css only adds the
Assist home (Figma A·1 14892:33659) and thin variants of SSC parts.

    python3 build.py          # writes site/
    cd site && vercel deploy --prod --yes
"""
from pathlib import Path
from datetime import date
from html import escape
import base64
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

ROUTES = ['sitter-notifications', 'carpool-notifications', 'carpool-lock-screen', 'assist', 'sports', 'summer-camps', 'summer-camps-wrong-login', 'summer-camps-robot-check', 'summer-camps-full', 'summer-camps-one-spot', 'summer-camps-site-error', 'own-sitters', 'class-families', 'night-out',
          'birthdays', 'birthday-invite', 'create-event', 'create-club', 'accounts-payments',
          'date-night-a', 'date-night-b', 'date-night-c', 'date-night-v2',
          'sitter-v3', 'sitter-v3-class', 'sitter-v3-none', 'sitter-v3-share', 'sitter-v3-share-saved', 'sitter-v3-share-none', 'date-night-v3',
          'sitter-when-a', 'sitter-when-b', 'sitter-class-chat',
          'sitter-profile',
          'playdate', 'playdate-new-time', 'playdate-cant', 'playdate-invite',
          'ui-a', 'ui-b', 'ui-c', 'pay-todo', 'happening-am', 'happening-pm',
          'book-a-sitter', 'book-a-sitter-saved', 'babysitter-lock-screen', 'plan-a-date-night', 'booked-evening', 'chat-history', 'add-account', 'assist-ongoing', 'assist-closing', 'plan-carpool-no-home', 'plan-carpool-home-saved', 'after-school', 'tutoring',
          'carpool-a', 'carpool-b', 'plan-carpool', 'plan-carpool-none', 'plan-carpool-new-time', 'plan-carpool-two-schools',
          'my-people', 'my-sitters', 'my-sitters-none', 'my-sitter', 'my-sitter-new', 'carpool-parents', 'carpool-parents-none', 'carpool-parent']

# Event dates are the source for both the calendar face and the weekday above the title.
upcoming_events = [
    ('2026-10-23', 'APEX Fun Run', ''),
    ('2026-10-23', 'APEX Fundraiser', ''),
    ('2026-10-27', 'Picture Day', ''),
    ('2026-10-30', 'Fall Festival', '5 PM–7 PM'),
    ('2026-11-03', 'No School', ''),
    ('2026-11-06', 'Book Fair', '8 AM–3 PM'),
    ('2026-11-11', 'Veterans Day Assembly', '9 AM–10 AM'),
    ('2026-11-13', 'Spirit Friday', ''),
    ('2026-11-18', '5th Grade Music Performance', '6 PM–7 PM'),
    ('2026-11-20', 'Thanksgiving Food Drive', ''),
    ('2026-12-03', 'Spelling Bee', ''),
    ('2026-12-17', 'Holiday Book Exchange', ''),
]
# Tony, 11 Dec: "add a 'see more' CTA after 8 events. My list is super long. But I want the option to look at more."
# Tony, 11 Dec (later): "just show 3 and have a show more button"
EVENTS_SHOWN = 3


def render_event_row(iso_date, title, hours, extra=False):
    day = date.fromisoformat(iso_date)
    hours_html = f'<span class="brief-event-hours">{escape(hours)}</span>' if hours else ''
    return f'''<li class="brief-event-row"{' data-more-row hidden' if extra else ''}>
        <time class="brief-date-tile" datetime="{iso_date}" aria-label="{day:%B} {day.day}">
          <img class="brief-date-art" src="/assets/illus/week.webp" alt="">
          <span class="brief-date-print" aria-hidden="true"><span class="brief-date-month">{day:%b}</span><b class="brief-date-number">{day.day}</b></span>
        </time>
        <div class="brief-event-info">
          <div class="brief-event-schedule"><span>{day:%A}</span>{hours_html}</div>
          <span class="brief-event-title">{escape(title)}</span>
        </div>
      </li>'''


def render_event_list(events, direction='bound'):
    rows = '\n'.join(render_event_row(*event, extra=i >= EVENTS_SHOWN) for i, event in enumerate(events))
    more = len(events) - EVENTS_SHOWN
    if more > 0:   # first 3, then Show more (N) opens the rest in place; Show less folds them back
        rows += (f'\n<li class="brief-events-more"><button type="button" data-events-more data-n="{more}" aria-expanded="false">'
                 f'Show more ({more})<i class="ph ph-caret-down"></i></button></li>')
    return f'<ul class="brief-events-list brief-date-{direction}">{rows}</ul>'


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
main_event_list = render_event_list(upcoming_events)
page = page.replace('<!--UPCOMING_EVENTS-->', main_event_list)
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
# Embed the current compact chat template in the flow scripts. Each phone owns its
# tab state and draft. Its existing booking cards and listeners stay in the slotted log.
chat_template = (HERE.parents[1] / 'Chat/subgroup-chat-compact.html').read_text()
chat_styles = chat_template.split('<style>', 1)[1].split('</style>', 1)[0]
chat_markup = chat_template.split('<body>', 1)[1].split('<script>', 1)[0]
chat_init = chat_template.split('<script>', 1)[1].split('initSproutThread(document);', 1)[0]
thread_markup = ('<style>' + chat_styles +
                 ':host{display:flex;flex:1;min-height:0;font:14px Inter,Arial,sans-serif;color:#193d2a}main{width:100%;height:100%}'
                 '#chat{display:flex;flex-direction:column;padding:0}::slotted(.sprout-log){flex:1;min-height:0;overflow:auto}'
                 '</style>' + chat_markup)
thread_runtime = ('(() => {\n' + chat_init +
                  '\nwindow.mountSproutThread = function(container, log, options) {'
                  'const host = document.createElement("div");'
                  'const root = host.attachShadow({mode:"open"});'
                  f'root.innerHTML = {json.dumps(thread_markup)};'
                  'root.getElementById("chat").append(document.createElement("slot"));'
                  'log.classList.add("sprout-log"); host.append(log); container.append(host);'
                  'return initSproutThread(root, {...options,log}); }; })();')
for f in ['app.css', 'app.js', 'flows.js', 'date-night.js', 'date-night-map.js', 'date-night-map.css', 'sitter-v3.js', 'sitter-v3.css', 'ui-directions.js', 'ui-directions.css']:
    shutil.copy2(APP / f, SITE / f)
(SITE / 'sitter-v3.js').write_text(thread_runtime + '\n' + (APP / 'sitter-v3.js').read_text())
# 11 Dec: the Events tab = the nearby-events prototype (Events/nearby, round 7). Rebuilt here so it is never stale,
# served at /events/ with its nav pointing back into this site. The review aside is scaffolding, so it is dropped.
import subprocess
EV = HERE.parents[1] / 'Events' / 'nearby'
subprocess.run(['python3', str(EV / 'build.py')], check=True, stdout=subprocess.DEVNULL)
shutil.copytree(HERE.parents[1] / 'Events' / 'research' / 'nearby' / 'app', SITE / 'events', dirs_exist_ok=True)
ev_page = (SITE / 'events' / 'phone.html').read_text()
# keep an empty, invisible panel the width of the home page's review panel, so the phone sits in the same spot on both tabs
# the same review panel as the home page (the NAV list in flows.js), so every flow stays one click away from Events
nav_src = re.search(r'const NAV = \[.*?\n\];', (APP / 'flows.js').read_text(), re.S).group()
home_desk = re.search(r'<aside class="desk".*?</aside>', page, re.S).group()
ev_desk = home_desk + ('<script>(() => {' + nav_src +
    'const here = "/events/"; document.getElementById("deskLinks").innerHTML = NAV.map(([group, links]) => `<li class="dk-h">${group}</li>` + links.map(([h, t, isNew]) =>'
    ' `<li><a href="${h}"${here === h ? \' aria-current="page"\' : ""}>${t}</a>${isNew ? \'<span class="dk-new">New</span>\' : ""}</li>`).join("")).join("");'
    'document.getElementById("restartBtn").onclick = () => location.reload(); })();</script>')
ev_page = re.sub(r'<aside class="desk".*?</aside>', lambda m: ev_desk, ev_page, flags=re.S)
ev_page = ev_page.replace('https://sprout-assist-tasks.vercel.app/?open=assist', '/?open=assist').replace('https://sprout-assist-tasks.vercel.app/', '/')
(SITE / 'events' / 'index.html').write_text(ev_page)
(SITE / 'events' / 'phone.html').unlink()
# Reuse the existing two-phone review in the same origin as Events and Assist.
pair = (EV / 'board.html').read_text().split('<header class="band"', 1)[0] + '</body></html>'
# Absolute, not './': Vercel's cleanUrls serves review.html at /events/review/, where './' is the review page itself.
pair = pair.replace('app/phone.html', '/events/').replace('app/assets/', '/events/assets/')
pair_css = (EV.parent / 'research' / 'style.css').read_text()
pair = pair.replace('<link rel="stylesheet" href="../style.css">', '<style>' + pair_css + '</style>')
(SITE / 'events' / 'review.html').write_text(pair)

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
(SITE / 'people-review').mkdir(exist_ok=True)   # 28 Dec: sitters and carpool parents, 8 screens side by side
(SITE / 'people-review' / 'index.html').write_text((APP / 'people-review.html').read_text())
(SITE / 'other-side' / 'index.html').write_text((APP / 'other-side.html').read_text())
(SITE / 'receiver').mkdir(exist_ok=True)

(SITE / 'sitter-reply').mkdir(exist_ok=True)
(SITE / 'sitter-reply' / 'index.html').write_text((APP / 'sitter-reply.html').read_text())
(SITE / 'sitter-profile' / 'index.html').write_text((APP / 'sitter-profile.html').read_text())
# Ahmad, 22 Nov (A): the payout link Sprout texts a booked sitter, booking first
(SITE / 'pay').mkdir(exist_ok=True)
(SITE / 'pay' / 'index.html').write_text((APP / 'sitter-pay.html').read_text())
# Tony, 16 Dec US: paying the sitter, V1 (sitter's own apps) vs V2 (through Sprout, Stripe), both phones
(SITE / 'camps-review').mkdir(exist_ok=True)   # 30 Dec (A4): account form, robot check, full, one spot, site down
(SITE / 'camps-review' / 'index.html').write_text((APP / 'camps-review.html').read_text())
(SITE / 'pay-review').mkdir(exist_ok=True)
(SITE / 'pay-review' / 'index.html').write_text((APP / 'pay-review.html').read_text())
# Ahmad, 22 Nov: the whole sitter sign-up side by side, for review
(SITE / 'sitter-signup').mkdir(exist_ok=True)
(SITE / 'sitter-signup' / 'index.html').write_text((APP / 'sitter-signup.html').read_text())
(SITE / 'ui-directions').mkdir(exist_ok=True)
(SITE / 'ui-directions' / 'index.html').write_text((APP / 'ui-review.html').read_text())
# Tony, 4 Dec: Invite parents in the weather pill's spot, if Mohit finds weather unreliable (options A/B/C)
(SITE / 'brief-top-invite').mkdir(exist_ok=True)
(SITE / 'brief-top-invite' / 'index.html').write_text((APP / 'brief-top-invite.html').read_text())
(SITE / 'brief-date-options').mkdir(exist_ok=True)
# Both tile directions use the same existing October and December event fixtures.
date_examples = [
    upcoming_events[0],
    ('2026-12-03', 'Spelling Bee', ''),
    ('2026-12-03', 'Fall Field Days', '11:45 AM–2:20 PM'),
    ('2026-12-04', 'Spirit Friday', ''),
    ('2026-12-04', 'Spirit Day – Wear Blue', ''),
]
brief_section = re.search(r'<section class="brief-upcoming".*?</section>', page, re.S).group()
comparison = (APP / 'brief-date-options.html').read_text()
for direction in ('bound', 'tab'):
    section = brief_section.replace(main_event_list, render_event_list(date_examples, direction))
    preview = SITE / 'brief-date-options' / direction
    preview.mkdir()
    (preview / 'index.html').write_text(page.replace(brief_section, section))
    comparison = comparison.replace(f'<!--DATE_LIST_{direction.upper()}-->',
                                    section.replace('brief-events-title', f'brief-events-{direction}'))
(SITE / 'brief-date-options' / 'index.html').write_text(comparison)
# K1 (18 Nov): Assist home, Uber-style services grid, current vs A vs B
(SITE / 'assist-home').mkdir(exist_ok=True)
(SITE / 'assist-home' / 'index.html').write_text((APP / 'home-review.html').read_text())
# L2 (19 Nov): the one link for Tony, every flow from its start
(SITE / 'review').mkdir(exist_ok=True)
(SITE / 'review' / 'index.html').write_text((APP / 'review.html').read_text())

# Syed’s approved Room Parents card, built from the two option 3 reference states.
# Embed the local styles and artwork so Syed can open this HTML from the handoff.
concepts = (APP / 'ride-card-concepts.html').read_text()
def comparison_part(name):
    return concepts.split(f'<!--{name}_START-->', 1)[1].split(f'<!--{name}_END-->', 1)[0].strip()

# Tony, 7 Dec: his "3rd option" was Direction B, the route map on the card (not C's short card + sheet).
ride_card = comparison_part('MAP_CARD')
sheet = comparison_part('RIDE_SHEET')
sheet = sheet.replace('<div class="sheet"><span class="grab"></span>',
                      '<dialog id="ride-details" class="sheet" aria-labelledby="ride-title">'
                      '<button class="close-sheet" aria-label="Close ride details"><span class="grab"></span></button>')
sheet = sheet.removesuffix('</div>') + '</dialog>'
# Use the approved Chatify implementation itself for the surrounding conversation.
# The ride comparison contributes only its compact card, sheet and map behavior.
compact_demo = (chat_template.replace('Miss Taylor’s Class', 'Room Parents')
                .replace('Miss Taylor Class · Sprout', 'Room Parents · Carpool ride card')
                .replace('10 members', '7 members'))
compact_demo = re.sub(r'<img class="teacher-photo"[^>]+>',
                      '<span class="group-avatar" aria-hidden="true">RP</span>', compact_demo, count=1)
# Populate the existing message component, then move the ride card below its message.
message = comparison_part('COMPACT_CHAT').split('<small>Syed Tauret</small>', 1)[1].split('</div>', 1)[0]
seed = ("portraits['Syed Tauret'] = 'assets/sitters/man.webp';\n"
        f"addMessage('Syed Tauret', {json.dumps(message)}, '7:12');\n"
        "chat.append(document.getElementById('ride-card').content);\n")
seed_start = compact_demo.index("addMessage('Jessica Lane'")
seed_end = compact_demo.index('}\nconst file=', seed_start)
compact_demo = compact_demo[:seed_start] + seed + compact_demo[seed_end:]
compact_demo = compact_demo.replace('<script>', f'<template id="ride-card">{ride_card}</template>\n<script>', 1)

# Include the ride styles without the comparison page's imitation chat chrome.
tokens = re.search(r':root\{[^}]+\}', concepts).group()
ride_styles = concepts.split('/* the ride card:', 1)[1].split('*/', 1)[1].split('/* The selected option', 1)[0]
dialog_styles = concepts.split('dialog.sheet{', 1)[1].split('</style>', 1)[0]
ride_head = ('<link rel="icon" href="data:,"><meta name="robots" content="noindex, nofollow">' +
             ''.join(re.findall(r'<link[^>]+href="https://unpkg.com/@phosphor-icons/[^>]+>', concepts)) +
             '<style>' + tokens + (APP / 'date-night-map.css').read_text() + ride_styles +
             'dialog.sheet{' + dialog_styles +
             ".ride,.sheet{--serif:Playfair,Georgia,serif}.ride{margin-left:46px}.sheet .av{border-radius:50%;background-size:cover;background-position:center}"
             ".group-avatar{display:grid;place-items:center;width:36px;height:36px;flex:none;border-radius:50%;background:var(--ink);color:white;font:600 12px Playfair,Georgia,serif}"
             '</style>')
compact_demo = compact_demo.replace('</head>', ride_head + '</head>')
ride_script = concepts[concepts.index('<script>'):]
compact_demo = compact_demo.replace('</body></html>', ride_script)
for art in ['illus/carpool.webp', 'sitters/man.webp', 'jake.webp', 'la-school.webp']:
    data = base64.b64encode((APP / 'assets' / art).read_bytes()).decode('ascii')
    compact_demo = compact_demo.replace('assets/' + art, 'data:image/webp;base64,' + data)
(SITE / 'carpool-group-chat').mkdir()
(SITE / 'carpool-group-chat' / 'index.html').write_text(compact_demo)

# Both the linked phones and Open full screen use the approved card, map and sheet.
receiver = push_demo('receiver.html').replace('<!--THREAD_RUNTIME-->', '<script>' + thread_runtime + '</script>')
ride_functions = 'function rideMap(' + ride_script.split('function rideMap(', 1)[1].split('/* End shared ride sheet */', 1)[0]
receiver_ride_styles = ('<style>@scope (.ride-thread){' +
                        (APP / 'date-night-map.css').read_text() + ride_styles + '}' +
                        'dialog.sheet{' + dialog_styles + '</style>')
receiver = receiver.replace('<!--RIDE_PARTS-->', receiver_ride_styles +
                            '<template id="ride-parts">' + ride_card + '</template>' +
                            '<script>' + ride_functions + '</script>')
(SITE / 'receiver/index.html').write_text(receiver.replace('src="assets/illus/carpool.webp"', 'src="/assets/illus/carpool.webp"'))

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
