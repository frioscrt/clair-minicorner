/* Sunny Farm kitchen: from Level 8 the Kitchen button in the top bar opens the kitchen.
   Recipes take 2-4 things from the barn and cook in a pot for a few minutes, like crops grow.
   Cooked dishes go to the barn: sell them at the market or deliver them on the order board.
   The recipe book shows every dish; a dish cooked for the first time gets a star and a small bonus.
   Loaded after the main game script, market.js and orders.js, before icons.js. */
"use strict";

// ---------------- data ----------------
const KITCHEN_LVL = 8, START_POTS = 2, MAX_POTS = 3, POT_COST = 300, FIRST_COOK_COINS = 20;
// time is in seconds; sell is about 1.5x what the ingredients sell for
const DISHES = [
  { id: "soup",     em: "🍲", name: "Veggie soup",          lvl: 8,  need: { carrot: 2, potato: 1, tomato: 1 },        time: 120, sell: 70,   xp: 6 },
  { id: "pancakes", em: "🥞", name: "Pancakes",             lvl: 8,  need: { egg: 2, milk: 1, corn: 1 },               time: 120, sell: 135,  xp: 8 },
  { id: "shake",    em: "🥤", name: "Strawberry milkshake", lvl: 9,  need: { strawberry: 2, milk: 1 },                 time: 180, sell: 180,  xp: 10 },
  { id: "pizza",    em: "🍕", name: "Pizza",                lvl: 9,  need: { tomato: 2, eggplant: 1, milk: 1 },        time: 240, sell: 265,  xp: 14 },
  { id: "pie",      em: "🥧", name: "Pumpkin pie",          lvl: 10, need: { pumpkin: 1, egg: 2, milk: 1 },            time: 300, sell: 360,  xp: 18 },
  { id: "popcorn",  em: "🍿", name: "Honey popcorn",        lvl: 10, need: { corn: 3, honey: 1 },                      time: 240, sell: 340,  xp: 16 },
  { id: "cake",     em: "🎂", name: "Cherry cake",          lvl: 11, need: { cherry: 2, egg: 1, milk: 1 },             time: 360, sell: 1055, xp: 30 },
  { id: "muffin",   em: "🧁", name: "Blueberry muffin",     lvl: 12, need: { blueberry: 1, egg: 1, honey: 1 },         time: 420, sell: 895,  xp: 28 },
  { id: "omelette", em: "🍳", name: "Truffle omelette",     lvl: 13, need: { egg: 2, truffle: 1, tomato: 1 },          time: 360, sell: 285,  xp: 16 },
  { id: "smoothie", em: "🍹", name: "Dragon smoothie",      lvl: 14, need: { dragonfruit: 1, watermelon: 1, honey: 1 }, time: 480, sell: 1470, xp: 40 },
  { id: "icecream", em: "🍦", name: "Rainbow ice cream",    lvl: 16, need: { rainbowcorn: 1, milk: 2, strawberry: 1 }, time: 600, sell: 1270, xp: 45 },
  { id: "goldsoup", em: "🥣", name: "Golden soup",          lvl: 18, need: { goldpumpkin: 1, potato: 2, milk: 1 },     time: 720, sell: 1610, xp: 55 },
  { id: "cookies",  em: "🍪", name: "Stardust cookies",     lvl: 20, need: { stardust: 1, egg: 2, honey: 1 },          time: 900, sell: 1405, xp: 60 },
];
DISHES.forEach(d => ALL_ITEMS[d.id] = { em: d.em, name: d.name, sell: d.sell, dish: true });

// the kitchen of a farm: pots [{ d: dish id or "", t: start time }], cooked { dish id: how many ever }
// Firebase drops empty things and may turn arrays into objects, so tidy on every read.
function kitchenOf(f) {
  let k = f.kitchen || {};
  let pots = Array.isArray(k.pots) ? k.pots : k.pots ? Object.keys(k.pots).sort((a, b) => a - b).map(i => k.pots[i]) : [];
  pots = pots.map(p => (p && p.d ? { d: p.d, t: p.t || 0 } : { d: "", t: 0 }));
  while (pots.length < START_POTS) pots.push({ d: "", t: 0 });
  f.kitchen = k = { pots: pots.slice(0, MAX_POTS), cooked: k.cooked || {} };
  return k;
}
const kitchenOpen = f => levelOf(f.xp) >= KITCHEN_LVL;
const canCook = (f, d) => Object.entries(d.need).every(([k, n]) => (f.barn[k] || 0) >= n);
function potInfo(p, now) {
  const d = p && p.d && byId(DISHES, p.d); if (!d) return null;
  const left = Math.max(0, d.time * 1000 - (now - p.t));
  return { dish: d, left, ready: left <= 0, frac: Math.min(1, (now - p.t) / (d.time * 1000)) };
}
const readyPots = (f, now) => kitchenOpen(f) ? kitchenOf(f).pots.filter(p => { const i = potInfo(p, now); return i && i.ready; }).length : 0;
const mmss = ms => { const s = Math.ceil(ms / 1000); return s >= 60 ? `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}` : `${s}s`; };

