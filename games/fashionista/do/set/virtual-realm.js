// Set gacha ĐẶC BIỆT "Virtual Realm" (tờ 40: tham-khao/lo-trinh/40-set-virtual-realm.jpg). Không phải 8 set thường niên.
// Áo khoác, chân váy, cánh, tai nghe tai mèo qua dây chuyền thiet-ke/pixel-hoa/ rồi chỉnh tay; món nhỏ vẽ tay từng điểm ảnh (do/pixel.js).
// Găng tay trên tờ nằm ở ô "other" (như găng Snow Princess).
import { pixelItem } from "../pixel.js";
import { tag } from "../../the.js";
import { twinWaves, VR_BANGS } from "../toc.js";

// 0 viền · 1 bóng đậm · 2 bóng · 3 gốc · 4 sáng · 5 lóa
const PAL = {
  snow: ["#4a3c8c", "#8a82c8", "#beb8ea", "#e8e8fa", "#f6f6ff", "#ffffff"],
  oai: ["#381f75", "#622ee1", "#8e67f7", "#c9b6ff", "#e8d1fe", "#f7eefc"],
  dusk: ["#241c4e", "#33296c", "#45388a", "#5c4ca6", "#8070c4", "#aea2e2"],
  troi: ["#204678", "#337ee2", "#6db7f7", "#bfe8ff", "#d6fafe", "#f0fcfc"],
  hongnhat: ["#79204e", "#e2348e", "#f770a3", "#ffc2d1", "#fed8de", "#fcf0f1"],
};
const KEY = {
  N: "snow0", n: "snow1", m: "snow2", M: "snow3", w: "snow4", W: "snow5",
  L: "oai0", l: "oai1", k: "oai2", K: "oai3", j: "oai4", J: "oai5",
  D: "dusk0", d: "dusk1", e: "dusk2", E: "dusk3", f: "dusk4", F: "dusk5",
  T: "troi0", t: "troi1", s: "troi2", S: "troi3", r: "troi4", R: "troi5",
  P: "hongnhat0", p: "hongnhat1", q: "hongnhat2", Q: "hongnhat3", o: "hongnhat4", O: "hongnhat5",
};
// bản song song (nhuộm đồ PR 4) Noir Rouge: đen đỏ + bạc (Clair 10/12: "dark mode nhưng thêm đỏ, kiểu bản hàng hiệu"): thay các họ màu dưới đây, họ không ghi giữ nguyên. Wren đổi một cái sang bản này.
// Ảnh phương án: thiet-ke/nhuom-do/pr4/
const ALT = {
  snow: ["#2b2a2c", "#3e3d40", "#4b494e", "#545258", "#56535d", "#595959"],
  dusk: ["#4b151c", "#671f2a", "#842b38", "#9e3c49", "#c5515f", "#e17c89"],
  oai: ["#75171f", "#ed1426", "#ff4e5e", "#ffa0aa", "#ffbbb9", "#fbdad7"],
  troi: ["#61646d", "#9598a3", "#b8bbc3", "#e1e3e7", "#ebedef", "#f7f7f8"],
  hongnhat: ["#731729", "#e9113d", "#ff445d", "#ff959c", "#ffa8aa", "#f7c4c4"],
};
const ALT_COLS = (p) => Object.assign([], { alt: !!p });
const T = (rarity, styles, themes) => tag(rarity, ["y2k", "fantasy", ...styles, "virtual"], themes);
const SET = { set: "virtual" };
const item = (name, rarity, styles, themes, extra, def) => ({ name, ...SET, ...extra, tags: T(rarity, styles, themes), ...pixelItem({ pal: PAL, alt: ALT, key: KEY, ...def }) });

// Kiểu tóc riêng của set: hai bím xoăn dài buộc cao (twinWaves, mái VR_BANGS ở do/toc.js), đổi màu tóc được như mọi kiểu.
// Phần riêng là đồ cài: nơ ruy băng xanh trắng hồng + kẹp vuông hình mặt mèo ở chỗ buộc, vẽ từng điểm ảnh, không đổi theo màu tóc.
const VR = twinWaves(VR_BANGS);
const vrDeco = pixelItem({ pal: PAL, alt: ALT, key: KEY, parts: [
  { mode: "body", group: "deco", grid: { at: [7, 9], mirror: true, rows: [
    "NN               NN",
    "NWNN   P   P   NNWN",
    "NwWWNN PP PP NNWWwN",
    "NwRRSWNPQQQPNWSRRwN",
    "NRSSqoNPOQOPNoqSSRN",
    "NSqqoNNPQqQPNNoqqSN",
    "NNqoN   PPP   NoqNN",
    " NNN  TqT ToT  NNN",
    "      TsT TRT",
    "      TsT TRT",
    "     TsT   TRT",
    "     TqT   ToT",
    "     TsT   TRT",
    "    TsT     TRT",
    "    TsT     TRT",
    "    TqT     ToT",
    "   TsT       TRT",
    "   TsT       TRT",
    "   TsT       TRT",
    "    T         T",
  ] } },
] });

