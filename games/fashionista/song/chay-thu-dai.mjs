// 9.4 Máy chạy thử chơi dài (10/12): node games/fashionista/song/chay-thu-dai.mjs [số ngày, mặc định 90]
// Không phải máy kiểm đúng/sai: cho một người chơi giả chơi N ngày game rồi in bảng xu/follower theo ngày,
// ngày lên cấp, và ngày hết thứ để mua (để Clair cân số). Không sửa gì trong game.
//
// Dùng thẳng luật thật của game ở chỗ gọi được: công thức follower đăng bài (mang.js), mốc cấp, việc ngày (pickDaily, DAILY),
// quà chuỗi 7 ngày, nhiệm vụ chính (MAIN), lương ca (lam-them.js + cấp việc của game nhỏ), Runway (finishDuel: chấm thật bằng
// bộ đồ Lina đang có, đối thủ lên cấp, quà lần đầu, thưởng cấp mới), quà mỗi sáng (qua.js), máy Maison Pearl và Lumi Capsule
// (pull thật), giá tiệm, nhà, nội thất, thành tựu (tổng thưởng), đêm diễn Neon, Fashion Week.
// Chỗ phải đoán (ghi rõ để Clair biết số nào là giả định): xem GIA_DINH bên dưới.
import { CATALOG } from "../kho.js";
import { isLimited, priceOf } from "./cua-hang.js";
import { LEVELS, levelOf, trendsFor, GAIN, POST_EXP, POST_MAX_ITEMS } from "./mang.js";
import { DAILY, pickDaily, STREAK, BIG_GIFT, MAIN } from "./nhiem-vu.js";
import { JOBS, wageOf, jobLevel, FANS_BASE, FANS_LV } from "./lam-them.js";
import { ALL_RIVALS, defaultDuels, finishDuel, DUELS_DAY, isRivalOpen, judgeLook, rivalScore, RIVAL_MAX } from "./thi.js";
import { STAR_COINS } from "./viec.js";
import { COINS as MORNING_COINS } from "./qua.js";
import { dateOf } from "./lich.js";
import { HOUSE_PRICE } from "./nha.js";
import { SLOTS } from "./noi-that.js";
import * as PEARL from "./gacha.js";
import * as CAP from "./gacha-thuong.js";
import { ACHS, medsOf, MED } from "./thanh-tuu.js";
import { SHOW_LV, SHOW_DAYS, SHOW_FANS, SHOW_FALLBACK, showTheme } from "./dem-dien.js";
import { FW_LV, weekRivals, fwScore, ROUND_COINS, ROUND_FANS, PRIZE_COINS, PRIZE_FANS, LOSE_COINS as FW_LOSE, LOSE_FANS as FW_LOSE_F } from "./tuan-le.js";
import { sellsIn } from "./tiem.js";
import { nightBill } from "./sinh-hoat.js";
import { dyesFor, dyeKind, DYE_PRICE, HAIR_DYE_PRICE, PARALLEL_PRICE } from "./nhuom.js";   // PR 5 (10/12): tiêu xu nhuộm   // 10/12 chi phí sinh hoạt (SINH=0 để chạy như trước khi có)

const DAYS = Math.max(14, +process.argv[2] || 90);
const MAX_MON = +process.argv[3] || POST_MAX_ITEMS;   // điểm bộ đăng bài tính tối đa bao nhiêu món (luật game: POST_MAX_ITEMS)

// ---------- giả định (không có trong luật game, Claude đặt) ----------
const GIA_DINH = {
  trendHit: 0.5,        // nửa số ngày bắt được trend
  fresh: 0.8,           // độ mới bài đăng trung bình (người chơi có đổi đồ)
  shootStars: (d) => (d < 6 ? 2 : 3),   // sao buổi chụp Kai mỗi ngày
  tips: 20,             // tiền boa mỗi ca
  served: 8, xp: 10, xpSparkle: 3,      // điểm cấp việc mỗi ca
  achDays: 60,          // thành tựu: tổng thưởng chia đều cho 60 ngày đầu
  pearlKeep: 0,         // ngày máy Pearl mở: mua tối đa vé nếu đủ xu (giữ lại bao nhiêu xu)
  // PR 5 nhuộm (10/12). NHUOM=0 tắt. Người chơi nhuộm sau khi đã mua nhà, nội thất, đồ tiệm trong ngày:
  //   mỗi màu nhuộm của một món đang có = 1 việc; giữ cái màu gốc nên mỗi việc cần thêm 1 cái
  //   (mua ở tiệm theo giá món; món không bán ở tiệm thì chờ máy Capsule ra trùng). Món rẻ nhuộm trước.
  //   Tóc: nhuộm lại mỗi dyeHairEvery ngày. Bản song song set Pearl: đổi mỗi khi có ngọc (ngọc chưa mô phỏng, bỏ qua).
  dyeKeep: 300,         // giữ lại bao nhiêu xu không tiêu vào nhuộm
  dyePerDay: +process.env.NHUOM_NGAY || 99,   // tối đa bao nhiêu lần nhuộm mỗi ngày (người thích sưu tầm: 99; người nhuộm vừa vừa: 2)
  dyeHairEvery: 7,
  dyeMult: +process.env.GIA_NHUOM || 1,       // nhân giá nhuộm (để so phương án giá)
};