// ---------------- actions ----------------
function cook(dishId, ev) {
  const f = mine(), k = kitchenOf(f), d = byId(DISHES, dishId); if (!d) return false;
  const free = k.pots.findIndex(p => !p.d);
  if (levelOf(f.xp) < d.lvl) { beep("no"); toast(`${d.name} opens at Level ${d.lvl}.`); return false; }
  if (free < 0) { beep("no"); toast("All pots are busy. Wait a little!"); return false; }
  if (!canCook(f, d)) { beep("no"); toast("You need more things from your farm first."); return false; }
  Object.entries(d.need).forEach(([key, n]) => { f.barn[key] -= n; if (!f.barn[key]) delete f.barn[key]; });
  k.pots[free] = { d: d.id, t: Date.now() };
  beep("plant"); burstAt(ev); save(); render();
  return true;
}
function serve(i, ev) {
  const f = mine(), k = kitchenOf(f), info = potInfo(k.pots[i], Date.now());
  if (!info || !info.ready) return false;
  const d = info.dish, first = !k.cooked[d.id];
  k.pots[i] = { d: "", t: 0 };
  k.cooked[d.id] = (k.cooked[d.id] || 0) + 1;
  addBarn(f, d.id, 1); gainXP(d.xp);
  beep("harvest"); burstAt(ev, "sparkle");
  if (first) { f.coins += FIRST_COOK_COINS; setTimeout(() => { beep("coin"); toast(`New recipe in your book: ${d.em} ${d.name}! +${FIRST_COOK_COINS} coins ⭐`); }, 300); }
  else toast(`${d.em} ${d.name} is in your barn!`);
  save(); render();
  return true;
}
function buyPot() {
  const f = mine(), k = kitchenOf(f);
  if (k.pots.length >= MAX_POTS) return false;
  if (!spend(POT_COST)) return false;
  k.pots.push({ d: "", t: 0 });
  beep("coin"); save(); render();
  return true;
}

// ---------------- farm hooks ----------------
// new recipes are named in the level-up message
const unlocksBase = unlocksAt;
unlocksAt = L => {
  const base = unlocksBase(L), r = DISHES.filter(d => d.lvl === L).map(d => d.em + " " + d.name);
  const extra = L === KITCHEN_LVL ? "The kitchen is open! 🫕" : r.length ? "New recipe: " + r.join(", ") : "";
  return [base, extra].filter(Boolean).join(" · ");
};
// re-render the farm when a pot finishes, so the Kitchen button shows a badge
const sigBase = signature;
signature = () => sigBase() + "|" + (me && farms[me] ? readyPots(farms[me], Date.now()) : 0);
// the button itself (index.html draws it with kitchenButton())
function kitchenButton() {
  const f = me && farms[me]; if (!f) return "";
  const open = kitchenOpen(f), r = readyPots(f, Date.now());
  return `<button class="tbtn${open ? "" : " lockd"}" data-act="kitchen"><b>🫕</b>Kitchen${!open ? `<span class="badge lk">🔒</span>` : r ? `<span class="badge">${r}</span>` : ""}</button>`;
}

