// node spr.mjs file.json out.png : {pal:{fam:[6]}, key:{c:"fam3"}, rows:[...], ref:[x0,y0,x1,y1]}
import fs from "node:fs"; import { execSync } from "node:child_process"; import { writePNG } from "./png.mjs";
const d = JSON.parse(fs.readFileSync(process.argv[2])), s = 16, H = d.rows.length, W = Math.max(...d.rows.map((r) => r.length));
const buf = new Uint8ClampedArray(W * s * H * s * 4).fill(255);
const hex = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };
d.rows.forEach((r, y) => [...r].forEach((c, x) => { if (c === " ") return; const k = d.key[c]; const col = hex(d.pal[k.slice(0, -1)][+k.slice(-1)]);
  for (let yy = 0; yy < s; yy++) for (let xx = 0; xx < s; xx++) { const i = ((y * s + yy) * W * s + x * s + xx) * 4; buf[i] = col[0]; buf[i + 1] = col[1]; buf[i + 2] = col[2]; } }));
for (let y = 0; y < H * s; y++) for (let x = 0; x < W * s; x++) if (x % s === 0 || y % s === 0) { const i = (y * W * s + x) * 4; buf[i] = buf[i] * 0.85; buf[i + 1] *= 0.85; buf[i + 2] *= 0.85; }
writePNG("/tmp/_s.png", W * s, H * s, buf);
if (d.ref) execSync(`python3 -c "
from PIL import Image
a=Image.open('/tmp/_s.png');r=Image.open('${d.refImg}').crop((${d.ref})).resize((a.width,a.height))
o=Image.new('RGB',(a.width*2+10,a.height),(255,255,255));o.paste(r,(0,0));o.paste(a,(a.width+10,0));o.save('${process.argv[3]}')"`);
else fs.copyFileSync("/tmp/_s.png", process.argv[3]);
