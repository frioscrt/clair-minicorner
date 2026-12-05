// Giao diện điện thoại pixel (Phiên 1b): màn hình chính có app, bấm icon là app phóng ra toàn màn.
// Chỉ đọc/ghi ván qua state.js và posts.js; luật chơi không đổi so với Phiên 1.
import { UI, TOPICS, SLOTS, POST_TYPES, CAPTIONS, SKILLS, NIGHT_LINES, CAPTION_TEXT,
  APPS, DOCK, SLEEP_APP, WEEKDAYS, WEEKDAYS_SHORT, GAME_CLOCK, INNEX_TABS, SOON, HOME_HINTS } from "./noi-dung.js";
import { newGame, load, save, wipe, sleep, outing, daySummary } from "./state.js";
import { canPost, scorePost, applyPost } from "./posts.js";
import { rankOf, nextRank, fmt } from "./followers.js";
import { unread } from "./inbox.js";
import { character } from "./character.js";
import { svg, ICONS, drawPostArt } from "./sprites.js";
import { drawAppIcon, drawWallpaper, drawBigText, drawChart, theme } from "./ve.js";

const fitEl = document.getElementById("fit"), phone = document.getElementById("phone");
const screen = document.getElementById("screen"), app = document.getElementById("app");

let S = null, setupDraft = null, draft = null;
let route = { app: null };           // app đang mở (null = màn hình chính)
let innexTab = "feed", chatWith = null, calSel = null, openFrom = null;
let SW = 178, SH = 360;              // kích thước màn hình tính bằng chấm

const esc = t => String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const topicName = k => TOPICS[k].name;
const appInfo = id => id === "sleep" ? SLEEP_APP : APPS.find(a => a.id === id);
const freshDraft = () => ({ type: "photo", topic: S ? S.niche : null, trendTag: null, slot: null, caption: null });
const fill = (t, o) => t.replace(/\{(\w+)\}/g, (_, k) => o[k] ?? "");

// ---------- Khung: chọn độ phóng nguyên lần cho vừa màn ----------
function fit() {
  const r = fitEl.getBoundingClientRect(), cs = getComputedStyle(fitEl);
  const W = r.width - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
  const H = r.height - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
  const shell = W >= 440 && H >= 700;
  let k, pw, ph;
  if (shell) {
    k = W >= 660 && H >= 1180 ? 3 : 2;
    pw = 200; ph = Math.max(340, Math.min(420, Math.floor((H - 24) / k)));
    SW = pw - 22; SH = ph - 22;
  } else {
    k = W >= 540 && H >= 960 ? 3 : 2;
    pw = Math.floor(W / k); ph = Math.floor(H / k);
    SW = pw; SH = ph;
  }
  document.body.classList.toggle("bare-mode", !shell);
  phone.classList.toggle("bare", !shell);
  phone.style.zoom = k;
  phone.style.width = pw + "px"; phone.style.height = ph + "px";
}

export async function start() {
  fit();
  try {
    await Promise.all([document.fonts.load("10px Galmuri9", "Đây"), document.fonts.load("12px Galmuri11", "Đây"),
      document.fonts.load('700 30px "Pixelify Sans"', "07:00")]);
  } catch (e) {}
  S = load();
  if (S) draft = freshDraft();
  render();
  let t; addEventListener("resize", () => { clearTimeout(t); t = setTimeout(() => { const a = [SW, SH]; fit(); if (a[0] !== SW || a[1] !== SH) render(); }, 120); });
}

// ---------- Vẽ chung ----------
let themed = null;
function setTheme(color) {
  if (themed === color) return;
  themed = color;
  for (const [k, v] of Object.entries(theme(color))) screen.style.setProperty(k, v);
}

function render(anim = false) {
  setTheme(S && route.app ? appInfo(route.app).color : "#7b61ff");
  if (!S) { renderSetup(); return; }
  app.innerHTML = route.app ? appScreen(route.app, anim) : homeScreen();
  paint(app);
}

function paint(root) {
  root.querySelectorAll("canvas[data-wall]").forEach(c => drawWallpaper(c, SW, SH));
  root.querySelectorAll("canvas[data-icon]").forEach(c => {
    const a = appInfo(c.dataset.icon), sz = +(c.dataset.sz || 30);
    drawAppIcon(c, a.id, a.color, sz);
    c.style.width = sz + "px"; c.style.height = sz + 2 + "px";
  });
  root.querySelectorAll("canvas[data-big]").forEach(c => {
    drawBigText(c, c.dataset.big, c.dataset.font, c.dataset.color, c.dataset.shadow);
    c.style.width = c.width + "px"; c.style.height = c.height + "px";
  });
  root.querySelectorAll("canvas[data-art]").forEach(c => drawPostArt(c, c.dataset.art, TOPICS[c.dataset.art].bg, +c.dataset.seed || 0));
  root.querySelectorAll("canvas[data-ava]").forEach(c => character().draw(c, c.dataset.ava));
  root.querySelectorAll("canvas[data-chart]").forEach(c => {
    drawChart(c, +c.dataset.w, +c.dataset.h, [...(S.history || []).map(h => h.followers), S.followers]);
  });
}

