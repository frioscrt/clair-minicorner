// Set giới hạn Beach Day "Sunny Splash" (tờ 30: tham-khao/lo-trinh/30-set-sunny-splash.jpg). Vẽ tay từng điểm ảnh, cách vẽ ở do/pixel.js.
import { pixelItem } from "../pixel.js";
import { capHair } from "../dau.js";
import { tag } from "../../the.js";

// 0 viền · 1 bóng đậm · 2 bóng · 3 gốc · 4 sáng · 5 lóa
const PAL = {
  straw: ["#7a4a2c", "#a8703e", "#c99556", "#e2b878", "#f3d59c", "#fff0c8"],
  lemon: ["#8a5a1a", "#c98e22", "#e8b42e", "#ffd84a", "#fff08a", "#fffbe0"],
  white: ["#7c84a6", "#b4bad0", "#dadff0", "#f4f6fc", "#ffffff", "#ffffff"],
  sky: ["#3a5a8e", "#5c86c4", "#7fa9de", "#a6cbf2", "#cce4ff", "#f0f8ff"],
  navy: ["#1f2a5e", "#2f3f8c", "#4258b0", "#5670cc", "#7c93e2", "#aebef4"],
  pink: ["#8a2a55", "#c0407a", "#e0608f", "#f78bb0", "#ffc4d8", "#fff0f6"],
  lav: ["#5c4a8e", "#8270b8", "#a594d8", "#c6b8f0", "#e2d8ff", "#f6f2ff"],
  green: ["#2c5a34", "#3f7f46", "#5aa55c", "#7fc874", "#b2e49a", "#e4f8d0"],
  melon: ["#7a1f34", "#b8304a", "#e04a5e", "#f2707c", "#ff9aa2", "#ffd0d4"],
  mint: ["#2a6a6a", "#3f9a9a", "#5ec0bc", "#8adcd4", "#bcf0e8", "#eafffb"],
};
const KEY = {
  0: "straw0", 1: "straw1", 2: "straw2", 3: "straw3", 4: "straw4", 5: "straw5",
  z: "lemon0", u: "lemon1", g: "lemon2", G: "lemon3", j: "lemon4", J: "lemon5",
  K: "white0", k: "white1", m: "white2", C: "white3", n: "white4", N: "white5",
  B: "sky0", b: "sky1", c: "sky2", S: "sky3", t: "sky4",
  V: "navy0", v: "navy1", x: "navy2", X: "navy3", y: "navy4",
  E: "pink0", d: "pink1", L: "pink2", P: "pink3", q: "pink4", w: "pink5",
  A: "lav0", a: "lav1", s: "lav2", o: "lav3", i: "lav4", I: "lav5",
  F: "green0", f: "green1", e: "green2", H: "green3", h: "green4",
  M: "melon0", r: "melon2", R: "melon3", l: "melon4",
  T: "mint3", p: "mint4",
  D: "navy5", Q: "green5",   // pixel-hoa
};
const T = (rarity, styles, themes) => tag(rarity, ["seasonal", ...styles], themes);
const SET = { set: "splash" };
const item = (name, rarity, styles, themes, extra, def) => ({ name, ...SET, ...extra, tags: T(rarity, styles, themes), ...pixelItem({ pal: PAL, key: KEY, ...def }) });

export const hat = {
  splashHat: item("Lemon ribbon straw hat", "super", ["cute", "boho"], ["beach", "picnic", "travel"], {}, { recolor: ["straw", "lemon"], parts: [
    { mode: "body", group: "hat", cap: capHair, grid: { at: [4, 3], rows: [
        "                          000000000000",
        "                        0034332323232200",
        "                       0434342323232312zz     zz",
        "                      0434343323232322zjGz   zjgz",
        "                     04343434232323231zjGGzzzGggz",
        "                     034343433232323221zjGGjGGgz",
        "                    03434343423232323121zGGjGgz",
        "                     0jjjjjjjjjjjjjjjjjzjGzGzggz",
        "                  000GGGGGGGGGGGGGGGGGzjGzgzgGggz",
        "          000000004322ggggggggggggggggzGzu33zggz000000",
        "     0000033443344323111111111111111111z1111zgz222112200000",
        "   0034433443344334322332233223322332233223zgz331122112211200",
        " 00344334433443344323322332233223322332233zggz22221122112211200",
        "034433443344334433432233223322332233223322zjgz331122112211221120",
        " 0034433443344334432332233223322332233223zjgz322221122112211200",
        "   00233223322332233223322332233223322332zGgz2331122112211200",
        "     00000112211221122112211221122112211zjgz221111111100000",
        "          000000002211221122112211221122zgz21100000000",
        "                  00000000000000000000000z0000",
        "",
        "",
    ] } },
  ] }),
};

