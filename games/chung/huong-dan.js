// Hướng dẫn chơi dùng chung cho các game Mini Corner (Clair chọn kiểu "B kèm trang Cách chơi", 06/12/2026).
//  1) Lần chơi đầu: một nhân vật nói ở khung dưới màn hình (mặt + tên + lời), ngón tay pixel nhún nhảy chỉ đúng chỗ cần chạm.
//     Game tự quyết lúc nào nói gì (theo việc người chơi đang làm); file này chỉ lo phần hiện.
//  2) Trang "Cách chơi": 3–4 ô có hình, mở lại từ Menu, có nút chơi lại hướng dẫn.
// Kiểu chữ, màu lấy theo CSS của game (--ink, --cream, --paper, --pink, --pink2, --ink2, font của body); thiếu thì dùng màu Lumis.
//
// Dùng:
//   import { seen, markSeen, forget, guide, howTo, sceneRect } from "../chung/huong-dan.js";
//   if (!seen("ten-game")) guide.say({ who: "Mira", face: canvas, text: "…", at: rect, skip: "Bỏ qua", onSkip, btn: "Hiểu rồi", onBtn });
//   guide.hide();  howTo({ title, cards: [{ pic, title, text }], note, ok, onOk, replay, onReplay });
// rect là ô trên màn hình { x, y, w, h } (px), hoặc một phần tử HTML; sceneRect(canvas, QW, QH, [x, y, w, h]) đổi ô trong cảnh ra ô trên màn hình.

const CSS = `
.hd-box{position:fixed;z-index:30;left:50%;transform:translateX(-50%);width:min(860px,calc(100vw - 24px));display:flex;gap:12px;align-items:center;
  padding:8px 12px;background:var(--cream,#fff6ea);color:var(--ink,#5a3a4a);border:3px solid var(--ink,#5a3a4a);border-radius:12px;
  box-shadow:inset 0 3px 0 0 rgba(255,255,255,.75),0 4px 0 0 rgba(0,0,0,.25);font-size:21px;line-height:1.2;pointer-events:auto}
.hd-box.bot{bottom:max(10px,env(safe-area-inset-bottom))}
.hd-box.top{top:max(62px,env(safe-area-inset-top))}
.hd-face{flex:none;width:60px;height:60px;border:3px solid var(--ink,#5a3a4a);border-radius:8px;background:var(--pink2,#ffc2d1);overflow:hidden;display:grid;place-items:center}
.hd-face canvas,.hd-face img{width:100%;height:100%;image-rendering:pixelated;object-fit:cover}
.hd-txt{flex:1}
.hd-who{color:var(--pinkd,#c9617f);font-size:.85em}
.hd-txt b{font-weight:inherit;color:var(--pinkd,#c9617f)}
.hd-side{flex:none;display:flex;flex-direction:column;align-items:flex-end;gap:4px}
.hd-side button{min-height:34px;font-size:18px;margin:0}
.hd-hand{position:fixed;z-index:31;width:44px;height:44px;image-rendering:pixelated;pointer-events:none;filter:drop-shadow(0 3px 0 rgba(0,0,0,.35));animation:hd-bob .7s ease-in-out infinite alternate}
.hd-hand.dn{animation-name:hd-bobdn}
@keyframes hd-bob{from{transform:translateY(6px)}to{transform:translateY(-4px)}}
@keyframes hd-bobdn{from{transform:scaleY(-1) translateY(6px)}to{transform:scaleY(-1) translateY(-4px)}}
.hd-ring{position:fixed;z-index:29;border:4px dashed #ffd86b;border-radius:10px;pointer-events:none;box-shadow:0 0 0 2px rgba(90,58,74,.35)}
.hd-page{position:fixed;inset:0;z-index:32;background:rgba(40,22,34,.55);display:grid;place-items:center;padding:12px}
.hd-card{position:relative;background:var(--cream,#fff6ea);color:var(--ink,#5a3a4a);border:3px solid var(--ink,#5a3a4a);border-radius:16px;
  box-shadow:inset 0 3px 0 0 rgba(255,255,255,.75),0 4px 0 0 rgba(0,0,0,.25);padding:40px 16px 12px;width:min(820px,100%);max-height:calc(100dvh - 24px);overflow:auto}
.hd-ttl{position:absolute;top:-4px;left:18px;background:var(--pink,#ff8fab);color:#fff;border:3px solid var(--ink,#5a3a4a);border-radius:10px;padding:5px 12px;font-size:22px;text-shadow:0 2px 0 rgba(0,0,0,.25)}
.hd-cards{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:8px}
@media (max-width:560px){.hd-cards{grid-template-columns:repeat(2,minmax(0,1fr))}}
.hd-cards>div{background:var(--paper,#fffdf8);border:3px solid var(--ink,#5a3a4a);border-radius:10px;padding:8px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:2px}
.hd-n{background:var(--pink,#ff8fab);color:#fff;border:3px solid var(--ink,#5a3a4a);border-radius:8px;padding:0 8px;font-size:18px;line-height:1.3}
.hd-pic{height:72px;display:grid;place-items:center;margin:4px 0}
.hd-pic canvas,.hd-pic img{height:72px;width:auto;max-width:100%;object-fit:contain;image-rendering:pixelated}
.hd-cards b{font-weight:inherit;font-size:21px;line-height:1.1}
.hd-cards small{color:var(--ink2,#8a6476);font-size:17px;line-height:1.15}
.hd-foot{display:flex;flex-wrap:wrap;justify-content:space-between;align-items:center;gap:6px;margin-top:10px}
.hd-foot span{color:var(--ink2,#8a6476);font-size:17px;flex:1 1 200px}
@media (max-height:420px){.hd-box{font-size:18px;padding:6px 10px;gap:8px}.hd-face{width:44px;height:44px}.hd-side button{min-height:30px;font-size:16px}
  .hd-hand{width:36px;height:36px}.hd-pic{height:52px}.hd-pic canvas,.hd-pic img{height:52px}.hd-cards b{font-size:19px}.hd-cards small{font-size:15px}.hd-card{padding:36px 12px 10px}}
@media (prefers-reduced-motion:reduce){.hd-hand{animation:none}.hd-hand.dn{transform:scaleY(-1)}}
`;
let styled = false;
function style() { if (styled) return; const s = document.createElement("style"); s.textContent = CSS; document.head.appendChild(s); styled = true; }

