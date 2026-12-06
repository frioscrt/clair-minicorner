// Lumi Curl · phần tính toán dịch vụ làm tóc (không vẽ, không đụng DOM): Fashionista 3.3b import file này được.
// Một mái tóc là { cut, tex, form, color, acc, washed, wet, treat }:
//   cut   kiểu cắt (mã kiểu tóc xoã của Fashionista, xem CUTS), chỉ cắt ngắn đi được, không mọc lại
//   tex   "straight" | "wavy" | "curly" (uốn/duỗi; tóc ngắn không uốn được, xoăn chỉ tóc dài)
//   form  null hoặc mã kiểu búi/tết/buộc của Fashionista (FORMS), cần đủ dài, gỡ ra được
//   color màu tóc (mã trong COLORS), acc phụ kiện tóc "ô/mã" (ACCS) hoặc null
//   washed đã gội, wet đang ướt, treat đã ủ hấp
// Hình hiện ra = showId(h): mã kiểu tóc Fashionista để drawLina vẽ.

// độ dài: 1 rất ngắn · 2 ngắn · 3 ngang vai · 4 dài
export const CUTS = {
  long: 4, layeredLong: 4, himeLong: 4,
  straightMed: 3, layeredMed: 3, himeCut: 3, shaggyMed: 3, flip: 3,
  bob: 2, himeBob: 2, layeredShort: 2, sideBob: 2, asym: 2, wolf: 2,
  bixie: 1, pixie: 1,
};
export const lenClass = (n) => (n >= 4 ? "long" : n === 3 ? "med" : "short");
export const lenOf = (cut) => CUTS[cut] || 0;

// búi/tết/buộc: cần tóc dài tối thiểu bao nhiêu
export const FORMS = {
  halfUp: 3, clawUp: 3, lowBunMed: 3,
  highPony: 4, sidePony: 4, twintail: 4, lowTwin: 4, braidSingle: 4, twinBraids: 4, sideBraid: 4,
  crownBraid: 4, bunHigh: 4, bunLow: 4, doubleBuns: 4, twistHalfUp: 4, ribbonUpdo: 4,
};

// màu nhuộm: tự nhiên (cấp 3), pastel (cấp 5)
export const COLORS = {
  black: { hex: "#2a1c18", pastel: false }, darkBrown: { hex: "#5a3428", pastel: false }, brown: { hex: "#8a5a3c", pastel: false },
  caramel: { hex: "#b9805a", pastel: false }, blonde: { hex: "#e0b070", pastel: false }, auburn: { hex: "#c94f3a", pastel: false },
  pink: { hex: "#ff9fc0", pastel: true }, lilac: { hex: "#b9a2f0", pastel: true }, mint: { hex: "#8fdcc0", pastel: true }, sky: { hex: "#8fc2f0", pastel: true },
};
export const NATURAL = Object.keys(COLORS).filter((k) => !COLORS[k].pastel);
export const PASTEL = Object.keys(COLORS).filter((k) => COLORS[k].pastel);

// phụ kiện tóc (mã kho Fashionista "ô/mã"); dây buộc (tie) chỉ đeo được khi đang buộc/búi/tết
export const ACCS = ["clip/star", "clip/heart", "clip/flower", "clip/butterfly", "clip/barretteDeco", "bow/big", "bow/twin", "bow/largeTop",
  "headband/plain", "headband/bowBand", "headband/lace", "tie/scrunchie", "tie/ribbon", "tie/pompom"];
export const needsForm = (acc) => !!acc && acc.startsWith("tie/");

// ---------- hình hiện ra ----------
export function showId(h) {
  if (h.form && lenOf(h.cut) >= FORMS[h.form]) return h.form;
  const n = lenOf(h.cut);
  if (h.tex !== "straight" && n === 4) return h.tex === "curly" ? "curlyLong" : "wavyLong";
  if (h.tex !== "straight" && n === 3) return "cCurl";
  return h.cut;
}

// ---------- dịch vụ ----------
// mỗi hàm trả { ok: true, h: tóc mới } hoặc { ok: false, why: mã lý do (chữ ở chu.js, "why.<mã>") }
const fail = (why) => ({ ok: false, why });
const done = (h) => ({ ok: true, h });

