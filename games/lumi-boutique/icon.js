// Icon nâng cấp của Lumi Boutique, 16 × 16, mỗi icon là 16 dòng chữ, mỗi chữ là một điểm ảnh ('.' = trong suốt).
// Dùng chung bảng màu PAL với icon Lumi Curl (chỉ đọc, không sửa file bên đó).
import { PAL } from "../lumi-curl/icon.js";
export const ICONS = {
  prettyBags: [
    "................",
    "......PPPP......",
    ".....P....P.....",
    ".....P....P.....",
    "..PPPPPPPPPPPP..",
    "..PQQQQQQQQQQP..",
    "..PQqqqqqqqqpP..",
    "..PQqFFqqFFqpP..",
    "..PQFFFFFFFFpP..",
    "..PQFFFFFFFFpP..",
    "..PQqFFFFFFqpP..",
    "..PQqqFFFFqqpP..",
    "..PQqqqFFqqqpP..",
    "..PQqqqqqqqqpP..",
    "..PppppppppppP..",
    "..PPPPPPPPPPPP..",
  ],
  mirrorLights: [
    ".....u.uu.u.....",
    "...u.GGGGGG.u...",
    "....GGxxxxGG....",
    "..uGxxFxxxxxGu..",
    "...GxFxxxxxxG...",
    ".uGxFxxxxxxxxGu.",
    "..GxxxxxxxxxxG..",
    ".uGxxxxxxxxxxGu.",
    "..GxxxxxxxxxxG..",
    ".uGxxxxxxxxxxGu.",
    "..GxxxxxxxxxxG..",
    "..GGxxxxxxxxGG..",
    "...GGGGGGGGGG...",
    "......GggG......",
    "....GGggggGG....",
    "....GGGGGGGG....",
  ],
  radio: [
    "................",
    "...PP........S..",
    "...P.P......S...",
    ".PPP.......S....",
    ".PP.......S.....",
    "..MMMMMMMMMMMM..",
    ".MNNNNNNNNNNNNM.",
    ".MnEEEEnnffffnM.",
    ".MnEeeEnnfPPfnM.",
    ".MnEeeEnnffffnM.",
    ".MnEeeEnnnnnnnM.",
    ".MnEEEEnnpnnunM.",
    ".MmmmmmmmmmmmmM.",
    "..MMMMMMMMMMMM..",
    "..MM........MM..",
    "................",
  ],
  vipCard: [
    "................",
    "................",
    "................",
    ".YYYYYYYYYYYYYY.",
    ".YUUUUUUUUUUUUY.",
    ".YuqquqquuuuuyY.",
    ".YqQqqqqquYYYyY.",
    ".YqqqqqqquuuuyY.",
    ".YuqqqqquuYYuyY.",
    ".YuuqqquuuuuuyY.",
    ".YuuuquuuuuuuyY.",
    ".YyyyyyyyyyyyyY.",
    ".YYYYYYYYYYYYYY.",
    "................",
    "................",
    "................",
  ],
};
const cache = {};
export function iconCanvas(id) {
  if (cache[id]) return cache[id];
  const cv = document.createElement("canvas"); cv.width = 16; cv.height = 16;
  const g = cv.getContext("2d");
  (ICONS[id] || []).forEach((row, y) => [...row.padEnd(16, ".").slice(0, 16)].forEach((ch, x) => { if (PAL[ch]) { g.fillStyle = PAL[ch]; g.fillRect(x, y, 1, 1); } }));
  return (cache[id] = cv);
}
export const iconURL = (id) => iconCanvas(id).toDataURL();