// ---------- nhớ đã xem hướng dẫn chưa (mỗi game một khoá riêng) ----------
const K = (game) => game + ":huong-dan";
export function seen(game) { try { return localStorage.getItem(K(game)) === "1"; } catch (e) { return false; } }
export function markSeen(game) { try { localStorage.setItem(K(game), "1"); } catch (e) {} }
export function forget(game) { try { localStorage.removeItem(K(game)); } catch (e) {} }

// ---------- ngón tay pixel 12 × 12, ngón trỏ chỉ lên ----------
const HAND = [
  "....OO......", "...OWWO.....", "...OWWO.....", "...OWWOOO...", "...OWWOWWOO.", ".OOOWWOWWOWO",
  "OWWOWWWWWWWO", "OWWWWWWWWWWO", ".OWWWWWWWWWO", "..OWWWWWWWO.", "...OWWWWWWO.", "....OOOOOO..",
];
function handCanvas() {
  const c = document.createElement("canvas"); c.width = c.height = 12;
  const g = c.getContext("2d"), ink = getComputedStyle(document.documentElement).getPropertyValue("--ink").trim() || "#5a3a4a";
  HAND.forEach((row, j) => [...row].forEach((ch, i) => { if (ch === ".") return; g.fillStyle = ch === "O" ? ink : "#fffaf0"; g.fillRect(i, j, 1, 1); }));
  return c;
}

// ô trong cảnh (toạ độ canvas gốc, vẽ kiểu object-fit:contain) → ô trên màn hình
export function sceneRect(cv, QW, QH, r) {
  const b = cv.getBoundingClientRect(), s = Math.min(b.width / QW, b.height / QH);
  const ox = b.left + (b.width - QW * s) / 2, oy = b.top + (b.height - QH * s) / 2;
  return { x: ox + r[0] * s, y: oy + r[1] * s, w: r[2] * s, h: r[3] * s };
}
const rectOf = (at) => !at ? null : at instanceof Element ? (({ left, top, width, height }) => ({ x: left, y: top, w: width, h: height }))(at.getBoundingClientRect()) : at;

