// Ổ cắm nhân vật. Game chỉ gọi character().draw(canvas, look) và character().looks.
// Sau này cắm Lina + tủ đồ Fashionista: viết một đối tượng cùng khuôn rồi gọi setCharacter().
//   { id, looks: [{ id, name, ... }], draw(canvas, look), styleTags?(look) }
// styleTags dùng chung bộ nhãn phong cách ở games/fashionista/the.js khi nối.
import { check, paint, INK } from "./sprites.js";

const H = (a, b, c) => a + b + c;
const AVATAR = check("avatar", [
  "................",
  ".....hhhhhh.....",
  "....hhhhhhhh....",
  "...hhhhhhhhhh...",
  "...hhsssssshh...",
  "..hhsssssssshh..",
  H("..hh", "skssssks", "hh.."),
  H("..hh", "pssssssp", "hh.."),
  H("..hh", "sssrrsss", "hh.."),
  H("..hhh", "ssssss", "hhh.."),
  H("...hh", "..ss..", "hh..."),
  "....tttttttt....",
  "...tttttttttt...",
  "..tttttwwttttt..",
  "..tttttttttttt..",
  "..tttttttttttt..",
]);

export const pixelGirl = {
  id: "pixel",
  looks: [
    { id: "nau", name: "Tóc nâu", hair: "#6b4430", shirt: "#ff7aa0", bg: "#ffe3ec" },
    { id: "den", name: "Tóc đen", hair: "#2d2a32", shirt: "#4bb8d6", bg: "#dff4fb" },
    { id: "hong", name: "Tóc hồng", hair: "#e86a9a", shirt: "#7b61ff", bg: "#ece6ff" },
    { id: "vang", name: "Tóc vàng", hair: "#e6b23a", shirt: "#5aa85a", bg: "#e6f5dc" },
  ],
  draw(canvas, lookId) {
    const look = typeof lookId === "object" ? lookId : this.looks.find(l => l.id === lookId) || this.looks[0]; // object = look tự chế (dân mạng)
    const ctx = canvas.getContext("2d"), s = Math.floor(canvas.width / 16);
    ctx.imageSmoothingEnabled = false;
    ctx.fillStyle = look.bg; ctx.fillRect(0, 0, canvas.width, canvas.height);
    paint(ctx, AVATAR, { h: look.hair, s: "#ffd9bf", k: INK, p: "#ffa3b8", r: "#e0435c", t: look.shirt, w: "#fff" }, 0, 0, s);
  },
};

let current = pixelGirl;
export const character = () => current;
export function setCharacter(c) { current = c; }