const canvasPx = (attrs, w, h) => `<canvas ${attrs} width="${w}" height="${h}" style="width:${w}px;height:${h}px"></canvas>`;
const art = (topic, seed, w, h, cls = "art") => canvasPx(`class="${cls}" data-art="${topic}" data-seed="${seed}"`, w, h);
const ava = (look, s) => canvasPx(`data-ava="${esc(look)}"`, s, s);
const bigText = (text, font, color, shadow = "", cls = "") =>
  `<canvas class="${cls}" data-big="${esc(text)}" data-font='${font}' data-color="${color}" data-shadow="${shadow}" aria-label="${esc(text)}"></canvas>`;

function statusBar(dark = false, bg = "") {
  const cells = [0, 1, 2].map(i => `<i class="${i < S.energy ? (S.energy === 1 ? "low" : "") : "off"}"></i>`).join("");
  return `<div class="status ${dark ? "dark" : ""}" ${bg ? `style="background:${bg}"` : ""}>
    <span class="time">${GAME_CLOCK[S.energy] || GAME_CLOCK[0]}</span>
    <span class="batt" aria-label="Năng lượng ${S.energy}/3"><span class="bk">${cells}</span><span class="tip"></span></span></div>`;
}

const weekday = d => WEEKDAYS[(d - 1) % 7];
const dayLabel = () => S.day <= UI.season ? `Ngày ${S.day}/${UI.season}` : `Ngày ${S.day}`;

// ---------- Màn hình chính ----------
function iconBtn(id, withLabel = true, extra = "") {
  const a = appInfo(id);
  let badge = "";
  if (id === "chat") { const u = unread(S); if (u) badge = `<span class="badge">${u}</span>`; }
  if (id === "trend" && S.trends.some(t => t.age === 0)) badge = `<span class="badge dot"></span>`;
  return `<button class="icon ${extra}" data-act="open" data-v="${id}" aria-label="${esc(a.name)}">
    <canvas data-icon="${id}"></canvas>${withLabel ? `<span>${esc(a.name)}</span>` : ""}${badge}</button>`;
}

function homeScreen() {
  const hot = S.trends.slice().sort((a, b) => (a.age - b.age) || (b.heat - a.heat))[0];
  const bolts = [0, 1, 2].map(i => svg(ICONS.bolt, "pix" + (i < S.energy ? "" : " off"))).join("");
  const showWidget = SH >= 322, compact = SH < 370;
  return `<canvas class="wall" data-wall style="width:${SW}px;height:${SH}px"></canvas>
    ${statusBar()}
    <div class="home ${compact ? "compact" : ""}">
      ${bigText(GAME_CLOCK[S.energy] || GAME_CLOCK[0], '700 30px "Pixelify Sans"', "#7b61ff", "#ffffff", "clock")}
      <div class="date">${weekday(S.day)} · ${dayLabel()}</div>
      <div class="grid">${APPS.map(a => iconBtn(a.id)).join("")}</div>
      ${showWidget ? `<button class="widget" data-act="open" data-v="trend">
        <div class="row"><span class="h">Hôm nay</span><span class="muted">·</span><span class="heart">♥</span> ${fmt(S.followers)} <span class="muted">·</span> <span style="display:inline-flex;gap:2px">${bolts}</span></div>
        <div class="tr">${hot ? esc(fill(HOME_HINTS.trendUp, { tag: hot.tag })) : HOME_HINTS.noTrend}</div></button>` : ""}
      <div class="spacer"></div>
      <div class="dock">${DOCK.map(id => iconBtn(id, false)).join("")}${iconBtn("sleep", false, S.energy === 0 ? "sleep-glow" : "")}</div>
    </div>
    <div class="homebar"><i></i></div>`;
}

