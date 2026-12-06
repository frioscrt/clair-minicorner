// Icon nâng cấp của Lumi Sparkle, 16 × 16, mỗi icon là 16 dòng chữ, mỗi chữ là một điểm ảnh ('.' = trong suốt).
// Dùng chung bảng màu PAL với icon Lumi Curl (chỉ đọc, không sửa file bên đó).
import { PAL } from "../lumi-curl/icon.js";
export const ICONS = {
  camera: [
    "................",
    "................",
    "....SSSS........",
    "...SttttS...pp..",
    ".SSSSSSSSSSSSSS.",
    ".SvvvvvvvvvvvvS.",
    ".SvVSSSSSSVvvvS.",
    ".SvSSWWWWSSvvvS.",
    ".SvSWwxxwWSvvvS.",
    ".SvSWwxFwWSvvvS.",
    ".SvSWwwwwWSvvvS.",
    ".SvSSWWWWSSvvvS.",
    ".SlvSSSSSSvvvlS.",
    ".SllllllllllllS.",
    ".SSSSSSSSSSSSSS.",
    "................",
  ],
  lookbook: [
    "................",
    "..PPPPPPPPPPP...",
    "..PQQQQQQQQQPP..",
    "..PQqqqqqqqqPf..",
    "..PQqFFFFFFqPf..",
    "..PQqFvvvvFqPf..",
    "..PQqFvVVvFqPf..",
    "..PQqFvvvvFqPf..",
    "..PQqFFFFFFqPf..",
    "..PQqqqqqqqqPf..",
    "..PQqhhhhhqqPf..",
    "..PQqqqqqqqqPf..",
    "..PQqqqqqqqqPf..",
    "..PPPPPPPPPPPf..",
    "...ffffffffffE..",
    "................",
  ],
  softbox: [
    "................",
    ".SSSSSSSSSSSSSS.",
    ".SffffffffffffS.",
    ".SfHHHHHHHHHHeS.",
    ".SfHHHHFFHHHHeS.",
    ".SfHHHFFFFHHHeS.",
    ".SfHHHHFFHHHHeS.",
    ".SfHHHHHHHHHHeS.",
    ".SeeeeeeeeeeeeS.",
    ".SSSSSSSSSSSSSS.",
    ".......SS.......",
    ".......SS.......",
    ".......SS.......",
    "......SttS......",
    ".....SS..SS.....",
    "....SS....SS....",
  ],
  ledBoard: [
    "................",
    "##############..",
    "#LLLLLLLLLLLL#..",
    "#LpLqLLuLLnLL#..",
    "#LqqqLuuuLnnL#..",
    "#LLqLLLuLLLnL#..",
    "#LLLLLLLLLLLL#..",
    "#LhLhLhLhLhLL#..",
    "#LLLLLLLLLLLL#..",
    "##############..",
    "......##........",
    "......##........",
    "......##........",
    "......##........",
    "....######......",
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