// vệt hồng trên mái và dọc hai bím (Clair chốt 08/12: vẽ cố định, đổi màu tóc thì vệt vẫn hồng).
// Chỉ giữ điểm nằm trên tóc: chỗ bím đi sau áo, sau tay thì vệt không đè lên đồ.
const vrStreak = pixelItem({ pal: PAL, alt: ALT, key: KEY, parts: [
  { mode: "body", group: "streak", grid: { at: [0, 13], mirror: true, rows: [
      "                                Qq",
      "                                Qq",
      "                            Qq  oq",
      "                           Qq   Qq",
      "                           Qq   Qq",
      "                           Qq   Qq",
      "                          Qq   Qq",
      "                          Qq   oq",
      "                          Qq   Qq",
      "                         Qq    Qq",
      "                         Qq   Qq",
      "                         Qq   Qq",
      "                        Qq    oq",
      "          Qq            Qq    Qq",
      "           Qq           Qq   Qq",
      "           Qq           Qq   Qq",
      "            Qq         Qq",
      "            oq",
      "           Qq",
      "           Qq",
      "          Qq",
      "         Qq      Qq",
      "        Qq       Qq",
      "        oq       Qq",
      "       Qq       Qq",
      "       Qq       Qq",
      "       Qq      Qq",
      "        Qq    Qq",
      "        Qq    Qq",
      "         oq  Qq",
      "          Qq Qq",
      "          Qq Qq",
      "          Qq  Qq",
      "          Qq  Qq",
      "          Qq   Qq",
      "         oq    Qq",
      "         Qq     Qq",
      "        Qq      Qq",
      "       Qq       Qq",
      "      Qq       Qq",
      "      Qq       Qq",
      "      oq      Qq",
      "      Qq     Qq",
      "       Qq    Qq",
      "       Qq   Qq",
      "        Qq  Qq",
      "         Qq Qq",
      "         oq Qq",
      "         Qq  Qq",
      "         Qq  Qq",
      "         Qq   Qq",
      "        Qq    Qq",
      "       Qq     Qq",
      "      oq       Qq",
      "     Qq       Qq",
      "     Qq       Qq",
      "     Qq      Qq",
      "     Qq      Qq",
      "     Qq     Qq",
      "      oq   Qq",
      "       Qq  Qq",
      "       Qq  Qq",
      "        Qq Qq",
      "        Qq Qq",
      "        Qq  Qq",
      "        oq  Qq",
      "       Qq    Qq",
      "      Qq     Qq",
      "     Qq      Qq",
      "     Qq      Qq",
      "    Qq       Qq",
      "    oq      Qq",
      "    Qq      Qq",
      "    Qq     Qq",
      "    Qq    Qq",
      "     Qq   Qq",
      "      Qq Qq",
      "      oq Qq",
      "       Qq Qq",
      "       Qq Qq",
      "       Qq Qq",
      "      Qq   Qq",
      "      Qq    Qq",
      "     oq",
      "    Qq",
      "   Qq",
      "   Qq",
      "  Qq",
      "  Qq",
      "   oq",
      "   Qq",
  ] } },
] });
const HAIR_G = /^hair/;
function streaks(cv, p) {
  const n0 = cv.pieces.length, saveOwner = cv.owner.slice(), saveTone = cv.tone.slice(), saveFixed = new Map(cv.fixed);
  vrStreak.draw(cv, ALT_COLS(p));
  for (let id = n0; id < cv.pieces.length; id++) for (const [i] of cv.pieces[id].px) {
    const o = saveOwner[i];
    if (o >= 0 && HAIR_G.test(cv.pieces[o].group || "")) continue;
    cv.owner[i] = o; cv.tone[i] = saveTone[i];
    if (saveFixed.has(i)) cv.fixed.set(i, saveFixed.get(i));
  }
}
export const hair = {
  // tóc Limited luôn vẽ màu riêng của set (Clair 10/12: tím bạch kim), không theo màu tóc Lina, không nhuộm ở Lumi Curl
  vrTwin: { name: "Virtual twin waves", ...SET, hairColor: "#d8c8f6", hairAlt: "#26222a", tags: tag("super", ["cute", "y2k", "fantasy", "virtual"], ["concert", "party"]),
    ties: VR.ties, back: VR.back, front: VR.front, deco: (cv, p) => { streaks(cv, p); vrDeco.draw(cv, ALT_COLS(p)); } },
};

