// Set giới hạn mùa hè "Mermaid Lagoon" (tờ 34: tham-khao/lo-trinh/34-set-mermaid-lagoon.jpg). Vẽ tay từng điểm ảnh, cách vẽ ở do/pixel.js.
import { pixelItem } from "../pixel.js";
import { tag } from "../../the.js";

// 0 viền · 1 bóng đậm · 2 bóng · 3 gốc · 4 sáng · 5 lóa
const PAL = {
  teal: ["#1e5a66", "#2e7e8a", "#45a2aa", "#6cc4c4", "#a2e4dc", "#e0fff8"],
  mint: ["#2e6a5a", "#4a9a80", "#78c8a8", "#a8e8cc", "#d4f8e8", "#f4fffa"],
  lav: ["#5c4a8e", "#8270b8", "#a594d8", "#c6b8f0", "#e2d8ff", "#f6f2ff"],
  shell: ["#9a4a5a", "#d07a84", "#f0a0a0", "#ffc4bc", "#ffe0d8", "#fff6f2"],
  pearl: ["#8a7c9a", "#b8aec8", "#dcd6e8", "#f4f0fa", "#ffffff", "#ffffff"],
  gold: ["#8a5228", "#b9782c", "#d99a32", "#f2c444", "#ffe27a", "#fff6c8"],
};
const KEY = {
  O: "teal0", o: "teal1", t: "teal2", T: "teal3", b: "teal4", B: "teal5",
  N: "mint0", m: "mint2", M: "mint3", n: "mint4",
  A: "lav0", a: "lav1", s: "lav2", L: "lav3", l: "lav4", I: "lav5",
  E: "shell0", d: "shell1", p: "shell2", P: "shell3", q: "shell4", w: "shell5",
  K: "pearl0", k: "pearl1", x: "pearl2", C: "pearl3", c: "pearl4", W: "pearl5",
  z: "gold0", u: "gold1", g: "gold2", G: "gold3", j: "gold4", J: "gold5",
};
const T = (rarity, styles, themes) => tag(rarity, ["seasonal", "fantasy", ...styles], themes);
const SET = { set: "mermaid" };
const item = (name, rarity, styles, themes, extra, def) => ({ name, ...SET, ...extra, tags: T(rarity, styles, themes), ...pixelItem({ pal: PAL, key: KEY, ...def }) });

export const clip = {
  mermaidShell: item("Pearl seashell clip", "super", ["cute", "elegant"], ["beach", "party", "wedding"], {}, { recolor: ["shell"], parts: [
    { mode: "body", group: "clip", grid: { at: [44, 6], rows: [
      "     EEEEEE   ",
      "   EEqwqPqqEE ",
      "  EqwEqPEqPqdE",
      " EqqEqPEqPEqPdE",
      " EqPEqPEqPEqPdE",
      "EqqPEqPEqPEPPdE",
      "EqPPEqPEqPEPddE",
      " EPPEPPEPPEPdE ",
      "  EEdPPEPPddEE ",
      "  KCKEEdddEE   ",
      " KcCK KEEE     ",
      "KcCKKcCK  KK   ",
      " KK KCxK KcK   ",
      "     KK   KxK  ",
      "          KcK  ",
      "         KcWxK ",
      "          KxK  ",
      "           K   ",
    ] } },
  ] }),
};