// ---------- người chơi ----------
// steady: ngày nào cũng làm đủ (đăng bài, 4 việc ngày, chụp Kai, 1 ca, 1 trận Runway, đêm diễn, Fashion Week)
// light: chơi nhẹ (đăng bài, 4 việc ngày, chụp Kai; ca và Runway cách ngày; không đi đêm diễn)
export const PROFILES = {
  steady: { name: "Đều tay", shift: () => true, duel: () => true, duels: DUELS_DAY, show: true, fw: true },
  light: { name: "Nhẹ tay", shift: (d) => d % 2 === 0, duel: (d) => d % 2 === 1, show: false, fw: true },
};

// ---------- bộ đồ đẹp nhất từ đồ đang có ----------
const BY = new Map(CATALOG.map((c) => [c.code, c]));
const sumS = (c) => (c.stats ? c.stats.sweet + c.stats.chic + c.stats.cool : 3);
const BODY = ["top", "bottom", "skirt", "dress"];
function bestLook(owned, scoreOf) {
  const best = {};
  for (const code of owned) {
    const c = BY.get(code); if (!c) continue;
    const s = scoreOf(c);
    if (!best[c.slot] || s > best[c.slot].s) best[c.slot] = { c, s };
  }
  const v = (k) => (best[k] ? best[k].s : 0);
  const sep = v("top") + Math.max(v("bottom"), v("skirt"));
  const drop = v("dress") > sep ? ["top", "bottom", "skirt"] : ["dress", v("bottom") >= v("skirt") ? "skirt" : "bottom"];
  const look = {};
  for (const k in best) if (!drop.includes(k)) look[k] = { id: best[k].c.id };
  return look;
}
const lookPts = (look) => Object.entries(look).map(([k, v]) => sumS(BY.get(`${k}/${v.id}`) || {})).sort((a, b) => b - a).slice(0, MAX_MON).reduce((a, b) => a + b, 0);

