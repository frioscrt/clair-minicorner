import { drawLina, SKINS } from "./src/lina-hd.js";
import { SLOT, cropFor } from "./src/kho.js";
import { writeFileSync } from "fs";
let seed = +process.argv[2] || 1; const r = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const pick = a => a[Math.floor(r() * a.length)];
const HAIRC = ["#2b2228","#4a3328","#7a4e33","#b9805a","#e2b878","#f3d9a0","#d9667f","#9b7fd6","#6fa8dc","#f2a0b8","#e8e4ec"];
const EYEC = ["#4f8fd8","#6b4a3a","#3f8f6a","#8a5ac8","#c9606f","#2d2a32"];
const keys = s => Object.keys(SLOT[s].set);
const opt = (s, p) => r() < p ? { id: pick(keys(s)) } : null;
const looks = [];
for (let i = 0; i < 24; i++) {
  const lk = { skin: pick(SKINS), eye: pick(EYEC), hair: { id: pick(keys("hair")), color: pick(HAIRC) }, top: { id: pick(keys("top")) },
    hat: opt("hat", .15), headband: null, clip: null, bow: null, earrings: opt("earrings", .3), glasses: opt("glasses", .15), necklace: opt("necklace",.3) };
  const deco = r(); if (!lk.hat) { if (deco < .2) lk.headband = { id: pick(keys("headband")) }; else if (deco < .35) lk.clip = { id: pick(keys("clip")) }; else if (deco < .5) lk.bow = { id: pick(keys("bow")) }; }
  const t0 = Date.now(); const px = drawLina(lk); looks.push({ px: Array.from(px), ms: Date.now() - t0 });
}
writeFileSync("/tmp/yi/fa/av.json", JSON.stringify(looks));
console.log(looks.map(l=>l.ms).join(","));
