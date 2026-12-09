// Xuất mặt nạ "da mặt" của Lina (điểm ảnh thuộc da trên đầu, kể cả chỗ mắt/miệng đang vẽ) ra JSON, khung 72 × 72 trên cùng.
// Cách: vẽ Lina da xanh lá thuần, lấy điểm xanh, rồi lấp lỗ (mắt, miệng nằm trong vùng da).
// node mat-da.mjs da.json dax.json dang.json
import fs from "node:fs";
import { drawLina, DEFAULT_LOOK, W } from "../../../games/fashionista/lina-hd.js";
import { XF } from "../../../games/fashionista/hd.js";
const px = drawLina({ ...DEFAULT_LOOK, skin: "#00ff00" });
const N = 72, m = [];
for (let y = 0; y < N; y++) { m.push([]); for (let x = 0; x < W; x++) { const i = (y * W + x) * 4; m[y].push(px[i + 3] > 0 && px[i + 1] > 150 && px[i] < 140 && px[i + 2] < 140 ? 1 : 0); } }
// lấp lỗ: điểm không phải da mà không loang ra được tới mép khung qua điểm không-da thì là lỗ
const out = m.map((r) => r.map(() => 0)), st = [];
for (let y = 0; y < N; y++) for (let x = 0; x < W; x++) if ((x === 0 || y === 0 || x === W - 1 || y === N - 1) && !m[y][x]) { out[y][x] = 1; st.push([x, y]); }
while (st.length) { const [x, y] = st.pop(); for (const [a, b] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const X = x + a, Y = y + b; if (X >= 0 && Y >= 0 && X < W && Y < N && !m[Y][X] && !out[Y][X]) { out[Y][X] = 1; st.push([X, Y]); } } }
const skin = m.map((r, y) => r.map((v, x) => (v || !out[y][x] ? 1 : 0)));
fs.writeFileSync(process.argv[2], JSON.stringify(skin));          // da thuần

// mắt chạm tóc hai bên nên không thành lỗ: thêm hộp mắt + mày (giống A trong bieu-cam.js), soi gương qua trục x -> 71 - x
const [ecx, ecy] = XF.fwd(27.4, 34.6), ex = Math.round(ecx) - 4, ey = Math.round(ecy) - 7;
for (let y = ey - 5; y <= ey + 12; y++) for (let x = ex - 1; x <= ex + 8; x++) { skin[y][x] = 1; skin[y][71 - x] = 1; }
console.log("mắt trái", ex, ey);
// dáng Lina (tóc dài mặc định), nới 1 điểm: dấu hiệu chỉ lấy ngoài vùng này
const plain = drawLina(DEFAULT_LOOK), sil = [];
for (let y = 0; y < N; y++) { sil.push([]); for (let x = 0; x < W; x++) { let on = 0; for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) { const X = x + a, Y = y + b; if (X >= 0 && Y >= 0 && X < W && Y < N && plain[(Y * W + X) * 4 + 3] > 0) on = 1; } sil[y].push(on); } }
fs.writeFileSync(process.argv[4], JSON.stringify(sil));
fs.writeFileSync(process.argv[3], JSON.stringify(skin));          // da + hộp mắt, mày
console.log(skin.map((r) => r.map((v) => (v ? "#" : ".")).join("")).slice(20, 62).join("\n"));
