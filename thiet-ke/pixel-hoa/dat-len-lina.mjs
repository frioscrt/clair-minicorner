// Bước 4 dây chuyền ảnh ref → pixel art (riêng Mini Corner): đắp món đã ép màu lên người vẽ bằng drawLina để xem vừa chưa.
// Người luôn vẽ bằng drawLina (khung 72 × 144); từ ảnh ref chỉ lấy tóc, quần áo, phụ kiện rồi nắn cho vừa khung.
//
//   node dat-len-lina.mjs ra.png mon.json:x,y [mon2.json:x,y ...] [--look '{"top":null}'] [--s 4] [--ref anh.png]
//
// mon.json: kết quả ep-mau.py. x,y: góc trên trái của món trên khung 72 × 144 (cùng nghĩa với at: [x, y] trong pixelItem).
// Ra: Lina trơn | Lina đắp món (| ảnh ref nếu có --ref), phóng --s lần. Chưa đúng cỡ thì chạy lại don.py với --rong khác.
// Muốn biết thân Lina rộng bao nhiêu ở hàng nào: games/fashionista/do/set/cong-cu/ext.mjs.
import fs from "node:fs";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { drawLina, W, H } from "../../games/fashionista/lina-hd.js";
import { writePNG, up } from "../../games/fashionista/do/set/cong-cu/png.mjs";

const args = process.argv.slice(2);
const out = args.shift();
let look = {}, s = 4, ref = null;
const mons = [];
while (args.length) {
  const a = args.shift();
  if (a === "--look") look = JSON.parse(args.shift());
  else if (a === "--s") s = +args.shift();
  else if (a === "--ref") ref = args.shift();
  else { const [f, xy] = a.split(":"); mons.push({ d: JSON.parse(fs.readFileSync(f)), at: (xy || "0,0").split(",").map(Number) }); }
}
const hex = (h) => { const n = parseInt(h.slice(1), 16); return [(n >> 16) & 255, (n >> 8) & 255, n & 255]; };

const tron = drawLina(look);
const dap = new Uint8ClampedArray(tron);
let ngoai = 0;
for (const { d, at } of mons) d.rows.forEach((r, dy) => [...r].forEach((ch, dx) => {
  if (ch === " ") return;
  const k = d.key[ch], c = hex(d.pal[k.slice(0, -1)][+k.slice(-1)]), X = at[0] + dx, Y = at[1] + dy;
  if (X < 0 || Y < 0 || X >= W || Y >= H) { ngoai++; return; }
  dap.set([...c, 255], (Y * W + X) * 4);
}));
if (ngoai) console.log(`chú ý: ${ngoai} điểm ảnh rơi ra ngoài khung 72 × 144`);

const a = up(tron, W, H, s), b = up(dap, W, H, s), w = W * s, h = H * s, khe = 12;
const o = new Uint8ClampedArray((w * 2 + khe) * h * 4).fill(255);
for (let y = 0; y < h; y++) {
  o.set(a.subarray(y * w * 4, (y + 1) * w * 4), (y * (w * 2 + khe)) * 4);
  o.set(b.subarray(y * w * 4, (y + 1) * w * 4), (y * (w * 2 + khe) + w + khe) * 4);
}
writePNG(out, w * 2 + khe, h, o);
if (ref) {   // ghép thêm ảnh ref bên phải, cùng chiều cao (dùng Pillow như các bước kia)
  const day = path.dirname(fileURLToPath(import.meta.url));
  execFileSync("python3", ["-c", `
import sys; sys.path.insert(0, ${JSON.stringify(day)})
from PIL import Image; from don import ghep
a = Image.open(sys.argv[1]).convert("RGB"); r = Image.open(sys.argv[2]).convert("RGB")
r = r.resize((round(r.width * a.height / r.height), a.height), Image.NEAREST)
ghep(a, r).save(sys.argv[1])`, out, ref]);
}
console.log("đã lưu " + out);