// ---------- Khung một app ----------
function appScreen(id, anim) {
  const a = appInfo(id);
  let title = `<span class="title h b">${esc(a.name)}</span>`, back = "home", body = "", tabs = "";
  if (id === "innex") {
    title = `<span class="title logo">inn<i>ex</i></span><span class="right">${INNEX_TABS[innexTab]}</span>`;
    body = { feed: feedView, post: postView, profile: profileView }[innexTab]();
    tabs = `<nav class="tabs">${Object.entries(INNEX_TABS).map(([k, n]) => `<button data-act="itab" data-v="${k}" class="${k === innexTab ? "on" : ""} ${k === "post" ? "mid" : ""}">
      ${svg(ICONS[k])}<span>${n}</span></button>`).join("")}</nav>`;
  } else if (id === "chat" && chatWith) {
    title = `<span class="title h b">${esc(chatWith)}</span>`; back = "chat-list"; body = threadView();
  } else body = VIEWS[id]();
  const origin = anim && openFrom ? `transform-origin:${openFrom};` : "";
  return `<div class="appwin ${anim ? "open" : ""}" style="${origin}">
    ${statusBar(true, a.color)}
    <div class="appbar"><button class="backbtn" data-act="${back}" aria-label="Quay lại">${svg(ICONS.back)}</button>${title}</div>
    <div class="view" id="view">${body}</div>${tabs}</div>
    <div class="homebar" data-act="home" role="button" aria-label="Về màn hình chính"><i></i></div>`;
}

// Bề rộng nội dung trong .view (padding 7 mỗi bên, thẻ chừa 1 chấm cho viền)
const contentW = () => SW - 18; // .view padding 5 mỗi bên + khung thẻ 4

// ---------- Innex: bảng tin ----------
function captionFor(p) {
  const list = CAPTION_TEXT[p.caption];
  return list[p.id % list.length].replace("{topic}", topicName(p.topic).toLowerCase());
}

function postCard(p, mine) {
  const w = contentW(), h = Math.round(w * 0.62);
  const head = mine ? `<div class="ava">${ava(S.look, 16)}</div>` : `<div class="ava" style="background:${p.color}">${esc(p.handle[0].toUpperCase())}</div>`;
  const when = mine ? (p.type === "story" ? `<span class="chip story">Tin 24h</span>` : SLOTS[p.slot].name) : "";
  const cap = mine ? esc(captionFor(p)) : esc(p.caption);
  return `<article class="post bx ${mine ? "mine" : ""}">
    <div class="head">${head}<span class="who">${esc(mine ? S.handle : p.handle)}</span><span class="when">${when}</span></div>
    ${art(p.topic, mine ? p.id : p.likes, w, h)}
    <div class="cap">${cap}${p.trendTag ? ` <span class="tag">${esc(p.trendTag)}</span>` : ""}</div>
    <div class="stats"><span><span class="heart">♥</span> <span class="num">${fmt(p.likes)}</span></span>
      ${mine ? `<span>${fmt(p.comments)} bình luận</span><span>${fmt(p.reach)} xem</span><span class="gain">+${fmt(p.gained)}</span>` : ""}</div>
  </article>`;
}

function feedView() {
  const mine = S.today.posts.slice().reverse();
  const hint = mine.length ? "" : `<p class="muted" style="margin:5px 0 0">Chưa đăng gì hôm nay. Mở app Trend xem đang hot gì rồi qua tab Đăng bài nhé.</p>`;
  return `<div class="card bx"><div class="hello"><span class="sun" style="color:var(--amber)">${svg(ICONS.sun)}</span><div>
      <div class="h">Chào buổi sáng, ${esc(S.name)}!</div><div class="muted">${fmt(S.followers)} follower · ${rankOf(S.followers).name} · hot ${S.hot}</div></div></div>${hint}</div>
    ${mine.map(p => postCard(p, true)).join("")}
    ${S.feed.map(p => postCard(p, false)).join("")}`;
}

// ---------- Innex: đăng bài ----------
function opt(act, v, on, label, small = "", extra = "", disabled = false) {
  return `<button class="opt ${on ? "on" : ""} ${extra}" data-act="${act}" data-v="${esc(v)}" ${disabled ? "disabled" : ""}>${label}${small ? `<small>${small}</small>` : ""}</button>`;
}

