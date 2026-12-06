/* Sunny Farm market: buying and selling happen at a market stall with a shopkeeper
   who talks to the player in a speech bubble. Loaded after the main game script, so it
   uses the game's helpers (mine, spend, save, render, beep, px, COIN...) and replaces
   openShop / openBarn with the market scene. */
"use strict";

// ---------------- shopkeeper art (30 x 30, same palette and outline as the rest) ----------------
const KEEPER = { name: "Beary", stall: "Beary's Market" };
(function keeperArt() {
  const base = `
....kkkk..............kkkk....
...knnnnk............knnnnk...
...knbbnkkkkkkkkkkkkkknbbnk...
...knbbBBBBBBBBBBBBBBBBbbnk...
....kBBBBBBBBBBBBBBBBBBBBk....
...kBBBBBBBBBBBBBBBBBBBBBBk...
...kBBBBBBBBBBBBBBBBBBBBBBk...
..kBBBBBBBBBBBBBBBBBBBBBBBBk..
..kBBBBBWkBBBBBBBBBBWkBBBBBk..
..kBBBBBkkBBBBBBBBBBkkBBBBBk..
..kBBBBBkkBBBBBBBBBBkkBBBBBk..
..kBBcccBBBBWWWWWWBBBBcccBBk..
..kBBcccBBBWWWkkkkWWWBcccBBk..
..kBBBBBBBWWWWWkkWWWWWBBBBBk..
...kBBBBBBWWWWkWWkWWWWBBBBk...
...kBBBBBBBWWWWkkWWWWBBBBBk...
....kBBBBBBBBWWWWWWBBBBBBk....
.....kkBBBBBBBBBBBBBBBBkk.....
......kkkkkkkkkkkkkkkkkk......
....kkBBkggkBBBBBBkggkBBkk....
...kBBBBkggkkkkkkkkggkBBBBk...
..kBBBBBkggggggggggggkBBBBBk..
..kBBBBBkggggggggggggkBBBBBk..
.kBBBBBkgggggkkkkggggkBBBBBk..
.kBBBBBkggggkyyyykgggkBBBBBk..
.kBBBBBkggggkyuuykgggkBBBBBk..
.kBBBBBkggggkkkkkkgggkBBBBBk..
.kBBBBBkggggggggggggggkBBBBk..
kBBBBBBkggggggggggggggkBBBBBk.
kkkkkkkkkkkkkkkkkkkkkkkkkkkkkk`;
  const rows = base.split("\n").filter(r => r.length);
  const put = (r, x, s) => r.slice(0, x) + s + r.slice(x + s.length);
  const frame = edit => { const r = rows.slice(); edit(r); return "\n" + r.join("\n"); };
  ART.keeper = "\n" + rows.join("\n");
  // mouth open
  ART.keeper_talk = frame(r => { r[14] = put(r[14], 14, "keek"); r[15] = put(r[15], 15, "kk"); });
  // happy eyes ^ ^ and open smile
  ART.keeper_happy = frame(r => {
    [7, 19].forEach(x => { r[8] = put(r[8], x, "BkkB"); r[9] = put(r[9], x, "kBBk"); r[10] = put(r[10], x, "BBBB"); });
    r[14] = put(r[14], 14, "keek"); r[15] = put(r[15], 15, "kk");
  });
  ART.keeper_blink = frame(r => { [8, 20].forEach(x => { r[8] = put(r[8], x, "BB"); r[9] = put(r[9], x, "BB"); r[10] = put(r[10], x, "kk"); }); });
})();

