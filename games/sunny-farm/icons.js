/* Sunny Farm small pixel icons for buttons, titles and messages, and a helper that swaps
 emoji in text for pixel pictures. Same rules as pixel.js: one letter per pixel. */
"use strict";
Object.assign(ART, {
  i_basket: `
.....kkkk.....
....k....k....
...k......k...
..k........k..
kkkkkkkkkkkkkk
kffffffffffffk
.kfbfbfbfbfbk.
.kbfbfbfbfbfk.
.kfbfbfbfbfbk.
..kbfbfbfbfk..
..kfffffffk...
...kkkkkkkk...`,
  i_stall: `
kkkkkkkkkkkkkk
kRWRWRWRWRWRWk
kRWRWRWRWRWRWk
.kRkWkRkWkRkk.
..k........k..
..k........k..
..k.oo..rr.k..
kkkkkkkkkkkkkk
kffffffffffffk
kfbbbbbbbbbbfk
kffffffffffffk
kkkkkkkkkkkkkk`,
  i_friends: `
...kkk....kkk.
..kSSSk..kSSSk
..kkSkk..kkSkk
..kSSSk..kSSSk
...kkk....kkk.
..kkkkk..kkkkk
.krrrrrk.kaaak
.krrrrrkkaaaak
.krrrrrk.kaaak
..kkkkk..kkkkk
..k.k.....k.k.
..kkk.....kkk.`,
  i_mail: `
..kkkkkkkk....
.kaaaaaaaak.kk
kaaaaaaaaaakrk
kaAAAAAAAAakrk
kaAkkkkkkAakrk
kaAkWWWWkAak.k
kaAkkkkkkAakkk
kaaaaaaaaaak..
kkkkkkkkkkkk..
.....kfk......
.....kfk......
....kkkkk.....`,
  i_switch: `
...kkkkkk.....
..kgggggkk....
.kgkkkkkgggk..
kgk.....kggk..
kgk....kgggk..
kk....kkkkk...
...kkkkk....kk
..kyyyk....kyk
..kyyk.....kyk
..kyyykkkkkyk.
....kkyyyyyk..
.....kkkkkk...`,
  i_wheat: `
......kk......
.....kyyk.....
....kyuyyk....
...kkyyyykk...
..kyykyykyyk..
..kyuyyyyuyk..
...kkyyyykk...
..kyykyykyyk..
..kyuykkyuyk..
...kk.kk.kk...
......kk......
......kk......`,
  i_paw: `
...kk...kk....
..kbbk.kbbk...
..kbbk.kbbk...
kk.kk...kk.kk.
kbbk.....kbbk.
kbbk.kkk.kbbk.
.kk.kbbbk.kk..
...kbbbbbk....
..kbbbbbbbk...
..kbbbbbbbk...
...kbbkbbk....
....kk.kk.....`,
  i_lock: `
....kkkk....
...kddddk...
..kdk..kdk..
..kdk..kdk..
.kkkkkkkkkk.
.kyyyyyyyyk.
.kyuukkuuyk.
.kyuukkuuyk.
.kyuuukuuyk.
.kyyyyyyyyk.
.kkkkkkkkkk.`,
  i_plus: `
....kkkk....
....kWWk....
....kWWk....
.kkkkWWkkkk.
.kWWWWWWWWk.
.kWWWWWWWWk.
.kkkkWWkkkk.
....kWWk....
....kWWk....
....kkkk....`,
  i_chick: `
....kkkk....
...kyyyyk...
..kyykyyyk..
..kyyyyyyoo.
..kyyyyyyk..
.kWWWWWWWWk.
kWkWkWkWkWWk
kWWWWWWWWWWk
.kWWWWWWWWk.
..kkkkkkkk..`,
  i_trophy: `
.kkkkkkkkkk.
kkyyYyyyyykk
kykyYyyyyuky
kykyYyyyyuky
.kkyyyyyyukk
...kyyyyuk..
....kyyuk...
.....kuk....
.....kuk....
....kyyuk...
...kkkkkkk..`,
  i_gift: `
...kk..kk...
..kRRkkRRk..
..kRRkkRRk..
kkkkkkkkkkkk
kppppRRppppk
kppppRRppppk
kkkkkkkkkkkk
.kPPPRRPPPk.
.kPPPRRPPPk.
.kPPPRRPPPk.
.kPPPRRPPPk.
.kkkkkkkkkk.`,
  i_gear: `
....kkkk....
.kk.kddk.kk.
kddkkddkkddk
.kddddddddk.
.kddkkkkddk.
kkddkWWkddkk
kdddkWWkdddk
.kddkkkkddk.
.kddddddddk.
kddkkddkkddk
.kk.kddk.kk.
....kkkk....`,
  i_star: `
.....kk.....
.....kyk....
....kyyk....
kkkkkyYykkkk
kyyyyyYyyyuk
.kyyyyyyyuk.
..kyyyyyuk..
..kyyyyyyk..
.kyyuk.kuyk.
.kyuk...kuk.
.kkk.....kk.`,
  i_clock: `
...kkkkk....
..kWWWWWk...
.kWWWkWWWk..
kWWWWkWWWWk.
kWWWWkWWWWk.
kWWWWkkkWWk.
kWWWWWWWWWk.
.kWWWWWWWk..
..kWWWWWk...
...kkkkk....`,
  i_check: `
..........kk
.........kgk
........kggk
.kk....kggk.
kggk..kggk..
kgggkkggk...
.kgggggk....
..kgggk.....
...kkk......`,
  i_party: `
..........k.
.r..k.....y.
....y..p....
..p.......r.
.kk...a.....
kyyk......p.
kyoyk.r.....
kyyoyk......
.kyyoyk..a..
..kyyyk.....
...kkk......`,
  i_truck: `
kkkkkkkk....
kRRRRRRkkkk.
kRRRRRRkAAk.
kRRRRRRkAAkk
kRRRRRRkRRRk
kkkkkkkkkkkk
.kddk..kddk.
.kkkk..kkkk.`,
  i_save: `
kkkkkkkkkkk.
kakWWWWkakk.
kakWWWWkaaak
kakkkkkkaaak
kaaaaaaaaaak
kaWWWWWWWWak
kaWkkkkkkWak
kaWWWWWWWWak
kaWkkkkkkWak
kkkkkkkkkkkk`,
  i_speaker: `
.....kk.....
....kak..k..
kkkkaak...k.
kAAaaak.k.k.
kAAaaak.k.k.
kAAaaak.k.k.
kkkkaak...k.
....kak..k..
.....kk.....`,
  i_mute: `
.....kk.....
....kak.....
kkkkaak.r..r
kAAaaak..rr.
kAAaaak..rr.
kAAaaak.r..r
kkkkaak.....
....kak.....
.....kk.....`,
  i_note: `
...kkkkkkkk
...kvvvvvvk
...kvkkkkvk
...kvk..kvk
...kvk..kvk
...kvk..kvk
.kkkvk.kkvk
kpppvk.kppk
kpppk.kpppk
.kkk...kkk.`,
  fert: `
....kkkkkk....
...kbBBBBbk...
....kbkkbk....
...kBBBBBBk...
..kBBBBBBBBk..
.kBBWWWWWWBBk.
.kBWWgWWgWWBk.
.kBWWggggWWBk.
.kBWWWhhWWWBk.
.kBBWWhWWWBBk.
.kBBBBBBBBBbk.
.kbBBBBBBBbbk.
.kbbbbbbbbbbk.
..kkkkkkkkkk..`,
  shovel: `
...........kk.
..........kffk
.........kfFk.
........kfFk..
.......kfFk...
......kfFk....
..kk.kfFk.....
.kWlkkFk......
kWllkkk.......
klllllk.......
kllllldk......
.klllddk......
..kldddk......
...kkkk.......`,
  bug: `
..k...k.......
...k.k........
..kkkkk.......
.kYYYYYk......
.kYkYkYk.kkk..
.kYYYYYkkoook.
..kYeYkkoYoook
...kkkoookoook
....koYok.kok.
....kook..kk..
.....kk.......`,
  spray: `
.....kkkk.....
.....kAAk.....
..kkkkkkkk....
..kaaaaaak.kk.
...kkkkkk..ka.
....kAAk......
...kAAAAk.....
..kAWAAAzk....
..kAWgGAzk....
..kAWGgAzk....
..kAWAAAzk....
..kAAAAAzk....
..kzzzzzzk....
...kkkkkk.....`,
});