export const hat = {
  vrCatPhones: item("Neon cat-ear headphones", "super", ["cute"], ["concert", "party"], {}, { parts: [
    { mode: "body", group: "hat", grid: { at: [11, 4], mirror: true, rows: [
      "    PPPPP",
      "    PqqqqPPPP",
      "    PqWWoojENP",
      "    PqOjjOooqdPPP",
      "    PqOqqqqjOqqndP",
      "    PqOqSSSqqqOOqnP",
      "    PqOqSWSSSqqqoqNNTTTTT",
      "    PqWqSSSSSSSqqqNddtSSS",
      "    PqWqSSSSSSSSnNNSSSSSS",
      "    PqoqSSSSSStttSSFFttEE",
      "    PqWqSSSSSttSSttNEEEEE",
      "    PqWqSSSStSStEENNdNDDD",
      "    PqWqSSttSStEENDNND",
      "    PqjOqStSStENDD",
      "    PnjojNSSEEdD",
      "    PNqqEtSENdD",
      "     NddNSFEdD",
      "      NNStEND",
      "      DNSNND",
      "    DNdNdNdD",
      "  DDFSOSNFEdD",
      "  DEFSWWNFFdD",
      " TdSSFWWtNFFD",
      " TOSSEWWFnjFD",
      " TOSSEWWFEFFD",
      " POSSESSFEFFD",
      " TOFSESSFEFED",
      "PNOSSESSFEtED",
      "NNSSSESSFEtED",
      " NNSSnSSEEEED",
      "  TNmFSSNEEND",
      "   NdmmmEENdD",
      "    NNNdNDDD",
      "      NN",
    ] } },
  ] }),
};

export const top = {
  vrJacket: item("Holo puffer jacket", "super", ["street"], ["concert", "party"], {}, { parts: [
    { mode: "body", group: "top", grid: { at: [25, 56], mirror: true, rows: [
      "NNNN",
      "NwwwN",
      "NnnwwN",
      "  mnwwN",
      "  MmnnmN",
      "  wwmnnnD",
      "  WwnmmndD",
      "  WwnnmnfdD",
      "  WwnnmnfdD",
      "  mnMnnnfde",
      "  nnnnmnfqe",
      "  Srnnnnfpe",
      "  sSmnnnfde",
      "  nwWwwnfde",
      "  nWWWwnfde",
      "  nWWWwmfDe",
      "  nWWWWmfef",
      "  nWwWwwfef",
      "  nmwwwwfDe",
      "  nnmwwwfDf",
      "  nnnnnwfDD",
      "  nMnnnMeDe",
      "  nmnnnMeDe",
      "  nwnnwweDe",
      "  nmnnnmdee",
      "  EEdDefDdd",
      "  fED DD DD",
      "  fED",
      "  fDD",
      "  DDD",
    ] } },
    { mode: "arm", group: "sleeve", grid: { at: [14, 59], rows: [
      "          Nnw",
      "         NnWW",
      "         NwWM",
      "        NwwMw",
      "        NnnwW",
      "       NnmnnW",
      "       NMMnnn",
      "      NMMmnWW",
      "     NnnnmnWW",
      "     NmmmnWWW",
      "    NnnnnWWWw",
      "   NnWWwwwWWw",
      "  NnqQqWWWwwn",
      " NnnpqpwWWwmn",
      "NnWWnmMmmWWmn",
      "NmWWwwMwWWwmn",
      "NmWWWwwWWwwmn",
      "NmwWWWWWWwwmn",
      "NnwwwWWwmmmmn",
      " Nmwwwwwmmmmn",
      " Nnmmwwwmmmmn",
      " Nnnnmmwwmmmn",
      "DDeeeDdEEEEed",
      "DDeEeeDDedddf",
      " DdEeeeeeDfDf",
      "  DdeeeeD Ddf",
      "   DDDDDD DDD",
    ] } },
  ] }),
};