function postView() {
  const d = draft;
  if (S.energy === 0 && S.today.storyUsed) {
    return `<div class="card bx"><div class="h">Hết pin rồi</div><p class="muted">Hôm nay cậu làm đủ rồi. Bấm Đi ngủ để sang ngày mới, năng lượng hồi lại đầy.</p>
      <button class="btn" data-act="sleep">${UI.sleep}</button></div>`;
  }
  const types = Object.entries(POST_TYPES).map(([k, t]) => {
    const why = canPost(S, k);
    const cost = t.energy ? `${t.energy} năng lượng` : "miễn phí";
    const locked = t.soon || (t.unlock && S.followers < t.unlock);
    return opt("type", k, d.type === k, `${locked ? svg(ICONS.lock, "pix") + " " : ""}${t.name}`, why && why !== "Không đủ năng lượng" ? why : cost, "", !!why);
  }).join("");
  const tr = d.trendTag && S.trends.find(t => t.tag === d.trendTag);
  const off = tr && tr.topic !== d.topic;
  const ready = d.type && d.topic && d.slot && d.caption && !canPost(S, d.type);
  const cost = POST_TYPES[d.type] ? POST_TYPES[d.type].energy : 0;
  return `
    <div class="step"><div class="lbl">1. Loại bài</div><div class="opts">${types}</div></div>
    <div class="step"><div class="lbl">2. Chủ đề <span class="muted" style="text-shadow:none">★ mảng chính</span></div><div class="opts">${Object.entries(TOPICS).map(([k, t]) => opt("topic", k, d.topic === k, t.name, "", k === S.niche ? "niche" : "")).join("")}</div></div>
    <div class="step"><div class="lbl">3. Gắn trend</div><div class="opts">${opt("trend", "", !d.trendTag, "Không gắn")}${S.trends.map(t => opt("trend", t.tag, d.trendTag === t.tag, esc(t.tag), topicName(t.topic) + (t.age === 0 ? " · MỚI" : ""))).join("")}</div>
      ${off ? `<p class="warn">Trend này thuộc chủ đề ${topicName(tr.topic)}. Gắn lạc đề là bị chê spam hashtag đó.</p>` : ""}</div>
    <div class="step"><div class="lbl">4. Khung giờ</div><div class="opts">${Object.entries(SLOTS).map(([k, s]) => opt("slot", k, d.slot === k, s.name, s.hint)).join("")}</div></div>
    <div class="step"><div class="lbl">5. Kiểu caption</div><div class="opts">${Object.entries(CAPTIONS).map(([k, c]) => opt("caption", k, d.caption === k, c.name, c.hint)).join("")}</div></div>
    <button class="btn pink" data-act="publish" ${ready ? "" : "disabled"}>Đăng${cost ? ` · −${cost} năng lượng` : ""}</button>
    <div class="card bx" style="margin-top:12px"><div class="h">Không muốn đăng?</div>
      <p class="muted" style="margin:0 0 6px">Đi chơi lấy cảm hứng: tốn 1 năng lượng, tâm trạng +15, bài kế tiếp hôm nay đẹp hơn.</p>
      <button class="btn alt" data-act="outing" ${S.energy < 1 || S.today.outing ? "disabled" : ""}>${S.today.outing ? "Hôm nay đi chơi rồi" : "Đi chơi"}</button></div>`;
}

function reasons(r, choice) {
  const out = [];
  const tr = choice.trendTag && S.trends.find(t => t.tag === choice.trendTag);
  if (r.trendHit) out.push(tr.age === 0 ? "Bắt trend sớm ×2" : "Đúng trend");
  else if (tr) out.push("Gắn trend lạc đề");
  if (r.parts.slotF > 1) out.push("Đúng giờ vàng");
  if (r.parts.slotF < 1) out.push("Đăng khuya ít người xem");
  if (r.parts.nicheF > 1) out.push("Đúng mảng chính");
  if (r.parts.capF > 1) out.push("Caption hợp chủ đề");
  if (r.parts.typeF > 1) out.push("Tâm sự thật lòng");
  if (r.parts.repeatF < 1) out.push("Đăng dồn, người xem hơi ngán");
  if (choice.caption === "clickbait") out.push("Câu view: uy tín −3");
  return out;
}

function publish() {
  const choice = { ...draft };
  const r = scorePost(S, choice);
  const why = reasons(r, choice); // tính trước khi ván thay đổi
  const post = applyPost(S, choice, r);
  save(S);
  draft = { ...freshDraft(), type: canPost(S, choice.type) ? "photo" : choice.type, topic: choice.topic, slot: choice.slot, caption: choice.caption };
  const w = SW - 18;
  overlay(`${art(post.topic, post.id, w, Math.round(w * 0.6), "art")}
    <div class="big h b">${r.rating.label}</div><p class="muted" style="margin:0">${r.rating.line}</p>
    <div class="rows"><div class="bx"><b class="num">${fmt(r.reach)}</b><span class="muted">lượt xem</span></div><div class="bx"><b class="num">${fmt(r.likes)}</b><span class="muted">lượt thích</span></div>
      <div class="bx"><b class="num">${fmt(r.comments)}</b><span class="muted">bình luận</span></div><div class="bx"><b class="num" style="color:var(--teal)">+${fmt(r.gained)}</b><span class="muted">follower mới</span></div></div>
    ${why.length ? `<div class="opts" style="margin-bottom:9px">${why.map(x => `<span class="chip">${x}</span>`).join("")}</div>` : ""}
    ${S.levelUps.map(k => `<p class="h" style="margin:0 0 6px;color:var(--violet)">Kỹ năng ${SKILLS[k]} lên cấp ${S.skills[k]}!</p>`).join("")}
    <button class="btn" data-act="close-feed">Xem bảng tin</button>`);
}