// ---------- chạy ----------
export function run(P, seed = 1) {
  let R = seed;
  const rnd = () => (R = (R * 16807) % 2147483647) / 2147483647;
  let coins = 0, fans = 0, lv = 1;
  let owned = new Set(CATALOG.filter((c) => c.starter).map((c) => c.code));
  let duels = defaultDuels(), pearl = PEARL.defaultGacha(), cap = CAP.defaultCapsule();
  let house = false, furn = 0, streak = 0, prevDaily = [];
  const work = { jobs: {}, shift: null }, lvDay = { 1: 1 }, chapterDay = { 1: 1 };
  const earn = {}, spend = {}, rows = [];
  const E = (k, n) => { earn[k] = (earn[k] || 0) + n; coins += n; };
  const S = (k, n) => { spend[k] = (spend[k] || 0) + n; coins -= n; };
  const fan = {}; let fk = "khác";
  const F = (n, k = fk) => { fan[k] = (fan[k] || 0) + Math.max(0, Math.round(n)); fans += Math.max(0, Math.round(n)); const l = levelOf(fans); if (l > lv) { for (let x = lv + 1; x <= l; x++) lvDay[x] = curDay; lv = l; } };
  const achPool = ACHS.reduce((a, ac) => { for (const m of medsOf(ac)) { a.c += MED[m].coins; a.f += MED[m].fans; } return a; }, { c: 0, f: 0 });
  const furnList = SLOTS.flatMap((s) => [s.price, s.price, s.price]);   // 3 bộ nội thất trả tiền × 10 món
  let curDay = 1, lastShop = null;
  const shopOpen = (k) => ({ boutique: 1, vclothes: 2, vshoes: 2, bclothes: 3, bshoes: 3, gclothes: 4, shoes: 4, nclothes: 5, salon: 5 })[k] <= lv;
  const buyable = () => CATALOG.filter((c) => !isLimited(c) && !owned.has(c.code) && ["boutique", "vclothes", "vshoes", "bclothes", "bshoes", "gclothes", "shoes", "nclothes", "salon"].some((k) => shopOpen(k) && sellsIn(k, c)));
  let doneDay = { clothes: 0, house: 0, furn: 0, pearl: 0, capsule: 0, dye: 0, all: 0 };
  const dyed = new Set(), spare = {};   // PR 5: màu đã nhuộm (mã#màu), số cái dư từ máy Capsule ra trùng
  const buyableShop = (c) => ["boutique", "vclothes", "vshoes", "bclothes", "bshoes", "gclothes", "shoes", "nclothes", "salon"].some((k) => shopOpen(k) && sellsIn(k, c));
  const dyeLeft = () => CATALOG.filter((c) => dyeKind(c) === "normal").reduce((a, c) => a + dyesFor(c).filter((k) => !dyed.has(c.code + "#" + k)).length, 0);

  for (let d = 1; d <= DAYS; d++) {
    curDay = d;
    const wd = dateOf(d).weekday, t = { day: d, min: 600 };
    const c0 = coins, f0 = fans;
    // quà mỗi sáng
    if (wd < 6) E("quà sáng", MORNING_COINS[wd]);
    else { const p = CATALOG.filter((c) => !isLimited(c) && !owned.has(c.code)); if (p.length) owned.add(p[Math.floor(rnd() * p.length)].code); }
    // nhiệm vụ chính: chapter n chạy 3 ngày, bắt đầu sáng hôm sau ngày lên cấp
    for (const n in lvDay) if (!chapterDay[n] && d > lvDay[n]) chapterDay[n] = d;
    for (const n in chapterDay) { const k = d - chapterDay[n]; if (k >= 0 && k < 3) { const q = MAIN.filter((m) => m.lv === +n); for (const m of q.slice(Math.floor(k * q.length / 3), Math.floor((k + 1) * q.length / 3))) { E("nhiệm vụ chính", m.reward.coins || 0); F(m.reward.fans || 0, "nhiệm vụ chính"); } } }
    // đăng bài (công thức thật của mang.js, điểm bộ = bộ đẹp nhất đang có)
    const pts = lookPts(bestLook(owned, sumS)), q = 0.5 + pts / 30;
    let tf = 1; if (rnd() < GIA_DINH.trendHit) { const ts = trendsFor(d), tr = ts[Math.floor(rnd() * ts.length)]; tf = (1 + tr.heat * 0.2) * (tr.age === 0 ? 2 : 1); }
    const luck = 0.85 + rnd() * 0.3, fr = 0.6 + 0.4 * GIA_DINH.fresh;
    const post = Math.round((30 + 0.6 * (process.env.SPLIT && fans > +process.env.SPLIT ? Math.pow(+process.env.SPLIT, POST_EXP) * Math.pow(fans / +process.env.SPLIT, +process.env.MU) : Math.pow(fans, process.env.SPLIT ? POST_EXP : +process.env.MU || POST_EXP))) * q * tf * fr * luck);
    F(post, "đăng bài");
    // chụp với Kai
    const st = GIA_DINH.shootStars(d); E("chụp Kai", STAR_COINS[st]); F(GAIN.shoot[st], "chụp Kai");
    // ca làm: việc lương cao nhất đã mở
    let shifted = false;
    if (P.shift(d)) {
      const open = JOBS.filter((j) => j.ready && lv >= j.lv);
      const job = open.sort((a, b) => wageOf(b, jobLevel(work, b.id).level) - wageOf(a, jobLevel(work, a.id).level))[0];
      if (job) {
        const jl = jobLevel(work, job.id).level;
        E("ca làm", wageOf(job, jl) + GIA_DINH.tips); F(FANS_BASE + FANS_LV * jl, "ca làm");
        const s = work.jobs[job.id] || { n: 0, served: 0, xp: 0 };
        work.jobs[job.id] = { ...s, n: s.n + 1, served: s.served + GIA_DINH.served, xp: s.xp + (job.id === "sparkle" ? GIA_DINH.xpSparkle : GIA_DINH.xp) };
        shifted = true;
      }
    }
    // Runway: chấm thật. Lina chọn trận thắng được mà nhiều xu nhất, không thắng được ai thì vẫn đấu người dễ nhất
    let dueled = false;
    for (let k = 0; k < (P.duels || 1) && P.duel(d); k++) {   // 12/12: tối đa DUELS_DAY trận/ngày
      const cand = ALL_RIVALS.filter((r) => isRivalOpen(duels, r.id, lv)).map((r) => {
        const look = bestLook(owned, (c) => (c.themes.includes(r.theme) ? 100 : 0) + ((c.stats && c.stats[r.stat]) || 0));
        const res = finishDuel(duels, r.id, t, look, CATALOG, coins, owned, lv);
        return { r, res };
      }).filter((x) => x.res.ok);
      const wins = cand.filter((x) => x.res.result === "win").sort((a, b) => (b.res.coins - a.res.coins));
      const pick = wins[0] || cand.sort((a, b) => a.res.them.total - b.res.them.total)[0];
      if (pick) {
        const r = pick.res, gain = r.coins - coins; E("Runway", gain);
        const i = ALL_RIVALS.indexOf(pick.r);
        const hf = r.half ? 0.5 : 1;
        if (r.result === "win") F(Math.round((pick.r.fans || GAIN.duelWin[Math.min(4, i)] || 100) * (r.newLv ? 1 + 0.5 * (r.lv - 1) : 1) * hf), "Runway"); else F(Math.round(GAIN.duelOther * hf), "Runway");
        duels = r.duels; owned = new Set(r.owned); dueled = true;
      }
    }
    // việc ngày (pickDaily thật): coi như làm xong cả 4
    const ok = (x) => !(x.need && x.need.house && !house) && !(x.need && x.need.shift && !shifted) && !(x.need && x.need.duel && !dueled) && !(x.need && x.need.show && !P.show);
    const ids = pickDaily(d, lv, ok, prevDaily); prevDaily = ids;
    for (const id of ids) { const x = DAILY.find((y) => y.id === id); E("việc ngày", x.reward.coins || 0); F(x.reward.fans || 0, "việc ngày"); }
    streak++; if (streak % STREAK === 0) { E("việc ngày", BIG_GIFT.coins); F(BIG_GIFT.fans, "việc ngày"); }
    // thành tựu: chia đều
    if (d <= GIA_DINH.achDays) { E("thành tựu", Math.round(achPool.c / GIA_DINH.achDays)); F(achPool.f / GIA_DINH.achDays, "thành tựu"); }
    // đêm diễn Neon
    if (P.show && lv >= SHOW_LV && SHOW_DAYS.includes(wd) && showTheme(d)) {
      F(SHOW_FANS, "đêm diễn");
      const lim = CATALOG.filter((c) => isLimited(c) && !owned.has(c.code) && (c.themes || []).includes(showTheme(d)));
      if (lim.length) owned.add(lim[Math.floor(rnd() * lim.length)].code); else E("đêm diễn", SHOW_FALLBACK);
    }
    // Fashion Week (Chủ nhật, cấp 6)
    if (P.fw && lv >= FW_LV && wd === 6) {
      const rs = weekRivals(Math.ceil(d / 7), CATALOG); let won = 0;
      for (const rv of rs) { const look = bestLook(owned, (c) => (c.themes.includes(rv.theme) ? 100 : 0) + ((c.stats && c.stats[rv.stat]) || 0)); if (judgeLook(look, rv.theme, CATALOG, rv.stat).total > fwScore(rv, CATALOG).total) { E("Fashion Week", ROUND_COINS[won]); F(ROUND_FANS[won], "Fashion Week"); won++; } else break; }
      if (won === 3) { E("Fashion Week", PRIZE_COINS); F(PRIZE_FANS, "Fashion Week"); } else if (!won) { E("Fashion Week", FW_LOSE); F(FW_LOSE_F, "Fashion Week"); }
    }
    // ---------- tiêu xu: mua hết mọi thứ mua được ----------
    // máy Pearl ngày mở (gala mở ở Chapter 4, virtual ở Chapter 5)
    if (chapterDay[4] && !pearl.unlocked.includes("gala")) pearl = PEARL.unlock(pearl, "gala");
    if (chapterDay[5] && !pearl.unlocked.includes("virtual")) pearl = PEARL.unlock(pearl, "virtual");
    const pt = { day: d, min: 12 * 60 };
    if (pearl.unlocked.length && PEARL.status(pearl, pt) === "open") {
      const want = pearl.unlocked.filter((id) => PEARL.setCodes(id, CATALOG).some((c) => !owned.has(c)));
      for (const id of want) {
        while (true) {
          const tr = PEARL.setCodes(id, CATALOG).find((c) => !owned.has(c));
          if (tr && PEARL.shardsOf(pearl, id) >= PEARL.SHARD_COST) { const x = PEARL.trade(pearl, id, tr, owned, CATALOG); pearl = x.g; owned = x.owned; continue; }
          if (!tr) break;
          const b = PEARL.buyTickets(pearl, pt, 1, coins - GIA_DINH.pearlKeep);
          if (!b.ok) break;
          S("máy Pearl", PEARL.TICKET_PRICE); pearl = b.g;
          const r = PEARL.pull(pearl, id, pt, owned, coins, CATALOG, rnd); if (!r.ok) break;
          if (r.coins > coins) E("máy Pearl (xu trả lại)", r.coins - coins); if (r.loot && r.loot.kind === "item" && r.loot.dup) spare[r.loot.code] = (spare[r.loot.code] || 0) + 1;
          pearl = r.g; owned = r.owned;
        }
      }
    }
    // máy Capsule: lượt miễn phí + mua 2 vé/ngày nếu còn đồ thường chưa có
    if (CAP.isOpen(lv)) {
      let r = CAP.pull(cap, t, lv, owned, coins, CATALOG, rnd); if (r.ok) { if (r.coins > coins) E("máy Capsule (xu trả lại)", r.coins - coins); cap = r.g; owned = r.owned; if (r.loot.dup) spare[r.loot.code] = (spare[r.loot.code] || 0) + 1; }
      for (let i = 0; i < CAP.TICKET_MAX_DAY && CAP.pool(owned, CATALOG, "common").length && coins >= CAP.TICKET_PRICE; i++) {
        const b = CAP.buyTickets(cap, d, lv, 1, coins); if (!b.ok) break; S("máy Capsule", CAP.TICKET_PRICE); cap = b.g;
        r = CAP.pull(cap, t, lv, owned, coins, CATALOG, rnd); if (r.ok) { if (r.coins > coins) E("máy Capsule (xu trả lại)", r.coins - coins); cap = r.g; owned = r.owned; if (r.loot.dup) spare[r.loot.code] = (spare[r.loot.code] || 0) + 1; }
      }
    }
    // 10/12: tiền sinh hoạt tối nay (ăn, điện nước, tối Chủ nhật tiền nhà nếu chưa có Maple House), để riêng trước khi tiêu.
    //   Giả định: ngủ trước 23:00, 1/3 số ngày có may đồ.
    if (process.env.SINH !== "0") S("sinh hoạt", nightBill({ day: d, where: house ? "house" : "home", bought: house, late: false, sew: d % 3 === 0, lv }).total);
    // nhà rồi nội thất rồi quần áo (rẻ trước)
    if (!house && coins >= HOUSE_PRICE) { S("nhà", HOUSE_PRICE); house = true; doneDay.house = d; }
    while (house && furn < furnList.length && coins >= furnList[furn]) { S("nội thất", furnList[furn]); furn++; }
    if (house && furn === furnList.length && !doneDay.furn) doneDay.furn = d;
    if (!house && coins < HOUSE_PRICE) { /* để dành mua nhà trước, chỉ mua đồ khi dư quá 1.000 xu sau giá nhà */ }
    const list = buyable().sort((a, b) => priceOf(a) - priceOf(b));
    const room = house ? coins : Math.max(0, coins - HOUSE_PRICE);
    let budget = room;
    for (const c of list) { if (priceOf(c) > budget) break; budget -= priceOf(c); S("quần áo tiệm", priceOf(c)); owned.add(c.code); }
    if (lv >= 5 && !buyable().length && !doneDay.clothes) doneDay.clothes = d;
    // PR 5: nhuộm (Wren mở ở Vintage Market, cấp 2). Chỉ tiêu khi đã có nhà (người chơi để dành mua nhà trước).
    if (process.env.NHUOM !== "0" && lv >= 2 && house) {
      const M = GIA_DINH.dyeMult, dp = (c) => Math.round((DYE_PRICE[c.rarity] ?? DYE_PRICE.common) * M);
      if (d % GIA_DINH.dyeHairEvery === 0 && coins - GIA_DINH.dyeKeep >= HAIR_DYE_PRICE * M) S("nhuộm tóc", Math.round(HAIR_DYE_PRICE * M));
      let n = 0;
      const jobs = [...owned].map((code) => BY.get(code)).filter((c) => c && dyeKind(c) === "normal")
        .flatMap((c) => dyesFor(c).filter((k) => !dyed.has(c.code + "#" + k)).map((k) => ({ c, k, copy: priceOf(c), sold: !isLimited(c) && buyableShop(c) })))
        .sort((a, b) => (a.copy + dp(a.c)) - (b.copy + dp(b.c)));
      for (const j of jobs) {
        if (n >= GIA_DINH.dyePerDay) break;
        const free = (spare[j.c.code] || 0) > 0;
        if (!free && !j.sold) continue;
        const cost = dp(j.c) + (free ? 0 : j.copy);
        if (coins - GIA_DINH.dyeKeep < cost) break;
        if (free) spare[j.c.code]--; else S("mua thêm cái để nhuộm", j.copy);
        S("nhuộm đồ", dp(j.c)); dyed.add(j.c.code + "#" + j.k); n++;
      }
      if (!doneDay.dye && lv >= 6 && dyeLeft() === 0) doneDay.dye = d;
    }
    const pearlLeft = PEARL.BANNERS.reduce((a, b) => a + PEARL.setCodes(b.id, CATALOG).filter((c) => !owned.has(c)).length, 0);
    if (pearl.unlocked.length === 2 && !pearlLeft && !doneDay.pearl) doneDay.pearl = d;
    if (lv >= 5 && !CAP.pool(owned, CATALOG, "common").length && !doneDay.capsule) doneDay.capsule = d;
    rows.push({ d, lv, coins, dc: coins - c0, fans, df: fans - f0, owned: owned.size, pts, house, furn, pearlLeft, buyLeft: buyable().reduce((a, c) => a + priceOf(c), 0) });
  }
  return { rows, lvDay, earn, spend, doneDay, achPool, fan, limOwned: [...owned].filter((c) => isLimited(BY.get(c) || {})).length, pearlLeft: rows[rows.length - 1].pearlLeft, dyedN: dyed.size, dyeLeft: dyeLeft() };
}

