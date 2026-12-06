// Icon nâng cấp của Lumis Café, 16 × 16, mỗi icon là 16 dòng chữ, mỗi chữ là một điểm ảnh ('.' = trong suốt).
// Dùng chung bảng màu PAL với icon Lumi Curl (chỉ đọc, không sửa file bên đó).
import { PAL } from "../lumi-curl/icon.js";
export const ICONS = {
  machine: [
    "................",
    "..GGGGGGGGGGGG..",
    "..GHhhhhhhhhgG..",
    ".PPPPPPPPPPPPPP.",
    ".PQqqqqqqqqqqpP.",
    ".PqEEEEEEEEEEpP.",
    ".PqEFSEqpESFEpP.",
    ".PqEEEEEEEEEEpP.",
    ".PqeeSSSSSSbbpP.",
    ".PqeeeSttSeeepP.",
    ".PqeeeeBBeeeepP.",
    ".PqeeeEffEeeepP.",
    ".PqeeeEffEeeepP.",
    ".PqSSSSSSSSSSpP.",
    ".PPPPPPPPPPPPPP.",
    "................",
  ],
  tipJar: [
    "................",
    "....BBBBBBBB....",
    "....BccccccB....",
    "...WWWWWWWWWW...",
    "...WxFxxxxxxW...",
    "...WFEEEEEExW...",
    "...WxEqfqfExW...",
    "...WxEqqqfExW...",
    "...WxEfqffExW...",
    "...WxEEEEEExW...",
    "...WhhxhhxhhW...",
    "...WhgHhghhgW...",
    "...WGghhhGhhW...",
    "...WhgGhghGgW...",
    "...WWWWWWWWWW...",
    "................",
  ],
  bench: [
    "................",
    "................",
    "..EEEE....YYYY..",
    "..EffE....YuuY..",
    "..EfqE....YuqY..",
    "..EEEE....YYYY..",
    ".PPPPPPPPPPPPPP.",
    ".PQqqqqqqqqqqpP.",
    ".PppppppppppppP.",
    "BBBBBBBBBBBBBBBB",
    "BCccccccccccccbB",
    "BBBBBBBBBBBBBBBB",
    ".Bc..........Bc.",
    ".Bc..........Bc.",
    ".Bc..........Bc.",
    ".BB..........BB.",
  ],
  logoCups: [
    "................",
    ".....l...l......",
    "......l...l.....",
    ".....l...l......",
    "..EEEEEEEEEE....",
    "..EFffffffeEEE..",
    "..EfqP.Pqfe..E..",
    "..EfPqPqPfeE.E..",
    "..EfPqqqPfeE.E..",
    "..EffPqPffeEEE..",
    "..EfffPfffeE....",
    "..EeeeeeeeeE....",
    "...EEEEEEEE.....",
    ".EEEEEEEEEEEEE..",
    "..EeeeeeeeeeE...",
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