export const skirt = {
  vrSkirt: item("Glitch ribbon skirt", "super", ["cute"], ["concert", "party"], {}, { parts: [
    { mode: "body", group: "skirt", grid: { at: [18, 74], mirror: true, rows: [
      "         DDDDDDDDD",
      "         Dfdeffddd",
      "        DffFjfeOff",
      "        DfFFfffOFO",
      "       DedefffEOEm",
      "      DdFffeeedJOJ",
      "     DeFfFfEFFjeee",
      "     DSMFFeFmmfeEE",
      "    DfSFFFEmmOEefE",
      "    DEfFmESSmOEefE",
      "   TMMEEEfSSSMEefE",
      "   NOSMSmMSSSeEEff",
      "  TjSSSmFMSfMfEEff",
      "  TMSWSSfMSFMeEeff",
      " NMSSMSSWMSFMEEfff",
      " NOSMSSMWMSWWfffff",
      " NfWMSSEmOOOffffff",
      "  DfjWOEFEejEffffF",
      "  DmEEfEFfEEffEFfF",
      "  NFFffFFfffffEjff",
      " NmmFfmFFEFJfffjff",
      " NMmmFffjEfffJfOJJ",
      "NejjjjjmFedffFdfjj",
      "LWjjFjSSFJDdddDdee",
      "DOjjFSSSfD DDD DDD",
      "LfOmMSSST",
      " DfSSSSST",
      "  NfSSSOT",
      "   TMSSWT",
      "   NWMST",
      "    NWMN",
      "    NEWN",
      "     NNN",
    ] } },
  ] }),
};

export const back = {
  vrWings: item("Hologram wings", "super", ["cute"], ["concert", "party"], {}, { parts: [
    { mode: "body", when: "overHairBack", group: "wings", grid: { at: [1, 32], mirror: true, rows: [
      " DDDDDDD",
      "DFEEEEEENDD",
      "DEmWWWwjEEED",
      "DEmwWwwwmmMEDDD",
      "DEmWmmmwWWMEEEED",
      " NFWmmmmmMWWWmEEDD",
      " NFwmmmmmmmMwWWMEENDD",
      " DFwmmmmmmmmmMwWWmEEN",
      " DFwmmmmmmmmmFmmwwwmEND",
      " DFWmmmMmmmmmmmmMmWWWED",
      " DEwmmmmwMmmmmFFFFFmWMED",
      " DEwwmmmWWWwmmFFFFFFFwwEN",
      " DEmmmmmWWwWmmFFFFFFFFWwEN",
      "  NEWmmmWMmwmmFFFFFFFFFWmN",
      "  NEWmmmWMmmmmFmKFFFFFFmmED",
      "   NWwmmWMmMmFFmjKKKFFFFWEN",
      "   NwWmmWWwWwFFmjKKOKFFFFwED",
      "   NEWmmmmjJwJjMJKKOKFFFFwwED",
      "    NwmmmmmmmJWWWJjOKFFFFmJED",
      "    NMWmmmmmmmKmWWOOjFFFFFmED",
      "    NEWmmmmmmmKmKKJJJJJKFFKjED",
      "    NEmMmmmwMmKKKKKKKKmJWFFJFED",
      "     NMJmmmMMmKKjjmmmKKKJFFFWED",
      "     NEJwmmmmmKKKjjmmKKKKKFFmmED",
      "      NmWjmmmmKKKKmmWmKKKKKFFMEN",
      "      NEmWMmmmKKKKKmmKJKjKKKKMmN",
      "       NEmWWmmKKjKKKKKKKKKKKKmWED",
      "        DEEjwwwJJKKKKKKKKKKKKKKwED",
      "        DDEmwwwWWjJKKKKKKKKKKKKmED",
      "          DEEEWWWWWWWJjjJKKKKKKKFN",
      "           DwEEEFKmmJJjJJJJJJKKKmD",
      "          DFmEEEFFFFmKKJJjWWWJKKmD",
      "          NEEmMMFFFFmFFKKKKKKKKFFD",
      "         DEmMMMmFFFFmFFKKKKKKKKmED",
      "       DDEEWWmmmFFFmmmmKKjKKFKEED",
      "       NEmWWmmmmFFmMmmmKjJKmmMED",
      "      NEWWJKmmmmFmMMmmmKKjmmMED",
      "      NmWmjmKmmmFMMMMmmmmmmMFNN",
      "      NmwKKKKwMmFmmmmmFmmMwEN",
      "      NWWKKKKMmmFmmmmmmmMMEN",
      "      NEWJjKmmmmFmmmmmMMEEED",
      "      DEEwWmmmmmmmmmmmwmEND",
      "       DEMmwMMMMMMMmMEEND",
      "        DEFMMMMMMMMMEED",
      "        DDEEEEEEEEEEED",
      "          DDDNNNNNDDD",
    ] } },
  ] }),
};

