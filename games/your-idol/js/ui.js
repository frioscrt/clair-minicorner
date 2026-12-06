// Giao diện điện thoại pixel (Phiên 1b): màn hình chính có app, bấm icon là app phóng ra toàn màn.
// Chỉ đọc/ghi ván qua state.js và posts.js; luật chơi không đổi so với Phiên 1.
import { UI, TOPICS, SLOTS, POST_TYPES, CAPTIONS, SKILLS, NIGHT_LINES, CAPTION_TEXT,
  APPS, DOCK, SLEEP_APP, NPCS, NPC_CAPTIONS, WEEKDAYS, WEEKDAYS_SHORT, GAME_CLOCK, INNEX_TABS, SOUND_UI,
  COMMENTS, VIDEO_UI, LIVE, EVENT_UI, CHAPTERS, CHAPTER_UI, CONTRACT, SHOP, COURSE, SHOP_UI, WALLET_UI, ADS, RANKS, RANK_PERKS, RANK_UI, ITEM_ART,
  BRANDS, ENDINGS, ENDING_ORDER, ENDING_UI, END_ART, END_PAL } from "./noi-dung.js";
import { raceNow, raceActive, brandWeekly, voteActive, voteWin, voteLeft } from "./chapters.js";
import { loadAlbum, albumCount, keepPlaying, bonusSkills } from "./season.js";
import { canBuy, buy, canLearn, learn, coursePrice, ledgerText, todayFlow, itemById } from "./money.js";
import { newGame, load, save, wipe, sleep, outing, daySummary } from "./state.js";
import { canPost, scorePost, applyPost } from "./posts.js";
import { rankOf, nextRank, fmt } from "./followers.js";
import { unread } from "./inbox.js";
import { evOf, pendingEvents, answerEvent, canAnswer, chanceOf, fmtMoney, payFor } from "./events.js";
import { character } from "./character.js";
import { commentsFor, npcComments, colorOf } from "./comments.js";
import { runLive } from "./live.js";
import { seeded } from "./rand.js";
import { svg, ICONS, drawPostArt, paint as paintRows } from "./sprites.js";
import { sfx, initSound, soundOpt, setSound } from "./sound.js";
import { linaBody, onLinaReady, HEAD, newSeed } from "./lina-ava.js";
import { drawShell, drawWallpaper, drawClock, drawMini, panel, PANELS } from "./dien-thoai.js";
import { drawAppIcon, drawBigText, drawChart, theme, drawRoundAva, mix } from "./ve.js";

const fitEl = document.getElementById("fit"), phone = document.getElementById("phone");
const screen = document.getElementById("screen"), app = document.getElementById("app"), shellArt = document.getElementById("shellArt");
for (const [k, v] of Object.entries(PANELS)) screen.style.setProperty(k, panel(v));

let S = null, setupDraft = null, draft = null;
let route = { app: null };           // app đang mở (null = màn hình chính)
let innexTab = "feed", profileTab = "grid", chatWith = null, calSel = null, openFrom = null, shopTab = "gear", shopMsg = "";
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
  if (shell) { drawShell(shellArt, pw, ph); shellArt.style.width = pw + 6 + "px"; shellArt.style.height = ph + 2 + "px"; }
}

export async function start() {
  fit();
  initSound(screen);
  try {
    await Promise.all([document.fonts.load("10px Galmuri9", "Đây"), document.fonts.load("12px Galmuri11", "Đây"),
      document.fonts.load('700 40px "Pixelify Sans"', "07:00")]);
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
  for (const [k, v] of Object.entries(theme(mix(color, "#ffffff", 0.35)))) screen.style.setProperty(k, v); // dịu bớt (Clair 06/12)
}

function render(anim = false) {
  setTheme(S && route.app ? appInfo(route.app).color : "#7b61ff");
  if (!S) { renderSetup(); return; }
  app.innerHTML = route.app ? appScreen(route.app, anim) : homeScreen();
  paint(app);
  if (S.ended && !S.ended.seen && !S.ended.wait) endingScreen();
  else if (S.chapIntro && !route.app) chapterIntro();
}

function paint(root) {
  root.querySelectorAll("canvas[data-wall]").forEach(c => drawWallpaper(c, SW, SH));
  root.querySelectorAll("canvas[data-icon]").forEach(c => {
    const a = appInfo(c.dataset.icon), sz = +(c.dataset.sz || 30);
    drawAppIcon(c, a.id, a.color, sz);
    c.style.width = sz + "px"; c.style.height = sz + 2 + "px";
  });
  root.querySelectorAll("canvas[data-clock]").forEach(c => {
    drawClock(c, c.dataset.clock, c.dataset.font); c.style.width = c.width + "px"; c.style.height = c.height + "px";
  });
  root.querySelectorAll("canvas[data-mini]").forEach(c => { drawMini(c, c.dataset.mini); c.style.width = c.width + "px"; c.style.height = c.height + "px"; });
  root.querySelectorAll("canvas[data-big]").forEach(c => {
    drawBigText(c, c.dataset.big, c.dataset.font, c.dataset.color, c.dataset.shadow);
    c.style.width = c.width + "px"; c.style.height = c.height + "px";
  });
  root.querySelectorAll("canvas[data-art]").forEach(paintArt);
  root.querySelectorAll("canvas[data-rava]").forEach(paintRava);
  root.querySelectorAll("canvas[data-item]").forEach(c => {
    const x = c.getContext("2d"); x.imageSmoothingEnabled = false; x.clearRect(0, 0, c.width, c.height);
    paintRows(x, ITEM_ART[c.dataset.item], ITEM_PAL, 0, 0, Math.floor(c.width / 12));
  });
  root.querySelectorAll("canvas[data-end]").forEach(c => {
    const x = c.getContext("2d"); x.imageSmoothingEnabled = false; x.clearRect(0, 0, c.width, c.height);
    paintRows(x, END_ART[c.dataset.end], END_PAL, 0, 0, Math.floor(c.width / 12));
  });
  root.querySelectorAll("canvas[data-ava]").forEach(c => character().draw(c, c.dataset.ava));
  root.querySelectorAll("canvas[data-chart]").forEach(c => {
    drawChart(c, +c.dataset.w, +c.dataset.h, [...(S.history || []).map(h => h.followers), S.followers]);
  });
}

const canvasPx = (attrs, w, h) => `<canvas ${attrs} width="${w}" height="${h}" style="width:${w}px;height:${h}px"></canvas>`;
// person: hạt giống nhân vật đứng trong ảnh (chỉ các chủ đề có người, Clair chọn 06/12: "trộn theo chủ đề")
const PEOPLE = new Set(["fashion", "beauty", "travel", "life", "funny"]);
const art = (topic, seed, w, h, cls = "art", person = null) => canvasPx(`class="${cls}" data-art="${topic}" data-seed="${seed}"${person && PEOPLE.has(topic) ? ` data-person="${esc(person)}"` : ""}`, w, h);
const paintArt = c => drawPostArt(c, c.dataset.art, TOPICS[c.dataset.art].bg, +c.dataset.seed || 0, c.dataset.person ? linaBody(c.dataset.person) : null);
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
  const bolts = [0, 1, 2].map(i => `<canvas data-mini="${i < S.energy ? "bolt" : "boltOff"}"></canvas>`).join("");
  const compact = SH < 370, clock = GAME_CLOCK[S.energy] || GAME_CLOCK[0];
  // Ô Hôm nay nằm cạnh Cài đặt ở hàng cuối lưới, như tờ tham khảo 1 (Clair chọn 06/12).
  const widget = `<button class="widget" data-act="open" data-v="trend" aria-label="Hôm nay: ${fmt(S.followers)} follower, ${S.energy}/3 năng lượng">
      <canvas data-mini="heart"></canvas><b class="num">${fmt(S.followers)}</b><i class="sep"></i><span class="bolts">${bolts}</span></button>`;
  return `<canvas class="wall" data-wall style="width:${SW}px;height:${SH}px"></canvas>
    ${statusBar()}
    <div class="home ${compact ? "compact" : ""}">
      <canvas class="clock" data-clock="${clock}" data-font='700 ${compact ? 34 : 40}px "Pixelify Sans"' aria-label="${clock}"></canvas>
      <div class="date"><i></i>${weekday(S.day)} · ${dayLabel()}<i></i></div>
      <div class="grid">${APPS.map(a => iconBtn(a.id)).join("")}${widget}</div>
      <div class="spacer"></div>
      <div class="dock">${DOCK.map(id => iconBtn(id, false)).join("")}${iconBtn("sleep", false, S.energy === 0 ? "sleep-glow" : "")}</div>
    </div>
    <div class="homebar"><i></i></div>`;
}