export const top = {
  mermaidShrug: item("Seashell top & sheer shrug", "super", ["cute", "elegant"], ["beach", "party"], {}, { recolor: ["teal", "lav"], parts: [
    { mode: "body", group: "top", grid: [{ at: [25, 57], mirror: true, rows: [
      "    AA      ",
      "   AlLA     ",
      "  AlILA OOO ",
      "  AlLLAOTbBO",
      " AlLLAOTbbbO",
      " AlLLAOtTbTO",
      " AlLLAOtTTtO",
      " AlLLA OttOK",
      " AlLLA  OOKc",
      " AlLsA  KcCK",
      " AlLsA   KK ",
      "  AlsA      ",
      "  AlsA      ",
      "  AlsA      ",
      "  AlsA      ",
      "  AlsA      ",
      "  AsLA      ",
      "  AlsA      ",
      "  AsLsA     ",
      "  AAAAA     ",
    ] }, { at: [34, 57], rows: [
      "O  O",
      " OO ",
      "    ",
    ] }] },
    { mode: "arm", grid: { at: [15, 58], rows: [
      "            AAAA",
      "          AAlLLL",
      "        AAlIlLLs",
      "       AlIlLLLLs",
      "       AlIlLLLLs",
      "       AllLLLLLs",
      "       AlLLLLLLs",
      "       AlLLLLLsA",
      "       AlLLLLLsA",
      "       AlLLLLLsA",
      "      AlLLLLLsA",
      "      AlLLLLLsA",
      "      AlLLLLLsA",
      "     AlLLLLLLsA",
      "     AlLLLLLLsA",
      "     AlLLLLLLsA",
      "    AlLLLLLLLsA",
      "    AlLLLLLLLsA",
      "   AlLLLLLLLLsA",
      "   AlLLLLLLLLsA",
      "  AlLLLLLLLLLsA",
      "  AlLLLLLLLLssA",
      " AlLLLLLLLLLssA",
      " AlsLsLsLsLssA",
      " AsAAsAAsAAsA",
      "  A  A  A  A",
    ] } },
  ] }),
};

export const skirt = {
  mermaidScales: item("Shimmer scale skirt", "super", ["elegant", "cute"], ["beach", "party", "wedding"], {}, { recolor: ["teal", "mint", "lav"], parts: [
    { mode: "body", group: "skirt", grid: [{ at: [14, 76], mirror: true, rows: [
      "                ObTbbT",
      "                ObTTTT",
      "               ObttTTt",
      "               ObbbTTb",
      "              ObTTTTTT",
      "              OttTTttT",
      "             ObbbTTbbT",
      "             ObTTTTTTT",
      "            OttTTttTTt",
      "            ObbTTbbTTb",
      "            NnMMMMMMMM",
      "           NmMMmmMMmmM",
      "           NnMMnnMMnnM",
      "          NnMMMMMMMMMM",
      "          NnMmmMMmmMMm",
      "          NnMnnMMnnMMn",
      "         NnMMMMMMMMMMM",
      "         NnmmMMmmMMmmM",
      "         NnnnMMnnMMnnM",
      "        AlLLLLLLLLLLLL",
      "        AssLLssLLssLLs",
      "        AllLLllLLllLLl",
      "       AlLLLLLLLLLLLLL",
      "       AsLLssLLssLLssL",
      "      AllLLllLLllLLllL",
      "      AlLLLLLLLLLLLLLL",
      "      AlLssLLssLLssLLs",
      "     AlLLllLLllLLllLLl",
      "     AlLLLLLLLLLLLLLLL",
      "    AlLsAlLsAlLsAlLsAl",
      "   AlLsA AlLsAlLsAlLsA",
      "    AA   AA  AA  AA  A",
    ] }, { at: [27, 75], mirror: true, rows: [
      "   KcK KcK",
      "  KcCKKcCK",
      "   KK  KK ",
    ] }] },
  ] }),
};

export const dress = {
  mermaidRuffle: item("Sea foam ruffle dress", "super", ["cute", "elegant"], ["beach", "party", "wedding"], {}, { recolor: ["mint"], parts: [
    { mode: "body", group: "dress", grid: [{ at: [16, 56], mirror: true, rows: [
      "               N  ",
      "               N  ",
      "               N  ",
      "              N   ",
      "              N   ",
      "            NNNMMMMM",
      "           NnnMMMMMM",
      "           NnMMMMMMM",
      "            NnMMMMMM",
      "            NnMMMMMM",
      "             NnMMMMM",
      "             NnMMMMm",
      "             NnMMMMM",
      "             NnMMMMm",
      "             NnMMMMM",
      "              NnMMMm",
      "              NnMMMM",
      "              NnMMMm",
      "              NnMMMM",
      "              KcCKcC",
      "             KcCKcCK",
      "             NnMMMMM",
      "            NnMMmMMM",
      "           NnMMMmMMM",
      "          NnMmMMMmMM",
      "         NnnnnnnnnnnN",
      "        NnMMmMMmMMmMM",
      "       NnMMMmMMMmMMMm",
      "      NnMMMMmMMMMmMMM",
      "     NnMMmMMMMmMMMMmM",
      "    NnnnnnnnnnnnnnnnnN",
      "   NnMMMmMMMMmMMMMmMMM",
      "  NnMMMMmMMMMmMMMMmMMM",
      "  NnMMMMmMMMMmMMMMmMMM",
      " NnMmMMMmMMMMmMMMMmMMM",
      " NmNmmNmmNmmNmmNmmNmmN",
      "  N  N  N  N  N  N  N ",
    ] }] },
  ] }),
};

