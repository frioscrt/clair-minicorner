// Giao diện điện thoại: thanh trạng thái, 5 tab, các lớp phủ. Chỉ đọc/ghi ván qua state.js và posts.js.
import { UI, TOPICS, SLOTS, POST_TYPES, CAPTIONS, SKILLS, NIGHT_LINES, CAPTION_TEXT } from "./noi-dung.js";
import { newGame, load, save, wipe, sleep, outing, daySummary } from "./state.js";
import { canPost, scorePost, applyPost, xpNeed } from "./posts.js";
import { rankOf, nextRank, fmt } from "./followers.js";
import { unread } from "./inbox.js";
import { character } from "./character.js";
import { svg, ICONS, drawPostArt } from "./sprites.js";

const app = document.getElementById("app");
const screen = app.parentElement;
let S = null, tab = "feed", draft = null, setupDraft = null;

const esc = t => String(t).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const topicName = k => TOPICS[k].name;
const freshDraft = () => ({ type: "photo", topic: S ? S.niche : null, trendTag: null, slot: null, caption: null });

export function start() {
  S = load();
  if (S) { draft = freshDraft(); render(); } else renderSetup();
}

// ---------- Tạo tài khoản ----------
function slug(t) {
  return t.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D")
    .toLowerCase().replace(/[^a-z0-9]+/g, ".").replace(/^\.|\.$/g, "").slice(0, 18) || "idol.moi";
}

function renderSetup() {
  setupDraft = setupDraft || { name: "", handle: "", handleTouched: false, look: character().looks[0].id, niche: null };
  const d = setupDraft;
  const ok = d.name.trim() && d.niche;
  app.innerHTML = `<div class="view setup">
    <span class="logo">inn<i>ex</i></span>
    <p class="intro">Mạng xã hội nơi ai cũng có thể thành idol.<br>Tạo tài khoản để bắt đầu nhé.</p>
    <div class="step"><div class="lbl">Tên hiển thị</div>
      <input class="field" id="f-name" maxlength="16" placeholder="Ví dụ: Cle" value="${esc(d.name)}"></div>
    <div class="step"><div class="lbl">Tên tài khoản</div>
      <input class="field" id="f-handle" maxlength="18" placeholder="cle.xinh" value="${esc(d.handle)}"></div>
    <div class="step"><div class="lbl">Ảnh đại diện</div><div class="looks">
      ${character().looks.map(l => `<button data-act="look" data-v="${l.id}" class="${l.id === d.look ? "on" : ""}" aria-label="${esc(l.name)}"><canvas width="64" height="64" data-ava="${l.id}"></canvas></button>`).join("")}
    </div></div>
    <div class="step"><div class="lbl">Mảng chính <span class="small muted">đăng đúng mảng thì bài chạy tốt hơn</span></div><div class="opts">
      ${Object.entries(TOPICS).map(([k, t]) => `<button class="opt ${k === d.niche ? "on" : ""}" data-act="niche" data-v="${k}">${t.name}</button>`).join("")}
    </div></div>
    <button class="btn pink" data-act="create" ${ok ? "" : "disabled"}>Tạo tài khoản</button>
  </div>`;
  paintAll();
  const name = app.querySelector("#f-name"), handle = app.querySelector("#f-handle");
  name.addEventListener("input", () => {
    d.name = name.value;
    if (!d.handleTouched) { d.handle = d.name ? slug(d.name) : ""; handle.value = d.handle; }
    app.querySelector("[data-act=create]").disabled = !(d.name.trim() && d.niche);
  });
  handle.addEventListener("input", () => { d.handleTouched = true; d.handle = handle.value.replace(/[^a-zA-Z0-9._]/g, "").toLowerCase(); handle.value = d.handle; });
}