// ---------------- look ----------------
document.head.insertAdjacentHTML("beforeend", `<style>
.market { position: fixed; inset: 0; z-index: 20; display: grid; grid-template-rows: auto 1fr auto; overflow: hidden;
  background: repeating-linear-gradient(90deg, #f6e3bf 0 46px, #efd6a8 46px 48px), #f6e3bf; image-rendering: pixelated; }
.mk-awning { position: relative; height: 66px; background: repeating-linear-gradient(90deg, #ff9fb6 0 56px, #fffaf0 56px 112px);
  border-bottom: 4px solid #5b3b2f; box-shadow: 0 6px 0 rgba(91,59,47,.15); }
.mk-awning::after { content: ""; position: absolute; left: 0; right: 0; bottom: -18px; height: 14px;
  background: radial-gradient(circle at 14px 0, #ff9fb6 13px, transparent 14px) 0 0 / 112px 14px repeat-x,
              radial-gradient(circle at 70px 0, #fffaf0 13px, transparent 14px) 0 0 / 112px 14px repeat-x; }
.mk-sign { position: absolute; left: 50%; top: 10px; transform: translateX(-50%); background: #c99a6a; color: #fffaf0;
  border: 4px solid #5b3b2f; padding: 6px 22px; font-family: var(--display); font-size: 24px; white-space: nowrap;
  text-shadow: 0 2px 0 #5b3b2f; box-shadow: 0 4px 0 rgba(91,59,47,.25); }
.mk-close { position: absolute; right: max(14px, env(safe-area-inset-right)); top: 10px; background: #fffaf0; border: 4px solid #5b3b2f;
  font-family: var(--display); font-size: 18px; padding: 6px 14px; box-shadow: 0 4px 0 #5b3b2f; z-index: 2; }
.mk-close:active, .mk-tab:active, .mk-slot:active, .mk-btn:active { transform: translateY(3px); box-shadow: 0 1px 0 #5b3b2f; }
.mk-main { display: grid; grid-template-columns: minmax(300px, 38%) 1fr; gap: 14px; padding: 30px max(16px, env(safe-area-inset-right)) 0 max(16px, env(safe-area-inset-left)); min-height: 0; }
.mk-left { position: relative; display: flex; flex-direction: column; justify-content: flex-end; align-items: center; min-height: 0; }
.mk-bubble { position: relative; align-self: stretch; background: #fffdf4; border: 4px solid #5b3b2f; padding: 12px 14px 22px; margin-bottom: 18px;
  box-shadow: 0 5px 0 rgba(91,59,47,.2); min-height: 150px; display: flex; flex-direction: column; gap: 8px; }
.mk-bubble::after { content: ""; position: absolute; bottom: -20px; left: 50%; width: 20px; height: 20px; background: #fffdf4;
  border-right: 4px solid #5b3b2f; border-bottom: 4px solid #5b3b2f; transform: translateX(-50%) rotate(45deg) translate(-6px, -6px); }
.mk-who { font-family: var(--display); font-size: 14px; color: #a87848; }
.mk-say { font-size: 19px; line-height: 1.3; min-height: 50px; }
.mk-facts { font-size: 15px; color: var(--ink-soft); display: flex; flex-wrap: wrap; gap: 4px 14px; }
.mk-acts { display: flex; gap: 8px; flex-wrap: wrap; }
.mk-btn { background: var(--good); color: #fff; border: 4px solid #5b3b2f; font-family: var(--display); font-size: 18px; padding: 8px 14px; box-shadow: 0 4px 0 #5b3b2f; }
.mk-btn.o { background: var(--accent); }
.mk-btn[disabled] { opacity: .45; }
.mk-keeper { width: min(230px, 62%); display: block; margin-bottom: -6px; position: relative; z-index: 1; }
.mk-right { display: flex; flex-direction: column; min-height: 0; }
.mk-tabs { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 10px; }
.mk-tab { background: #e8c48f; border: 4px solid #5b3b2f; font-family: var(--display); font-size: 17px; padding: 6px 12px; box-shadow: 0 4px 0 #5b3b2f; display: flex; align-items: center; gap: 6px; }
.mk-tab img { width: 26px; }
.mk-tab.on { background: #ffd860; }
.mk-shelf { flex: 1; min-height: 0; overflow: auto; background: repeating-linear-gradient(180deg, transparent 0 138px, #8a5a39 138px 142px) 0 6px / 100% 142px local, #b98c4c; border: 4px solid #5b3b2f; padding: 10px;
  display: grid; grid-template-columns: repeat(auto-fill, minmax(112px, 1fr)); grid-auto-rows: 132px; gap: 10px 8px; align-content: start;
  box-shadow: inset 0 0 0 4px #a87444; -webkit-overflow-scrolling: touch; }
.mk-slot { position: relative; background: #e2b97d; border: 3px solid #7a4d27; box-shadow: inset 0 -12px 0 #c99a6a, 0 3px 0 #5b3b2f;
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px; padding: 6px 4px 8px; }
.mk-slot .it { width: 58px; }
.mk-slot.lock .it { filter: brightness(0) opacity(.3); }
.mk-slot.pick { background: #fff3a8; border-color: #e57a3e; }
.mk-slot.pick .it { animation: bob 1s ease-in-out infinite; }
.mk-tag { background: #fffdf4; border: 2px solid #5b3b2f; font-family: var(--display); font-size: 15px; padding: 1px 8px; white-space: nowrap; }
.mk-tag img.coin { width: 16px; vertical-align: -2px; }
.mk-badge { position: absolute; top: 4px; right: 4px; background: var(--water); color: #fff; border: 2px solid #5b3b2f; font-family: var(--display); font-size: 14px; padding: 0 6px; }
.mk-badge.ok { background: var(--good); }
.mk-empty { grid-column: 1 / -1; align-self: center; text-align: center; color: #fffdf4; font-family: var(--display); font-size: 18px; padding: 30px 10px; text-shadow: 0 2px 0 #5b3b2f; }
.mk-counter { position: relative; z-index: 2; height: 74px; margin-top: 0; background: repeating-linear-gradient(180deg, #c99a6a 0 16px, #b8864f 16px 18px);
  border-top: 4px solid #5b3b2f; box-shadow: inset 0 6px 0 #dcae76; display: flex; align-items: center; gap: 12px;
  padding: 0 max(16px, env(safe-area-inset-right)) env(safe-area-inset-bottom, 0) max(16px, env(safe-area-inset-left)); }
.mk-coins { background: #fffdf4; border: 4px solid #5b3b2f; font-family: var(--display); font-size: 24px; padding: 4px 14px; display: flex; align-items: center; gap: 6px; box-shadow: 0 4px 0 #5b3b2f; }
.mk-coins img.coin { width: 28px; }
.mk-coins.shake { animation: mkshake .35s; }
@keyframes mkshake { 25% { transform: translateX(-4px); } 75% { transform: translateX(4px); } }
.mk-hint { color: #fffdf4; font-size: 15px; text-shadow: 0 2px 0 #5b3b2f; }
.mk-minus { position: fixed; z-index: 60; pointer-events: none; font-family: var(--display); font-size: 30px; color: #d63650; text-shadow: 0 2px 0 #fffdf4, 0 -2px 0 #fffdf4, 2px 0 0 #fffdf4, -2px 0 0 #fffdf4; animation: up 1.1s ease-out forwards; }
.mk-minus.plus { color: var(--good); }
@media (max-width: 760px), (orientation: portrait) {
  .mk-main { grid-template-columns: 1fr; grid-template-rows: auto 1fr; }
  .mk-left { flex-direction: row; align-items: flex-end; gap: 8px; }
  .mk-keeper { width: 120px; order: -1; }
  .mk-bubble { flex: 1; margin-bottom: 8px; min-height: 120px; }
  .mk-bubble::after { left: -14px; bottom: 30px; transform: rotate(135deg); }
  .mk-sign { font-size: 18px; left: 16px; transform: none; }
}
</style>`);