// emoji -> picture name, for every emoji the game still writes in its text
const PX_ICON = {
  "🧺": "i_basket", "🛒": "i_stall", "👫": "i_friends", "📬": "i_mail", "🔁": "i_switch", "🌾": "i_wheat", "🐾": "i_paw",
  "🔒": "i_lock", "➕": "i_plus", "🐣": "i_chick", "🏆": "i_trophy", "🎁": "i_gift", "⚙️": "i_gear", "⚙": "i_gear",
  "⭐": "i_star", "🌟": "i_star", "⏱": "i_clock", "⏱️": "i_clock", "✅": "i_check", "✓": "i_check", "🎉": "i_party", "🚚": "i_truck", "💾": "i_save", "🔊": "i_speaker", "🔇": "i_mute", "🎵": "i_note",
  "💧": "drop", "✨": "sparkle", "🌱": "sprout", "🪙": "coin", "🏠": "house2", "🧴": "fert", "🪏": "shovel", "🐛": "bug", "🧪": "spray",
};
(function addDataEmoji() {
  CROPS.forEach(c => { if (!PX_ICON[c.em]) PX_ICON[c.em] = c.id; });
  Object.entries(PRODUCTS).forEach(([k, p]) => { if (!PX_ICON[p.em]) PX_ICON[p.em] = k; });
  Object.entries(PX_OF).forEach(([em, n]) => { if (!PX_ICON[em]) PX_ICON[em] = n; });
})();
// longest first, so "⚙️" wins over "⚙" and family emoji stay whole
const PX_RE = new RegExp(Object.keys(PX_ICON).filter(k => ART[PX_ICON[k]]).sort((a, b) => b.length - a.length)
  .map(k => k.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|"), "gu");
// Walk the text inside el and put pixel pictures where emoji were. Skips inputs and attributes.
function pxifyText(el) {
  if (!el) return;
  const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
    acceptNode: n => n.parentNode && /^(SCRIPT|STYLE|TEXTAREA|INPUT)$/.test(n.parentNode.nodeName) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
  });
  const hits = [];
  while (walker.nextNode()) { PX_RE.lastIndex = 0; if (PX_RE.test(walker.currentNode.nodeValue)) hits.push(walker.currentNode); }
  hits.forEach(node => {
    const frag = document.createDocumentFragment(), s = node.nodeValue; let last = 0;
    s.replace(PX_RE, (m, i) => {
      if (i > last) frag.appendChild(document.createTextNode(s.slice(last, i)));
      const img = document.createElement("img"); img.className = "px pxi"; img.alt = ""; img.src = pxURL(PX_ICON[m]);
      if (PX_THICK.has(PX_ICON[m])) img.classList.add("px-thick");
      frag.appendChild(img); last = i + m.length; return m;
    });
    if (last < s.length) frag.appendChild(document.createTextNode(s.slice(last).replace(/^️/, "")));
    node.parentNode.replaceChild(frag, node);
  });
}
// Re-run on anything the game draws: farm, sheets, market, toasts, floating text.
new MutationObserver(muts => muts.forEach(m => m.addedNodes.forEach(n => {
  if (n.nodeType === 1) pxifyText(n); else if (n.nodeType === 3 && n.parentNode) pxifyText(n.parentNode);
}))).observe(document.body, { childList: true, subtree: true });
pxifyText(document.body);
