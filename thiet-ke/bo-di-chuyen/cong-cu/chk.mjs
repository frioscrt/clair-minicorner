import { drawLina, W, H } from "/home/user/clair-minicorner/games/fashionista/lina-hd.js";
import { wearMoveSet, isMoveSet } from "/home/user/clair-minicorner/games/fashionista/bo-di-chuyen.js";
import { drawWalk } from "/home/user/clair-minicorner/games/fashionista/di-bo.js";
import { writePNG } from "/home/user/clair-minicorner/games/fashionista/do/set/cong-cu/png.mjs";
const look = wearMoveSet({ skin: "#ffe1cf", eye: "#4f8fd8", hair: { id: "long", color: "#b9805a" } });
console.log("isMoveSet", isMoveSet(look));
writePNG("/tmp/cm/stand.png", W, H, drawLina(look));
for (const [n, l] of [["walkR", [look, 1, false]], ["walkL", [look, -1, false]], ["runR", [look, 1, true]]]) {
  const fs = drawWalk(...l); const fw = fs[0].length / 4 / H; const out = new Uint8ClampedArray(fw * fs.length * H * 4);
  fs.forEach((b, k) => { for (let y = 0; y < H; y++) out.set(b.subarray(y * fw * 4, (y + 1) * fw * 4), (y * fw * fs.length + k * fw) * 4); });
  writePNG(`/tmp/cm/${n}.png`, fw * fs.length, H, out);
}
const dark = wearMoveSet({ skin: "#8a5a3c", eye: "#3a9a5a", hair: { id: "long", color: "#2a2a3a" } });
writePNG("/tmp/cm/stand2.png", W, H, drawLina(dark)); const f2 = drawWalk(dark, 1, false)[0]; writePNG("/tmp/cm/walk2.png", f2.length/4/H, H, f2);