// ---------- Khung chính ----------
function render() {
  const pips = [0, 1, 2].map(i => svg(ICONS.bolt, i < S.energy ? "" : "off")).join("");
  const dayLabel = S.day <= UI.season ? `Ngày ${S.day}/${UI.season}` : `Ngày ${S.day}`;
  const u = unread(S);
  const tabs = ["feed", "trend", "post", "inbox", "profile"];
  app.innerHTML = `
    <div class="status"><span class="day">${dayLabel}</span><span class="pips" aria-label="Năng lượng ${S.energy}/3">${pips}</span>
      <button class="sleep ${S.energy === 0 ? "glow" : ""}" data-act="sleep">${svg(ICONS.moon)} ${UI.sleep}</button></div>
    <div class="appbar"><span class="logo">inn<i>ex</i></span><h2>${UI.tabs[tab]}</h2></div>
    <div class="view" id="view">${VIEWS[tab]()}</div>
    <nav class="tabbar">${tabs.map(t => `<button data-act="tab" data-v="${t}" class="t-${t} ${t === tab ? "on" : ""}" aria-label="${UI.tabs[t]}">
      ${svg(ICONS[t === "feed" ? "feed" : t])}${UI.tabs[t]}${t === "inbox" && u ? `<span class="badge">${u}</span>` : ""}</button>`).join("")}</nav>`;
  paintAll();
}

function paintAll() {
  app.querySelectorAll("canvas[data-art]").forEach(c => drawPostArt(c, c.dataset.art, TOPICS[c.dataset.art].bg, +c.dataset.seed || 0));
  app.querySelectorAll("canvas[data-ava]").forEach(c => character().draw(c, c.dataset.ava));
}

// ---------- Bảng tin ----------
function captionFor(p) {
  const list = CAPTION_TEXT[p.caption];
  return list[p.id % list.length].replace("{topic}", topicName(p.topic).toLowerCase());
}

function postCard(p, mine) {
  const ava = mine ? `<div class="ava"><canvas width="32" height="32" data-ava="${esc(S.look)}"></canvas></div>`
    : `<div class="ava" style="background:${p.color}">${esc(p.handle[0].toUpperCase())}</div>`;
  const when = mine ? (p.type === "story" ? `<span class="chip story">Tin 24h</span>` : SLOTS[p.slot].name) : "";
  const cap = mine ? esc(captionFor(p)) : esc(p.caption);
  return `<article class="post ${mine ? "mine" : ""}">
    <div class="head">${ava}<span class="who">${esc(mine ? S.handle : p.handle)}</span><span class="when">${when}</span></div>
    <canvas class="art" width="160" height="100" data-art="${p.topic}" data-seed="${mine ? p.id : p.likes}"></canvas>
    <div class="cap">${cap}${p.trendTag ? ` <span class="tag">${esc(p.trendTag)}</span>` : ""}</div>
    <div class="stats"><span>${svg(ICONS.heart)} ${fmt(p.likes)}</span>
      ${mine ? `<span>${fmt(p.comments)} bình luận</span><span>${fmt(p.reach)} xem</span><span class="gain">+${fmt(p.gained)}</span>` : ""}</div>
  </article>`;
}

function feedView() {
  const mine = S.today.posts.slice().reverse();
  const hint = mine.length ? "" : `<p class="small muted" style="margin:6px 0 0">Chưa đăng gì hôm nay. Ghé tab Trend xem đang hot gì rồi qua Đăng bài nhé.</p>`;
  return `<div class="card"><div class="daycard"><span class="sun">☀</span><div>
      <b class="px">Chào buổi sáng, ${esc(S.name)}!</b><div class="small muted">${fmt(S.followers)} follower · ${rankOf(S.followers).name} · độ hot ${S.hot}</div></div></div>${hint}</div>
    ${mine.map(p => postCard(p, true)).join("")}
    ${S.feed.map(p => postCard(p, false)).join("")}`;
}

// ---------- Trend ----------
function flames(n) { return `<span class="flames" aria-label="Độ nóng ${n}/5">${[1, 2, 3, 4, 5].map(i => svg(ICONS.flame, i <= n ? "" : "off")).join("")}</span>`; }