// ---------------- talking ----------------
let mk = null;          // state of the open market: { tab, pick, penIndex, typeT, blinkT, moodT }
function keeperFace(f) { const k = document.querySelector(".mk-keeper"); if (k) k.src = pxURL(f); }
function blip() {
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const o = actx.createOscillator(), g = actx.createGain(), t = actx.currentTime;
    o.type = "square"; o.frequency.value = 380 + Math.random() * 160;
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.04, t + .005); g.gain.exponentialRampToValueAtTime(.0001, t + .05);
    o.connect(g).connect(actx.destination); o.start(t); o.stop(t + .06);
  } catch (e) {}
}
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
// The keeper says something: text types out letter by letter with little voice blips.
function say(text, mood) {
  const el = document.querySelector(".mk-say"); if (!el || !mk) return;
  clearInterval(mk.typeT); clearTimeout(mk.moodT);
  if (calm()) { el.textContent = text; keeperFace(mood === "happy" ? "keeper_happy" : "keeper"); return; }
  let i = 0; el.textContent = "";
  mk.typeT = setInterval(() => {
    i++; el.textContent = text.slice(0, i);
    if (mood !== "happy") keeperFace(i % 4 < 2 ? "keeper_talk" : "keeper");
    if (i % 3 === 1 && text[i - 1] !== " ") blip();
    if (i >= text.length) { clearInterval(mk.typeT); keeperFace(mood === "happy" ? "keeper_happy" : "keeper"); }
  }, 30);
  if (mood === "happy") { keeperFace("keeper_happy"); mk.moodT = setTimeout(() => keeperFace("keeper"), 1600); }
}
function startBlink() {
  clearTimeout(mk.blinkT);
  const go = () => { mk.blinkT = setTimeout(() => {
    const k = document.querySelector(".mk-keeper");
    if (k && k.src === pxURL("keeper")) { keeperFace("keeper_blink"); setTimeout(() => { const k2 = document.querySelector(".mk-keeper"); if (k2 && k2.src === pxURL("keeper_blink")) keeperFace("keeper"); }, 140); }
    if (mk) go();
  }, 2400 + Math.random() * 2600); };
  go();
}
function moneyFly(text, plus) {
  const c = document.querySelector(".mk-coins"); if (!c) return;
  const r = c.getBoundingClientRect(), f = document.createElement("div");
  f.className = "mk-minus" + (plus ? " plus" : ""); f.textContent = text;
  f.style.left = (r.left + r.width / 2 - 24) + "px"; f.style.top = (r.top - 36) + "px";
  document.body.appendChild(f); setTimeout(() => f.remove(), 1100);
  c.classList.remove("shake"); void c.offsetWidth; c.classList.add("shake");
}
const pick1 = a => a[Math.floor(Math.random() * a.length)];