// ---------- Innex: trang cá nhân ----------
function profileView() {
  const nr = nextRank(S.followers), r = rankOf(S.followers);
  const grid = S.posts.filter(p => p.type !== "story");
  const pct = nr ? Math.round((S.followers - r.at) / (nr.at - r.at) * 100) : 100;
  return `<div class="card bx"><div class="prof">${ava(S.look, 48)}<div>
      <div class="h">${esc(S.name)}</div><div class="muted">@${esc(S.handle)}</div><span class="rank">${r.name}</span>
      <div class="muted" style="margin-top:2px">Mảng chính: ${topicName(S.niche)}</div></div></div>
    <div class="nums"><div><b class="num">${grid.length}</b><span class="muted">bài đăng</span></div><div><b class="num">${fmt(S.followers)}</b><span class="muted">follower</span></div><div><b class="num">${S.rep}</b><span class="muted">uy tín</span></div></div>
    ${nr ? `<div class="prog"><i style="width:${pct}%"></i></div><p class="muted c" style="margin:3px 0 0">Còn ${fmt(nr.at - S.followers)} follower nữa lên ${nr.name}</p>` : ""}</div>
    ${albumGrid(grid, "Chưa có bài nào. Qua tab Đăng bài thử một bài nhé.")}
    <p class="muted c">Chỉ số và kỹ năng xem ở app Thống kê.</p>`;
}

function albumGrid(list, empty) {
  if (!list.length) return `<div class="card bx muted">${empty}</div>`;
  const s = Math.floor((contentW() - 6) / 3);
  return `<div class="album">${list.slice(0, 60).map(p => `<button data-act="photo" data-v="${p.id}" aria-label="${topicName(p.topic)}, ${fmt(p.likes)} tim">${art(p.topic, p.id, s, s, "")}</button>`).join("")}</div>`;
}

// ---------- Trend ----------
function flames(n) { return `<span class="flames" aria-label="Độ nóng ${n}/5">${[1, 2, 3, 4, 5].map(i => svg(ICONS.flame, i <= n ? "" : "off")).join("")}</span>`; }

function trendView() {
  return `<div class="card bx"><div class="h">Bảng trend sáng nay</div><p class="muted" style="margin:0">Đăng đúng chủ đề của trend để được đẩy bài. Trend <span class="chip new">MỚI</span> vừa lên hôm nay: bắt ngay thì điểm nhân đôi.</p></div>
    ${S.trends.map(t => `<div class="card bx">
      <div class="h" style="color:var(--orange)">${esc(t.tag)}</div>
      <div class="trend-meta">${flames(t.heat)}<span class="chip">${topicName(t.topic)}</span>${t.age === 0 ? `<span class="chip new">MỚI</span>` : ""}
        <span class="chip ${t.daysLeft === 1 ? "hot" : ""}">${t.daysLeft === 1 ? "hết hôm nay" : `còn ${t.daysLeft} ngày`}</span></div>
      <div>${esc(t.desc)}</div>
      <button class="btn" style="margin-top:7px" data-act="catch" data-v="${esc(t.tag)}">Bắt trend này</button></div>`).join("")}`;
}

// ---------- Tin nhắn ----------
function threads() {
  const by = new Map();
  for (const m of S.inbox) { if (!by.has(m.from)) by.set(m.from, []); by.get(m.from).push(m); } // inbox mới nhất ở đầu
  return [...by.entries()];
}

function chatView() {
  const list = threads();
  if (!list.length) return `<div class="card bx muted">Chưa có tin nhắn nào.</div>`;
  return list.map(([from, ms]) => {
    const u = ms.filter(m => !m.read).length;
    return `<button class="thread bx ${u ? "unread" : ""}" data-act="thread" data-v="${esc(from)}">
      <span class="ava">${esc(from[0].toUpperCase())}</span>
      <span class="meta"><span class="who"><span class="name">${esc(from)}</span>${u ? `<span class="chip new">${u} mới</span>` : `<span class="muted">ngày ${ms[0].day}</span>`}</span>
      <span class="last" style="display:block">${esc(ms[0].title)}</span></span></button>`;
  }).join("");
}

function threadView() {
  const ms = S.inbox.filter(m => m.from === chatWith).slice().reverse();
  let lastDay = 0;
  return `<div class="bubbles">${ms.map(m => {
    const line = m.day !== lastDay ? `<div class="dayline">· Ngày ${m.day} ·</div>` : "";
    lastDay = m.day;
    return `${line}<div class="bubble bx"><div class="h">${esc(m.title)}</div>${esc(m.body)}</div>`;
  }).join("")}</div>`;
}

