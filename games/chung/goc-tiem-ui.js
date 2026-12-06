// Màn "Nâng cấp & trang trí" toàn cảnh, dùng chung cho các game làm thêm (luật ở goc-tiem.js).
// Trái: chính cái tiệm, vẽ lại ngay khi chọn đồ (xem trước trước khi mua). Chạm vào một chỗ trên cảnh (đèn, sàn, cây…) là chọn chỗ đó.
// Phải: cuốn sổ đặt hàng, hai trang: Trang trí / Dụng cụ.
// Game đưa vào: danh mục, ván góc, số xu, cấp, hàm chữ, hàm vẽ cảnh. Kiểu nút lấy theo CSS của game (button, .px, .pink, .pill).
import { find, has, whyNot, buy, place, decorOf, slotAt, slotOf } from "./goc-tiem.js";

const CSS = `
.gt{position:fixed;inset:0;z-index:7;display:grid;grid-template-columns:minmax(0,1.55fr) minmax(250px,1fr);gap:12px;align-items:center;
  background:var(--gt-bg,#3a2232);padding:max(10px,env(safe-area-inset-top)) max(12px,env(safe-area-inset-right)) max(8px,env(safe-area-inset-bottom)) max(12px,env(safe-area-inset-left))}
.gt-stage{min-height:0;display:flex;flex-direction:column;justify-content:center;gap:8px;height:100%}
.gt-scene{width:100%;max-height:calc(100% - 52px);aspect-ratio:16/9;object-fit:contain;image-rendering:pixelated;border:3px solid var(--ink,#5a3a4a);border-radius:10px;cursor:pointer;touch-action:manipulation;background:#000}
.gt-plaque{align-self:flex-start;margin:0 0 0 8px;--f:var(--pink,#ff8fab);color:#fff;padding:5px 12px;font-size:21px;text-shadow:0 2px 0 rgba(90,58,74,.35);pointer-events:none}
.gt-book{--f:var(--cream,#fff6ea);border-radius:16px;display:flex;flex-direction:column;height:100%;min-height:0;padding:8px 8px 6px;position:relative}
.gt-book::before{content:"";position:absolute;inset:5px;border:2px solid var(--pink2,#ffc2d1);border-radius:10px;pointer-events:none}
.gt-top{display:flex;justify-content:space-between;align-items:center;gap:4px}
.gt-top .pill{margin:2px}
.gt-tabs,.gt-slots{display:flex;flex-wrap:wrap;gap:2px;margin-top:2px}
.gt-tabs button{flex:1;min-height:36px;font-size:19px;margin:2px}
.gt-tabs button[aria-pressed=true],.gt-slots button[aria-pressed=true]{--f:var(--pink,#ff8fab);color:#fff}
.gt-slots button{min-height:30px;font-size:17px;padding:0 8px;margin:2px}
.gt-items{flex:1 1 0;min-height:0;overflow:auto;display:grid;grid-template-columns:repeat(auto-fill,minmax(92px,1fr));grid-auto-rows:max-content;gap:6px;padding:6px 2px;margin-top:4px;border-top:2px dashed var(--pink2,#ffc2d1);align-content:start}
.gt-items button{flex-direction:column;height:auto;padding:4px 3px 5px;margin:0;font-size:16px;line-height:1.05;gap:3px}
.gt-items button[aria-pressed=true]{--f:#fff0b8;outline:3px solid var(--pink,#ff8fab);outline-offset:-1px}
.gt-items canvas{width:100%;height:auto;max-height:64px;object-fit:contain;image-rendering:pixelated;border:2px solid var(--ink,#5a3a4a);border-radius:4px}
.gt-items img{width:44px;height:44px;image-rendering:pixelated;margin:4px 0}
.gt-tag{font-size:15px;color:var(--ink2,#8a6476);display:inline-flex;align-items:center;gap:3px}
.gt-tag.on{color:var(--sea2,#2b7f8c)}
.gt-coin{display:inline-block;width:11px;height:11px;border-radius:50%;background:#ffd34a;box-shadow:inset -2px -2px 0 #e0a030,0 0 0 2px var(--ink,#5a3a4a);margin:0 2px}
.gt-act{display:flex;align-items:center;gap:6px;border-top:2px dashed var(--pink2,#ffc2d1);padding-top:6px;min-height:52px}
.gt-act span{flex:1;font-size:17px;line-height:1.1}
.gt-act span b{font-weight:400;display:block;font-size:19px}
.gt-act .warn{color:#c9617f}
@media (max-height:420px){.gt-items{grid-template-columns:repeat(auto-fill,minmax(80px,1fr))}.gt-items canvas{max-height:48px}.gt-items img{width:30px;height:30px;margin:2px 0}.gt-items button{font-size:15px}.gt-plaque{font-size:18px;padding:3px 10px}.gt-scene{max-height:calc(100% - 40px)}.gt-tabs button{min-height:30px;font-size:17px}.gt-slots button{min-height:26px;font-size:15px;padding:0 6px}.gt-act{min-height:44px}.gt-act span{font-size:15px}.gt-act span b{font-size:17px}}
`;
let styled = false;

