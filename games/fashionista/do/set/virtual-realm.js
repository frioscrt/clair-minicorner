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
const T = (rarity, styles, themes) => tag(rarity, ["y2k", "fantasy", ...styles], themes);
const SET = { set: "virtual" };
const item = (name, rarity, styles, themes, extra, def) => ({ name, ...SET, ...extra, tags: T(rarity, styles, themes), ...pixelItem({ pal: PAL, key: KEY, ...def }) });

// Kiểu tóc riêng của set: hai bím xoăn dài buộc cao (twinWaves, mái VR_BANGS ở do/toc.js), đổi màu tóc được như mọi kiểu.
// Phần riêng là đồ cài: nơ ruy băng xanh trắng hồng + kẹp vuông hình mặt mèo ở chỗ buộc, vẽ từng điểm ảnh, không đổi theo màu tóc.
const VR = twinWaves(VR_BANGS);
const vrDeco = pixelItem({ pal: PAL, key: KEY, parts: [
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

export const hair = {
  vrTwin: { name: "Virtual twin waves", ...SET, tags: tag("super", ["cute", "y2k", "fantasy"], ["concert", "party"]),
    ties: VR.ties, back: VR.back, front: VR.front, deco: (cv) => vrDeco.draw(cv) },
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
    { mode: "body", group: "top", grid: { at: [24, 50], mirror: true, rows: [
      "    NNNNNNNN",
      "    Nnnwwwww",
      "   NWwnmmmmm",
      "  NnWWmnnEEE",
      "  NwmwwwnDEE",
      " NnwwwwWWfDD",
      " NwwwwwWwfee",
      " Nnnwwwwwffe",
      "NnwmnwwWwffe",
      "   MmnnmwfDD",
      "   wwmnnnfqD",
      "   SrnmmndpE",
      "   sSnnmnfdD",
      "   nwnnmnfdD",
      "   nnMnnnfde",
      "   nnnnmnfde",
      "   nnnnnnfde",
      "   nnmnnnfde",
      "   nwWwwnfde",
      "   nWWWwnfde",
      "   nWWWwmfDe",
      "   nWWWWmfef",
      "   nWwWwwfef",
      "   nmwwwwfDe",
      "   nnmwwwfDf",
      "   nnnnnwfDD",
      "   nMnnnMeDe",
      "   nmnnnMeDe",
      "   nwnnwweDe",
      "   nmnnnmdee",
      "   EEdDefDdd",
      "   fED DD DD",
      "   fED",
      "   fDD",
      "   DDD",
    ] } },
    { mode: "arm", group: "sleeve", grid: { at: [14, 59], rows: [
      "         NnWW",
      "         NwWM",
      "        NwwMw",
      "        NnnwW",
      "       NnmnnW",
      "       NMMnnn",
      "    qQqMMmnWW",
      "    pqpnnmnWW",
      "     NmmmnWWW",
      "    NnnnnWWWw",
      "   NnWWwwwWWw",
      "  NnmmWWWWwwn",
      " NnnmmmwWWwmn",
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
    { mode: "body", when: "back", group: "wings", grid: { at: [2, 39], mirror: true, rows: [
      "  NDNNND",
      "DNEKKEEENNN",
      "DEWWWOWnnEENNN",
      "NEWWKKmMWMnnnENN",
      " NWWKmmmmmSMWWmENNND",
      " NMWKmmmmmmKKMMWWEEEDD",
      " NMWmmmmmmmKKKKKWWWKEN",
      " NEMmmmmWSmKKKKKnnKWMKNL",
      " NEWmmmmWWWWKKKKnKnnnjML",
      "  NEMmmmWmmMKKKMKnKKKKWWNN",
      "  DEWmmmWmmMKKKMKKKKKKnjKED",
      "  DEMWmmWWWWjKKMKKOKKKnnWEL",
      "   NEWmmKKKKjWWWKKWKKnnnKMED",
      "    NWjmmKKKKKKWWOOMKnnKKmKED",
      "    NnMmmmmMKKmOKKKjMWMMKKMEL",
      "     NWMmmmSSmmOKmKKKKKMKKKMnN",
      "     NEMjmmmmmKjKmmWjKKKKKKKjN",
      "      NEMWjmmmKjKKmmmKjjjKKKmMNN",
      "       NNOWMMmKjKKKKKKKKKKKKKWMN",
      "         NEWMWWWjKKKKKKKKKKKKKmKN",
      "          DEEEmmWWWWWWOOjKKKKKmMN",
      "          DmEEEEKKKKKKjjjOWWOKKWN",
      "         DEEEMjKKKKmKKKKKKKKKKKEN",
      "       DLEKWWMKKKKKSKKKKKKKKKKEL",
      "      DEKWWMmmmKKKSSmmKKjKKKmEL",
      "     DEjWjjKmmmKKSSSmKKmjmSKEL",
      "     DEWWKKKmSSKKKmmKKKmSMKLL",
      "     DEEWMKKmmmKKKmmKKMMSEL",
      "      DDEWWmmmmKKKKKmmjENN",
      "        DEWWWWWWWWWSEENN",
      "        DNEEEEENNLLNLD",
      "          DDNNN",
    ] } },
  ] }),
};

export const necklace = {
  vrChoker: item("Crystal byte choker", "rare", ["street", "cute"], ["concert", "party"], {}, { parts: [
    { mode: "body", group: "necklace", grid: { at: [30, 50], mirror: true, rows: [
      "DDDDDD",
      "DfEfEf",
      "DDDDDP",
      "     T",
      "    Ts",
      "   TRS",
      "   Trs",
      "    Ts",
      "     T",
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
