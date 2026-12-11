// Kiểm bằng máy phong cách gothic + virtual (11/12, Clair chọn B, phiên 1): node games/fashionista/song/kiem-phong-cach.mjs
// Clair chốt 11/12: cả hai tính Cool; gắn gothic 18 món thường nhóm A. Phiên 2 (tờ 77): thêm 10 món thường virtual + 3 món thường gothic, cả hai vào xu hướng ngày + tiệm.
// Có một ca cố ý sai ở cuối: máy kiểm phải bắt được.
import { STYLES, tag } from "../the.js";
import { STYLE_STAT, splitStats, totalFor } from "../chi-so.js";
import { CATALOG } from "../kho.js";
import { STRINGS } from "./chu.js";
import { TREND_STYLES } from "./mang.js";
import { SHOP_STYLES, isLimited } from "./cua-hang.js";

let ok = 0, bad = 0, caught = false;
function eq(name, got, want, mustFail = false) {
  const g = JSON.stringify(got), w = JSON.stringify(want), pass = g === w;
  if (mustFail) { if (!pass) caught = true; else console.log("  MÁY KIỂM HỎNG: ca cố ý sai lại đúng:", name); return; }
  if (pass) ok++; else { bad++; console.log("  SAI:", name, "\n    ra  ", g, "\n    cần ", w); }
}
const has = (st) => CATALOG.filter((c) => c.styles.includes(st));

// nhãn có thật, tên hiện trong game cả hai thứ tiếng
eq("STYLES có gothic, virtual", [STYLES.gothic, STYLES.virtual], ["Gothic", "Virtual"]);
eq("tag() nhận gothic/virtual", tag("rare", ["gothic", "virtual"]).styles, ["gothic", "virtual"]);
eq("tên tiếng Anh", [STRINGS.en.styleName.gothic, STRINGS.en.styleName.virtual], ["Gothic", "Virtual"]);
eq("tên tiếng Việt (giữ tiếng Anh như Y2K, Boho)", [STRINGS.vi.styleName.gothic, STRINGS.vi.styleName.virtual], ["Gothic", "Virtual"]);

// chỉ số: cả hai Cool
eq("gothic, virtual tính Cool", [STYLE_STAT.gothic, STYLE_STAT.virtual], ["cool", "cool"]);
eq("món chỉ gothic: dồn hết vào Cool", splitStats(6, ["gothic"]), { sweet: 0, chic: 0, cool: 6 });
eq("vintage + gothic chia đôi Chic/Cool", splitStats(10, ["vintage", "gothic"]), { sweet: 0, chic: 5, cool: 5 });
eq("đổi nhãn không đổi tổng điểm món", CATALOG.filter((c) => c.styles.some((s) => s === "gothic" || s === "virtual"))
  .filter((c) => c.stats.sweet + c.stats.chic + c.stats.cool !== totalFor(c.code, c.rarity)).map((c) => c.code), []);

// 3 set Limited: Gothic Rose → gothic; Virtual Realm + Void Sentinel → virtual; set khác không gắn
const bySet = (s) => CATALOG.filter((c) => c.set === s);
eq("Gothic Rose: mọi món có gothic, không virtual", [bySet("gothic").length > 0, bySet("gothic").every((c) => c.styles.includes("gothic") && !c.styles.includes("virtual"))], [true, true]);
for (const s of ["virtual", "void"]) eq(`set ${s}: mọi món có virtual, không gothic`, [bySet(s).length > 0, bySet(s).every((c) => c.styles.includes("virtual") && !c.styles.includes("gothic"))], [true, true]);
eq("set khác (Gala…) không gắn gothic/virtual", CATALOG.filter((c) => c.set && !["gothic", "virtual", "void"].includes(c.set) && c.styles.some((s) => s === "gothic" || s === "virtual")).map((c) => c.code), []);

// đồ thường: 18 món nhóm A Clair duyệt 11/12 + 3 món gothic tờ 77; 10 món virtual tờ 77
const GOTHIC_A = ["dress/gothicDress", "dress/nunDress", "dress/witchDress", "top/cloak", "back/cape", "shoes/gothic", "shoes/victorian", "shoes/kneeHigh",
  "socks/laceTights", "socks/black", "socks/diamond", "socks/crossGarter", "necklace/rosary", "necklace/chokerPlain", "earrings/crossE",
  "other/glovesLong", "hat/tophat", "headband/maid"];
const GOTHIC_77 = ["top/laceBlouse", "skirt/tieredGoth", "bag/batBag"];
const GOTHIC_78 = ["headband/laceBowBand", "dress/laceTrimMini", "shoes/strapMaryJanes"];   // tờ 78 (11/12)
const VIRTUAL_77 = ["top/holoCrop", "top/chromeZip", "skirt/silverPleat", "dress/holoDress", "socks/circuitHighs", "shoes/glowSneakers", "headband/antennaBand", "earrings/pixelDrops", "glasses/ledVisor", "bag/cubeBag"];
eq("đồ thường gothic = 18 món nhóm A + 3 món tờ 77 + 3 món tờ 78", has("gothic").filter((c) => !c.set).map((c) => c.code).sort(), [...GOTHIC_A, ...GOTHIC_77, ...GOTHIC_78].sort());
eq("3 món tờ 78 bán được (không giới hạn)", GOTHIC_78.filter((k) => { const c = CATALOG.find((x) => x.code === k); return !c || isLimited(c); }), []);
eq("đồ thường virtual = 10 món tờ 77", has("virtual").filter((c) => !c.set).map((c) => c.code).sort(), [...VIRTUAL_77].sort());
eq("món cũ: gothic đứng cuối danh sách style (style chính cũ giữ nguyên)", has("gothic").filter((c) => !c.set && GOTHIC_A.includes(c.code)).filter((c) => c.styles.at(-1) !== "gothic").map((c) => c.code), []);
eq("13 món tờ 77 bán được (không giới hạn)", [...GOTHIC_77, ...VIRTUAL_77].filter((k) => { const c = CATALOG.find((x) => x.code === k); return !c || isLimited(c); }), []);

// phiên 2 xong: vào xu hướng ngày + lịch tiệm
eq("có trong TREND_STYLES", ["gothic", "virtual"].filter((s) => TREND_STYLES.includes(s)), ["gothic", "virtual"]);
eq("có trong SHOP_STYLES", ["gothic", "virtual"].filter((s) => SHOP_STYLES.includes(s)), ["gothic", "virtual"]);

// ca cố ý sai: Clair không chọn Chic cho gothic
eq("CỐ Ý SAI: gothic phải tính Chic", STYLE_STAT.gothic, "chic", true);
console.log(`Phong cách gothic/virtual: ${ok} đúng, ${bad} sai.` + (caught ? " Ca cố ý sai bị bắt (máy kiểm chạy đúng)." : " MÁY KIỂM KHÔNG BẮT ĐƯỢC CA CỐ Ý SAI."));
process.exit(bad || !caught ? 1 : 0);