// ---------- Khung một app ----------
const SOCIAL = new Set(["innex", "trend", "chat"]);
function appScreen(id, anim) {
  const a = appInfo(id), social = SOCIAL.has(id);
  let title = `<span class="title h b">${esc(a.name)}</span>`, right = "", back = "home", body = "", tabs = "";
  if (id === "innex") {
    title = `<span class="title logo">inn<i>ex</i></span>`;
    right = `<button class="ibtn" data-act="open" data-v="chat" aria-label="Tin nhắn">${svg(ICONS.share)}${unread(S) ? `<span class="badge dot"></span>` : ""}</button>`;
    body = innexTab === "post" ? `<div class="pad">${postView()}</div>` : innexTab === "feed" ? feedView() : profileView();
    tabs = `<nav class="tabs">${Object.keys(INNEX_TABS).map(k => `<button data-act="itab" data-v="${k}" class="${k === innexTab ? "on" : ""} ${k === "post" ? "mid" : ""}" aria-label="${INNEX_TABS[k]}">
      ${k === "profile" ? rava(13, "me", innexTab === "profile" ? "seen" : null) : svg(ICONS[k])}</button>`).join("")}</nav>`;
  } else if (id === "chat" && chatWith) {
    title = `<span class="title dm-head">${rava(16, senderLook(chatWith))}<span class="h">${esc(chatWith)}</span></span>`; back = "chat-list"; body = threadView();
    tabs = `<div class="composer"><span class="cam">${svg(ICONS.plusS)}</span><span class="fake muted">Nhắn tin...</span></div>`;
  } else if (id === "chat") {
    title = `<span class="title h b">${esc(S.handle)}</span>`; body = chatView();
  } else body = VIEWS[id]();
  const origin = anim && openFrom ? `transform-origin:${openFrom};` : "";
  return `<div class="appwin ${social ? "social" : ""} ${anim ? "open" : ""}" style="${origin}">
    ${statusBar(!social, social ? "#ffffff" : a.color)}
    <div class="appbar"><button class="backbtn" data-act="${back}" aria-label="Quay lại">${svg(ICONS.back)}</button>${title}${right}</div>
    <div class="view ${social ? "flush" : ""}" id="view">${body}</div>${tabs}</div>
    <div class="homebar" data-act="home" role="button" aria-label="Về màn hình chính"><i></i></div>`;
}

// Bề rộng nội dung trong .view (padding 5 mỗi bên + khung thẻ 4)
const contentW = () => SW - 18;

// ---------- Ảnh đại diện tròn ----------
// who: "me" | { color, name } (dân mạng; seed riêng nếu có) ; ring: "new" | "seen" | null
// Mặt vẽ từ kho Fashionista (js/lina-ava.js), canvas phân giải gấp đôi "chấm" để giữ nét mặt Lina.
function rava(size, who, ring = null) {
  const seed = who === "me" ? S.look : who.seed || who.name || "";
  const col = who === "me" ? "#ffb6c9" : who.color || "#ffb6c9";
  return `<canvas class="rava" data-rava="${esc(seed)}" data-col="${col}" data-plain="${who !== "me" && who.plain ? 1 : ""}" data-size="${size}" data-ring="${ring || ""}" style="width:${size}px;height:${size}px"></canvas>`;
}
const poolSeed = name => "c" + (Math.abs([...String(name)].reduce((h, c) => (h * 31 + c.charCodeAt(0)) | 0, 7)) % 32);
const senderLook = from => from === "Innex" ? { color: "#7b61ff", plain: true } : { color: (NPCS.find(n => n.handle === from) || { color: colorOf(from) }).color, name: from };
const AVA_K = 2;
function paintRava(c) {
  const size = +c.dataset.size, seed = c.dataset.rava, col = c.dataset.col, ringT = c.dataset.ring || null;
  const k = AVA_K, N = size * k;
  c.width = N; c.height = N;
  const x = c.getContext("2d");
  const ringW = ringT ? (size >= 30 ? 2 : 1) * k : 0, gap = ringT ? k : 0, o = ringW + gap, d = N - 2 * o;
  const t = document.createElement("canvas"); t.width = t.height = d;
  const tx = t.getContext("2d");
  tx.fillStyle = mix(col, "#ffffff", 0.78); tx.fillRect(0, 0, d, d);
  const body = !c.dataset.plain && seed ? linaBody(seed) : null;
  if (body) {
    const [hx, hy, hw, hh] = HEAD;
    tx.imageSmoothingEnabled = d < hw;            // thu nhỏ thì làm mịn, phóng to thì giữ ô vuông
    tx.drawImage(body, hx, hy, hw, hh, 0, Math.round(d * 0.04), d, d);
  } else if (c.dataset.plain) {
    const kk = Math.max(1, Math.floor(d / 16)), p = document.createElement("canvas");
    p.width = p.height = 16 * kk;
    character().draw(p, { hair: col, shirt: mix(col, "#2d2a32", 0.25), bg: mix(col, "#ffffff", 0.8) });
    tx.imageSmoothingEnabled = false; tx.drawImage(p, 0, 0, d, d);
  }
  const img = tx.getImageData(0, 0, d, d), r = d / 2;
  for (let j = 0; j < d; j++) for (let i = 0; i < d; i++) if ((i + 0.5 - r) ** 2 + (j + 0.5 - r) ** 2 > r * r) img.data[(j * d + i) * 4 + 3] = 0;
  tx.putImageData(img, 0, 0);
  x.clearRect(0, 0, N, N);
  if (ringT) {
    const R = N / 2, cols = ["#ff9ab8", "#ffb27a", "#ffd56b", "#c79bff", "#9d8bff"];
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const dd = (i + 0.5 - R) ** 2 + (j + 0.5 - R) ** 2;
      if (dd <= R * R && dd > (R - ringW) ** 2) {
        let cc = "#ddd2da";
        if (ringT === "new") { const a = (Math.atan2(R - (j + 0.5), (i + 0.5) - R) / Math.PI + 1) / 2; cc = cols[Math.min(cols.length - 1, Math.floor(a * cols.length))]; }
        x.fillStyle = cc; x.fillRect(i, j, 1, 1);
      }
    }
  }
  x.drawImage(t, o, o);
}
onLinaReady(seed => {
  document.querySelectorAll("canvas[data-rava]").forEach(c => { if (c.dataset.rava === seed) paintRava(c); });
  document.querySelectorAll("canvas[data-person]").forEach(c => { if (c.dataset.person === seed) paintArt(c); });
});

// ---------- Innex: bảng tin ----------
const liked = new Set(), seenStories = new Set();
function captionFor(p) {
  const list = CAPTION_TEXT[p.caption];
  return list[p.id % list.length].replace("{topic}", topicName(p.topic).toLowerCase());
}
const isTextPost = (p, mine) => mine ? p.type === "confess" : p.type !== "video" && p.likes % 3 === 0;
const postKey = (p, mine) => mine ? "m:" + p.id : "n:" + p.handle;
function findPost(key) {
  const [k, v] = [key.slice(0, 1), key.slice(2)];
  return k === "m" ? { p: S.posts.find(x => x.id === +v), mine: true } : { p: S.feed.find(x => x.handle === v), mine: false };
}

function postCard(p, mine, W = SW) {
  const key = mine ? "m" + p.id : "n" + p.handle + S.day;
  const who = mine ? "me" : { color: p.color, name: p.handle }, handle = esc(mine ? S.handle : p.handle);
  const when = mine ? (p.type === "story" ? "Tin 24h" : SLOTS[p.slot].name) : `${1 + (p.likes % 11)} giờ`;
  const cap = mine ? esc(captionFor(p)) : esc(p.caption);
  const tag = p.trendTag ? ` <span class="tag">${esc(p.trendTag)}</span>` : "";
  const likes = p.likes + (liked.has(key) ? 1 : 0), comments = mine ? p.comments : Math.round(p.likes * 0.08);
  const heart = `<button class="act ${liked.has(key) ? "on" : ""}" data-act="like" data-v="${esc(key)}" aria-label="Thích">${svg(liked.has(key) ? ICONS.heartF : ICONS.heartO)}</button>`;
  const mineStats = mine ? `<div class="mine-stats">${fmt(p.reach)} lượt xem · <span class="gain">+${fmt(p.gained)} follower</span> · ${esc(p.rating)}</div>` : "";
  if (isTextPost(p, mine)) {
    return `<article class="th">
      <div class="lcol">${rava(18, who)}<i class="line"></i></div>
      <div class="rcol"><div class="top"><span class="who">${handle}</span><span class="muted">${when}</span><span class="dots">${svg(ICONS.dots)}</span></div>
        <div class="txt">${cap}${tag}</div>
        <div class="acts sm">${heart}<span class="cnt">${fmt(likes)}</span><button class="act" data-act="cmts" data-v="${postKey(p, mine)}" aria-label="Bình luận">${svg(ICONS.comment)}</button><span class="cnt">${fmt(comments)}</span>
          <span class="act">${svg(ICONS.repost)}</span><span class="cnt">${fmt(Math.round(likes * 0.04))}</span><span class="act">${svg(ICONS.share)}</span></div>
        ${mineStats}</div></article>`;
  }
  const k = postKey(p, mine), seed = mine ? p.id : p.likes;
  let media;
  if (p.type === "video") {
    const views = mine ? p.reach : p.likes * 9;
    media = `<button class="vbox" data-act="reel" data-v="${k}" aria-label="${VIDEO_UI.watch}">${art(p.topic, seed, W, Math.round(W * 1.15), "art", mine ? S.look : p.handle)}
      <span class="vplay">${svg(ICONS.play)}</span><span class="vviews">${svg(ICONS.play)} ${fmt(views)}</span></button>`;
  } else if (p.type === "live") {
    media = `<div class="vbox">${art(p.topic, seed, W, Math.round(W * 0.62), "art", mine ? S.look : p.handle)}
      <span class="vlive"><span class="live-tag">LIVE</span> đã kết thúc</span><span class="vviews">${svg(ICONS.eye)} ${fmt(p.peak || Math.round(p.reach * 0.3))}</span></div>`;
  } else media = art(p.topic, seed, W, Math.round(W * 0.86), "art", mine ? S.look : p.handle);
  const money = mine && p.money ? ` · <span class="gold">+${fmt(p.money)}đ quà</span>` : "";
  const stats = mine ? `<div class="mine-stats">${fmt(p.reach)} lượt xem · <span class="gain">+${fmt(p.gained)} follower</span>${money} · ${esc(p.rating)}</div>` : "";
  return `<article class="ig">
    <div class="ph">${rava(18, who, mine ? null : "new")}<span class="who">${handle}</span><span class="muted">· ${when}</span><span class="dots">${svg(ICONS.dots)}</span></div>
    ${media}
    <div class="acts">${heart}<button class="act" data-act="cmts" data-v="${k}" aria-label="Bình luận">${svg(ICONS.comment)}</button><span class="act">${svg(ICONS.share)}</span><span class="sp"></span><span class="act">${svg(ICONS.save)}</span></div>
    <div class="likes b">${fmt(likes)} lượt thích</div>
    <div class="cap"><span class="who">${handle}</span> ${cap}${tag}</div>
    ${comments ? `<button class="muted more" data-act="cmts" data-v="${k}">Xem cả ${fmt(comments)} bình luận</button>` : ""}
    ${stats}</article>`;
}

