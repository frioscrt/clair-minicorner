// Set giới hạn Halloween "Midnight Candy" (tờ 31: tham-khao/lo-trinh/31-set-midnight-candy.jpg). Vẽ tay từng điểm ảnh, cách vẽ ở do/pixel.js.
import { pixelItem } from "../pixel.js";
import { tag } from "../../the.js";

// 0 viền · 1 bóng đậm · 2 bóng · 3 gốc · 4 sáng · 5 lóa
const PAL = {
  lav: ["#4e3a7e", "#7a62b0", "#9c86d4", "#bba8ee", "#dacdff", "#f4efff"],
  plum: ["#1c1226", "#2c1e3e", "#3c2a54", "#4c3868", "#6a5488", "#8e7aae"],
  orange: ["#7a3418", "#b8561e", "#e07a28", "#f8a040", "#ffc878", "#ffeac0"],
  lemon: ["#8a5a1a", "#c98e22", "#e8b42e", "#ffd84a", "#fff08a", "#fffbe0"],
  cream: ["#8a7a9a", "#bcb0c4", "#e0d8e2", "#f8f2f0", "#fffaf6", "#ffffff"],
  pink: ["#8a2a55", "#c0407a", "#e0608f", "#f78bb0", "#ffc4d8", "#fff0f6"],
};
const KEY = {
  A: "lav0", a: "lav1", s: "lav2", L: "lav3", l: "lav4", I: "lav5",
  P: "plum0", p: "plum1", q: "plum2", Q: "plum3", r: "plum4", R: "plum5",
  O: "orange0", o: "orange1", h: "orange2", H: "orange3", e: "orange4", E: "orange5",
  z: "lemon0", u: "lemon1", g: "lemon2", G: "lemon3", j: "lemon4", J: "lemon5",
  K: "cream0", k: "cream1", m: "cream2", C: "cream3", n: "cream4", N: "cream5",
  W: "pink0", d: "pink2", w: "pink3", x: "pink4", y: "pink5",
};
const T = (rarity, styles, themes) => tag(rarity, ["seasonal", "fantasy", ...styles], themes);
const SET = { set: "candy" };
const item = (name, rarity, styles, themes, extra, def) => ({ name, ...SET, ...extra, tags: T(rarity, styles, themes), ...pixelItem({ pal: PAL, key: KEY, ...def }) });

export const headband = {
  candyBat: item("Bat wing headband", "rare", ["cute"], ["halloween", "party"], {}, { recolor: ["lav"], parts: [
    { mode: "body", group: "headband", grid: [{ at: [10, 2], mirror: true, rows: [
      " A                        ",
      " AA                       ",
      "AlAA       ",
      "AlIlAA     ",
      "AllLlA   A ",
      " AlLLsA AsA",
      " AlLLLsAsLA",
      "  AlLLLsLLA",
      "  AlLLLLLsA",
      "  AlsLLsLsA",
      "   AAsAAsA ",
      "     A  A  ",
    ] }, { at: [16, 8], mirror: true, rows: [
      "                PPPP",
      "             PPPqqqq",
      "           PPqqrrQQ",
      "          PqrrQQ  ",
      "        PPqrQ    ",
      "       PqrQ      ",
      "      PqrQ       ",
      "     PqrQ        ",
      "    PqQP         ",
      "    PqQP         ",
      "   PqQP          ",
      "   PqQP          ",
      "  PqQP           ",
      "  PqQP           ",
    ] }, { at: [17, 10], mirror: true, rows: [
      " z   z ",
      "zjGzGgz",
      "zGGjGgz",
      " zzgzz ",
      "  z z  ",
    ] }] },
  ] }),
};

export const top = {
  candyBlouse: item("Candy collar blouse", "rare", ["cute", "vintage"], ["halloween", "party", "school"], { tuck: true }, { drop: 3, recolor: ["lav", "orange"], parts: [
    { mode: "body", group: "top", grid: { at: [25, 54], mirror: true, rows: [
      "   OOOOOOOO",
      "OOOeeCeeeee",
      "AONCeeCeOee",
      "   CNeeCCOC",
      "   eeCeeeQC",
      "   sOeCCeeQ",
      "   lsreQQQr",
      "   lsLQrrQr",
      "   lrLrrrQQ",
      "   lQlQrQrL",
      "   lQllsrrl",
      "   sQllqrQl",
      "   sLlllqrs",
      "   slllllsl",
      "   slllllsl",
      "   slllllss",
      "   ssllllsl",
      "   AAsssssL",
      "     AAAAAA",
    ] } },
    { mode: "arm", grid: { at: [18, 57], rows: [
      "      AsQe",
      "     ALLLQ",
      "    ALLlsL",
      "   ArlLlls",
      "  AQLlllls",
      "  Alllllll",
      "  ALLLllll",
      "  ArLlllll",
      "   AsslLsl",
      "    Arrrss",
      "   AlLlrsr",
      "   AlllLss",
      "  Alllllss",
      " AQlllllsQ",
      "KCsssllssq",
      "KNmCsssssA",
      " KCCCCmNA",
      " KKKNCmNK",
      "    KKKKK",
    ] } },
  ] }),
};