// ---------- khung nhân vật nói + ngón tay ----------
let box = null, hand = null, ring = null, lastKey = "";
export const guide = {
  // o: { who, face (canvas/img/url), text (HTML, <b> để tô hồng chữ quan trọng), at (ô hoặc phần tử, null = không chỉ), ring (vẽ viền vàng quanh ô),
  //      hand (false = chỉ viền, không có ngón tay), skip, onSkip, btn, onBtn, place ("auto" | "top" | "bot") }
  say(o) {
    style();
    const key = [o.who, o.text, o.btn, o.skip].join("|");
    if (!box) { box = document.createElement("div"); box.className = "hd-box"; box.setAttribute("role", "status"); document.body.appendChild(box); }
    if (key !== lastKey) {
      lastKey = key;
      box.innerHTML = `<div class="hd-face"></div><div class="hd-txt"><div class="hd-who"></div><div class="hd-say"></div></div><div class="hd-side"></div>`;
      const f = box.querySelector(".hd-face");
      if (o.face) { const el = typeof o.face === "string" ? Object.assign(new Image(), { src: o.face }) : o.face; f.appendChild(el); } else f.remove();
      box.querySelector(".hd-who").textContent = o.who || "";
      box.querySelector(".hd-say").innerHTML = o.text;
      const side = box.querySelector(".hd-side");
      if (o.btn) { const b = document.createElement("button"); b.className = "pink"; b.textContent = o.btn; b.onclick = () => o.onBtn && o.onBtn(); side.appendChild(b); }
      if (o.skip) { const b = document.createElement("button"); b.textContent = o.skip; b.onclick = () => o.onSkip && o.onSkip(); side.appendChild(b); }
    }
    const r = rectOf(o.at);
    // khung nằm dưới, trừ khi khung sẽ che mất chỗ cần chỉ (hoặc ngón tay) thì lên trên
    const low = r && r.y + r.h * 0.6 > innerHeight - box.offsetHeight - 16;
    const place = o.place && o.place !== "auto" ? o.place : low ? "top" : "bot";
    box.className = "hd-box " + place;
    this.point(r, o.ring, o.hand !== false);
  },
  // ngón tay: đặt trên ô, chỉ xuống; sát mép trên thì đặt dưới ô, chỉ lên
  point(r, withRing = false, withHand = true) {
    style();
    if (!r) { if (hand) hand.hidden = true; if (ring) ring.hidden = true; return; }
    if (!withHand && hand) hand.hidden = true;
    if (withHand) {
      if (!hand) { hand = handCanvas(); hand.className = "hd-hand"; document.body.appendChild(hand); }
      const sz = hand.getBoundingClientRect().width || 44;
      hand.hidden = false;
      const up = r.y < sz + 12;
      hand.classList.toggle("dn", !up);
      hand.style.left = Math.round(r.x + r.w / 2 - sz * 0.33) + "px";
      hand.style.top = Math.round(up ? r.y + r.h + 2 : r.y - sz - 2) + "px";
    }
    if (withRing) {
      if (!ring) { ring = document.createElement("div"); ring.className = "hd-ring"; document.body.appendChild(ring); }
      Object.assign(ring.style, { left: r.x - 5 + "px", top: r.y - 5 + "px", width: r.w + 10 + "px", height: r.h + 10 + "px" });
      ring.hidden = false;
    } else if (ring) ring.hidden = true;
  },
  hide() { for (const el of [box, hand, ring]) if (el) el.remove(); box = hand = ring = null; lastKey = ""; },
  get on() { return !!box; },
};

// ---------- trang Cách chơi ----------
// o: { title, cards: [{ pic (canvas/img/url, có thể bỏ), title, text }], note, ok, onOk, replay, onReplay }
export function howTo(o) {
  style();
  const page = document.createElement("div"); page.className = "hd-page";
  page.innerHTML = `<div class="hd-card" role="dialog" aria-modal="true"><div class="hd-ttl"></div><div class="hd-cards"></div><div class="hd-foot"><span></span><div></div></div></div>`;
  page.querySelector(".hd-ttl").textContent = o.title;
  const cards = page.querySelector(".hd-cards");
  o.cards.forEach((c, i) => {
    const d = document.createElement("div");
    d.innerHTML = `<span class="hd-n">${i + 1}</span><div class="hd-pic"></div><b></b><small></small>`;
    if (c.pic) d.querySelector(".hd-pic").appendChild(typeof c.pic === "string" ? Object.assign(new Image(), { src: c.pic }) : c.pic);
    else d.querySelector(".hd-pic").remove();
    d.querySelector("b").textContent = c.title; d.querySelector("small").textContent = c.text;
    cards.appendChild(d);
  });
  page.querySelector(".hd-foot span").textContent = o.note || "";
  const btns = page.querySelector(".hd-foot div");
  const close = () => { page.remove(); document.removeEventListener("keydown", esc); };
  const esc = (e) => { if (e.key === "Escape") { close(); o.onOk && o.onOk(); } };
  if (o.replay) { const b = document.createElement("button"); b.textContent = o.replay; b.onclick = () => { close(); o.onReplay && o.onReplay(); }; btns.appendChild(b); }
  const ok = document.createElement("button"); ok.className = "pink"; ok.textContent = o.ok; ok.onclick = () => { close(); o.onOk && o.onOk(); }; btns.appendChild(ok);
  page.addEventListener("pointerdown", (e) => { if (e.target === page) { close(); o.onOk && o.onOk(); } });
  document.addEventListener("keydown", esc);
  document.body.appendChild(page);
  ok.focus({ preventScroll: true });
  return close;
}
