#!/usr/bin/env node
/* Renders the Assist home at launch scope from the Assist prototype (route /assist-ongoing/) to
   assets/figma/assist-home-launch.png at 1179 x 2556. Ahmad, 25 Nov: the Assist slide's screen had empty space /
   missing content. Launch scope (Tony, 24 Nov): Pick up where you left off + Playdate / Babysitter / Carpool;
   Date night, Birthday, "Register my kids" and "Saved details" are hidden. Rebuild the prototype first (python3 build.py there).
   Pass --plan-preview for the session-free App Store slide with two muted secondary plans.
   node "08 - Generated Screens/App Store/tools/make-assist-launch.mjs" [--plan-preview | --full-menu | --native-menu | --fresh-home] */
import { createRequire } from "node:module";
import { homedir } from "node:os";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { existsSync, readdirSync } from "node:fs";
import { spawn } from "node:child_process";
const here = dirname(fileURLToPath(import.meta.url));
const site = resolve(here, "../../AI Assist/task-first-assist/site");
const planPreview = process.argv.includes("--plan-preview");
const compactMenu = process.argv.includes("--full-menu"); // V36
const nativeMenu = process.argv.includes("--native-menu"); // V37 uses the untouched prototype.
const freshHome = process.argv.includes("--fresh-home");
const fullMenu = compactMenu || nativeMenu || freshHome;
const out = resolve(here, freshHome ? "../assets/figma/assist-fresh-home.png" : nativeMenu ? "../assets/figma/assist-native-menu.png" : compactMenu ? "../assets/figma/assist-full-menu.png" : planPreview ? "../assets/figma/assist-plan-preview.png" : "../assets/figma/assist-home-launch.png");
const PORT = 4391;
const srv = spawn("python3", ["-m", "http.server", String(PORT), "--directory", site], { stdio: "ignore" });
await new Promise((r) => setTimeout(r, 900));
const npx = join(homedir(), ".npm/_npx");
const pp = [process.env.PUPPETEER_CORE, ...(existsSync(npx) ? readdirSync(npx).map((d) => join(npx, d, "node_modules/puppeteer-core")) : [])].find((p) => p && existsSync(p));
const puppeteer = createRequire(import.meta.url)(pp);
const browser = await puppeteer.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: "new" });
try {
  const page = await browser.newPage();
  const errs = []; page.on("pageerror", (e) => errs.push(e.message));
  await page.setViewport({ width: 393, height: 852, deviceScaleFactor: 3 });
  await page.goto(`http://localhost:${PORT}/${freshHome ? "assist" : "assist-ongoing"}/`, { waitUntil: "networkidle0" });
  await new Promise((r) => setTimeout(r, 3000));
  if (freshHome && !await page.$("#sheet.on")) await page.click("#assistBtn");
  // Fit the original menu above the foreground in the App Store composition.
  // These capture-only measurements preserve the prototype's sections and tile order.
  if (compactMenu) await page.addStyleTag({ content: `
    .uhome { zoom: .72; padding: 3px 0; }
    .ugreet { margin: 0 2px; }
    .ugreet span { margin-top: 0; }
    .uhead { margin: 7px 2px 3px; }
    .uhome .ut-m, .uhome .ut-s, .uhome .ut-p.uw { height: 60px; padding-bottom: 4px; }
    .uhome .ut-m img, .uhome .ut-s img { width: 38px; height: 38px; margin-bottom: 0; }
    .uhome .ut-p.uw img { width: 49px; height: 49px; }
    .uhome .status { min-height: 0; padding-block: 4px; }
  ` });
  const info = await page.evaluate(async ({planPreview, fullMenu}) => {
    const sh = document.querySelector("#sheet"), hs = [...sh.querySelectorAll("h3.uhead")];
    if (!fullMenu) {
      for (const h of hs) if (/Register my kids|Saved details/.test(h.textContent)) { h.style.display = "none"; h.nextElementSibling.style.display = "none"; }
      const secondary = sh.querySelector(".ugrid.ug-p");
      if (planPreview) {
        const session = sh.querySelector(".going");
        if (session) {
          session.previousElementSibling.remove();
          session.remove();
        }
        // Keep the prototype’s two secondary plans visible behind the family.
        secondary.style.opacity = ".68";
      } else {
        secondary.querySelectorAll(".ut").forEach(tile => { tile.style.display = "none"; });
      }
    }
    await document.fonts.ready;
    await Promise.all([...sh.querySelectorAll(".ugrid img")].map(img => img.decode()));
    const tiles = [...sh.querySelectorAll(".ugrid .ut")].filter((t) => t.getClientRects().length).map((t) => t.textContent.trim());
    return { tiles, open: sh.classList.contains("on"), session: !!sh.querySelector(".going"), sections: hs.filter(h => h.offsetHeight).map(h => h.textContent), walletBottom: sh.querySelector("[data-wallet]").getBoundingClientRect().bottom };
  }, {planPreview, fullMenu});
  if (fullMenu && (info.session !== !freshHome || !info.open || info.tiles.length !== 9 || info.sections.length !== (freshHome ? 3 : 4) || !info.walletBottom || errs.length)) {
    throw new Error("Incomplete Assist menu: " + JSON.stringify({info, errs}));
  }
  if (planPreview && (info.session || !info.open || info.tiles.length !== 5 || errs.length)) {
    throw new Error("Unexpected Assist preview: " + JSON.stringify({ info, errs }));
  }
  await new Promise((r) => setTimeout(r, 600));
  await page.screenshot({ path: out, clip: { x: 0, y: 0, width: 393, height: 852 } });
  console.log("wrote", out, JSON.stringify(info), errs.length ? "\n" + errs.join("\n") : "");
} finally { await browser.close(); srv.kill(); }
