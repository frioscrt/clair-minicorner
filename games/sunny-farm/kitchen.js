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