// ---------- Lịch ----------
function calView() {
  const hist = new Map((S.history || []).map(h => [h.day, h]));
  const last = Math.max(UI.season, S.day);
  const max = Math.max(1, ...[...hist.values()].map(h => h.gained));
  const cells = [];
  for (let d = 1; d <= last; d++) {
    const h = hist.get(d);
    let cls = "";
    if (h && h.gained > 0) cls = h.gained >= max * 0.66 ? "g3" : h.gained >= max * 0.33 ? "g2" : "g1";
    if (d === S.day) cls += " today";
    if (d === UI.season) cls += " end";
    if (d === calSel) cls += " on";
    cells.push(`<button class="d ${cls}" data-act="calday" data-v="${d}">${d === UI.season ? "★" : d}</button>`);
  }
  const sel = calSel || S.day, h = hist.get(sel);
  const info = sel === S.day ? `Hôm nay, ${weekday(sel).toLowerCase()}. ${S.today.posts.length} bài, +${fmt(S.followers - S.today.startFollowers)} follower tới giờ.`
    : h ? `Ngày ${sel} (${weekday(sel).toLowerCase()}): ${h.posts} bài, +${fmt(h.gained)} follower, tổng ${fmt(h.followers)}.`
    : sel === UI.season ? `Ngày ${sel}: ngày cuối mùa. Cuối mùa sẽ có kết thúc theo chỉ số (sắp có).`
    : sel > S.day ? `Ngày ${sel}: chưa tới.` : `Ngày ${sel}: không có ghi chép.`;
  return `<div class="card bx"><div class="h">Mùa 1 · ${dayLabel()}</div>
      <div class="cal">${WEEKDAYS_SHORT.map(w => `<span class="wd">${w}</span>`).join("")}${cells.join("")}</div>
      <div class="legend"><span><i style="background:#e7f7ef"></i>ít</span><span><i style="background:#7fd3a6"></i>nhiều follower</span><span><i style="background:#ffe3ec;box-shadow:0 0 0 1px var(--pink)"></i>hôm nay</span><span>★ cuối mùa</span></div></div>
    <div class="card bx">${info}</div>`;
}

// ---------- Ảnh ----------
function photosView() {
  const list = S.posts.filter(p => p.type !== "story");
  return `<div class="muted" style="margin:0 1px 6px">${list.length} ảnh · Tin 24h không lưu vào album</div>
    ${albumGrid(list, "Album trống. Đăng bài trên Innex là ảnh về đây.")}`;
}

function photoDetail(id) {
  const p = S.posts.find(x => x.id === id);
  if (!p) return;
  overlay(`${postCard(p, true).replace('class="post bx mine"', 'class="post bx mine" style="margin-bottom:9px"')}
    <p class="muted" style="margin:0 0 8px">Đăng ngày ${p.day} · ${p.rating}</p><button class="btn alt" data-act="close">Đóng</button>`);
}

// ---------- Thống kê ----------
function bar(label, v, max, txt) {
  return `<div class="bar"><span>${label}</span><span class="track"><span class="fill" style="width:${Math.round(v / max * 100)}%"></span></span><em>${txt ?? v}</em></div>`;
}

function statsView() {
  const w = contentW() - 6, best = S.posts.slice().sort((a, b) => b.likes - a.likes)[0];
  return `<div class="card bx"><div class="h">Follower theo ngày</div>
      ${canvasPx(`data-chart data-w="${w}" data-h="60"`, w, 60)}
      <div class="muted" style="margin-top:3px;display:flex;justify-content:space-between"><span>ngày 1</span><span style="color:var(--pink)">■ hôm nay: ${fmt(S.followers)}</span></div></div>
    <div class="card bx"><div class="h">Chỉ số</div>${bar("Độ hot", S.hot, 100)}${bar("Tâm trạng", S.mood, 100)}${bar("Uy tín", S.rep, 100)}
      <div class="muted" style="margin-top:4px">Tiền: ${fmt(S.money)}đ</div></div>
    <div class="card bx"><div class="h">Kỹ năng</div>${Object.entries(SKILLS).map(([k, n]) => bar(n, S.skills[k], 10, `${S.skills[k]}/10`)).join("")}
      <p class="muted" style="margin:4px 0 0">Đăng bài nào thì kỹ năng của loại bài đó lên dần.</p></div>
    ${best ? `<div class="card bx"><div class="h">Bài nhiều tim nhất</div>Ngày ${best.day} · ${topicName(best.topic)} · <span class="heart">♥</span> ${fmt(best.likes)} · ${best.rating}</div>` : ""}`;
}

// ---------- Cài đặt, Ví, Shop ----------
function settingsView() {
  return `<div class="card bx"><div class="prof">${ava(S.look, 32)}<div><div class="h">${esc(S.name)}</div><div class="muted">@${esc(S.handle)} · ${topicName(S.niche)}</div></div></div></div>
    <div class="card bx"><div>${SOON.sound}</div><div class="sep"></div><div class="muted">Ván tự lưu trên máy này sau mỗi lần bấm.</div></div>
    <button class="btn alt" data-act="reset-ask">Chơi lại từ đầu</button>
    <p class="muted c" style="margin-top:12px">Your Idol · Mini Corner<br>Chữ pixel: Galmuri (giấy phép OFL)</p>`;
}