export function wash(h, treat = false) { return done({ ...h, washed: true, wet: true, treat: h.treat || treat }); }
export function dry(h) { return h.wet ? done({ ...h, wet: false }) : fail("dryAlready"); }
export function cut(h, to) {
  if (!h.washed) return fail("washFirst");
  if (!CUTS[to]) return fail("bad");
  if (h.form) return fail("formOn");
  if (lenOf(to) > lenOf(h.cut)) return fail("cantGrow");
  const n = { ...h, cut: to };
  if (lenOf(to) <= 2) n.tex = "straight";                 // cắt ngắn thì phần uốn rơi mất
  if (lenOf(to) === 3 && n.tex === "curly") n.tex = "wavy";
  return done(n);
}
export function perm(h, tex) {
  if (!h.washed) return fail("washFirst");
  if (h.form) return fail("formOn");
  if (tex !== "straight" && lenOf(h.cut) <= 2) return fail("tooShort");
  if (tex === "curly" && lenOf(h.cut) < 4) return fail("curlyLong");
  if (h.tex === tex) return fail("same");
  return done({ ...h, tex, wet: true });
}
export function dye(h, color) {
  if (!h.washed) return fail("washFirst");
  if (!COLORS[color]) return fail("bad");
  if (h.color === color) return fail("same");
  return done({ ...h, color, wet: true });
}
export function style(h, form) {
  if (form == null) return done({ ...h, form: null, acc: needsForm(h.acc) ? null : h.acc });
  if (h.wet) return fail("dryFirst");
  if (!FORMS[form]) return fail("bad");
  if (lenOf(h.cut) < FORMS[form]) return fail("tooShortForm");
  return done({ ...h, form });
}
export function accessorize(h, acc) {
  if (acc == null) return done({ ...h, acc: null });
  if (h.wet) return fail("dryFirst");
  if (needsForm(acc) && !h.form) return fail("tieNeedsForm");
  return done({ ...h, acc });
}
// cắt được sang những kiểu nào (không dài hơn tóc đang có)
export const cutsFrom = (h) => Object.keys(CUTS).filter((c) => lenOf(c) <= lenOf(h.cut));
export const formsFor = (h) => Object.keys(FORMS).filter((f) => lenOf(h.cut) >= FORMS[f]);
export const ready = (h) => h.washed && !h.wet;

// ---------- chấm sao: so hình hiện ra với ảnh mẫu ----------
// điểm: dáng tóc 3 (đúng hình) / 1 (cùng độ dài) / 0 · màu 1 · phụ kiện 1 · ủ hấp 1 (nếu khách xin)
// 3 sao: đủ điểm (y ảnh, có ủ hấp nếu khách xin) · 2 sao: ≥ 50% · còn lại 1 sao (không có 0 sao)
export function score(h, want) {
  const parts = [];
  const shape = showId(h) === showId(want) ? 3 : lenClass(lenOf(h.cut)) === lenClass(lenOf(want.cut)) && !!h.form === !!want.form ? 1 : 0;
  parts.push(["shape", shape, 3]);
  parts.push(["color", h.color === want.color ? 1 : 0, 1]);
  parts.push(["acc", (h.acc || null) === (want.acc || null) ? 1 : 0, 1]);
  if (want.treat) parts.push(["treat", h.treat ? 1 : 0, 1]);
  const got = parts.reduce((a, p) => a + p[1], 0), max = parts.reduce((a, p) => a + p[2], 0), r = got / max;
  const stars = got === max ? 3 : r >= 0.5 ? 2 : 1;
  return { stars, got, max, parts };
}

// ---------- dịch vụ khách cần (để tính tiền và gợi ý) ----------
export function servicesFor(from, want) {
  const s = ["wash"];
  if (want.treat) s.push("treat");
  if (want.cut !== from.cut) s.push("cut");
  if (want.tex !== from.tex && showId({ ...want, form: null }) !== showId({ ...from, cut: want.cut, form: null })) s.push(want.tex === "straight" ? "straighten" : "perm");
  if (want.color !== from.color) s.push("dye");
  if (want.form) s.push("updo");
  if (want.acc) s.push("acc");
  s.push("dry");
  return s;
}
// tiền công: 20 xu + 10 mỗi dịch vụ thêm ngoài gội/sấy, tối đa 60; làm 2 sao lấy 75%, 1 sao 50% (làm tròn 5); tip 0/10/25
export const TIPS = [0, 0, 10, 25];
export function payFor(services, stars) {
  const extra = services.filter((s) => s !== "wash" && s !== "dry").length;
  const base = Math.min(60, 20 + 10 * extra), k = stars === 3 ? 1 : stars === 2 ? 0.75 : 0.5;
  return { fee: Math.round((base * k) / 5) * 5, tip: TIPS[stars], base };
}