// ---------------- look: tiled wall, open recipe book, wooden counter with a stove ----------------
document.head.insertAdjacentHTML("beforeend", `<style>
.kitchen { position: fixed; inset: 0; z-index: 20; display: grid; grid-template-rows: auto 1fr auto; overflow: hidden; image-rendering: pixelated;
  background: repeating-conic-gradient(#fffdf4 0 25%, #d9f0ff 0 50%) 0 0 / 56px 56px; }
.kt-top { position: relative; height: 70px; background: #c99a6a; border-bottom: 4px solid #5b3b2f; box-shadow: inset 0 -6px 0 #b8864f, 0 6px 0 rgba(91,59,47,.15);
  background-image: repeating-linear-gradient(90deg, transparent 0 46px, #b8864f 46px 48px); }
.kt-sign { position: absolute; left: 50%; top: 11px; transform: translateX(-50%); background: #fffdf4; color: #5b3b2f; border: 4px solid #5b3b2f;
  padding: 5px 20px; font-family: var(--display); font-size: 24px; white-space: nowrap; box-shadow: 0 4px 0 rgba(91,59,47,.3); display: flex; align-items: center; gap: 10px; }
.kt-sign img { width: 30px; }
.kt-close { position: absolute; right: max(14px, env(safe-area-inset-right)); top: 11px; background: #fffdf4; border: 4px solid #5b3b2f;
  font-family: var(--display); font-size: 18px; padding: 6px 14px; box-shadow: 0 4px 0 #5b3b2f; }
.kt-close:active, .kt-btn:active, .kt-dish:active, .kt-flip:active, .kt-pot:active { transform: translateY(3px); box-shadow: 0 1px 0 #5b3b2f; }
.kt-mid { min-height: 0; display: flex; justify-content: center; align-items: flex-start; padding: 12px max(16px, env(safe-area-inset-right)) 150px max(16px, env(safe-area-inset-left)); }
/* the open book: left page = all recipes, right page = the one picked */
.kt-book { position: relative; width: min(980px, 100%); height: 100%; max-height: 430px; display: grid; grid-template-columns: 1fr 1fr;
  background: #e57a3e; border: 4px solid #5b3b2f; padding: 10px; box-shadow: 0 6px 0 rgba(91,59,47,.3); }
.kt-page { position: relative; background: #fffdf4; border: 3px solid #5b3b2f; padding: 12px 14px; min-height: 0; overflow: auto;
  background-image: repeating-linear-gradient(180deg, transparent 0 31px, #f0e4cc 31px 33px); -webkit-overflow-scrolling: touch; }
.kt-page.l { border-right: none; box-shadow: inset -10px 0 0 -6px #ecdcc0; }
.kt-page.r { border-left: 3px dashed #c9b28e; display: flex; flex-direction: column; align-items: center; text-align: center; gap: 8px; }
.kt-h { font-family: var(--display); font-size: 18px; color: #a87848; margin: 0 0 8px; display: flex; align-items: center; gap: 6px; }
.kt-h small { margin-left: auto; font-family: var(--body); font-size: 14px; color: var(--ink-soft); }
.kt-grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(78px, 1fr)); gap: 8px; }
.kt-dish { position: relative; background: #fff3d6; border: 3px solid #c99a6a; box-shadow: 0 3px 0 #c99a6a; padding: 6px 2px 4px;
  display: flex; flex-direction: column; align-items: center; gap: 2px; font-size: 13px; line-height: 1.1; }
.kt-dish .it { width: 46px; }
.kt-dish.pick { background: #fff3a8; border-color: #e57a3e; box-shadow: 0 3px 0 #e57a3e; }
.kt-dish.lock .it { filter: brightness(0) opacity(.25); }
.kt-dish.lock { color: var(--ink-soft); }
.kt-dish .star { position: absolute; top: -8px; right: -8px; width: 22px; }
.kt-dish .can { position: absolute; top: 3px; left: 4px; width: 9px; height: 9px; background: var(--good); border: 2px solid #5b3b2f; }
.kt-big { width: 92px; margin-top: 2px; }
.kt-big.lock { filter: brightness(0) opacity(.25); }
.kt-name { font-family: var(--display); font-size: 24px; line-height: 1.1; display: flex; align-items: center; gap: 6px; }
.kt-name img { width: 24px; }
.kt-need { display: flex; flex-wrap: wrap; justify-content: center; gap: 6px 10px; }
.kt-need span { display: flex; align-items: center; gap: 3px; font-family: var(--display); font-size: 18px; background: #fff; border: 2px solid #5b3b2f; padding: 2px 8px 2px 4px; }
.kt-need span img { width: 30px; }
.kt-need .ok { background: #dff5c8; }
.kt-need .no { background: #ffe1e1; }
.kt-facts { font-size: 16px; color: var(--ink-soft); display: flex; flex-wrap: wrap; justify-content: center; gap: 2px 14px; }
.kt-facts img.coin { width: 16px; vertical-align: -2px; }
.kt-btn { background: var(--good); color: #fff; border: 4px solid #5b3b2f; font-family: var(--display); font-size: 20px; padding: 8px 22px; box-shadow: 0 4px 0 #5b3b2f; }
.kt-btn[disabled] { opacity: .45; }
.kt-note { font-size: 14px; color: var(--ink-soft); }
.kt-flip { position: absolute; top: 50%; transform: translateY(-50%); width: 40px; height: 52px; background: #fffdf4; border: 3px solid #5b3b2f;
  box-shadow: 0 3px 0 #5b3b2f; font-family: var(--display); font-size: 22px; z-index: 2; }
.kt-flip.prev { left: 6px; } .kt-flip.next { right: 6px; }
/* the counter: wooden cupboards, a stove top with the pots on it */
.kt-counter { position: relative; height: 196px; background: repeating-linear-gradient(90deg, #c99a6a 0 118px, #b8864f 118px 122px);
  border-top: 4px solid #5b3b2f; box-shadow: inset 0 14px 0 #e2b97d, inset 0 18px 0 #5b3b2f;
  display: flex; justify-content: center; align-items: flex-start; gap: 14px; padding: 0 16px env(safe-area-inset-bottom, 0); }
.kt-counter::before { content: ""; position: absolute; left: 0; right: 0; top: 18px; bottom: 0;
  background: radial-gradient(circle at 50% 52%, #ffd860 0 4px, #5b3b2f 5px 6px, transparent 7px) 0 0 / 122px 100% repeat-x; opacity: .9; pointer-events: none; }
.kt-range { position: relative; z-index: 1; margin-top: -148px; display: flex; flex-direction: column; align-items: stretch; }
.kt-stove { display: flex; gap: 14px; align-items: flex-end; justify-content: center; padding: 0 18px; }
.kt-hob { height: 16px; background: #5e4a44; border: 4px solid #5b3b2f; margin: -4px 0 0; box-shadow: inset 0 4px 0 #9a8e80; }
.kt-oven { position: relative; height: 150px; margin: 0 10px; background: #d4f0ff; border: 4px solid #5b3b2f; border-top: none;
  box-shadow: inset 0 -10px 0 #8fcdf5; display: flex; flex-direction: column; align-items: center; gap: 10px; padding-top: 10px; }
.kt-knobs { display: flex; gap: 22px; }
.kt-knobs i { width: 18px; height: 18px; background: #fffdf4; border: 4px solid #5b3b2f; border-radius: 50%; position: relative; }
.kt-door { width: 70%; height: 74px; background: #8fcdf5; border: 4px solid #5b3b2f; box-shadow: inset 0 0 0 6px #d4f0ff; position: relative; }
.kt-door::before { content: ""; position: absolute; left: 18%; right: 18%; top: -14px; height: 6px; background: #9a8e80; border: 3px solid #5b3b2f; }
.kt-door::after { content: ""; position: absolute; inset: 14px; background: #5e4a44; box-shadow: inset 0 0 0 4px #ffc58a; opacity: .85; }
.kt-pot { position: relative; width: 150px; height: 170px; background: none; border: none; padding: 0; display: flex; flex-direction: column; align-items: center; justify-content: flex-end; }
.kt-pot .potimg { width: 136px; }
.kt-pot .dimg { position: absolute; top: 34px; width: 50px; }
.kt-pot.ready .dimg { animation: bob 1s ease-in-out infinite; }
.kt-pot .steam { position: absolute; top: 2px; width: 50px; opacity: .9; animation: steam 1.4s ease-in-out infinite; }
@keyframes steam { 0%, 100% { transform: translateY(0); opacity: .9; } 50% { transform: translateY(-6px); opacity: .5; } }
.kt-pot .lab { position: absolute; bottom: 4px; left: 50%; transform: translateX(-50%); background: #fffdf4; border: 3px solid #5b3b2f; font-family: var(--display);
  font-size: 15px; padding: 1px 8px; white-space: nowrap; }
.kt-pot.ready .lab { background: #ffd860; }
.kt-pot .bar { position: absolute; bottom: 34px; left: 22px; right: 22px; height: 10px; background: #fffdf4; border: 2px solid #5b3b2f; }
.kt-pot .bar i { display: block; height: 100%; background: var(--good); }
.kt-pot.empty .potimg { opacity: .8; }
.kt-pot.buy .potimg { filter: grayscale(1) opacity(.45); }
.kt-coins { position: absolute; left: max(16px, env(safe-area-inset-left)); bottom: 18px; z-index: 2; background: #fffdf4; border: 4px solid #5b3b2f; font-family: var(--display);
  font-size: 22px; padding: 4px 12px; display: flex; align-items: center; gap: 6px; box-shadow: 0 4px 0 #5b3b2f; }
.kt-coins img.coin { width: 26px; }
@media (max-height: 780px) { .kt-dish { padding: 3px 2px 2px; font-size: 12px; } .kt-dish .it { width: 36px; } .kt-grid { gap: 6px; } .kt-big { width: 72px; } .kt-page.r { gap: 5px; } .kt-name { font-size: 21px; } }
@media (max-height: 700px) { .kt-mid { padding-bottom: 130px; } .kt-counter { height: 168px; } .kt-range { margin-top: -128px; } .kt-pot { width: 130px; height: 150px; } .kt-pot .potimg { width: 118px; } .kt-pot .dimg { top: 28px; width: 44px; } }
@media (max-width: 760px), (orientation: portrait) { .kt-book { grid-template-columns: 1fr; grid-template-rows: 1fr auto; max-height: none; } .kt-page.l { border-right: 3px solid #5b3b2f; } .kt-coins { display: none; } }
.tbtn.lockd { opacity: .6; }
.badge.lk { background: #a87848; }
.badge.lk img { width: 12px; }
</style>`);