function soonView(id) {
  const s = SOON[id];
  return `<div class="soon"><canvas data-icon="${id}" data-sz="60"></canvas><div class="h">${s.title}</div>
    ${s.lines.map(l => `<p>${esc(fill(l, { money: fmt(S.money) }))}</p>`).join("")}<p class="note chip">${s.note}</p></div>`;
}

const VIEWS = { chat: chatView, trend: trendView, lich: calView, anh: photosView, thongke: statsView, caidat: settingsView,
  vi: () => soonView("vi"), shop: () => soonView("shop") };

// ---------- Tạo tài khoản (màn đăng ký Innex) ----------
function slug(t) {
  return t.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D")
    .toLowerCase().replace(/[^a-z0-9]+/g, ".").replace(/^\.|\.$/g, "").slice(0, 18) || "idol.moi";
}

function renderSetup() {
  setupDraft = setupDraft || { name: "", handle: "", handleTouched: false, look: character().looks[0].id, niche: null };
  const d = setupDraft;
  const ok = d.name.trim() && d.niche;
  app.innerHTML = `<canvas class="wall" data-wall style="width:${SW}px;height:${SH}px"></canvas>
    <div class="appwin" style="background:transparent"><div class="view setup">
    <div class="big-logo">${bigText("innex", '700 30px "Pixelify Sans"', "#7b61ff", "#ffffff")}</div>
    <p class="intro" style="color:#5a4f8a">Mạng xã hội nơi ai cũng có thể thành idol.<br>Tạo tài khoản để bắt đầu nhé.</p>
    <div class="card bx">
    <div class="step"><div class="lbl">Tên hiển thị</div>
      <input class="field" id="f-name" maxlength="16" placeholder="Ví dụ: Cle" value="${esc(d.name)}" autocomplete="off"></div>
    <div class="step"><div class="lbl">Tên tài khoản</div>
      <input class="field" id="f-handle" maxlength="18" placeholder="cle.xinh" value="${esc(d.handle)}" autocomplete="off" autocapitalize="off"></div>
    <div class="step"><div class="lbl">Ảnh đại diện</div><div class="looks">
      ${character().looks.map(l => `<button data-act="look" data-v="${l.id}" class="${l.id === d.look ? "on" : ""}" aria-label="${esc(l.name)}">${ava(l.id, 32)}</button>`).join("")}
    </div></div>
    <div class="step" style="margin-bottom:2px"><div class="lbl">Mảng chính</div><div class="muted" style="margin:-2px 0 4px">Đăng đúng mảng thì bài chạy tốt hơn.</div><div class="opts">
      ${Object.entries(TOPICS).map(([k, t]) => `<button class="opt ${k === d.niche ? "on" : ""}" data-act="niche" data-v="${k}">${t.name}</button>`).join("")}
    </div></div></div>
    <button class="btn pink" data-act="create" ${ok ? "" : "disabled"}>Tạo tài khoản</button>
  </div></div>`;
  paint(app);
  const name = app.querySelector("#f-name"), handle = app.querySelector("#f-handle");
  name.addEventListener("input", () => {
    d.name = name.value;
    if (!d.handleTouched) { d.handle = d.name ? slug(d.name) : ""; handle.value = d.handle; }
    app.querySelector("[data-act=create]").disabled = !(d.name.trim() && d.niche);
  });
  handle.addEventListener("input", () => { d.handleTouched = true; d.handle = handle.value.replace(/[^a-zA-Z0-9._]/g, "").toLowerCase(); handle.value = d.handle; });
}

// ---------- Lớp phủ ----------
function overlay(html) {
  closeOverlay();
  const o = document.createElement("div");
  o.className = "overlay";
  o.innerHTML = `<div class="sheet" role="dialog">${html}</div>`;
  screen.appendChild(o);
  paint(o);
  o.addEventListener("click", e => { if (e.target === o) closeOverlay(); });
  o.querySelector("button")?.focus({ preventScroll: true });
}
function closeOverlay() { screen.querySelectorAll(".overlay").forEach(o => o.remove()); }