export const necklace = {
  vrChoker: item("Crystal byte choker", "rare", ["street", "cute"], ["concert", "party"], {}, { parts: [
    { mode: "body", group: "necklace", grid: { at: [33, 55], mirror: true, rows: [
      "DfE",
      "  P",
      "  T",
      " TR",
      "  T",
    ] } },
  ] }),
};

export const earrings = {
  vrCrystals: item("Pixel crystal drops", "rare", ["cute"], ["concert", "party"], {}, { parts: [
    { mode: "body", group: "earrings", grid: { at: [12, 40], mirror: true, rows: [
      "  P  ",
      " PoP ",
      "  P  ",
      "  K  ",
      " TtT ",
      "TRrsT",
      "TrssT",
      "TsotT",
      "TssqT",
      "TsStT",
      " TsT ",
      "  T  ",
    ] } },
  ] }),
};

const GLOVE = [
  " TTTTTT  ",
  "TrRrSrsT ",
  "TsssssST ",
  " NNNNNN  ",
  "NwWMMMmN ",
  "NwMMMMmNN",
  "NwMMMNnMN",
  "NwMMMNmMN",
  "NqoQqQmN ",
  "NPQPQPpN ",
  " NMMMMN  ",
  "  NNNN   ",
];
export const other = {
  vrGloves: item("Glow-tip mitts", "rare", ["cute"], ["concert", "party"], { crop: [8, 72, 56, 32] }, { parts: [
    { mode: "hand", when: "onHand", side: "L", group: "gloL", grid: { at: [17, 86], rows: GLOVE } },
    { mode: "hand", when: "onHand", side: "R", group: "gloR", grid: { at: [46, 86], rows: GLOVE.map((r) => [...r.padEnd(9)].reverse().join("")) } },
  ] }),
};

export const socks = {
  vrWarmers: item("Circuit leg warmers", "rare", ["cute"], ["concert", "party"], {}, { parts: [
    { mode: "body", group: "socks", grid: { at: [26, 104], mirror: true, rows: [
      "DDDDDDDDD",
      "DfEEfEEeD",
      "DeeeeeedD",
      "DDDDDDDDD",
      " NwWMMmN",
      " NwMMMmN",
      "NTTTTTTTN",
      "NtSRSsstN",
      "NTTTTTTTN",
      " NwMMMmN",
      " NwMKMmN",
      " NwMMMmN",
      " NwWMMmN",
      "NTTTTTTTN",
      "NtSRSsstN",
      "NTTTTTTTN",
      " NwMMMmN",
      " NwMMMmN",
    ] } },
  ] }),
};

export const shoes = {
  vrSneakers: item("Pixel plus sneakers", "super", ["cute", "street"], ["concert", "party"], {}, { parts: [
    { mode: "body", group: "shoes", grid: { at: [25, 121], mirror: true, rows: [
      "  NNNNNNN",
      "  NwWWWmN",
      "  NTTTTTN",
      "  NtRSstN",
      "  NTTTTTN",
      " NwWMSMmN",
      " NwMSRSmN",
      "NwMMMSMmmN",
      "NwWMMoMMmN",
      "NwWMMMMMmN",
      "NWwMMMMMmN",
      "NTTTTTTTTN",
      "NrSSSSSStN",
      "NnnnnnnnnN",
      " NNNNNNNN",
    ] } },
  ] }),
};

export const bag = {
  vrCatTV: item("Cat screen handbag", "super", ["cute"], ["concert", "party"], { crop: [0, 68, 32, 32] }, { parts: [
    { mode: "body", group: "bag", grid: { at: [7, 80], rows: [
      "    LLLLLL",
      "   LjK  KkL",
      "   LK    kL",
      "  LLLLLLLLLL",
      " LjKKKKKKKKkL",
      " LKTTTTTTTTkL",
      " LKTsRssRsTkL",
      " LKTsRRRRsTkL",
      "PLKTRsRRsRTkL",
      "QLKTRRRRRRTkL",
      "PLKTsRRRRsTkL",
      " LKTTTTTTTTkL",
      " LkKKKKKKKKlL",
      "  LLLLLLLLLL",
    ] } },
  ] }),
};