function storiesRow() {
  const me = S.today.posts.find(p => p.type === "story");
  const items = [`<button class="story" data-act="${me ? "story-me" : "story-new"}">${rava(30, "me", me ? "new" : null)}${me ? "" : `<span class="plus">${svg(ICONS.plusS)}</span>`}<span class="nm">Tin của cậu</span></button>`];
  NPCS.forEach((n, i) => items.push(`<button class="story" data-act="story" data-v="${i}">${rava(30, { color: n.color, name: n.handle }, seenStories.has(n.handle + S.day) ? "seen" : "new")}<span class="nm">${esc(n.handle)}</span></button>`));
  return `<div class="stories">${items.join("")}</div>`;
}

function feedView() {
  const mine = S.today.posts.filter(p => p.type !== "story").reverse();
  const hint = mine.length ? "" : `<div class="hint">Chào ${esc(S.name)}! Hôm nay chưa đăng gì. Mở app Trend xem đang hot gì rồi bấm ô + ở dưới để đăng nhé.</div>`;
  return `${storiesRow()}${hint}${mine.map(p => postCard(p, true)).join("")}${S.feed.map(p => postCard(p, false)).join("")}
    <div class="end muted c">Hết bài mới rồi. Mai quay lại nha.</div>`;
}

function showStory(i) {
  const n = NPCS[i], caps = NPC_CAPTIONS[n.topic];
  seenStories.add(n.handle + S.day);
  overlay(`<div class="ph" style="padding:0 0 5px">${rava(18, { color: n.color, name: n.handle })}<span class="who">${esc(n.handle)}</span><span class="muted">· Tin 24h</span></div>
    ${art(n.topic, S.day * 7 + i, SW - 18, Math.round((SW - 18) * 1.1), "art", n.handle)}
    <p style="margin:6px 0 8px">${esc(caps[(S.day + i) % caps.length])}</p><button class="btn alt" data-act="close-render">Đóng</button>`);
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
  const T = POST_TYPES[d.type];
  const skillLine = T ? `<p class="muted skl">Dựa vào kỹ năng ${T.skill.map(k => `${SKILLS[k]} (cấp ${S.skills[k]})`).join(", ")}.${d.type === "video" ? " Video dễ nổ nhất mà cũng dễ chìm nhất." : d.type === "live" ? " Có tình huống bất ngờ, người xem tặng quà ra tiền." : ""}</p>` : "";
  return `
    <div class="step"><div class="lbl">1. Loại bài</div><div class="opts">${types}</div>${skillLine}</div>
    <div class="step"><div class="lbl">2. Chủ đề <span class="muted" style="text-shadow:none">★ mảng chính</span></div><div class="opts">${Object.entries(TOPICS).map(([k, t]) => opt("topic", k, d.topic === k, t.name, "", k === S.niche ? "niche" : "")).join("")}</div></div>
    <div class="step"><div class="lbl">3. Gắn trend</div><div class="opts">${opt("trend", "", !d.trendTag, "Không gắn")}${S.trends.map(t => opt("trend", t.tag, d.trendTag === t.tag, esc(t.tag), topicName(t.topic) + (t.age === 0 ? " · MỚI" : ""))).join("")}</div>
      ${off ? `<p class="warn">Trend này thuộc chủ đề ${topicName(tr.topic)}. Gắn lạc đề là bị chê spam hashtag đó.</p>` : ""}</div>
    <div class="step"><div class="lbl">4. Khung giờ</div><div class="opts">${Object.entries(SLOTS).map(([k, s]) => opt("slot", k, d.slot === k, s.name, s.hint)).join("")}</div></div>
    <div class="step"><div class="lbl">5. Kiểu caption</div><div class="opts">${Object.entries(CAPTIONS).map(([k, c]) => opt("caption", k, d.caption === k, c.name, c.hint)).join("")}</div></div>
    <button class="btn pink" data-act="publish" ${ready ? "" : "disabled"}>${d.type === "live" ? "Bắt đầu live" : "Đăng"}${cost ? ` · −${cost} năng lượng` : ""}</button>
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
  if (choice.type === "live") { startLive(choice); return; }
  finishPost(choice, scorePost(S, choice));
}

let liveRun = null;
function startLive(choice) {
  const seed = S.day * 1000 + S.nextId, preview = scorePost(S, { ...choice, live: { mul: 1 } }, seeded(seed));
  liveRun = runLive({ screen, S, choice, preview, rnd: Math.random, esc, svg, ICONS, rava, art, ava, paint, fmt, colorOf }, res => {
    liveRun = null;
    const r = scorePost(S, { ...choice, live: res }, seeded(seed));
    finishPost({ ...choice, peak: res.peak }, r, res);
  });
}

function finishPost(choice, r, live = null) {
  const why = reasons(r, choice); // tính trước khi ván thay đổi
  if (live) {
    if (live.mul >= 1.15) why.push("Xử lý tình huống khéo");
    else if (live.mul < 0.95) why.push("Live có sự cố");
  }
  const post = applyPost(S, choice, r);
  const top = commentsFor(post, S).slice(0, 2);
  save(S);
  draft = { ...freshDraft(), type: canPost(S, choice.type) ? "photo" : choice.type, topic: choice.topic, slot: choice.slot, caption: choice.caption };
  const w = SW - 18;
  sfx(r.viral || r.tier >= 3 ? "viral" : r.tier === 2 ? "good" : r.tier === 1 ? "meh" : "flop", 0.15);
  if (S.levelUps.length) sfx("level", r.viral || r.tier >= 3 ? 1.1 : 0.7);
  if (S.rankUp) sfx("rank", 1.5);
  overlay(`${art(post.topic, post.id, w, Math.round(w * 0.6), "art", S.look)}
    <div class="big h b">${r.rating.label}</div><p class="muted" style="margin:0">${r.rating.line}</p>
    <div class="rows"><div class="bx"><b class="num">${fmt(r.reach)}</b><span class="muted">lượt xem</span></div><div class="bx"><b class="num">${fmt(r.likes)}</b><span class="muted">lượt thích</span></div>
      <div class="bx"><b class="num">${fmt(r.comments)}</b><span class="muted">bình luận</span></div><div class="bx"><b class="num" style="color:var(--teal)">+${fmt(r.gained)}</b><span class="muted">follower mới</span></div></div>
    ${live ? `<div class="rows" style="margin-top:0"><div class="bx"><b class="num gold">+${fmt(r.money)}đ</b><span class="muted">${LIVE.gifts}</span></div><div class="bx"><b class="num">${fmt(live.peak)}</b><span class="muted">${LIVE.peak}</span></div></div>` : ""}
    ${why.length ? `<div class="opts" style="margin-bottom:9px">${why.map(x => `<span class="chip">${x}</span>`).join("")}</div>` : ""}
    ${top.length ? `<div class="card bx peek"><div class="h">Dân mạng nói gì</div>${top.map(cmtRow).join("")}</div>` : ""}
    ${S.levelUps.map(k => `<p class="h" style="margin:0 0 6px;color:var(--violet)">Kỹ năng ${SKILLS[k]} lên cấp ${S.skills[k]}!</p>`).join("")}
    ${rankUpLine()}
    <button class="btn" data-act="close-feed">Xem bảng tin</button>`);
  celebrate(r.viral ? 14 : r.tier >= 3 ? 10 : r.tier === 2 ? 5 : 0);
}

// Chuyển động nhỏ ở màn kết quả (Phiên 6): số chạy lên, tim bay khi bài chạy tốt.
const calm = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
function celebrate(hearts) {
  const sheet = screen.querySelector(".overlay .sheet");
  if (!sheet || calm()) return;
  sheet.querySelectorAll(".rows .num").forEach(el => {
    const m = el.textContent.match(/^([+]?)([\d.,]+)([KMB]?)(đ?)$/);
    if (!m) return;
    const end = m[3] ? parseFloat(m[2]) : parseInt(m[2].replace(/[.,]/g, ""), 10);
    if (!(end > 0)) return;
    const t0 = performance.now(), dur = 700;
    const step = now => { const k = Math.min(1, (now - t0) / dur), v = end * (1 - Math.pow(1 - k, 3));
      el.textContent = k < 1 ? m[1] + (m[3] ? v.toFixed(1) : Math.round(v)) + m[3] + m[4] : m.input;
      if (k < 1) requestAnimationFrame(step); };
    el.textContent = m[1] + "0" + m[4]; requestAnimationFrame(step);
  });
  const box = sheet.querySelector("canvas.art");
  if (!box || !hearts) return;
  const wrap = document.createElement("div"); wrap.className = "hearts";
  for (let i = 0; i < hearts; i++) {
    const h = document.createElement("span");
    h.innerHTML = svg(ICONS.heartF);
    h.style.left = (10 + Math.random() * 80).toFixed(0) + "%";
    h.style.animationDelay = (Math.random() * 0.8).toFixed(2) + "s";
    h.style.color = ["#ff7aa0", "#e0435c", "#ffb6c9"][i % 3];
    wrap.appendChild(h);
  }
  box.insertAdjacentElement("afterend", wrap);
  setTimeout(() => wrap.remove(), 2600);
}

function rankUpLine() {
  if (!S.rankUp) return "";
  const r = S.rankUp; S.rankUp = null; save(S);
  return `<button class="rankup" data-act="ranks"><span class="h b">${esc(fill(RANK_UI.up, { rank: r }))}</span><span class="muted">${esc(RANK_PERKS[r] || "")}</span></button>`;
}

// Thẻ mở chương (hiện một lần trên màn hình chính khi chương mới bắt đầu).
function chapterIntro() {
  const c = CHAPTERS[S.chapIntro];
  S.chapIntro = null; save(S);
  if (!c) return;
  overlay(`<div class="chap"><div class="chap-k">${esc(c.title.split(" · ")[0])}</div><div class="h b">${esc(c.title.split(" · ")[1] || "")}</div>
    <p>${esc(c.line)}</p></div>
    <button class="btn pink" data-act="open-chat">${CHAPTER_UI.open}</button><button class="btn alt" data-act="close">${CHAPTER_UI.later}</button>`);
}

// ---------- Bình luận ----------
function cmtRow(c) {
  return `<div class="cm">${rava(16, { color: colorOf(c.who), seed: poolSeed(c.who) })}<div class="cm-b"><div><span class="who ${c.anti ? "anti" : ""}">${esc(c.who)}</span> <span class="muted">${c.ago} phút</span></div>
    <div>${esc(c.text)}</div><div class="muted cm-r">Trả lời</div></div><span class="cm-l">${svg(ICONS.heartO)}<span class="muted">${c.likes || ""}</span></span></div>`;
}
function showComments(key) {
  const { p, mine } = findPost(key);
  if (!p) return;
  const list = mine ? commentsFor(p, S) : npcComments(p, p.likes + S.day * 13);
  const total = mine ? p.comments : Math.round(p.likes * 0.08);
  overlay(`<div class="cm-head"><span class="grab"></span><span class="h b">Bình luận</span><span class="muted">${fmt(total)}</span>
      <button class="ibtn" data-act="close" aria-label="Đóng">${svg(ICONS.close)}</button></div>
    <div class="cm-list">${list.length ? list.map(cmtRow).join("") : `<div class="hint c">${COMMENTS.empty}</div>`}
      ${total > list.length ? `<div class="muted c" style="padding:4px 0">và ${fmt(total - list.length)} bình luận khác</div>` : ""}</div>
    <div class="composer">${rava(13, "me")}<span class="fake muted">Thêm bình luận...</span></div>`, "cmts");
}

// ---------- Xem video (lướt dọc toàn màn) ----------
function closeReel() { screen.querySelectorAll(".reel").forEach(r => r.remove()); }
function showReel(key) {
  const { p, mine } = findPost(key);
  if (!p) return;
  closeReel();
  const handle = mine ? S.handle : p.handle, who = mine ? "me" : { color: p.color, name: p.handle };
  const likes = p.likes, comments = mine ? p.comments : Math.round(p.likes * 0.08);
  const cap = mine ? captionFor(p) : p.caption;
  const el = document.createElement("div");
  el.className = "reel";
  el.innerHTML = `${art(p.topic, mine ? p.id : p.likes, SW, SH, "reel-bg", mine ? S.look : p.handle)}
    <div class="reel-prog"><i></i></div>
    <button class="reel-x" data-act="reel-close" aria-label="Đóng">${svg(ICONS.back)}</button>
    <div class="reel-side">
      <span class="rs">${rava(20, who)}</span>
      <span class="rs">${svg(ICONS.heartF)}<b>${fmt(likes)}</b></span>
      <button class="rs" data-act="cmts" data-v="${postKey(p, mine)}" aria-label="Bình luận">${svg(ICONS.comment)}<b>${fmt(comments)}</b></button>
      <span class="rs">${svg(ICONS.share)}<b>${fmt(Math.round(likes * 0.05))}</b></span></div>
    <div class="reel-cap"><div class="h">@${esc(handle)}</div><div>${esc(cap)}${p.trendTag ? ` <b>${esc(p.trendTag)}</b>` : ""}</div>
      <div class="reel-snd">${svg(ICONS.note)} ${VIDEO_UI.sound} · ${esc(handle)}</div></div>`;
  screen.appendChild(el);
  paint(el);
}

// ---------- Innex: trang cá nhân ----------
function profileView() {
  const nr = nextRank(S.followers), r = rankOf(S.followers);
  const photos = S.posts.filter(p => p.type !== "story" && p.type !== "confess"), texts = S.posts.filter(p => p.type === "confess");
  const pct = nr ? Math.round((S.followers - r.at) / (nr.at - r.at) * 100) : 100;
  const t = Math.floor((SW - 2) / 3);
  const list = profileTab === "grid"
    ? (photos.length ? `<div class="pgrid">${photos.slice(0, 60).map(p => `<button data-act="${p.type === "video" ? "reel" : "photo"}" data-v="${p.type === "video" ? "m:" + p.id : p.id}" aria-label="${topicName(p.topic)}">${art(p.topic, p.id, t, t, "", S.look)}${tileMark(p)}</button>`).join("")}</div>`
      : `<div class="hint c">Chưa có ảnh nào. Bấm ô + ở dưới để đăng.</div>`)
    : (texts.length ? texts.slice(0, 30).map(p => postCard(p, true)).join("") : `<div class="hint c">Chưa có bài tâm sự nào.</div>`);
  return `<div class="pf">
      <div class="pf-top">${rava(44, "me", S.today.storyUsed ? "new" : null)}
        <div class="pf-n"><div><b class="num">${photos.length + texts.length}</b><span>bài</span></div><div><b class="num">${fmt(S.followers)}</b><span>follower</span></div><div><b class="num">${S.rep}</b><span>uy tín</span></div></div></div>
      <div class="h" style="margin-top:4px">${esc(S.name)}</div>
      <div class="pf-bio"><button class="rank" data-act="ranks">${r.name}</button> <span class="muted">· ${topicName(S.niche)} · @${esc(S.handle)}</span></div>
      ${nr ? `<div class="prog"><i style="width:${pct}%"></i></div><div class="muted" style="margin-top:2px">Còn ${fmt(nr.at - S.followers)} follower nữa lên ${nr.name}</div>` : ""}
      <div class="pf-btns"><button class="btn alt" data-act="itab" data-v="post">Đăng bài</button><button class="btn alt" data-act="open" data-v="thongke">Thống kê</button></div></div>
    <div class="ptabs"><button class="${profileTab === "grid" ? "on" : ""}" data-act="ptab" data-v="grid" aria-label="Ảnh">${svg(ICONS.grid)}</button><button class="${profileTab === "text" ? "on" : ""}" data-act="ptab" data-v="text" aria-label="Tâm sự">${svg(ICONS.lines)}</button></div>
    ${list}`;
}

const tileMark = p => p.type === "video" ? `<span class="tmark">${svg(ICONS.play)}</span>` : p.type === "live" ? `<span class="tmark live-tag">LIVE</span>` : "";
function albumGrid(list, empty) {
  if (!list.length) return `<div class="card bx muted">${empty}</div>`;
  const s = Math.floor((contentW() - 6) / 3);
  return `<div class="album">${list.slice(0, 60).map(p => `<button data-act="photo" data-v="${p.id}" aria-label="${topicName(p.topic)}, ${fmt(p.likes)} tim">${art(p.topic, p.id, s, s, "", S.look)}${tileMark(p)}</button>`).join("")}</div>`;
}

// ---------- Trend (kiểu danh sách thịnh hành) ----------
function flames(n) { return `<span class="flames" aria-label="Độ nóng ${n}/5">${[1, 2, 3, 4, 5].map(i => svg(ICONS.flame, i <= n ? "" : "off")).join("")}</span>`; }

function trendView() {
  const list = S.trends.slice().sort((a, b) => (a.age - b.age) || (b.heat - a.heat));
  return `<div class="searchbar">${svg(ICONS.search)}<span>Tìm trên Innex</span></div>
    ${raceCard()}${voteCard()}
    <div class="sec h">Đang thịnh hành</div>
    ${list.map((t, i) => `<div class="tr-row">
      <div class="tr-main"><div class="muted">${i + 1} · ${topicName(t.topic)} · ${t.age === 0 ? `<span class="new-t">Mới lên</span>` : "Đang thịnh hành"}</div>
        <div class="tr-tag h">${esc(t.tag)}</div>
        <div class="tr-desc">${esc(t.desc)}</div>
        <div class="tr-sub muted">${flames(t.heat)} <span class="${t.daysLeft === 1 ? "hot-t" : ""}">${t.daysLeft === 1 ? "hết hôm nay" : `còn ${t.daysLeft} ngày`}</span></div></div>
      <button class="pill" data-act="catch" data-v="${esc(t.tag)}">Bắt trend</button></div>`).join("")}
    <div class="hint">Đăng đúng chủ đề của trend để được đẩy bài. Trend mới lên hôm nay mà bắt ngay thì điểm nhân đôi.</div>`;
}

// Cuộc đua Gương mặt mới (Chương 1) hiện trên đầu app Trend.
function raceCard() {
  if (!raceActive(S)) return "";
  const r = raceNow(S), max = Math.max(1, r.me, r.them);
  return `<div class="race"><div class="h">${CHAPTER_UI.race}</div>
    <div class="race-r"><span>${esc(S.handle)}</span><span class="track"><i style="width:${Math.round(r.me / max * 100)}%"></i></span><b>+${fmt(r.me)}</b></div>
    <div class="race-r them"><span>${esc(r.rival)}</span><span class="track"><i style="width:${Math.round(r.them / max * 100)}%"></i></span><b>+${fmt(r.them)}</b></div>
    <div class="muted">${r.left > 0 ? fill(CHAPTER_UI.raceLine, { d: r.left, me: fmt(r.me), them: fmt(r.them), rival: r.rival }).replace(/ · cậu.*$/, "") : CHAPTER_UI.raceLast}</div></div>`;
}

// Bình chọn Idol của năm (Chương 4) hiện trên đầu app Trend. Không hiện điểm số, chỉ dẫn hay đuổi.
function voteCard() {
  if (!voteActive(S)) return "";
  const lead = voteWin(S), left = voteLeft(S);
  return `<div class="race vote"><div class="h">${CHAPTER_UI.vote}</div>
    <div class="vote-r ${lead ? "lead" : ""}">${svg(ICONS.flame)}<span>${lead ? CHAPTER_UI.voteLead : CHAPTER_UI.voteBehind}</span></div>
    <div class="muted">${left > 0 ? fill(CHAPTER_UI.voteLeft, { d: left }) : CHAPTER_UI.voteLast}</div></div>`;
}

// ---------- Tin nhắn (kiểu hộp thư riêng) ----------
function threads() {
  const by = new Map();
  for (const m of S.inbox) { if (!by.has(m.from)) by.set(m.from, []); by.get(m.from).push(m); } // inbox mới nhất ở đầu
  return [...by.entries()];
}

function chatView() {
  const list = threads();
  return `<div class="searchbar">${svg(ICONS.search)}<span>Tìm kiếm</span></div>
    <div class="sec"><span class="h">Tin nhắn</span></div>
    ${list.length ? list.map(([from, ms]) => {
      const u = ms.filter(m => !m.read).length, need = ms.some(m => m.ev && !m.ans && !m.expired);
      return `<button class="dm ${u || need ? "unread" : ""}" data-act="thread" data-v="${esc(from)}">${rava(28, senderLook(from))}
        <span class="dm-t"><span class="nm">${esc(from)}</span><span class="pv">${need ? `<b class="need">${EVENT_UI.need}</b> · ` : ""}${esc(ms[0].title)} · ngày ${ms[0].day}</span></span>${u || need ? `<i class="udot"></i>` : ""}</button>`;
    }).join("") : `<div class="hint c">Chưa có tin nhắn nào.</div>`}`;
}

function threadView() {
  const ms = S.inbox.filter(m => m.from === chatWith).slice().reverse();
  let lastDay = 0;
  return `<div class="bubbles">${ms.map((m, i) => {
    const line = m.day !== lastDay ? `<div class="dayline">Ngày ${m.day} · ${GAME_CLOCK[3]}</div>` : "";
    lastDay = m.day;
    if (m.ev) return line + eventBubbles(m);
    return `${line}<div class="brow">${rava(14, senderLook(chatWith))}<div class="bubble"><div class="h">${esc(m.title)}</div>${esc(m.body)}</div></div>`;
  }).join("")}</div>`;
}

// ---------- Sự kiện trong tin nhắn (Phiên 3) ----------
const evText = (t, m) => fill(t, { pay: m.pay ? fmtMoney(m.pay) : "", name: S.name, handle: S.handle, ...(m.vars || {}),
  salary: m.vars ? fmtMoney(m.vars.salary) : "", fine: m.vars ? fmtMoney(m.vars.fine) : "" });
function fxChips(fx = {}, lv = []) {
  const F = EVENT_UI.fx, sg = n => (n > 0 ? "+" : "−") + Math.abs(n), out = [];
  if (fx.money) out.push([fx.money > 0 ? "up" : "down", `${fx.money > 0 ? "+" : "−"}${fmtMoney(fx.money)}${F.money}`]);
  if (fx.cut) out.push(["down", `${fill(CHAPTER_UI.cut, { n: Math.round(S.contract?.cut * 100 || 0) })}: −${fmtMoney(fx.cut)}${F.money}`]);
  if (fx.fol) out.push([fx.fol > 0 ? "up" : "down", `${sg(fx.fol)} ${F.fol}`]);
  for (const k of ["rep", "mood", "hot"]) if (fx[k]) out.push([fx[k] > 0 ? "up" : "down", `${F[k]} ${sg(fx[k])}`]);
  if (fx.energy) out.push(["", `${sg(fx.energy)} ${F.energy}`]);
  if (fx.vote) out.push([fx.vote > 0 ? "up" : "down", `${sg(fx.vote)} ${F.vote}`]);
  for (const [k, v] of Object.entries(fx.xp || {})) out.push(["up", `${SKILLS[k]} +${v} luyện`]);
  for (const k of lv) out.push(["up", `${SKILLS[k]} lên cấp ${S.skills[k]}!`]);
  return out.length ? `<div class="fx">${out.map(([c, t]) => `<span class="chip ${c}">${esc(t)}</span>`).join("")}</div>` : "";
}
function eventBubbles(m) {
  const e = evOf(m);
  if (!e) return "";
  const them = lines => `<div class="brow">${rava(14, senderLook(m.from))}<div class="bstack">${lines.map(t => `<div class="bubble">${esc(evText(t, m))}</div>`).join("")}</div></div>`;
  let html = them(e.msgs);
  if (m.ans) {
    const c = e.choices[m.ans.i], o = m.ans.ok || !c.bad ? c.ok : c.bad;
    const mine = [].concat(c.me || evText(c.label, m));
    html += `<div class="brow me"><div class="bstack">${mine.map(t => `<div class="bubble">${esc(evText(t, m))}</div>`).join("")}</div></div>`;
    if (o.say?.length) html += them(o.say);
    html += (m.ans.risky ? `<div class="fx"><span class="chip ${m.ans.ok ? "new" : "bad"}">${m.ans.ok ? EVENT_UI.ok : EVENT_UI.fail}</span></div>` : "") + fxChips(m.ans.fx, m.ans.lv)
      + (m.ans.rank ? `<div class="fx"><span class="chip new">${esc(fill(RANK_UI.up, { rank: m.ans.rank }))}</span></div>` : "");
  } else if (m.expired) {
    html += `<div class="dayline">${EVENT_UI.expired}</div>${fxChips(m.ignoreFx)}`;
  } else {
    html += `<div class="qr">${m.exp < 1e8 ? `<div class="muted c">${EVENT_UI.expires}</div>` : ""}${e.choices.map((c, i) => {
      const why = canAnswer(S, m, i), p = chanceOf(S, c), bits = [];
      if (why === "need") return "";
      if (c.cost) bits.push(why === CHAPTER_UI.poor ? why : fill(CHAPTER_UI.cost, { money: fmtMoney(c.cost) }));
      if (c.energy) bits.push(fill(EVENT_UI.energy, { n: c.energy }));
      if (c.risk) bits.push(fill(EVENT_UI.skill, { skill: SKILLS[c.risk], lv: S.skills[c.risk] }));
      else if (p < 1) bits.push("Hên xui");
      if (why && c.energy && !c.cost) bits[0] = why;
      return `<button class="opt" data-act="ev-pick" data-v="${m.id}:${i}" ${why ? "disabled" : ""}>${esc(evText(c.label, m))}${bits.length ? `<small>${esc(bits.join(" · "))}</small>` : ""}</button>`;
    }).join("")}</div>`;
  }
  return html;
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
    : sel === UI.season && S.day <= UI.season ? fill(ENDING_UI.seasonCal, { d: sel })
    : sel > S.day ? `Ngày ${sel}: chưa tới.` : `Ngày ${sel}: không có ghi chép.`;
  return `<div class="card bx"><div class="h">Mùa 1 · ${dayLabel()}</div>
      <div class="cal">${WEEKDAYS_SHORT.map(w => `<span class="wd">${w}</span>`).join("")}${cells.join("")}</div>
      <div class="legend"><span><i style="background:#e7f7ef"></i>ít</span><span><i style="background:#7fd3a6"></i>nhiều follower</span><span><i style="background:#ffe3ec;box-shadow:0 0 0 1px var(--pink)"></i>hôm nay</span><span>★ cuối mùa</span></div></div>
    <div class="card bx">${info}</div>
    ${S.over && S.endings?.length ? `<div class="card bx">${esc(fill(ENDING_UI.seasonDone, { title: S.endings.map(id => ENDINGS[id].title).join(", ") }))}</div>` : ""}`;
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
  overlay(`<div class="sheet-post">${postCard(p, true, SW - 18)}</div>
    <p class="muted" style="margin:4px 0 8px">Đăng ngày ${p.day}</p><button class="btn alt" data-act="close">Đóng</button>`);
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
      <div class="muted" style="margin-top:4px">Tiền: ${fmtMoney(S.money)}đ</div></div>
    <div class="card bx"><div class="h">Kỹ năng</div>${Object.entries(SKILLS).map(([k, n]) => bar(n, S.skills[k], 10, `${S.skills[k]}/10`)).join("")}
      <p class="muted" style="margin:4px 0 0">Đăng bài nào thì kỹ năng của loại bài đó lên dần.</p></div>
    ${best ? `<div class="card bx"><div class="h">Bài nhiều tim nhất</div>Ngày ${best.day} · ${topicName(best.topic)} · <span class="heart">♥</span> ${fmt(best.likes)} · ${best.rating}</div>` : ""}`;
}

