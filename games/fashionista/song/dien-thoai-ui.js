// Điện thoại của Lina (Đợt 3 phiên 3.3c): vỏ máy, màn chính, 4 app (Innex, Đăng bài, Tin nhắn, Trang cá nhân).
// Phần nhìn mượn thẳng từ Your Idol (vỏ, hình nền, đồng hồ, khung 9 mảnh, icon nhỏ); chỉ nhập hàm vẽ, không đọc ván Your Idol.
// Mọi dữ liệu game lấy qua api do index.html đưa vào (makePhone(api)).
import { drawShell, drawWallpaper, drawClock } from "../../your-idol/js/dien-thoai.js";
import { theme } from "../../your-idol/js/ve.js";
import { svg, ICONS } from "../../your-idol/js/sprites.js";
import { drawAppTile } from "./icon-app.js";
import { ic as hudIc } from "./icon-hud.js";
import { threadsOf, unreadCount, markRead, feedAt } from "./dien-thoai.js";

// app trên màn chính: ô icon, màu app (khung nút, chip)
const APPS = [
  { id: "innex", tile: "innex", color: "#7b61ff", name: "appFeed" },
  { id: "post", tile: "post", color: "#4bb8d6", name: "appPost" },
  { id: "chat", tile: "msg", color: "#3fbf7f", name: "appMsg", short: "appMsgS" },
  { id: "jobs", tile: "job", color: "#e8a23a", name: "appJobs" },   // phiên 3.3c PR 2: việc làm thêm
  { id: "quest", tile: "quest", color: "#ff8fab", name: "qApp", short: "qAppS" },   // Đợt 4 (4.1): sổ nhiệm vụ (song/nhiem-vu-ui.js)
  { id: "profile", tile: "profile", color: "#ff8f7a", name: "appProfile", short: "appProfileS" },
  { id: "tv", tile: "tv", color: "#7b86e8", name: "appTv" },   // 12/12: Lumi TV, giết thời gian (song/lumi-tv.js)
  { id: "gift", tile: "gift", color: "#f27aa6", name: "appGift", short: "appGiftS" },   // 07/12: nhập mã quà (song/ma-qua.js)
];
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

