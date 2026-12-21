#!/usr/bin/env node
/* Onboarding Splash 1 icon flight (21 Dec 2026, Ahmad: "same animation and same design as the first App Store video screen").
   Renders App Store slide 1 of a people set (icons rising from the clover) at phone width, crops the band that sits between
   the onboarding header and the headline, fades its top edge into the cream, and writes a looping GIF for the Figma
   onboarding splash (Figma plays GIF fills in the prototype). Same frames as the store video: 12 icons, 0.4 s apart, 4.8 s loop.
   Usage (from ~/Sprout): node "08 - Generated Screens/App Store/tools/export-onboarding-splash.mjs" [--version 43] [--fps 20] [--scale 2]
   Geometry (phone points, 393 x 852 screen): the slide's clover sits at 50% (y 426). In ONB·01 the band runs y 106 (under the
   header) to y 482 (bottom of the Slide panel), with the clover at y 407, 111 pt above the headline like the store slide.
   Writes exports/onboarding-splash/: icon-flight-393x376@{scale}x.gif and frame0.png. */
import { createRequire } from 'node:module';
import { mkdirSync, rmSync, statSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { execFileSync } from 'node:child_process';
import { homedir, tmpdir } from 'node:os';

const here = dirname(fileURLToPath(import.meta.url)), root = resolve(here, '..');
const arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i > 0 ? process.argv[i + 1] : d; };
const VERSION = arg('version', '43'), FPS = +arg('fps', 20), S = +arg('scale', 2);
const CYCLE = 4.8;
const PHONE_W = 393, PHONE_H = 852;
const CLOVER_SRC = PHONE_H / 2;            // clover centre on the store slide
const BAND_TOP = 106, BAND_BOTTOM = 482, CLOVER_DST = 407; // in ONB·01
const FADE = 56;                           // pt of cream fade at the band's top edge
const CREAM = [0xf4, 0xf1, 0xea];          // color/background/default
const clipY = CLOVER_SRC - (CLOVER_DST - BAND_TOP), clipH = BAND_BOTTOM - BAND_TOP;
const out = join(root, 'exports', 'onboarding-splash');
mkdirSync(out, { recursive: true });

let puppeteer;
for (const d of [process.env.PPTR_DIR, join(homedir(), 'Data Trainning', 'Ahmad Personal Intro'), join(homedir(), 'Data Trainning', 'kalimantan-peat-fire'), homedir()].filter(Boolean)) { try { puppeteer = createRequire(join(d, 'noop.js'))('puppeteer-core'); break; } catch {} }
if (!puppeteer) { console.error('puppeteer-core not found. Set PPTR_DIR.'); process.exit(1); }

const W = PHONE_W * S, H = PHONE_H * S, frames = Math.round(CYCLE * FPS);
const dir = join(tmpdir(), `sprout-onb-splash-${process.pid}`);
mkdirSync(dir, { recursive: true });
const browser = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new', args: ['--force-color-profile=srgb'] });
try {
  const page = await browser.newPage();
  await page.setViewport({ width: W, height: H, deviceScaleFactor: 1 });
  const url = pathToFileURL(join(root, `screenshots-v${VERSION}-people.html`));
  url.searchParams.set('export', 1); url.searchParams.set('w', W); url.searchParams.set('h', H);
  await page.goto(url.href, { waitUntil: 'networkidle0', timeout: 90000 });
  await page.waitForFunction(() => window.__ready);
  await page.evaluate(() => document.fonts.ready);
  const n = await page.evaluate(() => {
    document.body.classList.remove('export-still');
    document.querySelectorAll('.head').forEach((e) => e.remove()); // the headline stays live text in Figma
    const a = document.getAnimations(); a.forEach((x) => x.pause()); return a.length;
  });
  if (n !== 12) throw new Error(`expected 12 icon animations on slide 1, found ${n}`);
  for (let k = 0; k < frames; k++) {
    await page.evaluate((ms) => { document.getAnimations().forEach((a) => { a.currentTime = ms; }); return new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))); }, (k * 1000) / FPS);
    await page.screenshot({ path: join(dir, `f${String(k).padStart(4, '0')}.png`), clip: { x: 0, y: clipY * S, width: W, height: clipH * S } });
  }
} finally {
  await Promise.race([browser.close(), new Promise((r) => setTimeout(r, 5000))]);
}

// top fade into the cream so icons leave under the header instead of being cut by the band edge
execFileSync('python3', ['-I', '-c', `import sys, glob
from PIL import Image
fade, cream = int(sys.argv[2]), tuple(int(x) for x in sys.argv[3].split(','))
mask = None
for f in sorted(glob.glob(sys.argv[1] + '/f*.png')):
    im = Image.open(f).convert('RGB')
    if mask is None:
        mask = Image.new('L', im.size, 0)
        for y in range(fade):
            t = y / fade; a = round(255 * (1 - t * t * (3 - 2 * t)))
            mask.paste(a, (0, y, im.width, y + 1))
    im.paste(Image.new('RGB', im.size, cream), (0, 0), mask)
    im.save(f)`, dir, String(FADE * S), CREAM.join(',')]);

const gif = join(out, `icon-flight-393x376@${S}x.gif`);
execFileSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', String(FPS), '-i', join(dir, 'f%04d.png'), '-vf',
  'split[a][b];[a]palettegen=max_colors=256:stats_mode=full:reserve_transparent=0[p];[b][p]paletteuse=dither=bayer:bayer_scale=5:diff_mode=rectangle',
  '-loop', '0', gif]);
execFileSync('gifsicle', ['-O3', '--no-warnings', '-b', gif]);
execFileSync('cp', [join(dir, 'f0000.png'), join(out, 'frame0.png')]);
rmSync(dir, { recursive: true, force: true });
const mb = statSync(gif).size / 1e6;
console.log(`${gif.split('/exports/')[1]} ${W}x${clipH * S}, ${frames} frames @ ${FPS} fps, ${mb.toFixed(1)} MB${mb > 10 ? '  OVER the 10 MB Figma upload cap, use --scale 1.5 or --fps 15' : ''}`);