// ---------- Cài đặt, Ví, Shop ----------
function settingsView() {
  return `<div class="card bx"><div class="prof">${rava(32, "me")}<div><div class="h">${esc(S.name)}</div><div class="muted">@${esc(S.handle)} · ${topicName(S.niche)}</div></div></div></div>
    <div class="card bx">${["sfx", "music"].map(k => `<button class="tog" data-act="snd" data-v="${k}" aria-pressed="${soundOpt()[k]}"><span>${SOUND_UI[k]}</span><span class="sw ${soundOpt()[k] ? "on" : ""}"><i></i></span></button>`).join("")}
      <div class="muted">${SOUND_UI.note}</div><div class="sep"></div><div class="muted">Ván tự lưu trên máy này sau mỗi lần bấm.</div></div>
    <button class="btn" data-act="album">${fill(ENDING_UI.albumN, { n: albumCount(), total: ENDING_ORDER.length })}</button>
    <button class="btn alt" data-act="reset-ask">Chơi lại từ đầu</button>
    <p class="muted c" style="margin-top:12px">Your Idol · Mini Corner<br>Chữ pixel: Galmuri (giấy phép OFL)</p>`;
}


// ---------- Ví (Phiên 4) ----------
const ITEM_PAL = { k: "#2d2a32", w: "#ffffff", p: "#ff7aa0", r: "#e0435c", y: "#ffd25a", o: "#f29a3d", b: "#6fa8e8",
  g: "#5aa85a", a: "#4bb8d6", c: "#a07850" };