export const skirt = {
  candyTutu: item("Midnight star tutu", "super", ["cute"], ["halloween", "party", "concert"], {}, { recolor: ["plum", "orange", "lav"], parts: [
    { mode: "body", group: "skirt", grid: { at: [18, 74], mirror: true, rows: [
      "          PPPPPPPP",
      "         PrQrrQrrr",
      "         PrQrrQrrr",
      "        PQrQrQrrQr",
      "       PErQQerrrQr",
      "     PPrrQeeeerrrr",
      "     PrrrQreerrrrr",
      "    PrrrQrrRrrrrrr",
      "   PrerQerQrrrrQrr",
      " PPrrrreIerrrrrQrE",
      " PrrErreeErrrrrQrr",
      " PQQrrQrQrreerrQrr",
      "  PQqQrrQrrrrrrQre",
      "  OhqqrrQQQQrrQrre",
      "OOehhqQrQhhhqrQrrr",
      "OeeeeheQQhhhhQQrrq",
      "OeeeheeeheehhoQQhh",
      "Ooeeeeeeeeeeehhheh",
      "OLooooeheeheeeheee",
      "AllLsLoheeeeeeheee",
      "AllsllLRooLoeeheee",
      "AQLsllLlslLLRosoee",
      " AAQllLLllllslssLs",
      "   AQLsslllsllslls",
      "    AAAQlllsllslll",
      "       AAARsQAALll",
      "          AAA  AAA",
    ] } },
  ] }),
};

export const dress = {
  candyPinafore: item("Jack-o'-lantern pinafore", "super", ["cute", "vintage"], ["halloween", "party", "picnic"], { overTop: true }, { drop: 3, recolor: ["orange"], parts: [
    { mode: "body", group: "dress", grid: { at: [18, 55], mirror: true, rows: [
      "           OOO",
      "          OeeeO",
      "          OeeeO",
      "          OheeO",
      "           OeHO",
      "           OOOOOOO",
      "           OEoeOEe",
      "           OEoeOee",
      "           OOOOooo",
      "           Oeeeehe",
      "          OOeeeeoe",
      "         OOoeooeoo",
      "         OHheoeehe",
      "        OOoeeheehe",
      "        OeoeeeeeoO",
      "       OeeHeoeeehe",
      "       Oeheeoeeeqe",
      "      OHeheeOqOOOq",
      "      Oeeoeeeeeeee",
      "     OeehHeoeeeeee",
      "     OeeheeoeeeOee",
      "     OeeheeoeeeOee",
      "    Oeeeheeoeeeeee",
      "    OeehheeoeeeOeO",
      "   OHeeheeeoeeeOOO",
      "   OeeeheeeOeeeOOO",
      "   OeeeoeeehoeeeOe",
      "  OOeeoHeeeoooeeee",
      " OEeOehheeeoehoooo",
      " OEEEOOeeeeoeeehee",
      "OEEEEeEOOeHoeeehee",
      "OeEEeEEEoOOOeeehee",
      "OhEEeEEEEeeeOOOOOO",
      " OEEEEEEEeEEEEEeEe",
      " OOOEEEEEeEEEEEeEe",
      "   OEEEEEeEEEEeCEE",
      "   OOOEEeEEEEEeEEE",
      "     OOOqEEEEEeEEE",
      "        OOOkOOOEEE",
      "           OOOOOOO",
    ] } },
  ] }),
};

const STRIPE = (n) => Array.from({ length: n }, (_, i) => ((i >> 1) % 2 ? " AlLLLLsA" : " PrQQQQqP"));
export const socks = {
  candyStripes: item("Striped over-knee socks", "rare", ["cute", "street"], ["halloween", "concert", "party"], {}, { recolor: ["lav", "plum"], parts: [
    { mode: "body", group: "socks", grid: { at: [26, 99], mirror: true, rows: [
      "PqqqqqqqP",
      "PrQQQQQqP",
      ...STRIPE(34),
    ] } },
  ] }),
};

