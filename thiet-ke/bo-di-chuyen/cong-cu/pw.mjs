import { createRequire } from "node:module"; import fs from "node:fs"; import path from "node:path";
const { chromium } = createRequire(import.meta.url)("playwright");
const ROOT = "/home/user/clair-minicorner";
const T = { ".html": "text/html", ".js": "text/javascript", ".mjs": "text/javascript", ".png": "image/png", ".jpg": "image/jpeg", ".json": "application/json", ".css": "text/css", ".mp3": "audio/mpeg", ".woff2": "font/woff2" };
const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 860, height: 420 }, deviceScaleFactor: 2 });
await ctx.route("http://game.local/**", (r) => { const u = new URL(r.request().url()); let p = path.join(ROOT, decodeURIComponent(u.pathname)); if (!fs.existsSync(p) || fs.statSync(p).isDirectory()) return r.fulfill({ status: 404, body: "" }); r.fulfill({ body: fs.readFileSync(p), contentType: T[path.extname(p)] || "application/octet-stream" }); });
await ctx.addInitScript(() => { try { localStorage.setItem("fashionista:lang", "vi"); } catch (e) {} });
const pg = await ctx.newPage(); const errs = []; pg.on("pageerror", (e) => errs.push(String(e))); pg.on("console", (m) => { if (m.type() === "error") errs.push(m.text()); });
await pg.goto("http://game.local/games/fashionista/index.html"); await pg.waitForTimeout(4000); console.log("errs0", errs);
const F = "window.__fashionista";
await pg.evaluate(`${F}.closeTitle && ${F}.closeTitle(); ${F}.endIntro && ${F}.endIntro()`); await pg.waitForTimeout(800);
await pg.addStyleTag({ content: "#hint,#qfx{display:none!important}" });
const shot = async (n) => { await pg.screenshot({ path: `/tmp/cm/pw-${n}.png` }); };
// mở tủ, tab My closet
await pg.evaluate(`${F}.openDress()`); await pg.waitForTimeout(800); await shot("0-tu");
await pg.click('[data-g="closet"]'); await pg.waitForTimeout(1500); await shot("1-closet");
await pg.click('[data-kit]'); await pg.waitForTimeout(1500); await shot("2-mac-set");
await pg.evaluate(`${F}.closeDress()`); await pg.waitForTimeout(800);
console.log("look", JSON.stringify(await pg.evaluate(`${F}.look`)).slice(0,300));
await pg.evaluate(`${F}.goOut && ${F}.goOut()`); await pg.waitForTimeout(2500); await shot("3-pho");
const L = await pg.evaluate(`${F}.lina.x`); console.log("x", L);
await pg.evaluate(`${F}.walkTo(${F}.lina.x + 300, null)`); await pg.waitForTimeout(1500);
for (let i = 0; i < 4; i++) { await shot("4-di-phai-" + i); await pg.waitForTimeout(150); }
await pg.evaluate(`${F}.walkTo(${F}.lina.x - 300, null)`); await pg.waitForTimeout(1200);
for (let i = 0; i < 3; i++) { await shot("5-di-trai-" + i); await pg.waitForTimeout(150); }
await pg.evaluate(`${F}.walkTo(${F}.lina.x + 400, null); ${F}.walkTo(${F}.lina.x + 400, null)`); await pg.waitForTimeout(900);
for (let i = 0; i < 3; i++) { await shot("6-chay-" + i); await pg.waitForTimeout(110); }
await pg.waitForTimeout(3000); await shot("7-dung");

console.log("errs", errs);
fs.writeFileSync("/tmp/cm/pw-state.json", "{}"); await b.close();
