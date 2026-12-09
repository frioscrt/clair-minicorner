// Kiểm bằng máy mã quà (song/ma-qua.js, 09/12 mở rộng: tặng mọi thứ): node games/fashionista/song/kiem-ma-qua.mjs
// Có một ca cố ý sai ở cuối: máy kiểm phải bắt được.
import { giftResult, ITEM_OWNED_COINS, CODES } from "./ma-qua.js";
import { hashCode } from "../../chung/ma-qua.js";
import { CATALOG } from "../kho.js";
import { isLimited } from "./cua-hang.js";
import { defaultSew, isSewable, needsPlan } from "./may.js";
import { defaultBag, count } from "./tui.js";
import { defaultGacha, cleanGacha, gachaUsed } from "./gacha.js";
import { defaultCapsule } from "./gacha-thuong.js";

let ok = 0, bad = 0, caught = false;
function eq(name, got, want, mustFail = false) {
  const g = JSON.stringify(got), w = JSON.stringify(want), pass = g === w;
  if (mustFail) { if (!pass) caught = true; else console.log("  MÁY KIỂM HỎNG: ca cố ý sai lại đúng:", name); return; }
  if (pass) ok++; else { bad++; console.log("  SAI:", name, "\n    ra  ", g, "\n    cần ", w); }
}

const lim = CATALOG.find(isLimited).code, plan = CATALOG.find((c) => isSewable(c) && needsPlan(c)).code, plain = CATALOG.find((c) => !isLimited(c)).code;
const st0 = () => ({ owned: new Set([plain]), sew: defaultSew(), bag: defaultBag(), gacha: defaultGacha(), capsule: defaultCapsule(), day: 12 });
const st = st0();
const gift = { coins: 100, fans: 50, items: [lim, plain, "dress/khongCo"], pearl: 3, capsule: 5, shards: { gala: 10, khongCo: 4 },
  plans: [plan], fabric: { lace: 2, silk: 1, vaiLa: 9 }, bag: { sd_rose: 5, fl_tulip: 2, wreath: 1, latte: 1, monLa: 3 } };
const r = giftResult(gift, st, CATALOG), S = r.state;
eq("món giới hạn vào tủ", [r.items, S.owned.has(lim)], [[lim], true]);
eq("món đã có + mã sai đổi ra xu", [r.swapped, r.coins], [2, 100 + 2 * ITEM_OWNED_COINS]);
eq("người theo dõi", r.fans, 50);
eq("vé Maison Pearl", [r.pearl, S.gacha.tickets], [3, 3]);
eq("vé Lumi Capsule", [r.capsule, S.capsule.tickets], [5, 5]);
eq("mảnh: banner có thật mới nhận", [r.shards, S.gacha.shards], [{ gala: 10 }, { gala: 10 }]);
eq("bản vẽ", [r.plans, S.sew.plans], [[plan], [plan]]);
eq("vải: loại lạ bỏ qua", [r.fabric, S.sew.fabric.lace, S.sew.fabric.silk], [{ lace: 2, silk: 1 }, 2, 1]);
eq("túi: món lạ bỏ qua", r.bag, { sd_rose: 5, fl_tulip: 2, wreath: 1, latte: 1 });
eq("túi: đếm hạt + túi mở", [count(S.bag, "sd_rose", 12), S.bag.open, S.bag.items.find((x) => x.id === "fl_tulip").day], [5, true, 12]);
eq("không sửa ván cũ tại chỗ", [st.owned.has(lim), st.sew.plans.length, st.bag.items.length, st.gacha.tickets, st.capsule.tickets], [false, 0, 0, 0, 0]);

// bản vẽ món đã có / đã có bản vẽ / món không cần bản vẽ thì đổi xu
const r2 = giftResult({ plans: [plan, plain] }, { ...st0(), owned: new Set([plan]) }, CATALOG);
eq("bản vẽ món đã có hoặc món thường đổi ra xu", [r2.plans, r2.swapped, r2.coins], [[], 2, 2 * ITEM_OWNED_COINS]);
const r3 = giftResult({ plans: [plan] }, S, CATALOG);
eq("bản vẽ đã có rồi đổi ra xu", [r3.plans, r3.coins], [[], ITEM_OWNED_COINS]);
// vé chạm trần 999
const r4 = giftResult({ pearl: 5000, capsule: 5000 }, { ...st0(), gacha: { ...defaultGacha(), tickets: 990 } }, CATALOG);
eq("vé không quá 999", [r4.state.gacha.tickets, r4.state.capsule.tickets], [999, 999]);
// quà kiểu cũ vẫn chạy
const r5 = giftResult({ coins: 500, items: ["dress/idolDress"] }, st0(), CATALOG);
eq("mã kiểu cũ (xu + món)", [r5.coins, r5.items], [500, ["dress/idolDress"]]);
// ván lưu: chỉ có mảnh vẫn phải lưu
eq("ván có mảnh thì gacha được lưu", gachaUsed(cleanGacha({ shards: { gala: 3 } })), true);
// danh mục: mọi dòng có băm 64 ký tự, quà chỉ dùng khoá đã biết, mã món có thật
const KEYS = ["coins", "fans", "items", "pearl", "capsule", "shards", "plans", "fabric", "bag"], real = new Set(CATALOG.map((c) => c.code));
eq("danh mục CODES đúng dạng", CODES.filter((e) => !/^[0-9a-f]{64}$/.test(e.h) || Object.keys(e.gift).some((k) => !KEYS.includes(k)) || [...(e.gift.items || []), ...(e.gift.plans || [])].some((c) => !real.has(c))).map((e) => e.note), []);
// kiểm mã: hạn dùng
const list = [{ h: await hashCode("fashionista", "THU-HAN"), gift: { coins: 1 }, from: "2026-12-10", until: "2026-12-20" }];
const { checkCode } = await import("../../chung/ma-qua.js");
eq("chưa tới ngày / trong hạn / hết hạn", await Promise.all(["2026-12-09", "2026-12-15", "2026-12-21"].map((d) => checkCode("fashionista", "thu han", list, [], d).then((x) => x.ok || x.why))), ["early", true, "expired"]);

// ca cố ý sai
eq("CỐ Ý SAI: vé Pearl phải là 4", S.gacha.tickets, 4, true);
console.log(`Mã quà: ${ok} đúng, ${bad} sai.` + (caught ? " Ca cố ý sai bị bắt (máy kiểm chạy đúng)." : " MÁY KIỂM KHÔNG BẮT ĐƯỢC CA CỐ Ý SAI."));
process.exit(bad || !caught ? 1 : 0);