function askSleep() {
  const sum = daySummary(S);
  const line = !sum.posts ? NIGHT_LINES.rest : sum.gained >= 50 || (sum.best && sum.best.viral) ? NIGHT_LINES.great : sum.gained >= 5 ? NIGHT_LINES.good : NIGHT_LINES.quiet;
  overlay(`<div class="h b">Hết ngày ${S.day}</div><p class="muted" style="margin:2px 0 0">${line}</p>
    <div class="rows"><div class="bx"><b class="num" style="color:var(--teal)">+${fmt(sum.gained)}</b><span class="muted">follower hôm nay</span></div><div class="bx"><b class="num">${fmt(sum.likes)}</b><span class="muted">lượt thích</span></div>
      <div class="bx"><b class="num">${sum.posts}</b><span class="muted">bài đã đăng</span></div><div class="bx"><b class="num">${S.today.startHot} → ${S.hot}</b><span class="muted">độ hot</span></div></div>
    ${S.energy ? `<p class="muted">Còn ${S.energy} năng lượng chưa dùng. Ngủ sớm thì mai tâm trạng tốt hơn.</p>` : ""}
    <p class="muted">Qua đêm độ hot nguội bớt, trend cũ có thể hết, trend mới lên.</p>
    <button class="btn" data-act="sleep-go">Ngủ thôi</button><button class="btn alt" data-act="close">Chưa, quay lại</button>`);
}

function doSleep() {
  closeOverlay();
  sleep(S);
  save(S);
  draft = { ...freshDraft(), slot: draft.slot, caption: draft.caption };
  route = { app: null }; innexTab = "feed"; chatWith = null; calSel = null;
  const n = document.createElement("div");
  n.className = "night";
  n.innerHTML = `<div>${svg(ICONS.moon)}<span class="h b">${weekday(S.day)} · Ngày ${S.day}</span><small>Trend mới đã lên</small></div>`;
  screen.appendChild(n);
  render();
  setTimeout(() => n.remove(), matchMedia("(prefers-reduced-motion: reduce)").matches ? 300 : 1100);
}

function openApp(id, el) {
  if (id === "sleep") { askSleep(); return; }
  if (el) {
    const a = el.getBoundingClientRect(), s = screen.getBoundingClientRect();
    openFrom = `${((a.left + a.width / 2 - s.left) / s.width * 100).toFixed(1)}% ${((a.top + a.height / 2 - s.top) / s.height * 100).toFixed(1)}%`;
  } else openFrom = null;
  route = { app: id };
  if (id === "chat") chatWith = null;
  if (id === "lich") calSel = null;
  render(true);
}

// ---------- Bấm ----------
screen.addEventListener("click", e => {
  const b = e.target.closest("[data-act]");
  if (!b || b.disabled) return;
  const v = b.dataset.v, act = b.dataset.act;
  if (!S) { // màn tạo tài khoản
    const d = setupDraft;
    if (act === "look") d.look = v;
    if (act === "niche") d.niche = v;
    if (act === "create") {
      S = newGame({ name: d.name.trim().slice(0, 16), handle: d.handle || slug(d.name), niche: d.niche, look: d.look });
      save(S); draft = freshDraft(); route = { app: null }; render(); return;
    }
    const y = app.querySelector(".view")?.scrollTop || 0;
    renderSetup();
    app.querySelector(".view").scrollTop = y;
    return;
  }
  let keepScroll = true;
  switch (act) {
    case "open": openApp(v, b); return;
    case "home": route = { app: null }; chatWith = null; break;
    case "itab": innexTab = v; keepScroll = false; break;
    case "type": case "topic": case "slot": case "caption": draft[act] = v; break;
    case "trend": draft.trendTag = v || null; break;
    case "catch": { const t = S.trends.find(x => x.tag === v); draft.trendTag = v; draft.topic = t.topic;
      route = { app: "innex" }; innexTab = "post"; openFrom = null; render(true); return; }
    case "publish": publish(); break;
    case "outing": outing(S); save(S); break;
    case "thread": chatWith = v; S.inbox.forEach(m => { if (m.from === v) { m.read = true; m.open = true; } }); save(S); keepScroll = false; break;
    case "chat-list": chatWith = null; keepScroll = false; break;
    case "calday": calSel = +v === calSel ? null : +v; break;
    case "photo": photoDetail(+v); return;
    case "sleep": askSleep(); return;
    case "sleep-go": doSleep(); return;
    case "close": closeOverlay(); return;
    case "close-feed": closeOverlay(); route = { app: "innex" }; innexTab = "feed"; keepScroll = false; break;
    case "reset-ask":
      overlay(`<div class="h b">Chơi lại từ đầu?</div><p class="muted">Tài khoản @${esc(S.handle)} và mọi bài đã đăng sẽ mất hẳn.</p>
        <button class="btn pink" data-act="reset-go">Xoá và chơi lại</button><button class="btn alt" data-act="close">Thôi</button>`); return;
    case "reset-go": closeOverlay(); wipe(); S = null; setupDraft = null; route = { app: null }; innexTab = "feed"; renderSetup(); return;
    default: return;
  }
  const view = document.getElementById("view"), y = view ? view.scrollTop : 0;
  render();
  const nv = document.getElementById("view");
  if (keepScroll && nv) nv.scrollTop = y;
});