export const shoes = {
  candyPlatform: item("Bat buckle platforms", "rare", ["cute", "street"], ["halloween", "party", "concert"], {}, { recolor: ["lav"], parts: [
    { mode: "body", group: "shoes", grid: [{ at: [25, 131], mirror: true, rows: [
      "   AAAAA  ",
      "  AsLLLsA ",
      " AlAAAAAsA",
      "AlIlLLLLsA",
      "AlLLLLLLsA",
      "AssssssssA",
      "PrrrrrrrqP",
      "PqqqqqqqpP",
      " PPPPPPPP ",
    ] }, { at: [27, 132], mirror: true, rows: [
      " z  z ",
      "zjGzGz",
      " zgzz ",
    ] }] },
  ] }),
};

export const bag = {
  candyGhost: item("Ghost plush bag", "super", ["cute"], ["halloween", "party", "date"], {}, { recolor: ["cream", "lav"], parts: [
    { mode: "body", group: "bag", grid: { at: [6, 76], rows: [
      "      AAAAA      ",
      "    AAlLLLsAA    ",
      "   AlA     AsA   ",
      "   AL  z z  sA   ",
      "  AlA zjGGz As   ",
      "  AL KKzggKKsA   ",
      "  ALKnNNnnnCKs   ",
      "   KnNNnnnnCmK   ",
      "  KnNnnnnnnnCmK  ",
      "  KnnPnnnPnnCmK  ",
      " KnnnPnnnPnnCCmK ",
      " KnndnnnnnndCCmK ",
      " KnnnnnPPnnnCCmK ",
      " KnnnnnnnnnnCCmK ",
      " KnnnnnnnnnCCCmK ",
      " KnnnnnnnnCCCmmK ",
      " KmnnCCmnnCCmmK  ",
      " KmK KmmK KmmK   ",
      "  K   KK   KK    ",
    ] } },
  ] }),
};

export const back = {
  candyCape: item("Star clasp capelet", "super", ["cute", "elegant"], ["halloween", "party", "winter"], {}, { recolor: ["lav"], parts: [
    { mode: "body", group: "cape", grid: [{ at: [20, 55], mirror: true, rows: [
      "             AA ",
      "          AAAlLA",
      "       AAAlIlLLA",
      "     AAlIlLLLLsA",
      "    AlIlLLLLLLsA",
      "   AlIlLLLLLLLsA",
      "  AlllLLLLLLLLsA",
      "  AlLLLLLLLLLssA",
      " AlLLLLLLLLLLssA",
      " AlLLLLLLLLLsssA",
      "AlLLLLsLLLLssssA",
      "AlLLLLsLLLLLssA ",
      "AlLLLsLLLLLLssA ",
      "KnnCnnCnnCnnCK  ",
      "KnCKnCKnCKnCK   ",
      " K  K  K  K     ",
    ] }, { at: [33, 56], rows: [
      "   zz   ",
      "  zjGz  ",
      "zzjJGgzz",
      " zjGGgz ",
      " zGz zgz",
      " zz   zz",
    ] }] },
  ] }),
};

export const other = {
  candyWand: item("Swirl candy wand", "super", ["cute"], ["halloween", "party"], { hold: { arm: [[28, 54], [17.5, 69], [20, 59.5]], hand: [20.5, 56] }, crop: [24, 26, 40, 44] }, { recolor: ["pink"], parts: [
    { mode: "hand", when: "afterHair", side: "R", group: "wand", grid: { at: [45, 76], rows: [
      "    AAAAA    ",
      "  AAwwLLLAA  ",
      " AxwLLwwwLsA ",
      " AwLyywLLwsA ",
      "AwLwLLwyLwssA",
      "AwLwyLwLwLwsA",
      "AwwLwwLLwLwsA",
      "AxLLwyywLwssA",
      " AwLLLLLwssA ",
      " AsswwLLsssA ",
      "  AAssssssA  ",
      "  z AAAAAz z ",
      " zjGz Kn zGgz",
      " zGGjzKnzjGgz",
      "  zzgzKmzgzz ",
      "  zg z Km z gz",
      "       Km    ",
      "       Kn    ",
      "       Km    ",
      "       Km    ",
      "       Km    ",
      "       KK    ",
    ] } },
  ] }),
};
