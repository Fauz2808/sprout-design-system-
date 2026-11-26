#!/usr/bin/env node
/* Photographs home-v3.html (website v3, Tony's copy & design brief, 24 Nov) at each scroll stage: the hero (with its
   profile chips), the mental-load scene in both states plus an open to-do sheet, Assist, Community and the close.
   Desktop 1440 x 900 and phone 393 x 852.
   Fails (non-zero exit) on horizontal overflow, page errors, a hero without its photo, a brief row still hidden once
   the scroll has landed, or (desktop) the phone overlapping the section copy.
   Usage: node review/home-v3-shots.mjs [url] [outDir]
   Default url: home-v3.html from disk (file://). */
import { createRequire } from "node:module";
import { homedir } from "node:os";
import { join, resolve, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { mkdirSync, existsSync, readdirSync, readFileSync } from "node:fs";

const here = dirname(fileURLToPath(import.meta.url));
const url = process.argv[2] || pathToFileURL(resolve(here, "../home-v3.html")).href;
const out = resolve(process.argv[3] || join(here, "shots/home-v3"));
mkdirSync(out, { recursive: true });
const npx = join(homedir(), ".npm/_npx");
const pp = [process.env.PUPPETEER_CORE, ...(existsSync(npx) ? readdirSync(npx).map((d) => join(npx, d, "node_modules/puppeteer-core")) : [])].find((p) => p && existsSync(p));
const puppeteer = createRequire(import.meta.url)(pp);
const browser = await puppeteer.launch({ executablePath: "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", headless: "new", args: ["--hide-scrollbars"] });
let bad = 0;
const fail = (m) => { bad++; console.log("  FAIL " + m); };
for (const [label, w, h, mobile] of [["desktop", 1440, 900, false], ["phone", 393, 852, true]]) {
  const page = await browser.newPage();
  const errs = [];
  page.on("pageerror", (e) => errs.push(e.message));
  page.on("requestfailed", (r) => { if (!r.url().endsWith("live.json")) errs.push("failed " + r.url()); });
  await page.setViewport({ width: w, height: h, deviceScaleFactor: mobile ? 2 : 1, isMobile: mobile, hasTouch: mobile });
  await page.goto(url, { waitUntil: "networkidle0", timeout: 60000 });
  await new Promise((r) => setTimeout(r, 2600));
  const shot = async (name) => page.screenshot({ path: join(out, `${label}-${name}.png`) });
  await shot("00-hero");
  const photo = await page.evaluate(() => { const e = document.querySelector(".hero2 .photo"); if (!e) return "missing"; const r = e.getBoundingClientRect(); return getComputedStyle(e).backgroundImage.includes("hero-dropoff") && r.width > 100 && r.height > 100 ? "ok" : "no image"; });
  if (photo !== "ok") fail(`${label}: the hero photo is ${photo}`);
  const secs = await page.evaluate(() => Object.fromEntries(["problem", "brief", "assist", "community", "join"].map((id) => { const e = document.getElementById(id); return [id, [e.offsetTop, e.offsetHeight]]; })));
  const stops = [["01-problem", "problem", 0], ["02-brief", "brief", 0], ["03-sheet", "brief", 0],
    ["04-assist", "assist", 0], ["05-community", "community", 0], ["06-close", "join", 0]];
  await page.evaluate(() => (document.documentElement.style.scrollBehavior = "auto"));
  for (const [name, id, f] of stops) {
    const [top, hgt] = secs[id];
    await page.evaluate((y) => window.scrollTo({ top: y, behavior: "instant" }), top + f * Math.max(0, hgt - h) - (f === 0 ? 64 : 0));
    await new Promise((r) => setTimeout(r, 1800));
    if (name === "03-sheet") { await page.click(".st-todo .tx"); await new Promise((r) => setTimeout(r, 800)); }
    await shot(name);
    if (name === "01-problem") {
      const cycle = await page.evaluate(async () => {
        const slots = [...document.querySelectorAll(".pop-slot")];
        const positions = slots.map(slot => slot.getBoundingClientRect());
        const messages = new Set();
        const until = performance.now() + 27000;
        let stacked = false, moved = false;
        do {
          slots.forEach((slot, i) => {
            const rect = slot.getBoundingClientRect(), initial = positions[i];
            if (rect.x !== initial.x || rect.y !== initial.y || rect.height !== initial.height) moved = true;
            const visible = [...slot.children].filter(note => Number(getComputedStyle(note).opacity) > .01);
            if (visible.length > 1) stacked = true;
            visible.forEach(note => messages.add(note.textContent));
          });
          await new Promise(resolve => setTimeout(resolve, 50));
        } while (messages.size < document.querySelectorAll(".pop").length && performance.now() < until);
        const overlap = positions.some((a, i) => positions.slice(i + 1).some(b =>
          a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top));
        return {slots: slots.length, read: messages.size, total: document.querySelectorAll(".pop").length, stacked, moved, overlap};
      });
      if (cycle.slots !== (mobile ? 2 : 4) || cycle.read !== cycle.total || cycle.stacked || cycle.moved || cycle.overlap)
        fail(`${label}: notification cycle ${JSON.stringify(cycle)}`);
      await page.emulateMediaFeatures([{name: "prefers-reduced-motion", value: "reduce"}]);
      const selection = () => page.$$eval(".pop.current", notes => notes.map(note => note.textContent).join("|"));
      const still = await selection();
      await new Promise(resolve => setTimeout(resolve, 3400));
      if (still !== await selection()) fail(`${label}: notifications moved with reduced motion enabled`);
      await page.emulateMediaFeatures([]);
    }
    if (name === "02-brief") {
      const op = await page.evaluate(() => Number(getComputedStyle(document.querySelector(".story-phone")).opacity));
      if (op < 0.95) fail(`${label}: the Daily Brief phone is not visible`);
      if (!mobile) {
        const overlap = await page.evaluate(() => { const a = document.querySelector(".story-phone").getBoundingClientRect(), b = document.querySelector(".sc-b").getBoundingClientRect(); return a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom; });
        if (overlap) fail("desktop: the phone overlaps the brief copy");
      }
      const clip = await page.evaluate(() => { const nav = document.querySelector(".st-brief .dock-clover").getBoundingClientRect(), last = (document.querySelector(".st-brief .st-msgs") || [...document.querySelectorAll(".st-brief .db2-card")].pop()).getBoundingClientRect(); return last.bottom > nav.top + 1 ? "the last card runs under the tab bar" : ""; });
      if (clip) fail(`${label}: ${clip}`);
    }
    if (name === "04-assist") {
      const headingFirst = await page.$eval("#assist", (section, mobile) => {
        const heading = section.querySelector("h2").getBoundingClientRect();
        const tiles = section.querySelector(".sly-tiles, .plate-tiles").getBoundingClientRect();
        return heading.height > 0 && (!mobile || heading.bottom <= tiles.top);
      }, mobile);
      if (!headingFirst) fail(`${label}: Assist heading missing above tiles`);
      if (await page.$("#assist .film")) {
        const position = await page.evaluate(() => scrollY);
        await page.waitForFunction(() => document.querySelector("[data-step-cap]").dataset.k === "1", { timeout: 20000 });
        await page.waitForFunction(() => document.querySelector(".film iframe")?.contentDocument?.body.textContent.includes("Priya drives Jake"), { timeout: 22000 });
        if (await page.evaluate(() => scrollY) !== position) fail(`${label}: Assist moved the page during playback`);
      }
    }
    if (name === "05-community") {
      for (const row of await page.$$(".dir-row")) {
        const name = await row.$eval("b", el => el.textContent);
        const kids = await row.$$eval(".kids i", els => els.map(el => el.textContent.split(" · ")[0]));
        await row.click();
        await page.waitForSelector(".parent-dialog[open]");
        const profileKids = await page.$$eval(".family-kids b", els => els.map(el => el.textContent));
        if (name !== await page.$eval("#parent-name", el => el.textContent) || kids.join() !== profileKids.join())
          fail(`${label}: incorrect family for ${name}`);
        await page.click("[data-message-parent]");
        const log = ".thread-messages";
        if ((await page.$eval(log, el => el.textContent)).includes("Checking this conversation"))
          fail(`${label}: a message appeared in another parent’s conversation`);
        await page.type(".thread-composer input", "Checking this conversation");
        await page.click(".thread-composer button");
        if (await page.$eval(log + " p:last-child", el => el.textContent) !== "Checking this conversation")
          fail(`${label}: local message missing for ${name}`);
        await page.click(".parent-back");
        await page.click("[data-close-profile]");
      }
    }
    if (name === "03-sheet") {
      const rows = await page.$$(".st-todo .tx");
      if (rows.length !== 2 || await page.$$eval(".db2-todo .th .pair i", faces => new Set(faces.map(f => f.style.backgroundImage)).size) !== 2)
        fail(`${label}: expected two school forms and two parent photos`);
      const inviteFits = await page.$eval(".st-brief .db2-inv", el => el.getBoundingClientRect().bottom < document.querySelector(".st-brief .dock-clover").getBoundingClientRect().top);
      if (!inviteFits) fail(`${label}: invitation overlaps navigation`);
      for (const [i, form] of ["picture-day-order-form.pdf", "museum-permission-slip.pdf"].entries()) {
        if (i) {
          await rows[i].click();
          await page.waitForSelector(".sheet-on");
          await new Promise(resolve => setTimeout(resolve, 480));
        }
        const details = await page.$eval("[data-sheet]", e => ({
          href: e.querySelector("a").href, title: e.querySelector("h3").textContent,
          summary: e.querySelectorAll("li").length
        }));
        if (!details.href.endsWith(form) || !details.summary || details.title !== await rows[i].$eval("b", e => e.textContent))
          fail(`${label}: incorrect details for ${form}`);
        const newTab = browser.waitForTarget(target => target.url() === details.href, {timeout: 10000});
        await page.click(".td-sheet a");
        const attachment = await (await newTab).page();
        const bytes = details.href.startsWith("file:") ? readFileSync(fileURLToPath(details.href))
          : Buffer.from(await (await fetch(details.href)).arrayBuffer());
        if (bytes.toString("ascii", 0, 4) !== "%PDF") fail(`${label}: invalid PDF at ${details.href}`);
        await attachment.close();
        await page.bringToFront();
        await page.click("[data-src]");
        const email = await page.$eval("[data-orig]", el => el.hidden ? "" : el.textContent);
        if (!email.includes(i ? "science museum" : "picture day")) fail(`${label}: incorrect original email`);
        await page.click("[data-done]");
        if (!await page.$eval(`.st-todo[data-i="${i}"]`, e => e.classList.contains("done"))) fail(`${label}: completion failed`);
        await new Promise(resolve => setTimeout(resolve, 480));
      }
    }
  }
  const tags = await page.evaluate(() => { const box = document.querySelector(".hero2 .inset").getBoundingClientRect(); return [...document.querySelectorAll(".tag:not([hidden])")].filter((t) => { const r = t.getBoundingClientRect(); return r.left < box.left || r.right > box.right; }).map((t) => t.textContent.trim().slice(0, 12)); });
  if (tags.length) fail(`${label}: hero profile chips cut off by the frame: ${tags}`);
  const sw = await page.evaluate(() => document.documentElement.scrollWidth);
  console.log(`${label}: scrollWidth ${sw} / ${w}`);
  if (sw > w) fail(`${label}: horizontal overflow`);
  errs.forEach((e) => fail(`${label}: ${e}`));
  await page.close();
}
await browser.close();
console.log(bad ? `${bad} problem(s)` : "ok", "→", out);
process.exit(bad ? 1 : 0);
