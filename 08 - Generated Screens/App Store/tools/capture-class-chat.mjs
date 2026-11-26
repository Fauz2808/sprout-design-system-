// Captures the class chat header (back, class identity, edit, the four tabs) and the conversation from
// Chat/subgroup-chat-compact.html at 3x, for the App Store class chat slide. Re-run after the prototype changes.
// node "08 - Generated Screens/App Store/tools/capture-class-chat.mjs" --out-suffix v40 [--back clay|default]
// Writes assets/figma/class-chat-header-<suffix>.png and class-chat-thread-<suffix>.png.
import { createRequire } from 'node:module';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { homedir } from 'node:os';

const here = dirname(fileURLToPath(import.meta.url));
const root = resolve(here, '..');
const proto = resolve(root, '..', 'Chat', 'subgroup-chat-compact.html');
const args = process.argv.slice(2);
const arg = (k, d) => { const i = args.indexOf(k); return i === -1 ? d : args[i + 1]; };
const suffix = arg('--out-suffix', 'v40');
const back = arg('--back', 'clay');

const candidates = [process.env.PPTR_DIR, join(homedir(), 'Data Trainning', 'Ahmad Personal Intro'), join(homedir(), 'Data Trainning', 'kalimantan-peat-fire'), homedir()].filter(Boolean);
let puppeteer;
for (const dir of candidates) { try { puppeteer = createRequire(join(dir, 'noop.js'))('puppeteer-core'); break; } catch {} }
if (!puppeteer) { console.error('puppeteer-core not found. Set PPTR_DIR.'); process.exit(1); }

const browser = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: 'new', args: ['--force-color-profile=srgb'] });
try {
  const page = await browser.newPage();
  await page.setViewport({ width: 393, height: 852, deviceScaleFactor: 3 });
  const url = pathToFileURL(proto);
  if (back === 'clay') url.searchParams.set('back', 'clay');
  await page.goto(url.href, { waitUntil: 'networkidle0' });
  await page.evaluate(() => document.fonts.ready);
  await new Promise((r) => setTimeout(r, 400));
  const bad = await page.evaluate(() => [...document.images].filter(i => i.offsetParent && !i.naturalWidth).length);
  if (bad) console.warn('broken images:', bad);
  const box = await page.evaluate(() => {
    const r = (s) => document.querySelector(s).getBoundingClientRect();
    const h = r('header'), n = r('nav.tabs'), c = r('#chat');
    return { top: h.top, tabsBottom: n.bottom, chatTop: c.top, chatBottom: c.bottom };
  });
  const headerFile = join(root, 'assets', 'figma', `class-chat-header-${suffix}.png`);
  const threadFile = join(root, 'assets', 'figma', `class-chat-thread-${suffix}.png`);
  await page.screenshot({ path: headerFile, clip: { x: 0, y: box.top, width: 393, height: box.tabsBottom - box.top } });
  await page.screenshot({ path: threadFile, clip: { x: 0, y: box.chatTop, width: 393, height: box.chatBottom - box.chatTop } });
  console.log(JSON.stringify({ back, ...box, headerFile, threadFile }));
} finally {
  await browser.close();
}
