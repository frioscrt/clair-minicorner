// Chế độ ca (Fashionista 3.3c, Clair chọn cách A): Lina làm thêm một ngày, mở chính game nhỏ trong khung phủ màn của Fashionista.
// Dùng chung cho Lumi Boutique, Lumi Sparkle, Lumi Curl (Lumis Café có bản riêng ở lumis-cafe/ca.js, ra cùng kết quả).
// Không vẽ, không đụng DOM, chạy được trong node (máy kiểm).
//   ?shift=1&xp=<điểm cấp việc>&n=<số ca đã làm>&lang=en|vi&lina=<json { skin, eye, hair }>
// Game nhỏ không đọc, không ghi ván của mình; xong ca gửi { type: "<game>:shift", served, xp, tips, ... } về Fashionista.
const n0 = (x) => Math.max(0, Math.floor(+x || 0));
export function shiftQuery(search) {
  const q = new URLSearchParams(search);
  if (q.get("shift") !== "1") return null;
  let lina = null; try { lina = JSON.parse(q.get("lina") || "null"); } catch (e) {}
  const n = n0(q.get("n")), l = q.get("lang");
  return { xp: n0(q.get("xp")), n, day: n + 1, lang: l === "vi" || l === "en" ? l : null, lina: lina && typeof lina === "object" && !Array.isArray(lina) ? lina : null };
}
// Lina của Fashionista (tóc, da, mắt) mặc đồ đi làm của tiệm. keepHair: tiệm giữ kiểu tóc riêng (salon buộc tóc gọn) thì chỉ lấy màu tóc.
export function linaFace(base, lina, keepHair = false) {
  if (!lina) return base;
  const hair = lina.hair && typeof lina.hair === "object" && lina.hair.id ? lina.hair : null;
  return { ...base, skin: typeof lina.skin === "string" ? lina.skin : base.skin, eye: typeof lina.eye === "string" ? lina.eye : base.eye,
    hair: !hair ? base.hair : keepHair ? { ...base.hair, color: hair.color || base.hair.color } : hair };
}
// gửi kết quả ca về Fashionista (mở riêng ngoài khung thì để lại cho máy thử đọc)
export function sendShift(msg) {
  if (typeof parent !== "undefined" && parent !== window) parent.postMessage(msg, location.origin === "null" ? "*" : location.origin);
  else window.__shiftResult = msg;
}