const itemIcon = (art, s = 24) => canvasPx(`data-item="${art}"`, s, s);
const vnd = n => Math.abs(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
const money = (n, sign = false) => `${sign ? (n > 0 ? "+" : "−") : ""}${vnd(n)}đ`;

function walletView() {
  const f = todayFlow(S), W = WALLET_UI;
  const adsOn = S.followers >= ADS.at || S.today.startFollowers >= ADS.at;
  let lastDay = 0;
  const hist = (S.ledger || []).map(e => {
    const line = e.day !== lastDay ? `<div class="tx-day muted">${fill(W.day, { d: e.day })}${e.day === S.day ? " · " + W.today : ""}</div>` : "";
    lastDay = e.day;
    return `${line}<div class="tx"><span class="tx-i ${e.amt > 0 ? "up" : "down"}">${e.amt > 0 ? "+" : "−"}</span><span class="tx-t">${esc(ledgerText(e))}</span><b class="tx-a ${e.amt > 0 ? "up" : ""}">${money(e.amt, true)}</b></div>`;
  }).join("");
  return `<div class="wal">
      <div class="wal-l">${W.balance}</div>
      <div class="wal-b"><b class="num">${vnd(S.money)}</b><span>đ</span></div>
      <div class="wal-f"><span>${W.today}</span><span>${W.in} <b>+${fmtMoney(f.inn)}</b></span><span>${W.out} <b>−${fmtMoney(f.out)}</b></span></div></div>
    <div class="wal-acts">
      <button class="wal-a" data-act="open" data-v="shop"><canvas data-icon="shop" data-sz="20"></canvas><span>${W.shop}</span></button>
      <button class="wal-a" data-act="ranks"><span class="wal-ic">${svg(ICONS.flame)}</span><span>${RANK_UI.title}</span></button>
      <button class="wal-a" data-act="open" data-v="thongke"><canvas data-icon="thongke" data-sz="20"></canvas><span>${appInfo("thongke").name}</span></button></div>
    <div class="card bx ${adsOn ? "" : "muted"}">${adsOn ? W.adsOn : W.adsOff}</div>
    ${S.contract ? `<div class="card bx"><div class="h">${esc(fill(CHAPTER_UI.contract, { who: S.contract.who }))}</div>
      <div>${CHAPTER_UI.salary}: ${money(payFor(CONTRACT.salary, S.followers))} / 7 ngày</div>
      <div class="muted">${fill(CHAPTER_UI.cut, { n: Math.round(S.contract.cut * 100) })} · ${CHAPTER_UI.boost}</div></div>` : ""}
    ${S.brand?.alive ? `<div class="card bx"><div class="h">${esc(fill(CHAPTER_UI.brand, { name: S.name }))}</div>
      <div>${esc(fill(CHAPTER_UI.brandPay, { money: money(brandWeekly(S)) }))}</div>
      <div class="muted">${esc(fill(CHAPTER_UI.brandLine, { product: (BRANDS[S.niche] || BRANDS.life).product, q: CHAPTER_UI.brandQ[S.brand.q] }).replace(/^./, ch => ch.toUpperCase()))}${S.brand.up ? " · " + CHAPTER_UI.brandBig : ""}</div></div>` : ""}
    <div class="sec h">${W.history}</div>
    <div class="card bx tx-list">${hist || `<div class="muted">${W.empty}</div>`}</div>`;
}

// ---------- Shop (Phiên 4) ----------
const boostText = b => Object.entries(b).filter(([k]) => k !== "topics").map(([k, v]) => `+${Math.round(v * 100)}% ${SHOP_UI.boost[k]}`).join(" · ")
  + (b.topics ? ` (${b.topics.map(topicName).join(", ").toLowerCase()})` : "");
const whyText = (why, item) => why === "locked" ? fill(SHOP_UI.locked, { f: fmt(item.minF) }) : why === "full" ? SHOP_UI.energyFull : SHOP_UI[why] || "";

function prodRow({ act, v, icon, name, price, desc, chip, why, minF }) {
  const done = why === "owned" || why === "max";
  const note = why ? ` <span class="muted">· ${esc(whyText(why, { minF }))}</span>` : "";
  return `<div class="prod ${done ? "own" : ""}">
    <div class="prod-top">${itemIcon(icon)}<div class="prod-n"><div class="h">${esc(name)}</div><div class="prod-p">${done ? `<span class="muted">${esc(whyText(why, {}))}</span>` : money(price) + note}</div></div>
      ${done ? "" : `<button class="pill ${why ? "off" : ""}" data-act="${act}" data-v="${esc(v)}" ${why ? "disabled" : ""}>${SHOP_UI.buy}</button>`}</div>
    <div class="prod-d muted">${esc(desc)}</div>${chip ? `<div class="prod-c"><span class="chip up">${esc(chip)}</span></div>` : ""}</div>`;
}

function shopView() {
  const U = SHOP_UI;
  let list = "";
  if (shopTab === "course") {
    list = Object.keys(SKILLS).map(k => {
      const lv = S.skills[k], why = canLearn(S, k);
      return prodRow({ act: "learn", v: k, icon: "book", name: COURSE.name[k], price: coursePrice(lv),
        desc: lv >= 10 ? `${SKILLS[k]} ${lv}/10` : `${SKILLS[k]}: cấp ${lv} → ${lv + 1}`, why });
    }).join("");
  } else {
    list = SHOP.filter(i => i.tab === shopTab).map(i => prodRow({ act: "buy", v: i.id, icon: i.icon, name: i.name, price: i.price,
      desc: i.desc, chip: i.boost ? boostText(i.boost) : "", why: canBuy(S, i), minF: i.minF })).join("");
  }
  const note = shopTab === "gear" ? U.gearNote : shopTab === "course" ? COURSE.desc : U.selfNote;
  const msg = shopMsg; shopMsg = "";
  return `<div class="shop-top"><div class="searchbar">${svg(ICONS.search)}<span>Tìm trong Shop</span></div><span class="chip gold-c">${money(S.money)}</span></div>
    <div class="stabs">${Object.entries(U.tabs).map(([k, n]) => `<button class="${k === shopTab ? "on" : ""}" data-act="stab" data-v="${k}">${n}</button>`).join("")}</div>
    ${msg ? `<div class="fx" style="margin:0 0 5px"><span class="chip up">${esc(msg)}</span></div>` : ""}
    <p class="muted" style="margin:0 1px 5px">${note}</p>
    ${list}`;
}

function askBuy(kind, v) {
  const isCourse = kind === "learn";
  const name = isCourse ? COURSE.name[v] : itemById(v).name, price = isCourse ? coursePrice(S.skills[v]) : itemById(v).price;
  const icon = isCourse ? "book" : itemById(v).icon;
  if (price < 1000000) { doBuy(kind, v); return; }
  overlay(`<div class="prof">${itemIcon(icon, 36)}<div><div class="h b">${esc(name)}</div><div class="prod-p">${money(price)}</div></div></div>
    <p>${esc(fill(SHOP_UI.confirm, { name, price: money(price) }))}</p>
    <p class="muted">${esc(fill(SHOP_UI.after, { money: money(S.money - price) }))}</p>
    <button class="btn pink" data-act="buy-go" data-v="${kind}:${esc(v)}">${SHOP_UI.ok}</button><button class="btn alt" data-act="close">${SHOP_UI.cancel}</button>`);
}
function doBuy(kind, v) {
  closeOverlay();
  const ok = kind === "learn" ? learn(S, v) : buy(S, itemById(v));
  sfx(ok ? "coin" : "bad");
  if (ok) { shopMsg = fill(SHOP_UI.bought, { name: kind === "learn" ? COURSE.name[v] : itemById(v).name }); save(S); }
  render(); keepShopScroll();
}
let shopScroll = 0;
function keepShopScroll() { const el = document.getElementById("view"); if (el) el.scrollTop = shopScroll; }

// ---------- Bảng cấp bậc ----------
function showRanks() {
  const cur = rankOf(S.followers);
  overlay(`<div class="h b" style="margin-bottom:5px">${RANK_UI.title}</div>
    <div class="ranks">${RANKS.map(r => {
      const on = r === cur, done = S.followers >= r.at;
      return `<div class="rk ${on ? "on" : ""} ${done ? "done" : ""}"><span class="rk-f num">${fmt(r.at)}</span><div class="rk-b"><div class="h">${r.name}${on ? ` <span class="chip new">${RANK_UI.you}</span>` : ""}</div>
        <div class="muted">${esc(RANK_PERKS[r.name] || "")}</div></div></div>`;
    }).join("")}</div>
    <button class="btn alt" data-act="close">Đóng</button>`);
}

const VIEWS = { chat: chatView, trend: trendView, lich: calView, anh: photosView, thongke: statsView, caidat: settingsView,
  vi: walletView, shop: shopView };

// ---------- Tạo tài khoản (màn đăng ký Innex) ----------
function slug(t) {
  return t.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D")
    .toLowerCase().replace(/[^a-z0-9]+/g, ".").replace(/^\.|\.$/g, "").slice(0, 18) || "idol.moi";
}

function renderSetup() {
  setupDraft = setupDraft || { name: "", handle: "", handleTouched: false, look: null, niche: null };
  if (!setupDraft.looks) { setupDraft.looks = [newSeed(), newSeed(), newSeed(), newSeed()]; setupDraft.look = setupDraft.looks[0]; }
  if (setupDraft.bonus === undefined) setupDraft.bonus = null;
  const d = setupDraft;
  const ok = d.name.trim() && d.niche;
  app.innerHTML = `<canvas class="wall" data-wall style="width:${SW}px;height:${SH}px"></canvas>
    <div class="appwin" style="background:transparent"><div class="view setup">
    <div class="big-logo">${bigText("innex", '700 30px "Pixelify Sans"', "#7b61ff", "#ffffff")}</div>
    <p class="intro" style="color:#5a4f8a">Mạng xã hội nơi ai cũng có thể thành idol.<br>Tạo tài khoản để bắt đầu nhé.</p>
    ${d.bonus ? `<div class="card bx bonus">${esc(fill(ENDING_UI.bonusSetup, { list: skillList(d.bonus) }))}</div>` : ""}
    <div class="card bx">
    <div class="step"><div class="lbl">Tên hiển thị</div>
      <input class="field" id="f-name" maxlength="16" placeholder="Ví dụ: Cle" value="${esc(d.name)}" autocomplete="off"></div>
    <div class="step"><div class="lbl">Tên tài khoản</div>
      <input class="field" id="f-handle" maxlength="18" placeholder="cle.xinh" value="${esc(d.handle)}" autocomplete="off" autocapitalize="off"></div>
    <div class="step"><div class="lbl">Ảnh đại diện</div><div class="looks">
      ${d.looks.map((sd, i) => `<button data-act="look" data-v="${sd}" class="${sd === d.look ? "on" : ""}" aria-label="Kiểu ${i + 1}">${rava(32, { seed: sd, color: "#ffb6c9" })}</button>`).join("")}
    </div><button class="btn alt roll" data-act="look-roll">Đổi kiểu khác</button></div>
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

// ---------- Kết thúc, bộ sưu tập (Phiên 5) ----------
const skillList = sk => Object.entries(sk).map(([k, lv]) => `${SKILLS[k]} ${lv}`).join(", ");
const endArt = (id, s = 36) => canvasPx(`data-end="${END_ART[ENDINGS[id].art] ? ENDINGS[id].art : "star"}"`, s, s);
const endFill = t => fill(t, { name: S.name, handle: S.handle, followers: fmt(S.followers) });

function endingScreen() {
  const id = S.ended.id, E = ENDINGS[id], U = ENDING_UI;
  const chaps = Object.keys(S.chap || {}).filter(n => CHAPTERS[n]).map(n => CHAPTERS[n].title.split(" · ")[1]);
  const keep = id === "taychay" ? [U.keepBan, U.keepBanNote] : id === "chill" ? [U.keepChill, U.keepChillNote] : [fill(U.keep, { handle: S.handle }), U.keepNote];
  const bonus = bonusSkills(S);
  sfx(id === "taychay" ? "flop" : "ending");
  overlay(`<div class="ending" style="--end:${E.color}">
      <div class="end-k">${fill(U.kicker, { d: S.ended.day })}</div>
      <div class="end-art">${endArt(id, 48)}</div>
      <div class="end-t h b">${esc(E.title)}</div>
      ${S.ended.isNew ? `<span class="chip new">${U.newOne}</span>` : ""}
      <div class="end-head">${esc(endFill(E.head))}</div>
      <p class="end-d">${esc(endFill(E.desc))}</p></div>
    <div class="rows"><div class="bx"><b class="num">${fmt(S.followers)}</b><span class="muted">${U.stats.followers}</span></div><div class="bx"><b class="num">${S.rep}</b><span class="muted">${U.stats.rep}</span></div>
      <div class="bx"><b>${fmtMoney(S.money)}</b><span class="muted">${U.stats.money}</span></div><div class="bx"><b class="num">${S.posts.length}</b><span class="muted">${U.stats.posts}</span></div></div>
    <p class="muted">${esc(chaps.length ? fill(U.chapters, { list: chaps.join(", ") }) : U.noChapter)}</p>
    <button class="btn pink" data-act="end-keep">${esc(keep[0])}</button><p class="muted end-note">${esc(keep[1])}</p>
    <button class="btn" data-act="end-again">${U.again}</button><p class="muted end-note">${esc(fill(U.againNote, { list: skillList(bonus) }))}</p>
    <button class="btn alt" data-act="album">${fill(U.albumN, { n: albumCount(), total: ENDING_ORDER.length })}</button>`, "end-sheet");
}

function askAgain() {
  const U = ENDING_UI;
  overlay(`<div class="h b">${U.againAsk}</div><p class="muted">${esc(fill(U.againWarn, { handle: S.handle }))}</p>
    <p>${esc(fill(U.againNote, { list: skillList(bonusSkills(S)) }))}</p>
    <button class="btn pink" data-act="again-go">${U.againGo}</button><button class="btn alt" data-act="${S.ended && !S.ended.seen ? "end-back" : "close"}">Thôi</button>`);
}

function showAlbum() {
  const a = loadAlbum(), U = ENDING_UI, n = albumCount(a), total = ENDING_ORDER.length;
  overlay(`<div class="h b" style="margin-bottom:2px">${U.album}</div>
    <p class="muted" style="margin:0 0 5px">${fill(U.albumLine, { n, total })}</p>
    <div class="endlist">${ENDING_ORDER.map(id => {
      const E = ENDINGS[id], got = a[id];
      return got ? `<div class="el got" style="--end:${E.color}">${endArt(id, 24)}<div class="el-b"><div class="h">${esc(E.title)}</div>
          <div class="muted">${esc(fill(U.firstBy, { handle: got.handle, d: got.day }))}${got.n > 1 ? " · " + fill(U.times, { n: got.n }) : ""}</div></div></div>`
        : `<div class="el"><span class="el-q">?</span><div class="el-b"><div class="h">${U.locked}</div><div class="muted">${esc(E.how)}</div></div></div>`;
    }).join("")}</div>
    <button class="btn alt" data-act="${S && S.ended && !S.ended.seen ? "end-back" : "close"}">Đóng</button>`);
}

// ---------- Lớp phủ ----------
function overlay(html, cls = "") {
  closeOverlay();
  const o = document.createElement("div");
  o.className = "overlay";
  o.innerHTML = `<div class="sheet ${cls}" role="dialog">${html}</div>`;
  screen.appendChild(o);
  paint(o);
  if (cls !== "end-sheet") o.addEventListener("click", e => { if (e.target === o) closeOverlay(); });
  o.querySelector("button")?.focus({ preventScroll: true });
}
function closeOverlay() { screen.querySelectorAll(".overlay").forEach(o => o.remove()); }

const expiring = () => pendingEvents(S).filter(m => m.exp < 1e8).length;
function askSleep() {
  const sum = daySummary(S);
  const line = !sum.posts ? NIGHT_LINES.rest : sum.gained >= 50 || (sum.best && sum.best.viral) ? NIGHT_LINES.great : sum.gained >= 5 ? NIGHT_LINES.good : NIGHT_LINES.quiet;
  overlay(`<div class="h b">Hết ngày ${S.day}</div><p class="muted" style="margin:2px 0 0">${line}</p>
    <div class="rows"><div class="bx"><b class="num" style="color:var(--teal)">+${fmt(sum.gained)}</b><span class="muted">follower hôm nay</span></div><div class="bx"><b class="num">${fmt(sum.likes)}</b><span class="muted">lượt thích</span></div>
      <div class="bx"><b class="num">${sum.posts}</b><span class="muted">bài đã đăng</span></div><div class="bx"><b class="num">${S.today.startHot} → ${S.hot}</b><span class="muted">độ hot</span></div></div>
    ${sum.ads ? `<p><span class="gold">+${money(sum.ads)}</span> ${WALLET_UI.what.ads.toLowerCase()} về ví tối nay.</p>` : ""}
    ${expiring() ? `<p style="color:var(--pink-d)">${fill(EVENT_UI.sleepWarn, { n: expiring() })}</p>` : ""}
    ${S.energy ? `<p class="muted">Còn ${S.energy} năng lượng chưa dùng. Ngủ sớm thì mai tâm trạng tốt hơn.</p>` : (S.grind || 0) >= 3 && !S.today.outing ? `<p style="color:var(--pink-d)">${fill(ENDING_UI.sleepGrind, { n: S.grind + 1 })}</p>` : ""}
    ${S.day === UI.season && !S.over ? `<p class="h" style="color:var(--violet-d)">${ENDING_UI.sleepLast}</p>` : ""}
    <p class="muted">Qua đêm độ hot nguội bớt, trend cũ có thể hết, trend mới lên.</p>
    <button class="btn" data-act="sleep-go">Ngủ thôi</button><button class="btn alt" data-act="close">Chưa, quay lại</button>`);
}

function doSleep() {
  closeOverlay();
  const u0 = unread(S);
  sfx("sleep");
  sleep(S);
  save(S);
  draft = { ...freshDraft(), slot: draft.slot, caption: draft.caption };
  route = { app: null }; innexTab = "feed"; chatWith = null; calSel = null;
  const n = document.createElement("div");
  n.className = "night";
  n.innerHTML = `<div>${svg(ICONS.moon)}<span class="h b">${weekday(S.day)} · Ngày ${S.day}</span><small>Trend mới đã lên</small></div>`;
  screen.appendChild(n);
  render();
  sfx("morning", 0.9);
  if (unread(S) > u0) sfx("msg", 1.5);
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

// Cuộn khung tin nhắn xuống tin mới nhất (tin cần trả lời nằm cuối).
function toBottom() {
  const v = document.getElementById("view");
  if (!v) return;
  const q = v.querySelector(".qr");
  v.scrollTop = q ? Math.max(0, q.offsetTop - v.clientHeight + q.offsetHeight + 6) : v.scrollHeight;
}

// ---------- Bấm ----------
// Tiếng cho mỗi lần bấm; các tiếng riêng (đăng bài, mua, đi ngủ...) phát ở chỗ xử lý.
const BACK_ACTS = new Set(["home", "close", "close-render", "reel-close", "chat-list", "close-feed", "end-back"]);
const QUIET_ACTS = new Set(["publish", "buy-go", "sleep-go", "snd"]);
function clickSound(act) {
  if (QUIET_ACTS.has(act)) { if (act === "publish") sfx("send"); return; }
  if (act === "open" || act === "thread" || act === "reel" || act === "photo" || act === "story") sfx("open");
  else if (BACK_ACTS.has(act)) sfx("back");
  else if (["type", "topic", "slot", "caption", "trend", "look", "niche", "ev-pick", "like", "catch"].includes(act)) sfx("pick");
  else sfx("tap");
}
screen.addEventListener("click", e => {
  const b = e.target.closest("[data-act]");
  if (!b || b.disabled) return;
  const v = b.dataset.v, act = b.dataset.act;
  clickSound(act);
  if (!S) { // màn tạo tài khoản
    const d = setupDraft;
    if (act === "look") d.look = v;
    if (act === "look-roll") { d.looks = [newSeed(), newSeed(), newSeed(), newSeed()]; d.look = d.looks[0]; }
    if (act === "niche") d.niche = v;
    if (act === "create") {
      S = newGame({ name: d.name.trim().slice(0, 16), handle: d.handle || slug(d.name), niche: d.niche, look: d.look, bonus: d.bonus || null });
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
    case "home": route = { app: null }; chatWith = null; closeReel(); break;
    case "itab": innexTab = v; keepScroll = false; break;
    case "type": case "topic": case "slot": case "caption": draft[act] = v; break;
    case "trend": draft.trendTag = v || null; break;
    case "catch": { const t = S.trends.find(x => x.tag === v); draft.trendTag = v; draft.topic = t.topic;
      route = { app: "innex" }; innexTab = "post"; openFrom = null; render(true); return; }
    case "publish": publish(); break;
    case "outing": outing(S); save(S); break;
    case "thread": chatWith = v; S.inbox.forEach(m => { if (m.from === v) { m.read = true; m.open = true; } }); save(S); render(); toBottom(); return;
    case "chat-list": chatWith = null; keepScroll = false; break;
    case "ev-pick": { const [id, i] = v.split(":").map(Number), m = S.inbox.find(x => x.id === id);
      if (m && answerEvent(S, m, i)) { m.ans.lv = S.levelUps.slice(); if (S.rankUp) { m.ans.rank = S.rankUp; S.rankUp = null; } save(S); }
      const ending = S.ended && !S.ended.seen;
      if (ending) S.ended.wait = true; // đọc xong tin trả lời rồi mới hiện màn kết thúc
      render(); toBottom();
      if (ending) setTimeout(() => { if (S?.ended?.wait) { S.ended.wait = false; endingScreen(); } }, 1600);
      return; }
    case "like": liked.has(v) ? liked.delete(v) : liked.add(v); break;
    case "stab": shopTab = v; keepScroll = false; break;
    case "buy": case "learn": shopScroll = document.getElementById("view")?.scrollTop || 0; askBuy(act, v); return;
    case "buy-go": { const [k, id] = v.split(":"); doBuy(k, id); return; }
    case "ranks": showRanks(); return;
    case "snd": setSound(v, !soundOpt()[v]); break;
    case "open-chat": closeOverlay(); openApp("chat"); return;
    case "ptab": profileTab = v; break;
    case "story": showStory(+v); return;
    case "story-new": innexTab = "post"; draft.type = "story"; keepScroll = false; break;
    case "story-me": photoDetail(S.today.posts.find(p => p.type === "story").id); return;
    case "close-render": closeOverlay(); break;
    case "calday": calSel = +v === calSel ? null : +v; break;
    case "photo": photoDetail(+v); return;
    case "cmts": showComments(v); return;
    case "reel": showReel(v); return;
    case "reel-close": closeReel(); return;
    case "sleep": askSleep(); return;
    case "sleep-go": doSleep(); return;
    case "close": closeOverlay(); return;
    case "close-feed": closeOverlay(); closeReel(); route = { app: "innex" }; innexTab = "feed"; keepScroll = false; break;
    case "album": showAlbum(); return;
    case "end-keep": keepPlaying(S); save(S); closeOverlay(); route = { app: null }; render(); return;
    case "end-again": askAgain(); return;
    case "again-go": { const bonus = bonusSkills(S); closeOverlay(); wipe(); S = null;
      setupDraft = { name: "", handle: "", handleTouched: false, look: null, niche: null, bonus };
      route = { app: null }; innexTab = "feed"; renderSetup(); return; }
    case "end-back": endingScreen(); return;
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