export const glasses = {
  splashHearts: item("Heart sunglasses", "rare", ["cute", "y2k"], ["beach", "party", "concert"], {}, { recolor: ["pink"], parts: [
    { mode: "body", group: "glasses", grid: { at: [15, 38], mirror: true, rows: [
      "      EEE   EEE",
      "     EqqqE EqqqE",
      "EEEEEEqwLqEqLLqEEEEEE",
      "     EqLLLqLLLqE",
      "      EqLLLLLdE",
      "       EqLLLdE",
      "        EqLdE",
      "         EqE",
      "          E",
    ] } },
  ] }),
};

export const top = {
  splashSailor: item("Lemon sailor crop top", "rare", ["cute", "casual"], ["beach", "school", "picnic"], { tuck: true }, { drop: 3, recolor: ["sky", "navy"], parts: [
    { mode: "body", group: "top", grid: { at: [25, 54], mirror: true, rows: [
      "   VVVVV",
      " VVVyyyyV",
      "VynnyyyyVVK",
      "  yynyyyymm",
      "  KyynyyyKm",
      "  DSyynnyym",
      "  nSSVyynCK",
      "  ntnnkVyyK",
      "  SynnnnVVK",
      "  nttSSKyyK",
      "  nKStDyyyV",
      "  SknnVDyKn",
      "  KCnnVyynn",
      "  VSSSSSttt",
      "  Knnnnnnnn",
      "  Knnnnnnnn",
      "  DDDDDDDDD",
      "  nSDDDDDDD",
      "  kmnnnnnnn",
      "  KKKKVCCCC",
      "     KKKKKK",
    ] } },
    { mode: "arm", grid: { at: [20, 57], rows: [
      "     KV",
      "    KSS",
      "   KnnC",
      "  KVSnn",
      "  KnCSS",
      " KSnnnS",
      "KnnSSnn",
      "KCnmSSn",
      " KVnnSS",
      "  KVKnm",
      "   KKKK",
      "",
      "      K",
      "      K",
      "      K",
      "      K",
    ] } },
  ] }),
};

export const bottom = {
  splashShorts: item("Scallop high-waist shorts", "rare", ["cute", "casual"], ["beach", "picnic", "travel"], {}, { recolor: ["white"], parts: [
    { mode: "body", group: "bottom", grid: [{ at: [22, 75], mirror: true, rows: [
      "       KnCnnnCC",
      "       KnCCCCCC",
      "       KmCmmmmmG",
      "      KnCCCCCCC",
      "      KnCCmCCCC",
      "     KnCnCmCCCC",
      "     KnCCCmCCCC",
      "    KnCCCCmCCCC",
      "  KnCCCCCCCmCCC",
      "  KnCCCCCCCCmCC",
      "  KnCCCCCCCCmmK",
      " KnCnCCCCCCCCmK",
      " KnnCCCCCCCCCmK",
      "KnnCCCCCCCCCCmK",
      "KnCCCCCCCCCCCmK",
      "KmmmmmmmmmmmmmK",
      "KnKnnKnnKnnKnnK",
      " K KK KK KK KK ",
    ] }, { at: [35, 77], rows: [
      "J",
    ] }] },
  ] }),
};

export const dress = {
  splashSwim: item("Lemon gingham swim dress", "super", ["cute"], ["beach", "picnic", "party"], {}, { drop: 6, recolor: ["lemon"], parts: [
    { mode: "body", group: "dress", grid: { at: [19, 51], mirror: true, rows: [
      "           zzzz",
      "          zzkkkzz",
      "          zJJJJJz",
      "          zzJuuuz",
      "          zzjjjGz",
      "           zzzzzz",
      "            zJJzk",
      "           zzJJzn",
      "          zzJJznn",
      "          zJJznnn",
      "         zJJuzCnn",
      "        zzJJjzzzz",
      "        zzjjznnnn",
      "       zzjjJnnJJJ",
      "       zzQJJJJJJJ",
      "       zzJJJJJJJJ",
      "       zzJJJJJJJJ",
      "        zJJJjjJjJ",
      "        zzjJjjJJJ",
      "          zJjjJJJ",
      "          zJJJJJJ",
      "          zJQJJnn",
      "          zuuuuuu",
      "         zuJuuJJu",
      "        zzJJQJJJJ",
      "       zzJjJJJJjJ",
      "       zzJQJJJJJJ",
      "      zzJjJJJJJJJ",
      "     zzJJJJJJJJjj",
      "    zzJQQJQJJJJjJ",
      "    zJJQJJJJJJJJJ",
      "    zjJJjjJJJJjQQ",
      "   zkJJJJjJJjJuJJ",
      "  zzJJJJjJJJjJjJJ",
      "  zzzJnnnJJJjJnJJ",
      "  zzzznnzJJJJJnnn",
      "  zujzzuuzJJCzznJ",
      "  zJjuuuuzzuuuuzz",
      "FzQJjjJjuuuuuuuuz",
      "FkQJJJJjuJJJjjuuj",
      "FQQJJJjuuJJJjjujj",
      "FJQJJJjuJQJJjjuJJ",
      "zzzJJJJuQQJJjjJJJ",
      " zzjJJjuJQJJjuJJJ",
      " zzzzJzuJJJjjuJJJ",
      "  zzzzzzuJJjjzzJJ",
      "    zzkzujJJjzzJu",
      "     zzzzzzzzzzzz",
    ] } },
  ] }),
};