// ---------------- the kitchen screen ----------------
let kt = null;            // { pick: dish id }
const dishIdx = id => DISHES.findIndex(d => d.id === id);
function bookLeft(f) {
  const k = kitchenOf(f), L = levelOf(f.xp), got = DISHES.filter(d => k.cooked[d.id]).length;
  return `<div class="kt-h">📖 Recipe book <small>⭐ ${got} / ${DISHES.length} cooked</small></div>
    <div class="kt-grid">${DISHES.map(d => {
      const lock = d.lvl > L;
      return `<button class="kt-dish${lock ? " lock" : ""}${kt.pick === d.id ? " pick" : ""}" data-kd="${d.id}">
        ${k.cooked[d.id] ? px("i_star", 0, "star") : ""}${!lock && canCook(f, d) ? `<span class="can"></span>` : ""}
        ${px(d.id, 0, "it")}<span>${lock ? `Lv ${d.lvl}` : esc(d.name)}</span></button>`;
    }).join("")}</div>`;
}
function bookRight(f) {
  const d = byId(DISHES, kt.pick), k = kitchenOf(f), L = levelOf(f.xp);
  const lock = d.lvl > L, cooked = k.cooked[d.id] || 0, free = k.pots.some(p => !p.d);
  const need = Object.entries(d.need).map(([key, n]) => {
    const have = f.barn[key] || 0;
    return `<span class="${lock ? "" : have >= n ? "ok" : "no"}">${icon(key, 30)} ${lock ? n : `${Math.min(have, n)}/${n}`}</span>`;
  }).join("");
  const can = !lock && canCook(f, d) && free;
  const why = lock ? `Opens at Level ${d.lvl}` : !canCook(f, d) ? "Grow and collect the things above first" : !free ? "All pots are busy" : "";
  return `<button class="kt-flip prev" data-kflip="-1" aria-label="Previous recipe">‹</button><button class="kt-flip next" data-kflip="1" aria-label="Next recipe">›</button>
    ${px(d.id, 0, "kt-big" + (lock ? " lock" : ""))}
    <div class="kt-name">${lock ? "???" : esc(d.name)}${cooked ? px("i_star") : ""}</div>
    <div class="kt-need">${need}</div>
    <div class="kt-facts"><span>⏱ ${mmss(d.time * 1000)}</span><span>Sells for ${COIN()}${d.sell}</span><span>⭐ +${d.xp} XP</span></div>
    <button class="kt-btn" data-kcook ${can ? "" : "disabled"}>🫕 Cook</button>
    <div class="kt-note">${why || (cooked ? `You cooked this ${cooked}×` : `First time: +${FIRST_COOK_COINS} coins and a star!`)}</div>`;
}
function potHTML(p, i, now) {
  const info = potInfo(p, now);
  if (!info) return `<button class="kt-pot empty" data-kpot="${i}">${px("pot", 0, "potimg")}<span class="lab">Empty</span></button>`;
  if (info.ready) return `<button class="kt-pot ready" data-kpot="${i}">${px("steam", 0, "steam")}${px(info.dish.id, 0, "dimg")}${px("pot", 0, "potimg")}<span class="lab">Serve!</span></button>`;
  return `<button class="kt-pot busy" data-kpot="${i}">${px("steam", 0, "steam")}${px(info.dish.id, 0, "dimg")}${px("pot", 0, "potimg")}
    <span class="bar"><i style="width:${Math.round(info.frac * 100)}%"></i></span><span class="lab">${mmss(info.left)}</span></button>`;
}
function drawKitchen() {
  if (!kt || !document.querySelector(".kitchen")) return;
  const f = mine(), k = kitchenOf(f), now = Date.now();
  document.querySelector(".kt-page.l").innerHTML = bookLeft(f);
  document.querySelector(".kt-page.r").innerHTML = bookRight(f);
  document.querySelector(".kt-stove").innerHTML = k.pots.map((p, i) => potHTML(p, i, now)).join("") +
    (k.pots.length < MAX_POTS ? `<button class="kt-pot buy" data-kbuy>${px("pot", 0, "potimg")}<span class="lab">➕ ${COIN()}${POT_COST}</span></button>` : "");
  document.querySelector(".kt-coins span").textContent = f.coins;
  kt.sig = k.pots.map(p => { const i = potInfo(p, now); return i ? (i.ready ? "R" : "B") : "-"; }).join("");
}
function tickKitchen() {
  if (!kt || !document.querySelector(".kitchen")) return;
  const f = mine(), k = kitchenOf(f), now = Date.now();
  const sig = k.pots.map(p => { const i = potInfo(p, now); return i ? (i.ready ? "R" : "B") : "-"; }).join("");
  if (sig !== kt.sig) return drawKitchen();
  k.pots.forEach((p, i) => {
    const info = potInfo(p, now), b = document.querySelector(`.kt-pot.busy[data-kpot="${i}"]`); if (!info || !b) return;
    b.querySelector(".bar i").style.width = Math.round(info.frac * 100) + "%"; b.querySelector(".lab").textContent = mmss(info.left);
  });
}
function openKitchen() {
  const f = mine(); if (!f) return;
  if (!kitchenOpen(f)) { beep("no"); toast(`🫕 The kitchen opens at Level ${KITCHEN_LVL}. Keep farming!`); return; }
  closeModal();
  const L = levelOf(f.xp);
  // start on a recipe you can cook now, else the newest one you have opened
  const open = DISHES.filter(d => d.lvl <= L);
  kt = { pick: (open.find(d => canCook(f, d)) || open[open.length - 1]).id, sig: "" };
  $("#modal").innerHTML = `<div class="kitchen">
    <div class="kt-top"><div class="kt-sign">🫕 ${esc(f.name)}'s Kitchen</div><button class="kt-close" data-kclose>✕ Back to farm</button></div>
    <div class="kt-mid"><div class="kt-book"><div class="kt-page l"></div><div class="kt-page r"></div></div></div>
    <div class="kt-counter"><div class="kt-range"><div class="kt-stove"></div><div class="kt-hob"></div><div class="kt-oven"><div class="kt-knobs"><i></i><i></i><i></i><i></i></div><div class="kt-door"></div></div></div><div class="kt-coins">${COIN()}<span></span></div></div>
  </div>`;
  const root = document.querySelector(".kitchen");
  root.addEventListener("click", ev => {
    const t = ev.target.closest("button"); if (!t) return;
    if (t.dataset.kclose != null) return closeKitchen();
    if (t.dataset.kd) { kt.pick = t.dataset.kd; beep("plant"); return drawKitchen(); }
    if (t.dataset.kflip) { const n = DISHES.length; kt.pick = DISHES[(dishIdx(kt.pick) + +t.dataset.kflip + n) % n].id; return drawKitchen(); }
    if (t.dataset.kcook != null) { cook(kt.pick, ev); return drawKitchen(); }
    if (t.dataset.kbuy != null) { buyPot(); return drawKitchen(); }
    if (t.dataset.kpot != null) {
      const i = +t.dataset.kpot, info = potInfo(kitchenOf(mine()).pots[i], Date.now());
      if (!info) { toast("Pick a recipe in the book, then tap Cook 🫕"); return; }
      if (info.ready) { serve(i, ev); return drawKitchen(); }
      toast(`${info.dish.em} ${info.dish.name}: ready in ${mmss(info.left)}`);
    }
  });
  modalFn = drawKitchen;
  kt.timer = setInterval(tickKitchen, 500);
  drawKitchen();
}
function closeKitchen() { if (kt) clearInterval(kt.timer); kt = null; closeModal(); render(); }
window.openKitchen = openKitchen;
