// Set giới hạn mùa xuân "Fairy Garden" (tờ 33: tham-khao/lo-trinh/33-set-fairy-garden.jpg). Vẽ tay từng điểm ảnh, cách vẽ ở do/pixel.js.
import { pixelItem } from "../pixel.js";
import { tag } from "../../the.js";

// 0 viền · 1 bóng đậm · 2 bóng · 3 gốc · 4 sáng · 5 lóa
const PAL = {
  mint: ["#2e6a50", "#4a9070", "#6fb88f", "#9adcb0", "#c8f0d0", "#f0fff4"],
  leaf: ["#2c5a28", "#3f7f36", "#5aa548", "#7cc860", "#aee488", "#e0f8c0"],
  pink: ["#9a3a5a", "#d0607e", "#f08aa0", "#ffb0c0", "#ffd4dc", "#fff2f4"],
  peach: ["#9a5a3a", "#d0845a", "#f0a878", "#ffc89a", "#ffe2c4", "#fff6ea"],
  lemon: ["#8a5a1a", "#c98e22", "#e8b42e", "#ffd84a", "#fff08a", "#fffbe0"],
  white: ["#8a849a", "#bab4c4", "#dedae4", "#f8f6f6", "#ffffff", "#ffffff"],
  lav: ["#5c4a8e", "#8270b8", "#a594d8", "#c6b8f0", "#e2d8ff", "#f6f2ff"],
  lime: ["#3f6a2c", "#6a9a3a", "#98c050", "#c4dc70", "#e0ee9e", "#f6fbd8"],   // lá non vàng xanh như tờ 33 (08/12, dây chuyền pixel-hoa)
  sage: ["#5e7a5a", "#93ad86", "#c2d4a8", "#e4ecc8", "#f2f6e0", "#fbfdf4"],   // áo xanh kem nhạt
  red: ["#6a1a2c", "#9a2236", "#c4303e", "#e04848", "#f27a6e", "#ffb0a0"],
};
const KEY = {
  M: "mint0", m: "mint1", t: "mint2", T: "mint3", b: "mint4", B: "mint5",
  F: "leaf0", f: "leaf1", e: "leaf2", H: "leaf3", h: "leaf4",
  E: "pink0", d: "pink1", p: "pink2", P: "pink3", q: "pink4", w: "pink5",
  O: "peach0", o: "peach2", c: "peach3", r: "peach4",
  z: "lemon0", u: "lemon1", g: "lemon2", G: "lemon3", j: "lemon4", J: "lemon5",
  K: "white0", k: "white1", x: "white2", C: "white3", n: "white4", N: "white5",
  A: "lav0", a: "lav1", s: "lav2", L: "lav3", l: "lav4", I: "lav5",
  X: "red0", R: "red3", y: "red4",
  D: "lime2", Q: "sage4", S: "sage1", U: "lime1", V: "lime4", W: "sage0", Y: "sage3", Z: "lime0", i: "lime3", v: "sage2",   // pixel-hoa
};
const T = (rarity, styles, themes) => tag(rarity, ["seasonal", "fantasy", ...styles], themes);
const SET = { set: "fairy" };
const item = (name, rarity, styles, themes, extra, def) => ({ name, ...SET, ...extra, tags: T(rarity, styles, themes), ...pixelItem({ pal: PAL, key: KEY, ...def }) });

export const hat = {
  fairyCrown: item("Daisy blossom crown", "super", ["cute", "boho"], ["picnic", "wedding", "date"], {}, { recolor: ["pink"], parts: [
    { mode: "body", group: "hat", grid: { at: [13, 4], rows: [
      "                          K",
      "                         EEEE",
      "            EEEE        EkCnEK",
      "           EpqqEE ZZZZEEEwwCwEEEE",
      "           EPqqqEEEVVEECkwCCCkwwE ZZZZZ",
      "          EEPqqqPEZZZPCwwCCwwwwwkEEVVVZ",
      "        EEEEPqPqEEqPECwwwwVgqwwwCEVVVVZ",
      "       EqqqqqqpPPqqqPpCwCgVVgwCnqEZVVUZ",
      "  EZZ EkqqqqPpwpPqqqPEEkCnggCCwkEZZEEE",
      " ZEEEZEqqqqPpCwwPqqPPKEwwCCCwwwEZKEPPEE",
      " ZVVVVVEqqqqpPCpPqqPEZEwwwwwwwwqKKqqPqEEEZZ",
      " ZVVVZVUEEpqqPpqqqwEKZEnnwwkwwwEkkqPPPEqVVVZ",
      "  ZVVVZZKEqqqqPqqqqPqEEEqqEEEkEPqqqgpPPPpVVZ",
      "  ZZUUUZUpqqqqpqqqqPE  EEE  EEEPPqpVVpqPEVUZ",
      "    ZUVZZEqqqpEEqqqE          EpqqPppPqPEUZ",
      "   KEVVZVEpPPEEEpEEE           EEPqqqqqEZUZ",
      "  ZKEVVVVKKEE   E               EqqPEqqEZVZZ",
      " ZVVUVVVUUZE                    EEPEKEEZZVVVZ",
      "ZZVqZKKKKZZK                     EEEKKKKUVVVZ",
      "ZVVqqKKKKUKZ                       KKZUZEEZZZZ",
      "ZZZZEUZZZEZ                        KKVZVUZ   Z",
      "    ZZZVZZ                         KKVVVZZ   Z",
      "    ZVVVZZ                          ZUVVVZ",
      "    ZVVVEZ                          ZZUVUZ",
      "    ZEVZZ                             ZZZ",
      "     ZUUZ                              ZZ",
      "      ZZ",
    ] } },
  ] }),
};