// ---------------- what is on the shelves ----------------
const TABS = [["seeds", "sprout", "Seeds"], ["tools", "fert", "Tools"], ["animals", "chicken", "Animals"], ["decor", "tree", "Decor"], ["sell", "coin", "Sell"]];
// a pen that can take one more of this animal: the empty pen the player tapped, else a pen of the same kind with room, else any empty pen
const many = a => /s$|^sheep$/i.test(a.name) ? a.name.toLowerCase() : a.name.toLowerCase() + "s";
function penFor(f, id) {
  if (mk.penIndex != null && f.pens[mk.penIndex] && !f.pens[mk.penIndex].a) return mk.penIndex;
  const same = f.pens.findIndex(p => p.a === id && herd(p) < MAX_HERD);
  return same >= 0 ? same : f.pens.findIndex(p => !p.a);
}
function shelfItems() {
  const f = mine(), L = levelOf(f.xp), seeds = f.seeds || {};
  if (mk.tab === "seeds") return CROPS.map(c => ({ id: c.id, pic: px(c.id, 0, "it"), lock: c.lvl > L, lvl: c.lvl, price: c.cost, have: seeds[c.id] || 0 }));
  if (mk.tab === "tools") return [{ id: "fert", pic: px("fert", 0, "it"), price: FERT_COST, have: f.fert || 0 }, { id: "spray", pic: px("spray", 0, "it"), price: SPRAY_COST, have: f.spray || 0 }];
  if (mk.tab === "animals") return ANIMALS.map(a => ({ id: a.id, pic: anPx(a, 0, "it"), lock: a.lvl > L, lvl: a.lvl, price: a.cost, have: ownedOf(f, a.id) }));
  if (mk.tab === "decor") return DECOR.map(d => ({ id: d.id, pic: pxEm(d.em, 0, "it"), price: d.cost, owned: f.decor.includes(d.id) }));
  return Object.entries(f.barn).filter(([k, n]) => n > 0 && ALL_ITEMS[k]).map(([k, n]) => ({ id: k, pic: icon(k, 0).replace('class="px ', 'class="px it ') || "", price: ALL_ITEMS[k].sell, have: n }));
}
function slotHTML(it) {
  const tag = it.lock ? `Lv ${it.lvl}` : `${COIN()}${it.price}`;
  const badge = mk.tab === "decor" ? (it.owned ? `<span class="mk-badge ok">✓</span>` : "") : it.have ? `<span class="mk-badge">×${it.have}</span>` : "";
  return `<button class="mk-slot ${it.lock ? "lock" : ""} ${mk.pick === it.id ? "pick" : ""}" data-mk="${it.id}">${badge}${it.pic}<span class="mk-tag">${tag}</span></button>`;
}
function drawShelf() {
  const items = shelfItems(), sh = document.querySelector(".mk-shelf"); if (!sh) return;
  sh.innerHTML = items.length ? items.map(slotHTML).join("")
    : `<div class="mk-empty">Your barn is empty.<br>Harvest crops and collect from animals, then bring them here!</div>`;
  sh.querySelectorAll("[data-mk]").forEach(b => b.onclick = ev => choose(b.dataset.mk, ev));
}
function drawCoins() { const c = document.querySelector(".mk-coins span"); if (c) c.textContent = mine().coins; }
function drawTabs() { document.querySelectorAll(".mk-tab").forEach(b => b.classList.toggle("on", b.dataset.tab === mk.tab)); }

