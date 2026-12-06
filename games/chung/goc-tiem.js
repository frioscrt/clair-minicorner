// Góc "Nâng cấp & trang trí" dùng chung cho các game làm thêm của Mini Corner (Lumi Curl, Lumi Boutique, Lumi Sparkle, Lumis Café; sau này Fashionista).
// Chỉ có luật: danh mục, mua, đặt đồ trang trí, cộng hiệu ứng. Không vẽ, không DOM, chạy được trong node (kiem.mjs).
// Phần màn hình toàn cảnh nằm ở goc-tiem-ui.js. Mỗi game giữ ván riêng: chỉ cất { owned, decor } vào ván của chính game đó.
//
// Danh mục một game:
//   { upgrades: [{ id, price, lv?, fx: { tênHiệuỨng: số } }],
//     slots:    [{ id, box: [x, y, w, h] (vùng trên cảnh), thumb?: [x, y, w, h], base: idMặcĐịnh,
//                  items: [{ id, price, lv? }] }] }      // base cũng nằm trong items, price 0
// Mọi id (nâng cấp + đồ trang trí) không được trùng nhau trong một game.
// Hiệu ứng: cùng tên thì cộng dồn (vd. drySpeed: 1 nghĩa là nhanh thêm 100%). Game tự hiểu tên hiệu ứng của mình.

export const EMPTY = Object.freeze({ owned: [], decor: {} });

export function find(cat, id) {
  const u = cat.upgrades.find((x) => x.id === id);
  if (u) return { ...u, kind: "up" };
  for (const s of cat.slots) { const d = s.items.find((x) => x.id === id); if (d) return { ...d, kind: "decor", slot: s.id, base: d.id === s.base }; }
  return null;
}
export const slotOf = (cat, id) => cat.slots.find((s) => s.id === id) || null;

// đọc phần góc tiệm trong ván, bỏ thứ lạ (id không còn trong danh mục, đồ chưa mua mà đang đặt)
export function cornerOf(raw, cat) {
  const r = raw && typeof raw === "object" ? raw : {};
  const owned = [...new Set(Array.isArray(r.owned) ? r.owned.filter((id) => typeof id === "string" && find(cat, id) && !find(cat, id).base) : [])];
  const decor = {};
  const d = r.decor && typeof r.decor === "object" ? r.decor : {};
  for (const s of cat.slots) {
    const id = d[s.id];
    if (typeof id === "string" && id !== s.base && owned.includes(id) && s.items.some((x) => x.id === id)) decor[s.id] = id;
  }
  return { owned, decor };
}
export const has = (c, cat, id) => { const it = find(cat, id); return !!it && (it.base || c.owned.includes(id)); };

// đồ đang đặt ở mỗi chỗ (chỗ nào chưa đổi thì là đồ mặc định)
export function decorOf(c, cat) {
  const m = {};
  for (const s of cat.slots) m[s.id] = c.decor[s.id] || s.base;
  return m;
}

// vì sao chưa mua được: null = mua được
export function whyNot(c, cat, { coins = 0, lv = 1 } = {}, id) {
  const it = find(cat, id);
  if (!it) return "unknown";
  if (has(c, cat, id)) return "owned";
  if ((it.lv || 1) > lv) return "level";
  if (coins < it.price) return "coins";
  return null;
}
// mua: trả ván góc mới + số xu còn lại; đồ trang trí mua xong thì đặt luôn vào tiệm
export function buy(c, cat, ctx, id) {
  const why = whyNot(c, cat, ctx, id);
  if (why) return { ok: false, why, corner: c, coins: ctx.coins };
  const it = find(cat, id);
  let next = { owned: [...c.owned, id], decor: { ...c.decor } };
  if (it.kind === "decor") next.decor[it.slot] = id;
  return { ok: true, corner: next, coins: ctx.coins - it.price, item: it };
}
// đặt một món đã có (hoặc đồ mặc định) vào chỗ của nó
export function place(c, cat, id) {
  const it = find(cat, id);
  if (!it || it.kind !== "decor" || !has(c, cat, id)) return c;
  const decor = { ...c.decor };
  if (it.base) delete decor[it.slot]; else decor[it.slot] = id;
  return { owned: [...c.owned], decor };
}
// cộng hiệu ứng của mọi nâng cấp đã mua
export function effects(c, cat) {
  const fx = {};
  for (const u of cat.upgrades) if (c.owned.includes(u.id)) for (const [k, v] of Object.entries(u.fx || {})) fx[k] = (fx[k] || 0) + v;
  return fx;
}
// chỗ trên cảnh bị chạm (x, y theo toạ độ cảnh)
export function slotAt(cat, x, y) {
  let best = null;
  for (const s of cat.slots) {
    const [bx, by, bw, bh] = s.box;
    if (x >= bx && x < bx + bw && y >= by && y < by + bh && (!best || bw * bh < best.box[2] * best.box[3])) best = s;   // chỗ nhỏ hơn thắng (đèn nằm trên tường)
  }
  return best;
}
// kiểm danh mục: id trùng, base thiếu, giá âm (máy kiểm của từng game gọi)
export function checkCatalog(cat) {
  const errs = [], seen = new Set();
  const see = (id) => { if (seen.has(id)) errs.push("trùng id " + id); seen.add(id); };
  for (const u of cat.upgrades) { see(u.id); if (!(u.price > 0)) errs.push("giá " + u.id); }
  for (const s of cat.slots) {
    if (!s.items.some((x) => x.id === s.base)) errs.push("thiếu đồ mặc định " + s.id);
    if (!Array.isArray(s.box) || s.box.length !== 4) errs.push("box " + s.id);
    for (const d of s.items) { see(d.id); if (d.id !== s.base && !(d.price > 0)) errs.push("giá " + d.id); }
  }
  return errs;
}
