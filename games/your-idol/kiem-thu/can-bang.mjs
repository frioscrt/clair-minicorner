// Máy chạy thử cân bằng Your Idol (Phiên 5): node kiem-thu/can-bang.mjs [avg|good|shop|gear|course|avgshop] [số ngày]
// avg = chơi bừa, good = chơi khéo không mua gì, shop = chơi khéo + mua đồ nghề, khoá học. In follower mỗi 10 ngày và kết thúc.
import { cpSync, mkdirSync, writeFileSync, rmSync } from "fs";
const SRC = new URL("../js", import.meta.url).pathname, DST = (await import("os")).tmpdir() + "/your-idol-sim";
rmSync(DST, { recursive: true, force: true }); mkdirSync(DST, { recursive: true });
cpSync(SRC, DST + "/js", { recursive: true });
writeFileSync(DST + "/package.json", '{"type":"module"}');
const st = await import(DST + "/js/state.js");
const P = await import(DST + "/js/posts.js");
const E = await import(DST + "/js/events.js");
const M = await import(DST + "/js/money.js");
const D = await import(DST + "/js/noi-dung.js");
const { seeded } = await import(DST + "/js/rand.js");
const extra = await import(DST + "/js/season.js").catch(() => null);

const mode = process.argv[2] || "good", DAYS = +(process.argv[3] || 60);
const niches = Object.keys(D.TOPICS);
function play(seed, mode) {
  const rnd = seeded(seed);
  const niche = niches[seed % niches.length];
  const s = st.newGame({ name: "Bot", handle: "bot", niche, look: "a" }, rnd);
  const good = !mode.startsWith("avg"), shop = mode.includes("shop") || mode.includes("gear") || mode.includes("course"); const noGear = mode.includes("course"), noCourse = mode.includes("gear");
  const log = [];
  for (let d = 1; d <= DAYS; d++) {
    // trả lời sự kiện
    for (const m of E.pendingEvents(s)) {
      const e = E.evOf(m); if (!e?.choices?.length) continue;
      let bi = 0, bv = -1e9;
      e.choices.forEach((c, i) => { if (E.canAnswer(s, m, i)) return; const f = c.ok.fx || {};
        const v = (good && /^brand-(cheap|good|up)|^vote/.test(c.ok.do || "") ? 50 : 0) + (good && /^end-stats/.test(c.ok.do || "") ? 100 : 0) + (good ? (f.fol || 0) * 300 + (f.rep || 0) + (f.mood || 0) * 0.3 + (f.pay || 0) * 3 + (f.hot || 0) * 0.2 + (f.vote || 0) - (f.fine || 0) * 5 : rnd());
        if (v > bv) { bv = v; bi = i; } });
      E.answerEvent(s, m, bi, rnd);
    }
    if (shop) {
      if (s.mood < 40) { const sp = M.itemById("spa"); M.buy(s, sp); }
      if (!noGear) for (const it of D.SHOP.filter(i => i.tab === "gear")) if (!M.canBuy(s, it) && s.money > it.price * 1.3) M.buy(s, it);
      const ks = ["video", "photo", "caption", "talk"].sort((a, b) => s.skills[a] - s.skills[b]);
      if (!noCourse) for (const k of ks) if (!M.canLearn(s, k) && s.money > M.coursePrice(s.skills[k]) * 1.5) { M.learn(s, k); break; }
    }
    const post = (type) => {
      const t0 = s.trends.filter(t => t.topic === niche).sort((a, b) => a.age - b.age)[0];
      const tb = s.trends.slice().sort((a, b) => (b.heat * (b.age ? 1 : 2)) - (a.heat * (a.age ? 1 : 2)))[0];
      let topic = niche, trendTag = null;
      if (good) { if (t0 && t0.age <= 1) { trendTag = t0.tag; } else if (tb && tb.age === 0 && tb.heat >= 4) { topic = tb.topic; trendTag = tb.tag; } }
      else { if (rnd() < 0.5) { const t = s.trends[Math.floor(rnd() * s.trends.length)]; topic = t.topic; trendTag = t.tag; } else if (rnd() < 0.4) topic = niches[Math.floor(rnd() * 8)]; }
      if (s.today.posts.some(p => p.topic === topic) && good) { topic = niche; trendTag = null; }
      const T = D.TOPICS[topic];
      const slot = good ? T.best[0] : ["sang", "trua", "toi", "khuya"][Math.floor(rnd() * 4)];
      const capK = Object.entries(D.CAPTIONS).find(([k, c]) => c.fits.includes(topic))?.[0] || "honest";
      const caption = good ? capK : ["honest", "funny", "classy"][Math.floor(rnd() * 3)];
      const choice = { type, topic, trendTag, slot, caption };
      if (type === "live") choice.live = good ? { mul: 1.2, rep: 2, hot: 8, mood: 3, gift: 1.2 } : { mul: 0.9, rep: 0, hot: 3, mood: 0, gift: 0.9 };
      const r = P.scorePost(s, choice, rnd); P.applyPost(s, choice, r);
    };
    if (good && (s.grind || 0) >= 4) st.outing(s);
    if (!P.canPost(s, "story")) post("story");
    let guard = 0;
    while (s.energy > 0 && guard++ < 5) {
      if (good && d % 3 === 0 && !P.canPost(s, "live")) post("live");
      else if (!P.canPost(s, "video") && (good || rnd() < 0.5)) post("video");
      else if (!P.canPost(s, "photo")) post("photo");
      else break;
    }
    if (d % 10 === 0) log.push(`${d}:${fmt(s.followers)}`);
    st.sleep(s, rnd);
    if (s.ended && !s.ended.seen) { log.push("END@" + d + ":" + s.ended.id); s.ended.seen = true; if (DAYS <= 60) break; }
  }
  return { s, log };
}
const fmt = n => n >= 1e6 ? (n / 1e6).toFixed(2) + "M" : n >= 1e3 ? Math.round(n / 1e3) + "K" : n;
const rows = [];
for (let seed = 1; seed <= 8; seed++) {
  const { s, log } = play(seed, mode);
  rows.push(s.followers);
  console.log(`seed ${seed} ${s.niche.padEnd(7)} ${log.join(" ")} | ${fmt(s.followers)} rep ${s.rep} mood ${s.mood} money ${(s.money / 1e6).toFixed(0)}tr chap ${Object.keys(s.chap || {}).join(",")} flags ${Object.keys(s.flags || {}).join(",")}`);
}
rows.sort((a, b) => a - b);
console.log(mode, "median", fmt(rows[4]), "min", fmt(rows[0]), "max", fmt(rows[7]));