// opt: { cat, corner, coins, lv, QW, QH, drawScene(g, decor, corner, now, thumb), t(key, vars), name(id), desc(id), slotName(id), icon(id) → url,
//        onChange(corner, coins, item), onClose() }
export function openCorner(opt) {
  if (!styled) { const s = document.createElement("style"); s.textContent = CSS; document.head.appendChild(s); styled = true; }
  const { cat, QW, QH, t } = opt;
  let corner = opt.corner, coins = opt.coins, tab = "decor", slot = cat.slots[0].id, sel = null, msg = "", warn = false, alive = true;
  const el = document.createElement("div");
  el.className = "gt"; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", t("corner.title"));
  el.innerHTML = `<div class="gt-stage"><div class="gt-plaque px">${t("corner.title")}</div><canvas class="gt-scene" width="${QW}" height="${QH}"></canvas></div>
    <div class="gt-book px"><div class="gt-top"><div class="pill px"><span class="coin-i"></span><span class="gt-n"></span></div><button class="pink gt-done">${t("corner.done")}</button></div>
    <div class="gt-tabs"><button data-tab="decor">${t("corner.tabDecor")}</button><button data-tab="up">${t("corner.tabUp")}</button></div>
    <div class="gt-slots"></div><div class="gt-items"></div><div class="gt-act"></div></div>`;
  document.body.appendChild(el);
  const q = (s) => el.querySelector(s), scene = q(".gt-scene"), g = scene.getContext("2d");
  g.imageSmoothingEnabled = false;
  const off = document.createElement("canvas"); off.width = QW; off.height = QH;
  const og = off.getContext("2d"); og.imageSmoothingEnabled = false;
  const lv = opt.lv;
  const price = (n) => `<span class="gt-coin"></span>${n}`;

  // đồ đang xem trước: món chọn mà chưa mua thì chỉ hiện trên cảnh, chưa đặt thật
  const shown = () => { const m = decorOf(corner, cat); if (sel && tab === "decor") { const it = find(cat, sel); if (it && it.kind === "decor") m[it.slot] = sel; } return m; };
  function tag(it) {
    const owned = has(corner, cat, it.id), placed = it.kind === "decor" && decorOf(corner, cat)[it.slot] === it.id;
    if (placed) return `<span class="gt-tag on">${t("corner.using")}</span>`;
    if (owned) return `<span class="gt-tag on">${t(it.kind === "up" ? "corner.ownedUp" : "corner.owned")}</span>`;
    if ((it.lv || 1) > lv) return `<span class="gt-tag">${t("corner.lockLv", { n: it.lv })}</span>`;
    return `<span class="gt-tag">${price(it.price)}</span>`;
  }
  function render() {
    q(".gt-n").textContent = coins;
    for (const b of el.querySelectorAll("[data-tab]")) b.setAttribute("aria-pressed", b.dataset.tab === tab);
    const slots = q(".gt-slots"), items = q(".gt-items");
    slots.hidden = tab !== "decor";
    if (tab === "decor") {
      slots.innerHTML = cat.slots.map((s) => `<button data-slot="${s.id}" aria-pressed="${s.id === slot}">${opt.slotName(s.id)}</button>`).join("");
      const s = slotOf(cat, slot), [tx, ty, tw, th] = s.thumb || s.box;
      items.innerHTML = s.items.map((d) => `<button data-item="${d.id}" aria-pressed="${sel === d.id || (!sel && decorOf(corner, cat)[slot] === d.id)}"><canvas width="${tw}" height="${th}"></canvas>${opt.name(d.id)}${tag(find(cat, d.id))}</button>`).join("");
      const base = decorOf(corner, cat);
      for (const b of items.querySelectorAll("[data-item]")) {
        og.clearRect(0, 0, QW, QH);
        opt.drawScene(og, { ...base, [slot]: b.dataset.item }, corner, 0, true);
        const c = b.querySelector("canvas").getContext("2d"); c.imageSmoothingEnabled = false;
        c.drawImage(off, tx, ty, tw, th, 0, 0, tw, th);
      }
    } else {
      items.innerHTML = cat.upgrades.map((u) => `<button data-item="${u.id}" aria-pressed="${sel === u.id}"><img src="${opt.icon(u.id)}" alt="">${opt.name(u.id)}${tag(find(cat, u.id))}</button>`).join("");
    }
    renderAct();
  }
  function renderAct() {
    const a = q(".gt-act");
    const it = sel && find(cat, sel);
    if (!it || (tab === "up") !== (it.kind === "up")) { a.innerHTML = `<span class="${warn ? "warn" : ""}">${msg || t(tab === "up" ? "corner.hintUp" : "corner.hint")}</span>`; return; }
    const why = whyNot(corner, cat, { coins, lv }, it.id), info = it.kind === "up" ? opt.desc(it.id) : "";
    let right = "", note = msg;
    if (why === "owned") note = note || (it.kind === "up" ? t("corner.ownedUp") : t("corner.using"));
    else { right = `<button class="pink" data-buy ${why ? "disabled" : ""}>${t("corner.buy")} ${price(it.price)}</button>`; if (why) note = t(why === "level" ? "corner.needLv" : "corner.needCoins", { n: it.lv, c: it.price - coins }); }
    a.innerHTML = `<span><b>${opt.name(it.id)}</b>${info ? info + " " : ""}<i class="${why && why !== "owned" ? "warn" : ""}">${note || ""}</i></span>${right}`;
  }
  function choose(id) {
    msg = ""; warn = false;
    const it = find(cat, id);
    if (it.kind === "decor" && has(corner, cat, id)) {
      const before = corner; corner = place(corner, cat, id); sel = null;
      if (corner !== before) opt.onChange(corner, coins, null);
    } else sel = sel === id && it.kind === "up" ? null : id;
    render();
  }
  el.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b.classList.contains("gt-done")) return close();
    if (b.dataset.tab) { tab = b.dataset.tab; sel = null; msg = ""; render(); return; }
    if (b.dataset.slot) { slot = b.dataset.slot; sel = null; msg = ""; render(); return; }
    if (b.dataset.item) return choose(b.dataset.item);
    if (b.hasAttribute("data-buy") && sel) {
      const r = buy(corner, cat, { coins, lv }, sel);
      if (!r.ok) return;
      corner = r.corner; coins = r.coins; msg = t("corner.bought"); sel = r.item.kind === "up" ? sel : null;
      opt.onChange(corner, coins, r.item);
      render();
    }
  });
  // chạm vào cảnh: chọn chỗ ở đó
  scene.addEventListener("pointerdown", (e) => {
    const r = scene.getBoundingClientRect(), s = Math.min(r.width / QW, r.height / QH);
    const x = (e.clientX - r.left - (r.width - QW * s) / 2) / s, y = (e.clientY - r.top - (r.height - QH * s) / 2) / s;
    const hit = slotAt(cat, x, y);
    if (hit) { tab = "decor"; slot = hit.id; sel = null; msg = ""; render(); }
  });
  const key = (e) => { if (e.key === "Escape") close(); };
  document.addEventListener("keydown", key);

  // khung nhấp nháy quanh chỗ đang chọn
  function frame(now) {
    if (!alive) return;
    g.clearRect(0, 0, QW, QH);
    opt.drawScene(g, shown(), corner, now, false);
    if (tab === "decor") {
      const [x, y, w, h] = slotOf(cat, slot).box, on = Math.floor(now / 400) % 2;
      g.fillStyle = on ? "#ffffff" : "#ff8fab";
      for (let i = 0; i < w; i += 6) { g.fillRect(x + i, y, Math.min(3, w - i), 2); g.fillRect(x + i, y + h - 2, Math.min(3, w - i), 2); }
      for (let j = 0; j < h; j += 6) { g.fillRect(x, y + j, 2, Math.min(3, h - j)); g.fillRect(x + w - 2, y + j, 2, Math.min(3, h - j)); }
    }
    requestAnimationFrame(frame);
  }
  function close() {
    if (!alive) return;
    alive = false; document.removeEventListener("keydown", key); el.remove();
    opt.onClose && opt.onClose(corner, coins);
  }
  render();
  requestAnimationFrame(frame);
  q(".gt-done").focus({ preventScroll: true });
  return { close, el };
}