function trendView() {
  return `<div class="card"><h3>Bảng trend sáng nay</h3><p class="small muted" style="margin:0">Đăng đúng chủ đề của trend để được đẩy bài. Trend <span class="chip new">MỚI</span> vừa lên hôm nay: bắt ngay thì điểm nhân đôi.</p></div>
    ${S.trends.map(t => `<div class="card"><div class="trend"><div style="flex:1">
      <b>${esc(t.tag)}</b>
      <div style="margin:3px 0 6px;display:flex;gap:6px;flex-wrap:wrap;align-items:center">${flames(t.heat)}
        <span class="chip">${topicName(t.topic)}</span>${t.age === 0 ? `<span class="chip new">MỚI</span>` : ""}
        <span class="chip ${t.daysLeft === 1 ? "hot" : ""}">${t.daysLeft === 1 ? "hết hôm nay" : `còn ${t.daysLeft} ngày`}</span></div>
      <div class="small">${esc(t.desc)}</div></div></div>
      <button class="btn alt" style="margin-top:10px" data-act="catch" data-v="${esc(t.tag)}">Bắt trend này</button></div>`).join("")}`;
}

// ---------- Đăng bài ----------
function opt(act, v, on, label, small = "", extra = "", disabled = false) {
  return `<button class="opt ${on ? "on" : ""} ${extra}" data-act="${act}" data-v="${esc(v)}" ${disabled ? "disabled" : ""}>${label}${small ? `<small>${small}</small>` : ""}</button>`;
}