export const top = {
  fairyBlouse: item("Leaf collar petal blouse", "rare", ["cute"], ["picnic", "date", "school"], { tuck: true }, { recolor: ["sage", "lime"], parts: [
    { mode: "body", group: "top", grid: { at: [25, 52], mirror: true, rows: [
      "     ZZ",
      "    ZiiZZZ",
      "  ZZiiDDDDZ",
      "ZZiiiiiDiDD",
      "ZiiiiiiiDii",
      "WEWWWWiiDii",
      "   vSDiiiii",
      "   YWDiiiii",
      "   YQDiiiiW",
      "   QYWiiiWY",
      "   QQWWWvYQ",
      "   QQvWvQQG",
      "   QQQWQYYu",
      "   QQYWQQYY",
      "   QvvWQQQQ",
      "   vvWvYQQG",
      "   EEEvQQQu",
      "   WwEvYQYY",
      "   QWvvvvvv",
      "   WSYvYYYY",
      "   WYYvYYvQ",
      "   WSSYYYvQ",
      "    WWWvvWQ",
      "       WW W",
    ] } },
    { mode: "arm", grid: { at: [19, 58], rows: [
      "      Wqv",
      "    WWQQY",
      "   WQQQQQ",
      " WWYQQQQQ",
      " WQYQQQQQ",
      " WYYvQQQQ",
      "  WYvYQYQ",
      "  WvvvvvQ",
      "  WESSvvY",
      " WWwQYYSv",
      "WwQQqQwqv",
      "WwQqwQQQQ",
      " EEWQQQQQ",
      "    WWWWQ",
      "        W",
    ] } },
  ] }),
};

export const skirt = {
  fairyPetal: item("Layered petal skirt", "super", ["cute"], ["picnic", "party", "date"], {}, { recolor: ["pink", "peach"], parts: [
    { mode: "body", group: "skirt", grid: { at: [18, 74], mirror: true, rows: [
      "           EEEEEEE",
      "          Eqwqqqqq",
      "          EPPPqqqq",
      "         EEppppqqq",
      "        EPPPqdqqqP",
      "       EdqPPqpqqPP",
      "      EqqPqqpqqqPP",
      "     EEqPqqqpqqqPP",
      "    EPqPPqqpqqqqPq",
      "   EqqqPqqqpPqqqPq",
      "  Eqqqqqqqqdwqqqqq",
      " EEqqqqwqPdpdwqqqq",
      "  EEdqqppdPPdqqqqq",
      "   EpppppcrrPdqwqq",
      "   OrcrcrrrrrPdPqq",
      "  Orrrrcrrrrrrcpcd",
      " Orrrrrprrrrrrrrrp",
      "Orrrrrrrprrrrrrrcp",
      "OErrrrrrprrrrrrrpp",
      " OOcrcpdrprrrrrprc",
      "   OOOOOrpprrpprrr",
      "        EErpdrrqrr",
      "         EEEEErrrr",
      "             EEcwr",
      "              OOOO",
    ] } },
  ] }),
};

export const dress = {
  fairyTulip: item("Tulip fairy dress", "super", ["cute", "elegant"], ["picnic", "wedding", "party"], {}, { recolor: ["mint", "pink"], parts: [
    { mode: "body", group: "dress", grid: [{ at: [17, 57], mirror: true, rows: [
      "                 F ",
      "              F FeF",
      "           F FeFHeF",
      "          FeFHeHhHe",
      "          FHhHhHHHH",
      "          FHhHHHHHH",
      "           FhHHHHHH",
      "           FhHHHHHH",
      "           FhHHHHHe",
      "            FhHHHHe",
      "            FhHHHHH",
      "            FhHHHHe",
      "            FhHHHHH",
      "             FhHHHe",
      "             FhHHHH",
      "             FhHHHe",
      "             FhHHHH",
      "             FeeeeF",
      "            MbTTTTT",
      "           MbTTTtTT",
      "          MbTTTtTTT",
      "         MbTTTtTTTT",
      "        MbTTTtTTTTt",
      "       MbTTTtTTTTtT",
      "      MbTTTtTTTTtTT",
      "     MbTTTtTTTTtTTt",
      "     MbTTtTTTTtTTtM",
      "    MbTTtTTTTtTTtMw",
      "    MbTtTTTTtTTtMqP",
      "   EMbtTTTTtTTtMqPP",
      "   EqMtTTTtTTtMEqPP",
      "   EqPMtTtTTtMEqPPp",
      "   EqPPMMtTtMEqPPPp",
      "    EqPPpMMMEqPPPpE",
      "     EPPpE EqPPPpE ",
      "      EEE   EEpEE  ",
      "             EE    ",
    ] }, { at: [31, 73], rows: [
      " zz  zz ",
      "zjGzzjgz",
      "zjJGGGgz",
      " zz gz z",
      "   zgz  ",
    ] }] },
  ] }),
};