// facts line + buttons in the bubble for the item picked
function setActs(facts, acts) {
  const fEl = document.querySelector(".mk-facts"), aEl = document.querySelector(".mk-acts"); if (!fEl) return;
  fEl.innerHTML = facts || "";
  aEl.innerHTML = (acts || []).map((a, i) => `<button class="mk-btn ${a.o ? "o" : ""}" data-a="${i}" ${a.off ? "disabled" : ""}>${a.label}</button>`).join("");
  aEl.querySelectorAll("[data-a]").forEach(b => b.onclick = ev => acts[+b.dataset.a].go(ev));
}
function greet() {
  const f = mine();
  const lines = {
    seeds: [`Hello, ${f.name}! Fresh seeds today. Tap one to see it.`, `Welcome, ${f.name}! What will you grow today?`],
    tools: ["Fertilizer makes plants grow 2x faster. Bug spray sends bugs away! Tap one.", "Every good farmer needs fertilizer and bug spray. Tap one!"],
    animals: ["Looking for a new friend for your farm? Tap an animal!", "My animals are very friendly. Pick one! Need room? You can sell one back to me."],
    decor: ["Make your farm pretty! Your friends will see it.", "Pretty things for a pretty farm. Tap one!"],
    sell: barnCount(f) ? ["Got something for me? I buy everything!", `Let's see your barn, ${f.name}. Tap a thing to sell it.`]
      : ["Your barn is empty. Come back with crops!"],
  }[mk.tab];
  mk.pick = null; say(pick1(lines)); setActs("", []);
}
function choose(id, ev) {
  mk.pick = id; drawShelf();
  const f = mine(), L = levelOf(f.xp), T = mk.tab;
  if (T === "seeds") {
    const c = byId(CROPS, id), have = (f.seeds || {})[id] || 0;
    if (c.lvl > L) { say(`${c.name}? Come back when you are Level ${c.lvl}!`); return setActs("", []); }
    const can = n => f.coins >= c.cost * n;
    say(pick1([`${c.name}! It grows in ${fmt(c.time * 1000)}. I'll buy it back for ${c.sell} coins.`, `${c.name} seeds, only ${c.cost} coins. Ready in ${fmt(c.time * 1000)}!`]));
    setActs(`<span>${COIN()}${c.cost} a seed</span><span>⏱ ${fmt(c.time * 1000)}</span><span>Sells for ${c.sell}</span><span>You have ${have}</span>`,
      [{ label: `Buy 1 · ${c.cost}`, off: !can(1), go: e => buySeed(c, 1, e) }, { label: `Buy 5 · ${c.cost * 5}`, o: 1, off: !can(5), go: e => buySeed(c, 5, e) }]);
  } else if (T === "tools" && id === "spray") {
    const can = n => f.coins >= SPRAY_COST * n;
    say(pick1([`Bug spray! When a little bug sits on your plant, it grows slowly. Tap the plant to spray it away.`, `Bugs love plants! One spray sends one bug away. Only ${SPRAY_COST} coins!`]));
    setActs(`<span>${COIN()}${SPRAY_COST} a bottle</span><span>🐛 Sends a bug away</span><span>You have ${f.spray || 0}</span>`,
      [{ label: `Buy 1 · ${SPRAY_COST}`, off: !can(1), go: e => buySpray(1, e) }, { label: `Buy 5 · ${SPRAY_COST * 5}`, o: 1, off: !can(5), go: e => buySpray(5, e) }]);
  } else if (T === "tools") {
    const can = n => f.coins >= FERT_COST * n;
    say(pick1([`Fertilizer! Give one bag to a growing plant and it grows 2x faster.`, `One bag for one plant. It grows 2x faster. Only ${FERT_COST} coins!`]));
    setActs(`<span>${COIN()}${FERT_COST} a bag</span><span>🧴 Plants grow 2x faster</span><span>You have ${f.fert || 0}</span>`,
      [{ label: `Buy 1 · ${FERT_COST}`, off: !can(1), go: e => buyFert(1, e) }, { label: `Buy 5 · ${FERT_COST * 5}`, o: 1, off: !can(5), go: e => buyFert(5, e) }]);
  } else if (T === "animals") {
    const a = byId(ANIMALS, id), pr = PRODUCTS[a.prod];
    if (a.lvl > L) { say(`The ${a.name.toLowerCase()} needs a bigger farm. Come back at Level ${a.lvl}!`); return setActs("", []); }
    const free = penFor(f, a.id), joins = free >= 0 && f.pens[free].a;
    say(free < 0 ? `No room! A pen holds ${MAX_HERD} of the same animal. Buy a new pen on your farm first.`
      : joins ? `One more? It can live with your ${many(a)}. A pen holds ${MAX_HERD}!`
      : `A lovely ${a.name.toLowerCase()}! It gives you ${pr.name.toLowerCase()} every ${fmt(a.time * 1000)}.`);
    const own = ownedOf(f, a.id);
    setActs(`<span>${COIN()}${a.cost}</span><span>Gives ${icon(a.prod, 22)} ${pr.name}</span><span>⏱ ${fmt(a.time * 1000)}</span>${own ? `<span>You have ${own}</span>` : ""}`,
      [{ label: `Buy · ${a.cost}`, off: free < 0 || f.coins < a.cost, go: e => buyAnimal(a, e) },
       ...(own ? [{ label: `Sell 1 · ${sellBack(a)}`, o: 1, go: () => askSellAnimal(a) }] : [])]);
  } else if (T === "decor") {
    const d = byId(DECOR, id), own = f.decor.includes(id);
    say(own ? `You have a ${d.name.toLowerCase()} already. One more looks nice, but the magic doesn't double!` : `${d.name}! It looks great and helps your farm: ${d.tip.toLowerCase()}.`);
    setActs(`<span>${COIN()}${d.cost}</span><span>✨ ${d.tip}</span>${own ? "<span>✓ You have one</span>" : ""}`,
      [{ label: `Buy · ${d.cost}`, off: f.coins < d.cost, go: e => buyDecor(d, e) }]);
  } else {
    const it = ALL_ITEMS[id], n = f.barn[id] || 0;
    if (!n) return greet();
    say(pick1([`Ooh, ${it.name.toLowerCase()}! I'll pay ${it.sell} coins each.`, `Nice ${it.name.toLowerCase()}! ${it.sell} coins each. Deal?`]));
    const sb = Math.round(buffOf(f, "sell") * 100);
    setActs(`<span>${COIN()}${it.sell} each</span>${sb ? `<span>✨ +${sb}% from decorations</span>` : ""}<span>You have ${n}</span>`,
      [{ label: `Sell 1 · ${sellFor(f, it, 1)}`, go: e => sellItem(id, 1, e) }, ...(n > 1 ? [{ label: `Sell all · ${sellFor(f, it, n)}`, o: 1, go: e => sellItem(id, n, e) }] : [])]);
  }
}
function noMoney(n) {
  beep("no"); say(`Oh no, you need ${n} coins. Sell me something first!`);
}
function thanks(cost, ev, line) {
  beep("coin"); burstAt(ev); moneyFly(`-${cost}`); save(); render(); drawCoins(); say(line, "happy");
}
function buySeed(c, n, ev) {
  const f = mine();
  if (f.coins < c.cost * n) return noMoney(c.cost * n);
  f.coins -= c.cost * n; f.seeds = f.seeds || {}; f.seeds[c.id] = (f.seeds[c.id] || 0) + n;
  thanks(c.cost * n, ev, pick1([`Thank you! ${n} ${c.name.toLowerCase()} seed${n > 1 ? "s" : ""}. Tap an empty plot to plant!`, `Here you go! Happy planting!`]));
  choose(c.id); say(`Thank you! You have ${f.seeds[c.id]} ${c.name.toLowerCase()} seed${f.seeds[c.id] > 1 ? "s" : ""} now. Tap an empty plot to plant!`, "happy");
}
function buyFert(n, ev) {
  const f = mine();
  if (f.coins < FERT_COST * n) return noMoney(FERT_COST * n);
  f.coins -= FERT_COST * n; f.fert = (f.fert || 0) + n;
  thanks(FERT_COST * n, ev); choose("fert");
  say(`Thank you! You have ${f.fert} bag${f.fert > 1 ? "s" : ""} now. Tap 🧴 Fertilizer on your farm, then tap a plant.`, "happy");
}
// selling an animal back to Beary: half of its price; it goes to live on Beary's farm
const sellBack = a => Math.floor(a.cost / 2);
const ownedOf = (f, id) => f.pens.reduce((s, p) => s + (p.a === id ? herd(p) : 0), 0);
function askSellAnimal(a) {
  say(`Sell one ${a.name.toLowerCase()} to me for ${sellBack(a)} coins? Don't worry, it will be happy on my farm!`);
  setActs(`<span>${COIN()}${sellBack(a)}</span><span>You have ${ownedOf(mine(), a.id)}</span>`,
    [{ label: `Yes, sell · ${sellBack(a)}`, go: e => sellAnimal(a, e) }, { label: "No, keep it", o: 1, go: () => choose(a.id) }]);
}
function sellAnimal(a, ev) {
  const f = mine(), now = Date.now();
  // take it from the smallest pen of this kind, so a pen empties sooner for a new kind of animal
  let slot = -1;
  f.pens.forEach((p, i) => { if (p.a === a.id && (slot < 0 || herd(p) < herd(f.pens[slot]))) slot = i; });
  if (slot < 0) return choose(a.id);
  const pen = f.pens[slot], info = animalInfo(pen, now, f), n = herd(pen);
  let kept = "";
  if (info && !info.hungry && info.ready) { addBarn(f, a.prod, n); pen.f = 0; kept = ` I put your ${PRODUCTS[a.prod].name.toLowerCase()} in your barn.`; }
  const got = sellBack(a);
  if (n > 1) pen.n = n - 1; else f.pens[slot] = { a: "" };
  f.coins += got;
  beep("coin"); burstAt(ev); moneyFly(`+${got}`, true); save(); render(); drawCoins();
  const left = ownedOf(f, a.id);
  if (left) choose(a.id); else { mk.pick = null; drawShelf(); setActs("", []); }
  say(`Thank you! ${got} coins for you. Bye bye, little ${a.name.toLowerCase()}!${kept}${n > 1 ? "" : " Now you have an empty pen for a new friend."}`, "happy");
}
function buySpray(n, ev) {
  const f = mine();
  if (f.coins < SPRAY_COST * n) return noMoney(SPRAY_COST * n);
  f.coins -= SPRAY_COST * n; f.spray = (f.spray || 0) + n;
  thanks(SPRAY_COST * n, ev); choose("spray");
  say(`Thank you! You have ${f.spray} bottle${f.spray > 1 ? "s" : ""} now. See a bug on a plant? Just tap the plant!`, "happy");
}
function buyAnimal(a, ev) {
  const f = mine(), slot = penFor(f, a.id);
  if (slot < 0) return say(`No room! A pen holds ${MAX_HERD} of the same animal. Buy a new pen on your farm first.`);
  if (f.coins < a.cost) return noMoney(a.cost);
  const pen = f.pens[slot], joins = !!pen.a;
  f.coins -= a.cost; mk.penIndex = null;
  if (joins) pen.n = herd(pen) + 1;
  else f.pens[slot] = { a: a.id, f: 0 };
  thanks(a.cost, ev); choose(a.id);
  say(joins ? `Thank you! Now you have ${pen.n} ${many(a)} in one pen. More friends, more ${PRODUCTS[a.prod].name.toLowerCase()}!`
    : `Thank you! Your ${a.name.toLowerCase()} is waiting in its pen. Feed it with corn!`, "happy");
}
function buyDecor(d, ev) {
  const f = mine();
  if (f.decor.length >= 24) return say("Your farm is full of decorations already!");
  if (f.coins < d.cost) return noMoney(d.cost);
  f.coins -= d.cost; f.decor.push(d.id);
  thanks(d.cost, ev); choose(d.id); say(`Thank you! Your ${d.name.toLowerCase()} is on your farm now.`, "happy");
}
function sellItem(id, n, ev) {
  const f = mine(), it = ALL_ITEMS[id]; n = Math.min(n, f.barn[id] || 0); if (!n) return;
  const got = sellFor(f, it, n);
  f.barn[id] -= n; if (!f.barn[id]) delete f.barn[id]; f.coins += got;
  beep("coin"); burstAt(ev); moneyFly(`+${got}`, true); save(); render(); drawCoins();
  if (f.barn[id]) choose(id); else { mk.pick = null; drawShelf(); setActs("", []); }
  say(pick1([`Thank you! Here are ${got} coins.`, `Great ${it.name.toLowerCase()}! ${got} coins for you.`]), "happy");
}