function postView() {
  const d = draft;
  if (S.energy === 0 && S.today.storyUsed) {
    return `<div class="card"><h3>Hết năng lượng rồi</h3><p class="small muted">Hôm nay cậu làm đủ rồi. Bấm Đi ngủ để sang ngày mới, năng lượng hồi lại đầy.</p>
      <button class="btn" data-act="sleep">${UI.sleep}</button></div>`;
  }
  const types = Object.entries(POST_TYPES).map(([k, t]) => {
    const why = canPost(S, k);
    const cost = t.energy ? `${t.energy} năng lượng` : "miễn phí";
    return opt("type", k, d.type === k, `${t.soon || (t.unlock && S.followers < t.unlock) ? svg(ICONS.lock) + " " : ""}${t.name}`, why && why !== "Không đủ năng lượng" ? why : cost, "", !!why);
  }).join("");
  const tr = d.trendTag && S.trends.find(t => t.tag === d.trendTag);
  const off = tr && tr.topic !== d.topic;
  const ready = d.type && d.topic && d.slot && d.caption && !canPost(S, d.type);
  const cost = POST_TYPES[d.type] ? POST_TYPES[d.type].energy : 0;
  return `
    <div class="step"><div class="lbl">1. Loại bài</div><div class="opts">${types}</div></div>
    <div class="step"><div class="lbl">2. Chủ đề</div><div class="opts">${Object.entries(TOPICS).map(([k, t]) => opt("topic", k, d.topic === k, t.name, "", k === S.niche ? "niche" : "")).join("")}</div></div>
    <div class="step"><div class="lbl">3. Gắn trend</div><div class="opts">${opt("trend", "", !d.trendTag, "Không gắn")}${S.trends.map(t => opt("trend", t.tag, d.trendTag === t.tag, esc(t.tag), topicName(t.topic) + (t.age === 0 ? " · MỚI" : ""))).join("")}</div>
      ${off ? `<p class="small" style="color:#c93e67;margin:6px 0 0">Trend này thuộc chủ đề ${topicName(tr.topic)}. Gắn lạc đề là bị chê spam hashtag đó.</p>` : ""}</div>
    <div class="step"><div class="lbl">4. Khung giờ</div><div class="opts">${Object.entries(SLOTS).map(([k, s]) => opt("slot", k, d.slot === k, s.name, s.hint)).join("")}</div></div>
    <div class="step"><div class="lbl">5. Kiểu caption</div><div class="opts">${Object.entries(CAPTIONS).map(([k, c]) => opt("caption", k, d.caption === k, c.name, c.hint)).join("")}</div></div>
    <button class="btn pink" data-act="publish" ${ready ? "" : "disabled"}>Đăng${cost ? ` · −${cost} năng lượng` : ""}</button>
    <div class="card" style="margin-top:16px"><h3>Không muốn đăng?</h3>
      <p class="small muted" style="margin:0 0 8px">Đi chơi lấy cảm hứng: tốn 1 năng lượng, tâm trạng +15, bài kế tiếp hôm nay đẹp hơn.</p>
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
  overlay(`<canvas class="art" width="160" height="120" data-art="${post.topic}" data-seed="${post.id}" style="width:100%;border-radius:12px;display:block"></canvas>
    <div class="big">${r.rating.label}</div><p class="muted" style="margin:0">${r.rating.line}</p>
    <div class="rows"><div><b>${fmt(r.reach)}</b><span>lượt xem</span></div><div><b>${fmt(r.likes)}</b><span>lượt thích</span></div>
      <div><b>${fmt(r.comments)}</b><span>bình luận</span></div><div><b style="color:var(--teal)">+${fmt(r.gained)}</b><span>follower mới</span></div></div>
    ${why.length ? `<div class="opts" style="margin-bottom:12px">${why.map(w => `<span class="chip">${w}</span>`).join("")}</div>` : ""}
    ${S.levelUps.map(k => `<p class="px" style="margin:0 0 8px;color:var(--violet)">Kỹ năng ${SKILLS[k]} lên cấp ${S.skills[k]}!</p>`).join("")}
    <button class="btn" data-act="close-to" data-v="feed">Xem bảng tin</button>`);
}

// ---------- Hộp thư ----------
function inboxView() {
  if (!S.inbox.length) return `<p class="muted">Chưa có thư nào.</p>`;
  return S.inbox.map(m => `<div class="card mail ${m.read ? "" : "unread"}" data-act="mail" data-v="${m.id}">
    <h3>${esc(m.title)}</h3><div class="small muted">${esc(m.from)} · ngày ${m.day}</div>
    ${m.open ? `<div class="body">${esc(m.body)}</div>` : ""}</div>`).join("");
}

// ---------- Cá nhân ----------
function bar(label, v, max, txt) {
  return `<div class="bar"><span>${label}</span><span class="track"><span class="fill" style="display:block;width:${Math.round(v / max * 100)}%"></span></span><em>${txt ?? v}</em></div>`;
}

function profileView() {
  const nr = nextRank(S.followers), r = rankOf(S.followers);
  const grid = S.posts.filter(p => p.type !== "story");
  return `<div class="card"><div class="prof"><canvas width="96" height="96" data-ava="${esc(S.look)}"></canvas><div>
      <h3>${esc(S.name)}</h3><div class="muted small">@${esc(S.handle)}</div><span class="rank">${r.name}</span>
      <div class="small muted" style="margin-top:4px">Mảng chính: ${topicName(S.niche)}</div></div></div>
    <div class="nums"><div><b>${grid.length}</b><span>bài đăng</span></div><div><b>${fmt(S.followers)}</b><span>follower</span></div><div><b>${S.rep}</b><span>uy tín</span></div></div>
    ${nr ? `<p class="small muted" style="margin:10px 0 0;text-align:center">Còn ${fmt(nr.at - S.followers)} follower nữa lên ${nr.name}</p>` : ""}</div>
    <div class="card"><h3>Chỉ số</h3>${bar("Độ hot", S.hot, 100)}${bar("Tâm trạng", S.mood, 100)}${bar("Uy tín", S.rep, 100)}
      <p class="small muted" style="margin:6px 0 0">Tiền: ${S.money}đ · cửa hàng sắp có</p></div>
    <div class="card"><h3>Kỹ năng</h3>${Object.entries(SKILLS).map(([k, n]) => bar(n, S.skills[k], 10, `${S.skills[k]}/10`)).join("")}
      <p class="small muted" style="margin:6px 0 0">Đăng bài nào thì kỹ năng của loại bài đó lên dần.</p></div>
    ${grid.length ? `<div class="card"><h3>Bài đã đăng</h3><div class="grid3">${grid.slice(0, 30).map(p => `<canvas width="60" height="60" data-art="${p.topic}" data-seed="${p.id}" title="${topicName(p.topic)} · ${fmt(p.likes)} tim"></canvas>`).join("")}</div></div>` : ""}
    <button class="btn alt" data-act="reset-ask">Chơi lại từ đầu</button>`;
}

const VIEWS = { feed: feedView, trend: trendView, post: postView, inbox: inboxView, profile: profileView };

// ---------- Lớp phủ ----------
function overlay(html) {
  closeOverlay();
  const o = document.createElement("div");
  o.className = "overlay";
  o.innerHTML = `<div class="sheet" role="dialog">${html}</div>`;
  screen.appendChild(o);
  o.querySelectorAll("canvas[data-art]").forEach(c => drawPostArt(c, c.dataset.art, TOPICS[c.dataset.art].bg, +c.dataset.seed || 0));
  o.addEventListener("click", e => { if (e.target === o) closeOverlay(); });
  o.querySelector("button")?.focus();
}
function closeOverlay() { screen.querySelectorAll(".overlay").forEach(o => o.remove()); }

function askSleep() {
  const sum = daySummary(S);
  const line = !sum.posts ? NIGHT_LINES.rest : sum.gained >= 50 || (sum.best && sum.best.viral) ? NIGHT_LINES.great : sum.gained >= 5 ? NIGHT_LINES.good : NIGHT_LINES.quiet;
  overlay(`<h2>Hết ngày ${S.day}</h2><p class="muted" style="margin:0">${line}</p>
    <div class="rows"><div><b style="color:var(--teal)">+${fmt(sum.gained)}</b><span>follower hôm nay</span></div><div><b>${fmt(sum.likes)}</b><span>lượt thích</span></div>
      <div><b>${sum.posts}</b><span>bài đã đăng</span></div><div><b>${S.today.startHot} → ${S.hot}</b><span>độ hot</span></div></div>
    ${S.energy ? `<p class="small muted">Còn ${S.energy} năng lượng chưa dùng. Ngủ sớm thì mai tâm trạng tốt hơn.</p>` : ""}
    <p class="small muted">Qua đêm độ hot nguội bớt, trend cũ có thể hết, trend mới lên.</p>
    <button class="btn" data-act="sleep-go">Ngủ thôi</button><button class="btn alt" data-act="close">Chưa, quay lại</button>`);
}

function doSleep() {
  closeOverlay();
  sleep(S);
  save(S);
  draft = { ...freshDraft(), slot: draft.slot, caption: draft.caption };
  tab = "feed";
  const n = document.createElement("div");
  n.className = "night";
  n.innerHTML = `<div>☾ Ngày ${S.day}<small>Trend mới đã lên</small></div>`;
  screen.appendChild(n);
  render();
  setTimeout(() => n.remove(), matchMedia("(prefers-reduced-motion: reduce)").matches ? 300 : 1100);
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
      save(S); draft = freshDraft(); tab = "inbox"; render(); return;
    }
    renderSetup(); return;
  }
  switch (act) {
    case "tab": tab = v; break;
    case "type": case "topic": case "slot": case "caption": draft[act] = v; break;
    case "trend": draft.trendTag = v || null; break;
    case "catch": { const t = S.trends.find(x => x.tag === v); draft.trendTag = v; draft.topic = t.topic; tab = "post"; break; }
    case "publish": publish(); break;
    case "outing": outing(S); save(S); break;
    case "mail": { const m = S.inbox.find(x => x.id === +v); m.open = !m.open; m.read = true; save(S); break; }
    case "sleep": askSleep(); return;
    case "sleep-go": doSleep(); return;
    case "close": closeOverlay(); return;
    case "close-to": closeOverlay(); tab = v; break;
    case "reset-ask":
      overlay(`<h2>Chơi lại từ đầu?</h2><p class="muted">Tài khoản ${esc(S.handle)} và mọi bài đã đăng sẽ mất hẳn.</p>
        <button class="btn pink" data-act="reset-go">Xoá và chơi lại</button><button class="btn alt" data-act="close">Thôi</button>`); return;
    case "reset-go": closeOverlay(); wipe(); S = null; setupDraft = null; tab = "feed"; renderSetup(); return;
    default: return;
  }
  const view = document.getElementById("view"), y = view ? view.scrollTop : 0, sameTab = act !== "tab" && act !== "catch" && act !== "close-to";
  render();
  if (sameTab) document.getElementById("view").scrollTop = y;
});
