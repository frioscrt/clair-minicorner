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

const DISH_LINES = ["Something yummy, please!", "I'm too tired to cook tonight!", "Dinner for my family!", "I heard you cook so well!"];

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
  const pin = `
..kkkk..
.kRrrrk.
kRWrrrek
kRrrrrek
krrrreek
.keeeek.
..kkkk..
...kk...
...kk...
....k...`;
  ART.pin_r = pin;
  ART.pin_b = pin.replace(/R/g, "A").replace(/r/g, "a").replace(/e/g, "z");
  ART.pin_g = pin.replace(/R/g, "G").replace(/r/g, "g").replace(/e/g, "h");
  ART.pin_p = pin.replace(/R/g, "P").replace(/r/g, "p").replace(/e/g, "v");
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
/* the order screen: a cork board in a wooden frame, each order a paper note with a pin */
.cork { position: relative; width: min(1000px, 100%); max-height: 94vh; overflow: auto; padding: 18px 22px 22px; image-rendering: pixelated;
  background: radial-gradient(circle, #b98552 1px, transparent 1.6px) 0 0 / 10px 10px, radial-gradient(circle, #e8c089 1px, transparent 1.6px) 5px 6px / 13px 13px, #d6a670;
  box-shadow: inset 0 0 0 4px #5b3b2f, inset 0 0 0 14px #c99a6a, inset 0 0 0 18px #9e6e44, inset 0 -6px 0 18px rgba(91,59,47,.25), 0 0 0 4px #5b3b2f, 0 10px 0 4px rgba(0,0,0,.18); }
.cork .x { top: 22px; right: 24px; }
.cork-head { display: flex; align-items: center; justify-content: center; margin: 8px 60px 4px; }
.cork-title { position: relative; background: #fffdf4; padding: 8px 22px 6px; font-family: var(--display); font-size: 24px; transform: rotate(-1.5deg);
  box-shadow: var(--pxf); display: flex; align-items: center; gap: 8px; }
.cork-title small { font-family: var(--body); font-size: 13px; color: var(--ink-soft); }
.tape { position: absolute; top: -9px; width: 46px; height: 16px; background: rgba(255,243,168,.85); box-shadow: 0 0 0 2px rgba(91,59,47,.25); }
.tape.l { left: -14px; transform: rotate(-24deg); } .tape.r { right: -14px; transform: rotate(22deg); }
.notes { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 26px 22px; padding: 22px 6px 6px; }
@media (max-width: 760px) { .notes { grid-template-columns: repeat(2, minmax(0, 1fr)); } }
.note { position: relative; background: var(--paper, #fff3a8); padding: 20px 12px 12px; display: flex; flex-direction: column; gap: 6px; min-height: 230px;
  transform: rotate(var(--tilt, 0deg)); box-shadow: 0 -3px 0 0 var(--fr), 0 3px 0 0 var(--fr), -3px 0 0 0 var(--fr), 3px 0 0 0 var(--fr), 5px 8px 0 0 rgba(60,35,15,.28);
  background-image: repeating-linear-gradient(transparent 0 25px, rgba(91,59,47,.10) 25px 27px); background-position: 0 44px; }
.note::after { content: ""; position: absolute; right: -3px; bottom: -3px; width: 16px; height: 16px;    /* folded corner */
  background: linear-gradient(135deg, var(--paper, #fff3a8) 50%, rgba(0,0,0,.18) 50%); box-shadow: -3px -3px 0 0 var(--fr) inset; }
.note .pin { position: absolute; top: -12px; left: 50%; width: 21px; transform: translateX(-50%); z-index: 2; filter: drop-shadow(2px 3px 0 rgba(60,35,15,.3)); }
.note .nw { display: flex; align-items: center; gap: 8px; }
.note .nw img.px { width: 46px; }
.note .nw b { font-family: var(--display); font-size: 18px; }
.note .quote { font-size: 14px; color: var(--ink-soft); line-height: 1.35; min-height: 38px; }
.note .need { display: flex; gap: 12px; flex-wrap: wrap; }
.note .need span { font-family: var(--display); font-size: 19px; display: flex; align-items: center; gap: 4px; }
.note .need img.px { width: 34px; }
.note .need .ok { color: var(--good); } .note .need .no { color: var(--bad); }
.note .pay { font-family: var(--display); font-size: 16px; margin-top: auto; }
.note .acts { display: flex; gap: 6px; align-items: center; }
.note .acts .btn { flex: 1; }
.note .swap { font-size: 12px; padding: 6px 7px; flex: none !important; }
.note.done > :not(.pin):not(.stamp) { opacity: .45; }
.stamp { position: absolute; top: 46%; left: 50%; transform: translate(-50%, -50%) rotate(-14deg); font-family: var(--display); font-size: 30px; color: #d63650;
  padding: 2px 12px; box-shadow: 0 0 0 4px #d63650; background: rgba(255,253,244,.6); z-index: 1; pointer-events: none; }
.note.gift { align-items: center; justify-content: center; text-align: center; }
.note.gift .big img.pxi { height: 64px; }
.note.gift .t { font-family: var(--display); font-size: 17px; }
.note.gift .btn { align-self: stretch; }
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
// dishes this farm can cook now: recipe level reached, every ingredient something it grows or keeps
function dishPool(f) {
  if (typeof DISHES === "undefined" || !kitchenOpen(f)) return [];
  const L = levelOf(f.xp), can = new Set(orderPool(f).map(p => p.id));
  return DISHES.filter(d => d.lvl <= L && Object.keys(d.need).every(k => can.has(k)))
    .map(d => ({ id: d.id, sell: d.sell, xp: d.xp, dish: true }));
}
function howMany(it) {
  if (it.dish) return 1;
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
  // with a kitchen, 1 or 2 of the orders ask for a cooked dish instead
  const dishes = shuffle(dishPool(f));
  if (dishes.length) shuffle([0, 1, 2, 3, 4]).slice(0, Math.min(dishes.length, between(1, 2))).forEach((i, n) => { if (o.list[i]) dishOrder(o.list[i], dishes[n]); });
  return o;
}
function dishOrder(x, d) {
  x.items = { [d.id]: 1 }; x.coins = Math.ceil(d.sell * ORDER_BONUS); x.xp = Math.max(2, Math.round(d.xp * .5));
  x.line = DISH_LINES[rnd(DISH_LINES.length)];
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

// ---------------- the order board screen ----------------
const PAPERS = ["#fff3a8", "#ffd9e4", "#d9f0ff", "#dff5c8", "#fffdf4", "#ecdcff"];
const TILTS = ["-2deg", "1.5deg", "-1deg", "2deg", "-1.5deg", "1deg"];
const PINS = ["pin_r", "pin_b", "pin_g", "pin_p", "pin_r", "pin_b"];
const noteStyle = i => `--paper:${PAPERS[i % 6]};--tilt:${TILTS[i % 6]}`;
function openOrders() {
  openModal(() => {
    const f = mine(), o = ordersOf(f), left = ordersLeft(o), total = o.list.length;
    const notes = o.list.map((x, i) => {
      const need = Object.entries(x.items).map(([k, n]) => {
        const have = f.barn[k] || 0;
        return `<span class="${x.done ? "" : have >= n ? "ok" : "no"}">${icon(k, 34)} ${x.done ? n : `${Math.min(have, n)}/${n}`}</span>`;
      }).join("");
      const ready = !x.done && hasAll(f, x);
      return `<div class="note ${x.done ? "done" : ""}" style="${noteStyle(i)}">${px(PINS[i % 6], 0, "pin")}
        <div class="nw">${pxEm(x.who)}<b>${esc(x.name)}</b></div>
        <div class="quote">“${esc(x.line)}”</div>
        <div class="need">${need}</div>
        <div class="pay">${COIN()}+${x.coins} · ⭐+${x.xp}</div>
        ${x.done ? `<div class="stamp">DONE!</div>` : `<div class="acts"><button class="btn g" data-deliver="${i}" ${ready ? "" : "disabled"}>Deliver</button>
          ${o.swapped ? "" : `<button class="btn s swap" data-swap="${i}" aria-label="New order">🔁 Swap</button>`}</div>`}</div>`;
    }).join("");
    const gi = total;
    const gift = !left && !o.box
      ? `<div class="big">🎁</div><div class="t">All orders done!</div><button class="btn" data-openbox>Open gift box</button>`
      : o.box ? `<div class="big">🎉</div><div class="t">Great job today!<br>New orders come tomorrow.</div>`
      : `<div class="big">🎁</div><div class="t">Do all ${total} orders<br>to open a gift box!</div><div class="pay" style="margin:0">${total - left} / ${total} done</div>`;
    $("#modal").innerHTML = `<div class="veil" data-veil><div class="cork"><button class="x" data-act="close">✕</button>
      <div class="cork-head"><div class="cork-title"><span class="tape l"></span><span class="tape r"></span>${px("board", 30)} Today's orders
        <small>Delivering pays more than selling!${o.swapped ? "" : " You can swap 1 order a day."}</small></div></div>
      <div class="notes">${notes}<div class="note gift" style="${noteStyle(gi)}">${px(PINS[gi % 6], 0, "pin")}${gift}</div></div></div></div>`;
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