export const shoes = {
  mermaidStar: item("Starfish pearl sandals", "rare", ["cute"], ["beach", "party"], {}, { recolor: ["lav"], parts: [
    { mode: "body", group: "shoes", grid: [{ at: [26, 126], mirror: true, rows: [
      " KcCKcCK ",
      "  K   K  ",
      "  AlLsA  ",
      "  A   A  ",
      " AlLLLsA ",
      " A     A ",
      "AlA z AsA",
      "Al zGz sA",
      "AlGjJGgsA",
      "AlLzGzLsA",
      "AssssssaA",
      " AAAAAAA ",
    ] }] },
  ] }),
};

export const necklace = {
  mermaidPearls: item("Pearl shell necklace", "rare", ["elegant", "cute"], ["beach", "wedding", "party"], {}, { parts: [
    { mode: "body", group: "necklace", grid: [{ at: [29, 56], mirror: true, rows: [
      "Kc    ",
      "KC    ",
      " Kc   ",
      " KC   ",
      "  Kc  ",
      "  KCc ",
      "   KCc",
    ] }, { at: [33, 63], rows: [
      " EEEE ",
      "EqwqPE",
      "EqPqdE",
      " EdPE ",
      "  EE  ",
    ] }] },
  ] }),
};

export const earrings = {
  mermaidStars: item("Starfish pearl drops", "rare", ["cute"], ["beach", "party"], {}, { parts: [
    { mode: "body", group: "earrings", grid: { at: [13, 43], mirror: true, rows: [
      "  z  ",
      " zGz ",
      "zjJGz",
      " zgz ",
      " z z ",
      "  K  ",
      " KcK ",
      " KxK ",
      "  K  ",
    ] } },
  ] }),
};

export const bag = {
  mermaidClam: item("Seashell pearl purse", "super", ["cute", "elegant"], ["beach", "party", "date"], { crop: [0, 68, 32, 32] }, { recolor: ["shell"], parts: [
    { mode: "body", group: "bag", grid: { at: [8, 80], rows: [
      "    KcK KcK    ",
      "   Kc     cK   ",
      "  Kc       cK  ",
      "  KC  EEE  CK  ",
      "   EEEqwqEEE   ",
      "  EqwEqPEqPdE  ",
      " EqqEqPEqPEqdE ",
      " EqPEqPEqPEPdE ",
      "EqqPEqPEqPEPPdE",
      "EqPPEqPEqPEPddE",
      " EPPEPPEPPEPdE ",
      "  EEdPPEPPddE  ",
      "    EEdddEE    ",
      "      EEE      ",
    ] } },
  ] }),
};

export const other = {
  mermaidTrident: item("Pearl trident wand", "super", ["elegant"], ["beach", "party"], { hold: { arm: [[28, 54], [17.5, 69], [20, 59.5]], hand: [20.5, 56] }, crop: [24, 26, 40, 44] }, { parts: [
    { mode: "hand", when: "afterHair", side: "R", group: "wand", grid: { at: [43, 70], rows: [
      " z   z   z ",
      "zJz zJz zJz",
      "zGz zGz zGz",
      "zGz zGz zGz",
      "zGgzzGzzgGz",
      " zGGGGGGGz ",
      "  zzEqEzz  ",
      "    EwPE   ",
      "    EPdE   ",
      "  AAzGzAA  ",
      " AlLAzAlsA ",
      " AlsAGAsLA ",
      "  AA zG AA ",
      "    zGz    ",
      "    zGz    ",
      "    zGz    ",
      "    zGz    ",
      "    zGz    ",
      "    zgz    ",
      "    zgz    ",
      "    zgz    ",
      "    zgz    ",
      "     z     ",
    ] } },
  ] }),
};
