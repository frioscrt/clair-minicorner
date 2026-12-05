/* Sunny Farm daily orders: a wooden order board stands in the yard. Every day (midnight on
   this iPad) 5 animal friends ask for things from the barn. Delivering pays more than selling,
   and delivering all 5 opens a gift box. One order can be swapped per day. No timers, no fines.
   Loaded after the main game script and market.js; uses the game's helpers. */
"use strict";
(function () {   // own scope: helper names must not clash with the game's

const ORDERS_PER_DAY = 5, ORDER_BONUS = 1.5;
const CUSTOMERS = [
  { em: "🐰", name: "Bunny" }, { em: "🐱", name: "Kitty" }, { em: "🐸", name: "Froggy" }, { em: "🐼", name: "Panda" },
  { em: "🐧", name: "Penguin" }, { em: "🦊", name: "Foxy" }, { em: "🐹", name: "Hammy" }, { em: "🐨", name: "Koko" },
  { em: "🦄", name: "Sparkle" }, { em: "🐯", name: "Tiggy" }, { em: "🐶", name: "Puppy" }, { em: "🦁", name: "Leo" },
];
const ORDER_LINES = [
  "I'm making soup today!", "Party at my house tonight!", "My kids are so hungry!", "I want to bake a cake!",
  "Can you help me, please?", "Grandma is coming for lunch!", "It's my birthday!", "I'm having a picnic!",
];

// ---------------- art: the order board (built from rectangles, same palette) ----------------
(function boardArt() {
  const W = 24, H = 22, g = Array.from({ length: H }, () => Array(W).fill("."));
  const rect = (x, y, w, h, c) => { for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) g[j][i] = c; };
  rect(4, 15, 3, 7, "k"); rect(5, 15, 1, 6, "f");                 // posts
  rect(17, 15, 3, 7, "k"); rect(18, 15, 1, 6, "f");
  rect(0, 0, 24, 16, "k"); rect(1, 1, 22, 14, "f"); rect(1, 1, 22, 1, "B");   // frame
  rect(2, 2, 20, 12, "b");                                           // cork
  [[3, 12], [9, 2], [16, 12], [20, 10], [15, 3]].forEach(([x, y]) => rect(x, y, 1, 1, "n"));
  rect(3, 3, 6, 8, "k"); rect(4, 4, 4, 6, "W"); rect(5, 6, 2, 1, "l"); rect(5, 8, 2, 1, "l"); rect(5, 3, 2, 1, "r");
  rect(10, 4, 6, 9, "k"); rect(11, 5, 4, 7, "Y"); rect(12, 7, 2, 1, "u"); rect(12, 9, 2, 1, "u"); rect(12, 4, 2, 1, "z");
  rect(17, 3, 4, 7, "k"); rect(18, 4, 2, 5, "W"); rect(18, 6, 2, 1, "l"); rect(18, 3, 2, 1, "p");
  ART.board = "\n" + g.map(r => r.join("")).join("\n");
})();

document.head.insertAdjacentHTML("beforeend", `<style>
.board { position: relative; flex: none; align-self: flex-end; width: 72px; margin: 0 4px 2px; z-index: 1; }
.board img.px { width: 72px; display: block; filter: drop-shadow(0 4px 0 rgba(47,90,28,.25)); }
.board .bl { position: absolute; left: 50%; bottom: -4px; transform: translateX(-50%); font-family: var(--display); font-size: 13px; white-space: nowrap;
  background: #fffdf4; color: var(--ink); padding: 1px 6px; box-shadow: 0 -2px 0 0 var(--fr), 0 2px 0 0 var(--fr), -2px 0 0 0 var(--fr), 2px 0 0 0 var(--fr); }
.board .badge { top: -8px; right: -6px; }
.board.can img.px { animation: hop 1.4s steps(4) infinite; }
.board.can::after { content: ""; position: absolute; top: -10px; left: -6px; width: 21px; height: 21px; background: var(--t-sparkle) 0 0 / 100% 100%; image-rendering: pixelated; animation: twinkle 1.2s infinite; }
.board:active { transform: translateY(3px); }
.sheet:has(.orders) { width: min(720px, 100%); }
.orders .li { align-items: center; gap: 12px; }
.orders .li.done { opacity: .6; }
.orders .cust { width: 56px; text-align: center; flex: none; }
.orders .cust img.px { width: 50px; }
.orders .cust .cn { font-family: var(--display); font-size: 14px; }
.orders .quote { font-size: 14px; color: var(--ink-soft); margin-bottom: 4px; }
.orders .need { display: flex; gap: 12px; flex-wrap: wrap; }
.orders .need span { font-family: var(--display); font-size: 18px; display: flex; align-items: center; gap: 4px; }
.orders .need img.px { width: 32px; }
.orders .need .ok { color: var(--good); }
.orders .need .no { color: var(--bad); }
.orders .rw { flex: none; display: flex; flex-direction: column; align-items: stretch; gap: 8px; min-width: 120px; text-align: center; }
.orders .rw .pay { font-family: var(--display); font-size: 16px; }
.orders .swap { font-size: 13px; padding: 4px 8px; }
.orders .boxrow { display: flex; align-items: center; gap: 12px; margin-top: 14px; padding: 10px 12px; background: #fff3c4; box-shadow: var(--pxf); }
.orders .boxrow .t { flex: 1; font-family: var(--display); font-size: 17px; }
.orders .boxrow .big { font-size: 40px; }
.orders .boxrow .big img.pxi { height: 44px; }
@media (max-width: 600px) { .orders .li { flex-wrap: wrap; } .orders .rw { flex-direction: row; width: 100%; justify-content: space-between; } }
</style>`);

// ---------------- data ----------------
const rnd = n => Math.floor(Math.random() * n);
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const between = (a, b) => a + rnd(b - a + 1);

// what this farm can make now: crops of its level, products of animals it keeps
function orderPool(f) {
  const L = levelOf(f.xp), pool = CROPS.filter(c => c.lvl <= L).map(c => ({ id: c.id, sell: c.sell, xp: c.xp, time: c.time }));
  const kept = new Set((f.pens || []).map(p => p && p.a).filter(Boolean));
  ANIMALS.filter(a => kept.has(a.id)).forEach(a => pool.push({ id: a.prod, sell: PRODUCTS[a.prod].sell, xp: a.xp, time: a.time, prod: true }));
  return pool;
}
function howMany(it) {
  if (it.prod) return it.id === "egg" ? between(2, 3) : between(1, 2);
  return it.time <= 40 ? between(3, 6) : it.time <= 180 ? between(2, 4) : it.time <= 480 ? between(1, 3) : between(1, 2);
}
function makeOrder(f, who, used, taken) {
  const lines = ORDER_LINES.filter(l => !(taken || []).includes(l));
  const pool = orderPool(f), L = levelOf(f.xp);
  // things not asked for yet today come first, so the 5 orders differ
  const fresh = shuffle(pool.filter(p => !used.has(p.id))), rest = shuffle(pool.filter(p => used.has(p.id)));
  const pick = fresh.concat(rest).slice(0, L >= 2 && pool.length >= 2 && Math.random() < .55 ? 2 : 1);
  const items = {}; let value = 0, xp = 0;
  pick.forEach(it => { const n = howMany(it); items[it.id] = n; value += it.sell * n; xp += it.xp * n; used.add(it.id); });
  return { who: who.em, name: who.name, line: lines.length ? lines[rnd(lines.length)] : ORDER_LINES[0], items,
    coins: Math.ceil(value * ORDER_BONUS), xp: Math.max(2, Math.round(xp * .5)), done: false };
}
// Firebase may turn the list into an object: tidy it, and start a new day when the date changed
function ordersOf(f) {
  let o = f.orders;
  if (o && o.list && !Array.isArray(o.list)) o.list = Object.keys(o.list).sort((a, b) => a - b).map(k => o.list[k]);
  if (o && o.d === today() && o.list && o.list.length) return o;
  const used = new Set(), folks = shuffle(CUSTOMERS);
  const taken = [];
  f.orders = o = { d: today(), list: folks.slice(0, ORDERS_PER_DAY).map(w => { const x = makeOrder(f, w, used, taken); taken.push(x.line); return x; }), swapped: false, box: false };
  return o;
}
const hasAll = (f, ord) => Object.entries(ord.items).every(([k, n]) => (f.barn[k] || 0) >= n);
const ordersLeft = o => o.list.filter(x => !x.done).length;

// ---------------- the board in the yard ----------------
const renderFarm = render;
render = function () {
  renderFarm();
  if (!me || viewing !== me) return;
  const f = mine(), had = f.orders && f.orders.d === today();
  const o = ordersOf(f);
  if (!had) save();
  const left = ordersLeft(o), can = o.list.some(x => !x.done && hasAll(f, x)) || (!left && !o.box);
  const badge = left ? `<span class="badge">${left}</span>` : !o.box ? `<span class="badge">!</span>` : "";
  const house = document.querySelector(".yard .house");
  if (house) house.insertAdjacentHTML("afterend",
    `<button class="board ${can ? "can" : ""}" data-orders aria-label="Orders">${px("board")}<span class="bl">Orders</span>${badge}</button>`);
};
document.addEventListener("click", ev => { if (ev.target.closest("[data-orders]")) openOrders(); });

// ---------------- the order sheet ----------------
function openOrders() {
  openModal(() => {
    const f = mine(), o = ordersOf(f), left = ordersLeft(o);
    const rows = o.list.map((x, i) => {
      const need = Object.entries(x.items).map(([k, n]) => {
        const have = f.barn[k] || 0;
        return `<span class="${x.done ? "" : have >= n ? "ok" : "no"}">${icon(k, 32)} ${x.done ? n : `${Math.min(have, n)}/${n}`}</span>`;
      }).join("");
      const ready = !x.done && hasAll(f, x);
      return `<div class="li ${x.done ? "done" : ""}">
        <div class="cust">${pxEm(x.who)}<div class="cn">${esc(x.name)}</div></div>
        <div class="grow"><div class="quote">“${esc(x.line)}”</div><div class="need">${need}</div></div>
        <div class="rw"><div class="pay">${COIN()}+${x.coins} · ⭐+${x.xp}</div>
          ${x.done ? `<div class="pay">✅ Delivered</div>` : `<button class="btn g" data-deliver="${i}" ${ready ? "" : "disabled"}>Deliver</button>
          ${o.swapped ? "" : `<button class="btn s swap" data-swap="${i}">New order (1 a day)</button>`}`}</div></div>`;
    }).join("");
    const done = o.list.length - left;
    const box = !left && !o.box
      ? `<div class="boxrow"><div class="big">🎁</div><div class="t">All orders done! Open your gift box.</div><button class="btn" data-openbox>Open</button></div>`
      : o.box ? `<div class="boxrow"><div class="big">🎉</div><div class="t">You did all the orders today! New orders come tomorrow.</div></div>`
      : `<div class="boxrow"><div class="big">🎁</div><div class="t">Deliver all ${o.list.length} orders to open a gift box. (${done}/${o.list.length})</div></div>`;
    sheet(`${px("board", 34)} Today's orders`, "Friends need things from your barn. Delivering pays more than selling!",
      `<div class="orders"><div class="list">${rows}</div>${box}</div>`);
    document.querySelectorAll("[data-deliver]").forEach(b => b.onclick = ev => deliver(+b.dataset.deliver, ev));
    document.querySelectorAll("[data-swap]").forEach(b => b.onclick = () => swapOrder(+b.dataset.swap));
    const ob = document.querySelector("[data-openbox]"); if (ob) ob.onclick = ev => openBox(ev);
  });
}
function deliver(i, ev) {
  const f = mine(), o = ordersOf(f), x = o.list[i];
  if (!x || x.done) return;
  if (!hasAll(f, x)) { beep("no"); return toast("You need more things in your barn first."); }
  Object.entries(x.items).forEach(([k, n]) => { f.barn[k] -= n; if (!f.barn[k]) delete f.barn[k]; });
  x.done = true; f.coins += x.coins; gainXP(x.xp);
  beep("coin"); burstAt(ev); fly(`${COIN()}+${x.coins}`, ev);
  toast(`${x.name}: Thank you so much!`);
  save(); render(); modalFn && modalFn();
}
function swapOrder(i) {
  const f = mine(), o = ordersOf(f), x = o.list[i];
  if (!x || x.done || o.swapped) return;
  const usedWho = new Set(o.list.map(y => y.name)), folks = shuffle(CUSTOMERS.filter(c => !usedWho.has(c.name)));
  const used = new Set(o.list.flatMap(y => Object.keys(y.items)));
  o.list[i] = makeOrder(f, folks[0] || CUSTOMERS[0], used, o.list.map(y => y.line)); o.swapped = true;
  beep("plant"); save(); render(); modalFn && modalFn();
}
function openBox(ev) {
  const f = mine(), o = ordersOf(f);
  if (ordersLeft(o) || o.box) return;
  const coins = 25 + 10 * levelOf(f.xp);
  o.box = true; f.coins += coins;
  // sometimes a free decoration the farm doesn't have yet
  const free = DECOR.filter(d => d.cost <= 220 && !f.decor.includes(d.id));
  let gift = null;
  if (free.length && f.decor.length < 24 && Math.random() < .4) { gift = free[rnd(free.length)]; f.decor.push(gift.id); }
  beep("level"); confetti(); fly(`${COIN()}+${coins}`, ev);
  toast(gift ? `Gift box: ${coins} coins and a free ${gift.name.toLowerCase()}! ${gift.em}` : `Gift box: ${coins} coins! 🎉`);
  save(); render(); modalFn && modalFn();
}

window.openOrders = openOrders;
if (me) render();
})();