// ---------------- open / close ----------------
function openMarket(tab, penIndex) {
  closeModal();
  mk = { tab: tab || "seeds", pick: null, penIndex: penIndex != null ? penIndex : null };
  $("#modal").innerHTML = `<div class="market">
    <div class="mk-awning"><div class="mk-sign">${esc(KEEPER.stall)}</div><button class="mk-close" data-mkclose>✕ Back to farm</button></div>
    <div class="mk-main">
      <div class="mk-left">
        <div class="mk-bubble"><div class="mk-who">${esc(KEEPER.name)}</div><div class="mk-say"></div><div class="mk-facts"></div><div class="mk-acts"></div></div>
        <img class="px mk-keeper" src="${pxURL("keeper")}" alt="${esc(KEEPER.name)}">
      </div>
      <div class="mk-right">
        <div class="mk-tabs">${TABS.map(([k, pic, l]) => `<button class="mk-tab" data-tab="${k}">${px(pic)}${l}</button>`).join("")}</div>
        <div class="mk-shelf"></div>
      </div>
    </div>
    <div class="mk-counter"><div class="mk-coins">${COIN()}<span></span></div><div class="mk-hint">Tap a thing on the shelf to ask ${esc(KEEPER.name)} about it.</div></div>
  </div>`;
  document.querySelector("[data-mkclose]").onclick = closeMarket;
  document.querySelectorAll(".mk-tab").forEach(b => b.onclick = () => { if (mk.tab === b.dataset.tab) return; mk.tab = b.dataset.tab; drawTabs(); drawShelf(); greet(); });
  // modalFn is called when farm data changes (e.g. another tab): refresh shelf and coins, keep the talk
  modalFn = () => { if (!mk) return; drawShelf(); drawCoins(); };
  drawTabs(); drawShelf(); drawCoins(); startBlink();
  if (penIndex != null && mk.tab === "animals") { mk.pick = null; say("An empty pen! Which animal would you like?"); setActs("", []); }
  else greet();
}
function closeMarket() {
  if (mk) { clearInterval(mk.typeT); clearTimeout(mk.blinkT); clearTimeout(mk.moodT); }
  mk = null; closeModal();
}
// the old list screens now open the market
openShop = (tab, penIndex) => openMarket(tab, penIndex);
openBarn = () => openMarket("sell");