export const shoes = {
  splashJelly: item("Star jelly sandals", "rare", ["cute", "y2k"], ["beach", "travel", "picnic"], {}, { recolor: ["lav"], parts: [
    { mode: "body", group: "shoes", grid: [{ at: [26, 129], mirror: true, rows: [
      "  AoooA  ",
      "  A   A  ",
      "  AoooA  ",
      " A     A ",
      "Ai  z  aA",
      "Ai zGz aA",
      "AiGjJGgaA",
      "AoozGzosA",
      "AsssssaaA",
      " AAAAAAA ",
    ] }] },
  ] }),
};

export const bag = {
  splashMelon: item("Watermelon tote", "super", ["cute"], ["beach", "picnic", "travel"], {}, { recolor: ["melon", "green"], parts: [
    { mode: "body", group: "bag", grid: { at: [7, 78], rows: [
      "      FFFF      ",
      "    FFhHHfFF    ",
      "   FhF    FfF   ",
      "  FhF      FfF  ",
      "  FHF      FfF  ",
      "  FHF      FfF  ",
      "  FHF      FfF  ",
      "  FHF      FfF  ",
      "MMMMMMMMMMMMMMMM",
      "MllRRRRRRRRRRRrM",
      "MlRREeRRRREeRRrM",
      " MRRRRRRERRRRrM ",
      " MRREeRRRRRREerM",
      "  MRRRRREeRRRrM ",
      "  MKnnnnnnnnnKM ",
      "   FhHHHHHHHfF  ",
      "    FfffffffF   ",
      "     FFFFFFF    ",
    ] } },
  ] }),
};

const RING = [
  "        EEEEEEE        ",
  "      EEqqwqqPPEE      ",
  "    EEqwqPPPPPPPdEE    ",
  "   EqqTPPPPGPPPPPPdE   ",
  "  EqwPPPPPPPPPpPPPPdE  ",
  "  EqPPpPPPPPPPPPPPPdE  ",
  " EqPPPPPPPGPPPPPPTPPdE ",
  " EqPPPPPLddLPPPPPPPPdE ",
  "EqPGPPPLd   dLPPPPPPPdE",
  "EqPPPPLd     dLPPGPPPdE",
  "EqPPPPd       dPPPPPPdE",
  "EqPTPPd       dPPPPPddE",
  "EqPPPPd       qPPPpPPdE",
  "EqPPPPLq     qLPPPPPddE",
  "EqPPPpPLq   qLPPPPPPddE",
  " EPPPPPPLqqqLPPPTPPddE ",
  " EdPPPPPPPPPPPPPPPddE  ",
  "  EdPPGPPPPPPPPpPddE   ",
  "  EddPPPPPPPTPPPddE    ",
  "   EddPPPPPPPPPddE     ",
  "    EEddddddddEE       ",
  "      EEEEEEEE         ",
];
export const other = {
  splashFloat: item("Sprinkle donut float", "super", ["cute"], ["beach", "party"], { crop: [28, 56, 44, 44] }, { recolor: ["pink"], parts: [
    { mode: "hand", side: "R", group: "float", grid: { at: [47, 73], rows: RING } },
  ] }),
};

export const bracelet = {
  splashAnklet: item("Shell anklet", "rare", ["boho", "cute"], ["beach", "travel"], { crop: [28, 114, 28, 28] }, { recolor: ["pink"], parts: [
    { mode: "body", group: "bracelet", grid: { at: [38, 126], rows: [
      "nqnTnqn",
      "  wqw  ",
      " wqPqw ",
      "  dLd  ",
    ] } },
  ] }),
};