export const back = {
  fairyWings: item("Petal fairy wings", "super", ["cute", "elegant"], ["party", "wedding", "picnic"], {}, { recolor: ["lav", "mint"], parts: [
    { mode: "body", when: "back", group: "wings", grid: [{ at: [4, 40], mirror: true, rows: [
      "  AAAA              ",
      " AlIlLAA            ",
      "AlIllLLLAA          ",
      "AlIlLLsLLLAA        ",
      "AlllLsLLsLLLAA      ",
      "AlLLsLLLLsLLLLAA    ",
      " AlLsLLLsLLsLLLLAA  ",
      " AlLsLLsLLLLsLLLLLA ",
      " AllLsLsLLLLLsLLLLA ",
      "  AlLLssLLLLLsLLLLLA",
      "  AlLLLLsLLLLLsLLLLA",
      "   AlLLLLsLLLLLsLLLA",
      "    AlLLLLsLLLLsLLLA",
      "     AALLLLsLLLsLLLA",
      "       AAALLsLLsLLA ",
      "          AAAsLsLA  ",
      "          AIILLALA  ",
      "         AIILLsLLA  ",
      "        AIILLsLLLA  ",
      "        AILLsLLLLA  ",
      "        AILsLLLLA   ",
      "         AsLLLLA    ",
      "          AAAAA     ",
    ] }, { at: [2, 44], rows: [
      " J",
      "JjJ",
      " J",
    ] }, { at: [64, 66], rows: [
      " J",
      "JjJ",
      " J",
    ] }] },
  ] }),
};

export const socks = {
  fairyBerry: item("Strawberry frill socks", "rare", ["cute"], ["picnic", "school", "date"], {}, { recolor: ["white"], parts: [
    { mode: "body", group: "socks", grid: [{ at: [25, 120], mirror: true, rows: [
      " KnKnKnK  ",
      "KnNnNnNK  ",
      "KnnxnnxxK ",
      " KkxkxkK  ",
      "  KnCCCmK ",
      "  KnCCCmK ",
      "  KnCCCmK ",
      "  KnCCCmK ",
      "  KnCCCmK ",
      "  KnCCCmK ",
      "  KnCCCmK ",
      "  KnCCCmK ",
      "  KnCCCmK ",
      "  KnCCCmK ",
    ] }, { at: [28, 125], mirror: true, rows: [
      " fe",
      "XyRX",
      "XRjR",
      " XR",
    ] }] },
  ] }),
};

export const shoes = {
  fairyFlats: item("Daisy leaf flats", "rare", ["cute"], ["picnic", "date", "school"], {}, { recolor: ["leaf"], parts: [
    { mode: "body", group: "shoes", grid: { at: [26, 133], mirror: true, rows: [
      "  FFFFF  ",
      " FhH n HF",
      "FhHnNjnHF",
      "FhHHnnHeF",
      "FeHHHHHfF",
      " FFFFFFF ",
    ] } },
  ] }),
};

export const bag = {
  fairyCan: item("Watering can purse", "super", ["cute"], ["picnic", "date"], {}, { recolor: ["lav", "pink"], parts: [
    { mode: "body", group: "bag", grid: [{ at: [26, 58], rows: [
      "zg",
      " zg",
      "  zg",
      "   zg",
      "    zg",
      "     zg",
      "      zg",
      "       zg",
      "        zg",
      "         zg",
      "          zg",
      "           zg",
      "            zg",
      "             zg",
      "              zg",
      "               zg",
      "                zg",
      "                 zg",
      "                  zg",
      "                   zg",
      "                    zg",
      "                     zg",
      "                      zg",
    ] }, { at: [42, 78], rows: [
      "          EEEE  ",
      "         EqPPpE ",
      "        Eq    pE",
      " AA     Eq  AApE",
      "AlLA   AAAAAlsAE",
      " AlLA AlIlLLLLsA",
      "  AlLAlIlLLLLLsA",
      "   AlLlLLqPLLLsA",
      "    AlLLqPjPLLsA",
      "     AlLLPqLLLsA",
      "      AlLLLLLLsA",
      "      AsLLLLLssA",
      "      AsssssssA ",
      "       AAAAAAA  ",
    ] }] },
  ] }),
};

export const bracelet = {
  fairyLadybug: item("Ladybug charm bracelet", "rare", ["cute"], ["picnic", "school"], {}, { parts: [
    { mode: "body", group: "bracelet", grid: { at: [17, 86], rows: [
      "qnjnqnjnq",
      "  XRRRX  ",
      "  RyXRR  ",
      "   XRX   ",
    ] } },
  ] }),
};