export function makePhone(api) {
  const { tr } = api;
  let el = null, phone, screen, app, route = { app: null, tab: "feed", with: null }, result = null, SW = 0, SH = 0;
  let gift = { code: "", busy: false, err: "", got: null };   // app Mã quà: chữ đang gõ, đang kiểm, lỗi, quà vừa nhận
  let ptab = "posts", achGot = null;   // 6.1: Trang cá nhân đang xem Bài đăng hay Thành tựu; quà vừa nhận { id, lines }

  function build() {
    el = document.createElement("div"); el.id = "ph"; el.hidden = true;
    el.innerHTML = `<div class="phone" role="dialog" aria-label="${esc(tr("phone"))}"><canvas class="shell-art" aria-hidden="true"></canvas>
      <div class="screen"><div class="notch" aria-hidden="true"></div><div id="phApp"></div></div></div>`;
    document.body.append(el);
    phone = el.querySelector(".phone"); screen = el.querySelector(".screen"); app = el.querySelector("#phApp");
    el.addEventListener("click", (e) => { if (e.target === el) close(); });
    app.addEventListener("click", onClick);
    app.addEventListener("keydown", (e) => { if (e.key === "Enter" && e.target.classList.contains("gcode")) { e.preventDefault(); redeem(); } });
    addEventListener("keydown", (e) => { if (!el.hidden && e.key === "Escape") close(); });
    addEventListener("resize", () => { if (!el.hidden) { fit(); render(); } });
  }
  // Cỡ máy: iPad ngang có vỏ, zoom 2; màn thấp (điện thoại ngang) bỏ vỏ, màn rộng hơn, zoom ~1,5 cho chữ đủ to.
  function fit() {
    const W = innerWidth, H = innerHeight, shell = H >= 600;
    let k, pw, ph;
    if (shell) {
      k = H >= 1000 ? 2.5 : 2;
      pw = 200; ph = Math.max(300, Math.min(400, Math.floor((H - 24) / k)));
      SW = pw - 22; SH = ph - 22;
    } else {
      k = Math.max(1.2, Math.min(1.6, (H - 14) / 250));
      ph = Math.floor((H - 14) / k); pw = Math.min(240, Math.floor((W - 20) / k));
      SW = pw; SH = ph;
    }
    phone.classList.toggle("bare", !shell);
    phone.style.zoom = k; phone.style.width = pw + "px"; phone.style.height = ph + "px";
    const o = shell ? 11 : 0;
    Object.assign(screen.style, { left: o + "px", top: o + "px", width: SW + "px", height: SH + "px" });
    const art = el.querySelector(".shell-art");
    art.hidden = !shell;
    if (shell) { drawShell(art, pw, ph); art.style.width = pw + 6 + "px"; art.style.height = ph + 2 + "px"; }
  }
  function setTheme(color) { for (const [k, v] of Object.entries(theme(color))) screen.style.setProperty(k, v); }

  // ---------- mở / đóng ----------
  function open(id = null, opts = {}) {
    if (!el) build();
    const wasHidden = el.hidden;
    el.hidden = false;
    if (wasHidden) { api.hold(); fit(); }
    result = opts.result || null;
    route = { app: id, tab: id === "post" ? "post" : id === "profile" ? "profile" : "feed", with: opts.with || null };
    if (id === "post" || id === "profile") route.app = "innex";
    if (id === "chat" && route.with) readThread(route.with);
    if (id === "gift") gift = { code: "", busy: false, err: "", got: null };
    if (opts.ach) ptab = "ach"; achGot = null;
    render(!!id && !wasHidden);
  }
  function close() { if (!el || el.hidden) return; el.hidden = true; result = null; api.release(); }
  const isOpen = () => !!el && !el.hidden;
  // 12/12: giờ vẫn chạy khi cầm điện thoại, mỗi phút game cập nhật giờ trên thanh trạng thái + đồng hồ to ở màn chính
  function tick() {
    if (!isOpen()) return;
    const txt = api.timeText(api.now().min), big = txt.replace(/ ?[AP]M$/, "");
    app.querySelectorAll(".status > span:first-child").forEach((s) => { if (s.textContent !== txt) s.textContent = txt; });
    app.querySelectorAll("canvas[data-clock]").forEach((c) => {
      if (c.dataset.clock === big) return;
      c.dataset.clock = big; c.setAttribute("aria-label", big); drawClock(c, big, c.dataset.font); c.style.width = c.width + "px"; c.style.height = c.height + "px";
    });
  }

  function readThread(from) {
    const s = api.social(); if (!s.inbox.some((m) => m.from === from && !m.read)) return;
    api.setSocial({ ...s, inbox: markRead(s.inbox, from) });
  }

  // ---------- vẽ ----------
  function render(anim = false) {
    const a = APPS.find((x) => x.id === route.app);
    setTheme(a ? (route.app === "innex" && route.tab === "profile" ? "#ff8f7a" : route.app === "innex" && route.tab === "post" ? "#4bb8d6" : a.color) : "#7b61ff");
    app.innerHTML = route.app ? appScreen(anim) : homeScreen();
    paint();
    const v = app.querySelector(".view"); if (v) v.scrollTop = route.app === "chat" && route.with ? v.scrollHeight : 0;
  }
  function paint() {
    app.querySelectorAll("canvas[data-wall]").forEach((c) => drawWallpaper(c, SW, SH));
    app.querySelectorAll("canvas[data-tile]").forEach((c) => drawAppTile(c, c.dataset.tile, 30));
    app.querySelectorAll("canvas[data-clock]").forEach((c) => { drawClock(c, c.dataset.clock, c.dataset.font); c.style.width = c.width + "px"; c.style.height = c.height + "px"; });
    app.querySelectorAll("canvas[data-face]").forEach((c) => api.face(c.dataset.face, c));
    app.querySelectorAll("canvas[data-photo]").forEach((c) => api.photo(c, JSON.parse(c.dataset.photo)));
    app.querySelectorAll("canvas[data-snap]").forEach((c) => { api.snapshot(c); c.style.width = c.style.height = (SW - 24) + "px"; });
  }
  function status(dark = false) {
    const t = api.now();
    return `<div class="status ${dark ? "dark" : ""}"><span>${api.timeText(t.min)}</span><span class="sp"></span><i class="ic ic-coin"></i><span>${api.coins()}</span></div>`;
  }
  function icon(a) {
    let badge = "";
    if (a.id === "chat") { const u = unreadCount(api.social().inbox); if (u) badge = `<span class="badge">${u}</span>`; }
    if (a.id === "quest" && api.questBadge && api.questBadge()) badge = `<span class="badge">!</span>`;
    if ((a.id === "profile" || a.id === "innex") && api.achBadge && api.achBadge()) badge = `<span class="badge">!</span>`;   // 6.1: thành tựu chờ nhận
    if (a.id === "post" && api.postedToday()) badge = `<span class="badge" style="background:#24b5a5">✓</span>`;
    return `<button class="icon" data-act="open" data-v="${a.id}" aria-label="${esc(tr(a.name))}"><canvas data-tile="${a.tile}"></canvas><span>${esc(tr(a.short || a.name))}</span>${badge}</button>`;
  }
  function homeScreen() {
    const t = api.now(), s = api.social(), p = api.progress(s.followers);
    const big = api.timeText(t.min).replace(/ ?[AP]M$/, ""), compact = SH < 300;
    const trs = api.trends(t.day).map((x) => `<span class="chip ${x.age === 0 ? "new" : ""}">#${esc(api.trendName(x))}</span>`).join("");
    return `<canvas class="wall" data-wall style="width:${SW}px;height:${SH}px"></canvas>${status()}
      <div class="home ${compact ? "compact" : ""}">
        <canvas class="clock" data-clock="${big}" data-font='400 ${compact ? 40 : 48}px VT323' aria-label="${esc(big)}"></canvas>
        <div class="date"><i></i>${esc(api.dateText(t.day))}<i></i></div>
        <div class="apps4">${APPS.map(icon).join("")}</div>
        <button class="widget" data-act="open" data-v="profile" aria-label="${esc(tr("appProfile"))}">
          <div class="row"><i class="ic ic-fans"></i><b class="num">${api.short(s.followers)}</b><span class="lv">${esc(tr("lvN", { n: p.lv }))} · ${esc(tr("lvName")[p.cur.id])}</span></div>
          <div class="prog"><i style="width:${Math.round(p.pct * 100)}%"></i></div>
          <div class="muted">${esc(tr("trendsT"))}</div><div class="wtr">${trs}</div></button>
        <div class="spacer"></div>
      </div>
      <div class="homebar" data-act="close" role="button" aria-label="${esc(tr("back"))}"><i></i></div>`;
  }
  function appScreen(anim) {
    let title = "", body = "", tabs = "", back = "home", foot = "";
    if (route.app === "innex") {
      title = `<span class="title logo">inn<i>ex</i></span>`;
      body = route.tab === "post" ? postView() : route.tab === "profile" ? profileView() : feedView();
      const T = { feed: ICONS.feed, post: ICONS.post, profile: ICONS.profile };
      tabs = `<nav class="ptabs">${Object.keys(T).map((k) => `<button data-act="tab" data-v="${k}" class="${k === route.tab ? "on" : ""} ${k === "post" ? "mid" : ""}" aria-label="${esc(tr(k === "feed" ? "appFeed" : k === "post" ? "appPost" : "appProfile"))}">${svg(T[k])}</button>`).join("")}</nav>`;
    } else if (route.app === "jobs") {
      title = `<span class="title h">${esc(tr("appJobs"))}</span>`; body = jobsView();
    } else if (route.app === "quest") {
      title = `<span class="title h">${esc(tr("qApp"))}</span>`; body = api.questView();
    } else if (route.app === "tv") {
      title = `<span class="title h">${esc(tr("appTv"))}</span>`; body = tvView();
    } else if (route.app === "gift") {
      title = `<span class="title h">${esc(tr("appGift"))}</span>`; body = giftView();
    } else if (route.app === "chat" && route.with) {
      title = `<span class="title dm-head"><canvas class="rava" width="18" height="18" data-face="${route.with}"></canvas><span class="h">${esc(api.npcName(route.with))}</span></span>`;
      back = "chats"; body = threadView();
      const rep = api.replies(route.with);
      foot = rep ? `<div class="replies">${rep.note ? `<p class="muted">${esc(rep.note)}</p>` : ""}${rep.acts.map((a) => `<button class="rbtn" data-act="reply" data-v="${a.k}">${esc(a.label)}</button>`).join("")}</div>`
        : `<div class="composer">${esc(tr("msgNoReply"))}</div>`;
    } else if (route.app === "chat") {
      title = `<span class="title h">${esc(tr("appMsg"))}</span>`; body = chatView();
    }
    return `<div class="appwin ${anim ? "open" : ""}">${status()}
      <div class="appbar"><button class="backbtn" data-act="${back}" aria-label="${esc(tr("back"))}">${svg(ICONS.back)}</button>${title}</div>
      <div class="view">${body}</div>${foot}${tabs}</div>
      <div class="homebar" data-act="home" role="button" aria-label="${esc(tr("back"))}"><i></i></div>`;
  }

  // ---------- Innex: bảng tin ----------
  function feedView() {
    const t = api.now(), s = api.social();
    const trs = api.trends(t.day).map((x) => `<span class="chip ${x.age === 0 ? "new" : ""}">#${esc(api.trendName(x))} <span class="fl">${svg(ICONS.flame).repeat(x.heat)}</span></span>`).join("");
    const npc = feedAt(t, 3, api.level ? api.level() : 99).map((p) => ({ k: p.day * 1440 + p.min, html: npcPost(p) }));
    const mine = s.posts.filter((q) => q.day >= t.day - 2).map((q) => ({ k: q.day * 1440 + 1439, html: minePost(q) }));
    const all = [...npc, ...mine].sort((a, b) => b.k - a.k).map((x) => x.html).join("");
    const hire = api.hiring().map(hirePost).join("");
    const au = api.auctionPost && api.auctionPost();   // phiên 3.4b: món đấu giá hôm nay
    const auc = au ? `<article class="hire auc"><div class="ph"><img class="rava" src="${esc(au.img)}" alt=""><span class="who">${esc(au.meta)}</span><span class="tagj">${esc(au.tag)}</span></div><p>${esc(au.text)}</p></article>` : "";
    const fwp = api.fwPost && api.fwPost();   // phiên 3.8: tin quán quân Fashion Week tuần gần nhất
    const fwn = fwp ? `<article class="hire auc"><div class="ph"><img class="rava" src="${esc(fwp.img)}" alt=""><span class="who">${esc(fwp.meta)}</span><span class="tagj">${esc(fwp.tag)}</span></div><p>${esc(fwp.text)}</p></article>` : "";
    const fe = api.festPost && api.festPost();   // 7.1: sự kiện theo lịch đang chạy, ghim trên cùng
    const fen = fe ? `<article class="hire fe"><img class="febn" src="${esc(fe.img)}" alt=""><div class="ph"><span class="who">${esc(fe.title)}</span><span class="tagj">${esc(fe.tag)}</span></div><p>${esc(fe.text)}</p><p class="muted">${esc(fe.meta)}</p><button class="btn" data-act="fest">${esc(fe.btn)}</button></article>` : "";
    return `<div class="trbox"><div class="h">${esc(tr("trendsT"))}</div><div class="trs">${trs}</div></div>
      ${fen}${fwn}${hire}${auc}${all || `<div class="hint">${esc(tr("feedNone"))}</div>`}<div class="end muted c">${esc(tr("feedEnd"))}</div>`;
  }
  // tin tuyển part-time (phiên 3.3c PR 2): ghim đầu bảng tin, chạm nút là vào cuộc trò chuyện với chủ tiệm
  function hirePost(j) {
    return `<article class="hire"><div class="ph"><canvas class="rava" width="18" height="18" data-face="${j.owner}"></canvas><span class="who">${esc(j.shop)}</span><span class="tagj">${esc(tr("hiringTag"))}</span></div>
      <p>${esc(j.text)}</p><p class="muted">${esc(j.meta)}</p>
      <button class="btn" data-act="dm" data-v="${j.owner}">${esc(tr("hireBtn", { who: api.npcName(j.owner) }))}</button></article>`;
  }
  // app Việc làm thêm: ca sắp tới + từng tiệm (cấp việc, số ca, lương; tiệm chưa mở thì ghi cấp cần)
  function jobsView() {
    const d = api.jobsInfo();
    const next = d.shift ? `<div class="jnext"><b class="h">${esc(tr("jobNextT"))}</b><p>${esc(d.shift)}</p></div>` : `<div class="jnext none"><p>${esc(tr("jobNone"))}</p></div>`;
    return next + d.list.map((j) => `<div class="jcard ${j.locked ? "lock" : ""}"><canvas class="rava" width="26" height="26" data-face="${j.owner}"></canvas>
      <div class="jt"><b>${esc(j.shop)}</b><span class="muted">${esc(j.meta)}</span>${j.stat ? `<span>${esc(j.stat)}</span>` : ""}</div>
      ${j.locked || !j.ready ? `<span class="jl">${esc(j.locked ? tr("jobLocked", { n: j.lv }) : tr("jobSoon"))}</span>` : `<button class="btn" data-act="dm" data-v="${j.owner}">${esc(tr("jobMsgBtn"))}</button>`}</div>`).join("");
  }
  // app Lumi TV (12/12): mỗi hoạt động một dòng, tua được thì có nút, không thì ghi lý do
  function tvView() {
    const d = api.tvInfo();
    return `<div class="jnext ${d.note ? "" : "none"}"><p>${esc(d.note || tr("tvHint"))}</p></div>` + d.acts.map((a) => `<div class="jcard tvrow ${a.ok ? "" : "lock"}">
      <div class="jt"><b>${esc(a.name)}</b><span class="muted">${esc(a.len)}</span>${a.sub ? `<span>${esc(a.sub)}</span>` : ""}</div>
      ${a.ok ? `<button class="btn" data-act="tv" data-v="${a.id}">${esc(a.btn)}</button>` : `<span class="jl">${esc(a.why)}</span>`}</div>`).join("");
  }
  const whenText = (day, min) => { const t = api.now(); return day === t.day ? api.timeText(min) : tr("profDay", { d: day }); };
  function npcPost(p) {
    const w = SW, h = Math.round(SW * 0.8), cap = (tr("feedCap")[p.who]?.[p.at] || [""])[p.cap] || "";
    const tag = api.npcTag(p.who);
    return `<article class="ig"><div class="ph"><canvas class="rava" width="18" height="18" data-face="${p.who}"></canvas><span class="who">${esc(api.npcName(p.who))}</span><span class="muted">· ${esc(whenText(p.day, p.min))}</span></div>
      <canvas class="art" width="${w}" height="${h}" style="width:${w}px;height:${h}px" data-photo='${JSON.stringify({ who: p.who, x: p.x, min: p.min, day: p.day, selfie: p.selfie, street: p.street })}'></canvas>
      <div class="pacts"><span class="act">${svg(ICONS.heartO)}</span><span class="act">${svg(ICONS.comment)}</span><span class="act">${svg(ICONS.share)}</span><span class="sp"></span><span class="act">${svg(ICONS.save)}</span></div>
      <div class="likes">${esc(tr("likesN", { n: api.short(p.likes) }))}</div>
      <div class="cap"><span class="who">${esc(api.npcName(p.who))}</span> ${esc(cap)} <span class="htag">#${esc(tag)}</span></div></article>`;
  }
  function minePost(q) {
    const w = SW;
    return `<article class="ig"><div class="ph"><canvas class="rava" width="18" height="18" data-face="lina"></canvas><span class="who">Lina</span>${titleTag()}<span class="muted">· ${esc(tr("profDay", { d: q.day }))}</span></div>
      ${q.img ? `<img src="${q.img}" alt="" style="display:block;width:${w}px;height:${w}px;image-rendering:pixelated">` : ""}
      <div class="pacts"><span class="act on">${svg(ICONS.heartF)}</span><span class="act">${svg(ICONS.comment)}</span><span class="act">${svg(ICONS.share)}</span></div>
      <div class="mine">+${api.short(q.gained)} ${esc(tr("fansS"))}${q.trend ? " · #" + esc(api.trendName({ kind: api.trendKind(q.trend), key: q.trend })) : ""}</div></article>`;
  }

  // ---------- Innex: đăng bài ----------
  function postView() {
    if (result) return resultView();
    const r = api.postPreview(), done = api.postedToday();
    const trs = r.hits.map((x) => `<span class="chip ${x.n >= api.HIT_MIN ? "hit" : ""}">#${esc(api.trendName(x))} · ${x.n}</span>`).join("");
    return `<div class="ppad">
      <canvas class="snap" data-snap></canvas>
      <p class="pline">${r.best ? esc(tr("postHit", { t: api.trendName(r.best), n: r.best.n })) : esc(tr("postMiss"))}</p>
      <div class="trs" style="margin-bottom:5px">${trs}</div>
      <p class="pline">${esc(tr("postFresh", { p: Math.round(r.freshAvg * 100) }))}</p>
      <p class="pline muted">${esc(tr("postAt", { w: api.whereText() }))}</p>
      ${done ? `<p class="pline"><b>${esc(tr("postDone"))}</b></p>` : !r.items ? `<p class="pline"><b>${esc(tr("postEmpty"))}</b></p>` : `<p class="pline muted">${esc(tr("phoneHint"))}</p>`}
      <button class="btn" data-act="post" ${done || !r.items ? "disabled" : ""}>${esc(tr("postBtn"))}</button></div>`;
  }
  function resultView() {
    const { res: r, img, cm } = result;
    return `<div class="ppad">
      ${img ? `<img src="${img}" alt="" style="display:block;width:${SW - 24}px;height:${SW - 24}px;margin:0 auto 6px;image-rendering:pixelated">` : ""}
      <p class="pline h gain">+${api.short(r.gained)} ${esc(tr("fansS"))}</p>
      ${r.boost ? `<p class="pline">${esc(tr("postBoost", { n: r.boost }))}</p>` : ""}
      ${r.best && r.best.age === 0 ? `<p class="pline">${esc(tr("postFirst", { t: api.trendName(r.best) }))}</p>` : r.best ? `<p class="pline">${esc(tr("postHit", { t: api.trendName(r.best), n: r.best.n }))}</p>` : ""}
      <p class="pline muted">${esc(tr("likesN", { n: api.short(r.likes) }))} · ${esc(tr("cmtsN", { n: r.comments }))}</p>
      <ul class="pcmts">${cm.map((x) => `<li><span class="who">@${esc(x.who)}</span> ${esc(x.text)}</li>`).join("")}</ul>
      <button class="btn" data-act="tab" data-v="profile">${esc(tr("appProfile"))}</button><button class="btn alt" data-act="close">${esc(tr("yay"))}</button></div>`;
  }
  // ---------- Innex: trang cá nhân ----------
  // 6.1: danh hiệu đang đeo (chỉ để khoe), hiện cạnh tên Lina trên bài và dưới tên ở Trang cá nhân
  const titleTag = () => { const t = api.achTitleName ? api.achTitleName() : ""; return t ? `<span class="ach-tt">✦ ${esc(t)}</span>` : ""; };
  function profileView() {
    const s = api.social(), p = api.progress(s.followers), nx = p.next, z = api.nextZone(nx);
    const posts = s.posts.length ? `<div class="pposts">${s.posts.map((q) => `<figure>${q.img ? `<img src="${q.img}" alt="">` : ""}<small>+${api.short(q.gained)}</small></figure>`).join("")}</div>` : `<div class="hint">${esc(tr("profNone"))}</div>`;
    const k = api.achBadge ? api.achBadge() : 0;
    const sub = api.achBoard ? `<nav class="ach-sub"><button data-act="ptab" data-v="posts" class="${ptab === "posts" ? "on" : ""}">${esc(tr("acPostsTab"))}</button><button data-act="ptab" data-v="ach" class="${ptab === "ach" ? "on" : ""}">${esc(tr("acTab"))}${k ? ` <span class="ach-k">${k}</span>` : ""}</button></nav>` : "";
    return `<div class="pf"><div class="pf-top"><canvas class="rava big" width="44" height="44" data-face="lina"></canvas>
      <div class="pf-n"><div><b>${s.posts.length}</b>${esc(tr("profPostsS"))}</div><div><b>${api.short(s.followers)}</b>${esc(tr("fansS"))}</div><div><b>${p.lv}</b>${esc(tr("lvS"))}</div></div></div>
      <p class="h" style="margin-top:5px">Lina</p><span class="rank">${esc(tr("lvName")[p.cur.id])}</span>${titleTag()}
      <div class="prog"><i style="width:${Math.round(p.pct * 100)}%"></i></div>
      <p class="muted">${p.gate ? esc(p.gate) : nx ? esc(tr("profNext", { n: (nx.min - s.followers).toLocaleString(), name: tr("lvName")[nx.id] })) + (z ? " · " + esc(tr("profUnlock", { z })) : "") : esc(tr("profMax"))}</p></div>
      ${sub}${ptab === "ach" && api.achBoard ? achView() : posts}`;
  }
  // ---------- 6.1 Thành tựu ----------
  function achView() {
    const groups = api.achBoard(), tl = api.achTitles(), cur = api.achTitle();
    const N = (n) => Number(n).toLocaleString();
    const titleBox = tl.length ? `<div class="ach-tl"><b>${esc(tr("acTitles"))}</b><div>${[{ id: "", name: tr("acTitleNone") }, ...tl].map((t) => `<button class="chip ${t.id === cur ? "on" : ""}" data-act="achWear" data-v="${t.id}">${esc(t.name)}</button>`).join(" ")}</div><p class="muted">${esc(tr("acTitleHint"))}</p></div>` : "";
    const row = (r) => {
      const name = r.hidden ? tr("acSecret") : tr("acName")[r.id] || r.id;
      const one = r.goal === 1 ? (tr("acDesc1") || {})[r.id] : "";   // mốc 1: câu số ít ("Sew 1 item")
      const desc = r.hidden ? tr("acSecretD") : (one || (tr("acDesc")[r.id] || "").replaceAll("{n}", N(r.goal)));
      const meds = r.meds.map((m, i) => `<i class="ach-m ${m} ${i < r.tier ? "on" : ""}" title="${esc(tr("acMed")[m])}"></i>`).join("");
      const full = r.tier >= r.n, pct = full ? 100 : Math.round(Math.min(1, r.value / r.goal) * 100);
      const extra = [r.title ? "✦ " + r.title : "", r.big ? tr("acBig")[r.big] : ""].filter(Boolean).join(" · ");
      const got = achGot && achGot.id === r.id ? `<div class="ach-got">${achGot.lines.map((x) => `<span>${Array.isArray(x) ? hudIc(x[0]) + " " + esc(x[1]) : esc(x)}</span>`).join("")}</div>` : "";
      const act = r.claim ? `<button class="btn" data-act="achClaim" data-v="${r.id}">${esc(tr("acClaim"))}</button>` : full ? `<span class="ach-ok">✓</span>` : "";
      return `<div class="ach-r ${full ? "full" : ""} ${r.hidden ? "hid" : ""}"><div class="ach-ms">${meds}</div>
        <div class="ach-t"><b>${esc(name)}</b><span class="muted">${esc(desc)}</span>
        ${r.hidden || full ? "" : `<div class="prog"><i style="width:${pct}%"></i></div><span class="muted">${esc(tr("acNext", { v: N(r.value), n: N(r.goal) }))}</span>`}
        ${extra && !r.hidden ? `<span class="ach-x">${esc(extra)}</span>` : ""}${got}</div>${act}</div>`;
    };
    const k = api.achBadge ? api.achBadge() : 0;   // 12/12 (Clair): nút Nhận hết ở đầu tab
    const all = k && api.achClaimAll ? `<div class="ach-all"><button class="btn" data-act="achAll">${esc(tr("acClaimAll", { n: k }))}</button></div>` : "";
    const allGot = achGot && achGot.id === "*" ? `<div class="ach-got ach-allgot">${achGot.lines.map((x) => `<span>${Array.isArray(x) ? hudIc(x[0]) + " " + esc(x[1]) : esc(x)}</span>`).join("")}</div>` : "";
    return `<div class="ach">${all}${allGot}${titleBox}${groups.map((g) => `<div class="ach-g"><span>${esc(tr("acGroup")[g.g])}</span><span class="muted">${esc(tr("acCount", { d: g.done, n: g.total }))}</span></div>${g.rows.map(row).join("")}`).join("")}</div>`;
  }

  // ---------- Mã quà (07/12) ----------
  function giftView() {
    if (gift.got) {
      const g = gift.got, rows = g.rows.map((r) => `<div class="grow">${r.ic ? `<i class="ic ic-${r.ic}"></i>` : `<img src="${esc(r.img)}" alt="">`}<span>${esc(r.text)}</span></div>`).join("");
      return `<div class="ppad gift-got"><p class="pline h c">${esc(tr("giftGot"))}</p><div class="grows${g.rows.length > 3 ? " two" : ""}">${rows}</div>
        ${g.swapped ? `<p class="pline muted">${esc(tr("giftSwap", { n: g.swapped }))}</p>` : ""}
        <button class="btn" data-act="close">${esc(tr("yay"))}</button><button class="btn alt" data-act="giftAgain">${esc(tr("giftAgain"))}</button></div>`;
    }
    return `<div class="ppad"><p class="pline">${esc(tr("giftHint"))}</p>
      <input class="gcode" type="text" maxlength="32" autocomplete="off" autocapitalize="characters" spellcheck="false" placeholder="${esc(tr("giftPh"))}" value="${esc(gift.code)}" aria-label="${esc(tr("giftPh"))}">
      ${gift.err ? `<p class="pline gerr">${esc(tr("giftErr")[gift.err] || "")}</p>` : ""}
      <button class="btn" data-act="redeem" ${gift.busy ? "disabled" : ""}>${esc(tr(gift.busy ? "giftWait" : "giftBtn"))}</button></div>`;
  }
  async function redeem() {
    const inp = app.querySelector(".gcode"); if (!inp || gift.busy) return;
    gift.code = inp.value; gift.busy = true; gift.err = ""; render();
    let out; try { out = await api.redeem(gift.code); } catch (e) { out = { ok: false, why: "bad" }; }
    gift.busy = false;
    if (out.ok) { gift.got = out.got; gift.code = ""; } else gift.err = out.why;
    if (route.app === "gift") { render(); if (!out.ok) { const i = app.querySelector(".gcode"); if (i) i.focus(); } }
  }

  // ---------- Tin nhắn ----------
  function msgText(m) { if (m.k !== "lv" && m.k !== "hi") return api.jobMsg(m); return m.k === "lv" ? (tr("lvMsg")[m.from] || {})[m.n] || "" : (tr("msgHi")[m.from] || ""); }
  function chatView() {
    const list = threadsOf(api.social().inbox);
    if (!list.length) return `<div class="hint c">${esc(tr("msgNone"))}</div>`;
    return list.map((th) => { const last = th.msgs[th.msgs.length - 1];
      return `<button class="dm ${th.unread ? "unread" : ""}" data-act="thread" data-v="${th.from}"><canvas class="rava" width="26" height="26" data-face="${th.from}"></canvas>
        <span class="dm-t"><span class="nm">${esc(api.npcName(th.from))}</span><span class="pv">${esc(msgText(last))}</span></span>${th.unread ? `<i class="udot"></i>` : ""}</button>`; }).join("");
  }
  function threadView() {
    const th = threadsOf(api.social().inbox).find((x) => x.from === route.with);
    if (!th) return "";
    let lastDay = -1;
    return `<div class="bubbles">${th.msgs.map((m) => {
      const line = m.day !== lastDay ? `<div class="dayline">${m.day ? esc(api.dateText(m.day)) : esc(tr("msgEarlier"))}</div>` : "";
      lastDay = m.day;
      if (m.me) return `${line}<div class="brow me"><div class="bubble">${esc(msgText(m))}</div></div>`;
      return `${line}<div class="brow"><canvas class="rava" width="14" height="14" data-face="${m.from}"></canvas><div class="bubble">${esc(msgText(m))}</div></div>`;
    }).join("")}</div>`;
  }

  // ---------- chạm ----------
  function onClick(e) {
    const b = e.target.closest("[data-act]"); if (!b) return;
    const v = b.dataset.v;
    switch (b.dataset.act) {
      case "close": close(); break;
      case "redeem": redeem(); break;
      case "qthink": close(); api.questThink(); break;
      case "fest": close(); api.openFest(); break;
      case "tv": close(); api.tvWatch(v); break;
      case "ptab": ptab = v; achGot = null; render(); break;
      case "achClaim": { const lines = api.achClaim(v); achGot = lines ? { id: v, lines } : null; const vw = app.querySelector(".view"), y = vw ? vw.scrollTop : 0; render(); const vw2 = app.querySelector(".view"); if (vw2) vw2.scrollTop = y; break; }
      case "achAll": { const lines = api.achClaimAll(); achGot = lines ? { id: "*", lines } : null; render(); const vw2 = app.querySelector(".view"); if (vw2) vw2.scrollTop = 0; break; }
      case "achWear": { api.achWear(v); const vw = app.querySelector(".view"), y = vw ? vw.scrollTop : 0; render(); const vw2 = app.querySelector(".view"); if (vw2) vw2.scrollTop = y; break; }
      case "giftAgain": gift = { code: "", busy: false, err: "", got: null }; render(); break;
      case "home": result = null; route = { app: null, tab: "feed", with: null }; render(); break;
      case "open": open(v); break;
      case "tab": if (v !== "post") result = null; route.tab = v; render(); break;
      case "chats": route.with = null; render(); break;
      case "thread": route.with = v; readThread(v); render(); break;
      case "dm": route = { app: "chat", tab: "feed", with: v }; readThread(v); render(true); break;
      case "reply": api.reply(route.with, v); readThread(route.with); render(); { const vw = app.querySelector(".view"); if (vw) vw.scrollTop = vw.scrollHeight; } break;
      case "post": {
        const c = app.querySelector("canvas[data-snap]");
        const out = api.doPost(c);
        if (!out.ok) { render(); break; }
        result = out; render(); api.celebrate(out.res);
        break;
      }
    }
    api.badge();
  }
  return { open, close, isOpen, tick, refresh: () => { if (isOpen()) render(); } };
}
