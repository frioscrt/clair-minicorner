/* Sunny Farm sky: day and night that follow the real clock, rain now and then
   (rain waters thirsty plants on your own farm), and animals that blink.
   For testing, the address can force a time or the rain: index.html?hour=21&rain=1 */
"use strict";
(() => {
  const Q = new URLSearchParams(location.search);
  const forceHour = Q.has("hour") ? +Q.get("hour") : null, forceRain = Q.get("rain");

  // ---------- pixel art: moon, cloud, closed eyes ----------
  Object.assign(PAL, { N: "#fff6c8", Z: "#e9ddb0", C: "#ffffff", X: "#dfe8f2", V: "#b9c6d6" });
  Object.assign(ART, {
    moon: `
....kkkk....
..kkNNNNk...
.kNNNNkk....
.kNNNk......
kNNNk.......
kNNZk.......
kNNNk.......
kNZNNk......
.kNNNNkk....
.kNNNNNNk...
..kkNNNNNk..
....kkkkk...`,
    cloud: `
.......kkkk.........
.....kkCCCCkk.......
....kCCCCCCCCk.kkk..
..kkCCCCCCCCCkkCCCk.
.kCCCCCCCCCCCCCCCCCk
kCCCCCCCCCCCCCCCCCXk
kXCCCCCCCCCCCCCCXXVk
.kXXXCCCCCCXXXXXXVk.
..kkkkkkkkkkkkkkkk..`,
  });
  // closed-eye copies of the animals: [x, y, letter] pixels to change
  const BLINK = {
    chicken: [[8, 6, "k"]],
    cow: [[10, 6, "k"]],
    sheep: [[13, 6, "K"]],
    pig: [[11, 6, "k"]],
    llama: [[13, 4, "k"]],
    unicorn: [[12, 5, "k"]],
  };
  const blinkSrc = {};   // normal picture url -> closed-eye url
  Object.entries(BLINK).forEach(([name, dots]) => {
    const rows = ART[name].split("\n");
    const off = rows[0] === "" ? 1 : 0;
    dots.forEach(([x, y, ch]) => { const r = rows[y + off]; rows[y + off] = r.slice(0, x) + ch + r.slice(x + 1); });
    ART[name + "_blink"] = rows.join("\n");
    blinkSrc[pxURL(name)] = pxURL(name + "_blink");
  });

  // ---------- styles ----------
  document.head.insertAdjacentHTML("beforeend", `<style>
  body { position: relative; }
  .skydeco { position: absolute; left: 0; right: 0; top: 0; height: 212px; pointer-events: none; z-index: -1; overflow: hidden; }
  .skydeco .star { position: absolute; width: 3px; height: 3px; background: #fff6c8; box-shadow: 0 0 0 1px rgba(255,246,200,.25); animation: tw 2.4s steps(2) infinite; }
  @keyframes tw { 50% { opacity: .25; } }
  .skydeco .moon { position: absolute; top: 74px; left: 34%; width: 48px; image-rendering: pixelated; }
  .skydeco .cloud { position: absolute; width: 120px; image-rendering: pixelated; animation: drift 60s linear infinite; }
  @keyframes drift { from { transform: translateX(-160px); } to { transform: translateX(110vw); } }
  .shade { position: fixed; inset: 0; pointer-events: none; z-index: 15; mix-blend-mode: multiply; transition: background 2s; }
  .rain { position: fixed; inset: 0; pointer-events: none; z-index: 16; image-rendering: pixelated; opacity: 0; transition: opacity 1.5s; }
  .rain.on { opacity: 1; }
  .rain i { position: absolute; inset: -128px 0 0 0; background-size: 96px 128px; animation: pour .45s linear infinite; }
  .rain i + i { background-size: 64px 96px; animation-duration: .7s; opacity: .6; }
  @keyframes pour { to { transform: translateY(128px); } }
  .top { position: relative; z-index: 17; }
  body.dawn { background: linear-gradient(#ffd6c9 0 60px, #ffe2cf 60px 120px, #ffeedd 120px 170px, #fff6ea 170px 212px, #7fbf63 212px 216px, transparent 216px) no-repeat, var(--t-grass) 0 0 / 128px 128px, #a8dc84; }
  body.dusk { background: linear-gradient(#f7a98f 0 60px, #fbbf98 60px 120px, #fdd3a4 120px 170px, #ffe6b8 170px 212px, #7fbf63 212px 216px, transparent 216px) no-repeat, var(--t-grass) 0 0 / 128px 128px, #a8dc84; }
  body.night { background: linear-gradient(#1f2550 0 60px, #29306a 60px 120px, #343c7e 120px 170px, #424a90 170px 212px, #7fbf63 212px 216px, transparent 216px) no-repeat, var(--t-grass) 0 0 / 128px 128px, #a8dc84; }
  body.wet:not(.night) { background: linear-gradient(#b7c4d2 0 60px, #c3cfdb 60px 120px, #cfd9e3 120px 170px, #dbe3eb 170px 212px, #7fbf63 212px 216px, transparent 216px) no-repeat, var(--t-grass) 0 0 / 128px 128px, #a8dc84; }
  @media (prefers-reduced-motion: reduce) { .rain i, .skydeco .cloud, .skydeco .star { animation: none; } }
  </style>`);

  // ---------- layers ----------
  const deco = document.createElement("div"); deco.className = "skydeco"; document.body.prepend(deco);
  const shade = document.createElement("div"); shade.className = "shade"; document.body.appendChild(shade);
  const rain = document.createElement("div"); rain.className = "rain"; document.body.appendChild(rain);
  // rain tile: little pixel streaks, drawn once
  function dropTile(w, h, n, seed) {
    const cv = document.createElement("canvas"); cv.width = w; cv.height = h; const c = cv.getContext("2d");
    let s = seed; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
    for (let i = 0; i < n; i++) {
      const x = Math.floor(r() * w), y = Math.floor(r() * h);
      c.fillStyle = "rgba(220,240,255,.9)"; c.fillRect(x, y, 1, 4);
      c.fillStyle = "rgba(143,205,245,.9)"; c.fillRect(x, y + 4, 1, 2);
    }
    return cv.toDataURL();
  }
  rain.innerHTML = `<i style="background-image:url(${dropTile(48, 64, 7, 5)})"></i><i style="background-image:url(${dropTile(32, 48, 4, 9)})"></i>`;

  // ---------- clock ----------
  function hourNow() {
    if (forceHour !== null && !isNaN(forceHour)) return forceHour;
    const d = new Date(); return d.getHours() + d.getMinutes() / 60;
  }
  function phase(h) {
    if (h >= 5 && h < 7) return "dawn";
    if (h >= 7 && h < 17) return "day";
    if (h >= 17 && h < 19) return "dusk";
    return "night";
  }
  const SHADE = { dawn: "rgba(255,200,190,.18)", day: "transparent", dusk: "rgba(255,170,110,.22)", night: "rgba(60,70,150,.36)" };

  // Rain: the same for everyone, worked out from the clock. Each 40-minute block has a 30% chance
  // of a 7-minute shower starting somewhere in it.
  const hash = n => { let t = Math.imul(n ^ 0x9e3779b9, 0x85ebca6b); t ^= t >>> 13; t = Math.imul(t, 0xc2b2ae35); t ^= t >>> 16; return (t >>> 0) / 4294967296; };
  const BLOCK = 40 * 60000, SHOWER = 7 * 60000;
  function raining(now) {
    if (forceRain === "1") return true;
    if (forceRain === "0") return false;
    const b = Math.floor(now / BLOCK);
    if (hash(b) >= 0.3) return false;
    const start = b * BLOCK + Math.floor(hash(b + 7777) * (BLOCK - SHOWER));
    return now >= start && now < start + SHOWER;
  }

  let lastPhase = "", lastRain = null, toldRain = false;
  function drawSky(ph, wet) {
    let h = "";
    if (ph === "night") {
      let s = 3; const r = () => (s = (s * 16807) % 2147483647) / 2147483647;
      for (let i = 0; i < 26; i++) h += `<span class="star" style="left:${(r() * 100).toFixed(1)}%;top:${Math.floor(r() * 190)}px;animation-delay:-${(r() * 2.4).toFixed(1)}s"></span>`;
      if (!wet) h += `<img class="moon" src="${pxURL("moon")}" alt="">`;
    }
    if (wet) [[70, 0], [118, -18], [92, -40]].forEach(([top, d], k) => {
      h += `<img class="cloud" src="${pxURL("cloud")}" alt="" style="top:${top}px;width:${140 - k * 20}px;animation-delay:${d}s;animation-duration:${50 + k * 15}s">`;
    });
    deco.innerHTML = h;
  }
  function waterWithRain() {
    try {
      if (!me || viewing !== me) return;
      const f = mine(), now = Date.now(); let n = 0;
      f.plots.forEach(p => { const i = cropInfo(p, now); if (i && i.thirsty && !i.ready) { settle(p, now); p.w = true; p.t = now; n++; } });
      if (n) { save(); render(); }
      if (!toldRain) { toldRain = true; toast(n ? `🌧 It's raining! ${n} plant${n > 1 ? "s" : ""} got water 💧` : "🌧 It's raining! Your plants get water for free 💧"); }
    } catch (e) {}
  }
  function update() {
    const ph = phase(hourNow()), wet = raining(Date.now());
    if (ph !== lastPhase || wet !== lastRain) {
      ["dawn", "day", "dusk", "night"].forEach(c => document.body.classList.toggle(c, c === ph));
      document.body.classList.toggle("wet", wet);
      shade.style.background = wet && ph === "day" ? "rgba(120,135,160,.18)" : SHADE[ph];
      rain.classList.toggle("on", wet);
      drawSky(ph, wet);
      if (window.Sound && Sound.setRain) Sound.setRain(wet);
      if (!wet) toldRain = false;
      lastPhase = ph; lastRain = wet;
    }
    if (wet) waterWithRain();
  }
  update();
  setInterval(update, 5000);

  // ---------- blinking ----------
  function blinkOne() {
    if (document.hidden) return;
    const imgs = [...document.querySelectorAll(".pen img.px")].filter(im => blinkSrc[im.getAttribute("src")]);
    if (!imgs.length) return;
    const im = imgs[Math.floor(Math.random() * imgs.length)], open = im.getAttribute("src");
    im.setAttribute("src", blinkSrc[open]);
    setTimeout(() => { if (im.getAttribute("src") === blinkSrc[open]) im.setAttribute("src", open); }, 150);
  }
  (function loop() { setTimeout(() => { blinkOne(); loop(); }, 700 + Math.random() * 1600); })();

  window.FarmSky = { raining, phase, hourNow };
})();