// ---------- in (chỉ khi chạy thẳng file này) ----------
const MAIN_RUN = process.argv[1] && import.meta.url.endsWith(process.argv[1].split("/").pop());
const fmt = (n) => Math.round(n).toLocaleString("vi-VN");
if (MAIN_RUN) for (const key of Object.keys(PROFILES)) {
  const P = PROFILES[key], R = run(P);
  console.log(`\n===== Người chơi ${P.name}, ${DAYS} ngày game (1 năm = 28 ngày), bộ đăng bài tính tối đa ${MAX_MON} món =====`);
  console.log("Lên cấp:", Object.entries(R.lvDay).filter(([n]) => n > 1).map(([n, d]) => `cấp ${n} (${LEVELS[n - 1].min.toLocaleString("vi-VN")}) ngày ${d}`).join(" · "));
  console.log("Ngày | Cấp | Xu đang có | Xu +/ngày | Follower | +/ngày | Món có | Điểm bộ | Nhà | Nội thất | Còn ở tiệm (xu)");
  for (const r of R.rows) if (r.d <= 7 || r.d % 7 === 0 || process.env.ALL) console.log([r.d, r.lv, fmt(r.coins), (r.dc >= 0 ? "+" : "") + fmt(r.dc), fmt(r.fans), "+" + fmt(r.df), r.owned, r.pts, r.house ? "có" : "chưa", r.furn + "/30", fmt(r.buyLeft)].join(" | "));
  const tot = (o) => Object.entries(o).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k} ${fmt(v)}`).join(" · ");
  console.log("Xu kiếm được theo nguồn:", tot(Object.fromEntries(Object.entries(R.earn).filter(([k]) => !k.startsWith("follower")))));
  console.log("Xu tiêu:", tot(R.spend));
  console.log("Follower theo nguồn:", tot(R.fan));
  console.log("Hết mục tiêu:", JSON.stringify(R.doneDay), "· đồ giới hạn có:", R.limOwned, "/", CATALOG.filter((c) => isLimited(c)).length, "· món Pearl còn thiếu:", R.pearlLeft);
  if (process.env.NHUOM !== "0") console.log(`Nhuộm (giá ×${GIA_DINH.dyeMult}, tối đa ${GIA_DINH.dyePerDay} lần/ngày): đã nhuộm ${R.dyedN} màu, còn ${R.dyeLeft} màu chưa nhuộm (tính cả món chưa có).`);
}
