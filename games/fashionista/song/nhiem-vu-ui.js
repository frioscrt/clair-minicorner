// Phần nhìn của nhiệm vụ (Đợt 4, phiên 4.1). Lõi tính ở song/nhiem-vu.js; index.html nối hai bên qua api.
//  - Dòng nhắc ở góc trên trái: có việc mới thì "Lina đang nghĩ gì đó…" (chạm để nghe), đang làm thì bước hiện tại + mũi tên.
//  - Cảnh Lina tự nghĩ: mây suy nghĩ pixel ngay trên đầu Lina trong cảnh, từng câu một; rồi tờ giấy việc mới dán lên màn.
//  - Cảnh xong việc: tờ giấy hiện lại, con dấu hồng đóng "xong", túi xu + follower (+ vải) bay ra.
//  - Dấu chỉ đường vẽ thẳng vào cảnh: viên kim cương nhún trên chỗ cần tới, ra khỏi màn thì mũi tên ở mép.
// Không có hộp thoại kiểu menu; mọi icon là pixel (song/icon-nhiem-vu.js), không emoji.
import { drawQIcon, qic, questIcons } from "./icon-nhiem-vu.js";

const CSS = `
.ic.q-star{background-image:var(--i-q-star)}.ic.q-sun{background-image:var(--i-q-sun)}.ic.q-stamp{background-image:var(--i-q-stamp)}
.ic.q-note{background-image:var(--i-q-note)}.ic.q-pin{background-image:var(--i-q-pin)}.ic.q-bag{background-image:var(--i-q-bag)}
.ic.q-fabric{background-image:var(--i-q-fabric)}.ic.q-gift7{background-image:var(--i-q-gift7)}.ic.q-heart{background-image:var(--i-q-heart)}
.ic.q-heartO{background-image:var(--i-q-heartO)}.ic.q-arrowR{background-image:var(--i-q-arrowR)}.ic.q-arrowL{background-image:var(--i-q-arrowL)}.ic.q-gem{background-image:var(--i-q-gem)}
#qline{position:absolute;top:calc(max(12px,env(safe-area-inset-top)) + 58px);left:max(14px,env(safe-area-inset-left));z-index:3;display:flex;align-items:center;gap:8px;
  margin:3px;min-height:0;padding:4px 10px 4px 6px;--f:var(--cream);font:400 20px/1.05 var(--pxf);text-align:left;max-width:min(46vw,380px);justify-content:flex-start}
#qline[hidden]{display:none}
#qline .qi{width:26px;height:26px;flex:none}#qline .qa{width:24px;height:24px;flex:none;margin-left:2px}
#qline small{display:block;font-size:15px;color:var(--ink2)}
#qline.think{--f:#ffe3ec;animation:qbob 1.2s steps(2) infinite}
#qline.think .qi{animation:qwig 1.2s steps(2) infinite}
#qline .qa.go{animation:qnudge .8s steps(2) infinite}
@keyframes qbob{50%{transform:translateY(-2px)}}@keyframes qwig{50%{transform:rotate(-8deg)}}@keyframes qnudge{50%{transform:translateX(3px)}}
@media (max-height:430px){#qline{top:calc(max(8px,env(safe-area-inset-top)) + 50px);font-size:18px}#qline small{font-size:13px}}
#qfx{position:fixed;inset:0;z-index:40;cursor:pointer;background:rgba(60,30,50,.18);-webkit-user-select:none;user-select:none}
#qfx[hidden]{display:none}
#qfx .cloud{position:absolute;width:var(--w);min-height:60px;display:grid;place-items:center;text-align:center;padding:26px 34px 30px;box-sizing:border-box;
  font:400 23px/1.15 var(--pxf);color:var(--ink)}
#qfx .cloud canvas{position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated;z-index:-1}
#qfx .cloud p{margin:0;position:relative}
#qfx .trail{position:absolute;image-rendering:pixelated}
#qfx .tap{position:absolute;left:50%;bottom:max(14px,env(safe-area-inset-bottom));transform:translateX(-50%);font:400 18px var(--pxf);color:#fff6ea;text-shadow:0 2px 0 rgba(60,30,50,.6);animation:qbob 1.2s steps(2) infinite;white-space:nowrap}
.qnote{position:absolute;left:50%;top:50%;width:min(420px,84vw);box-sizing:border-box;padding:22px 22px 16px;background:#fff3d6;color:var(--ink);
  background-image:repeating-linear-gradient(#fff3d6 0 29px,#f2c9cf 29px 31px);background-position:0 54px;
  border:3px solid #a8486e;border-radius:4px;box-shadow:0 5px 0 0 #efd9b8,0 5px 0 3px #a8486e;font:400 21px/1.1 var(--pxf);transform:translate(-50%,-50%) rotate(-1.5deg)}
.qnote.in{animation:qdrop .45s steps(5) both}@keyframes qdrop{from{transform:translate(-50%,-160%) rotate(-6deg)}}
.qnote::before{content:"";position:absolute;left:50%;top:-14px;width:84px;height:22px;transform:translateX(-50%) rotate(2deg);background:rgba(255,179,200,.85);border:2px solid #e0608e}
.qnote .qh{display:flex;align-items:center;gap:8px;font-size:28px;line-height:1;margin:0 0 8px}
.qnote .qh .ic{width:34px;height:34px}.qnote .qk{font-size:16px;color:#a8486e;letter-spacing:1px;display:block}
.qnote ol{list-style:none;margin:0 0 6px;padding:0}.qnote li{display:flex;align-items:center;gap:8px;min-height:31px}
.qnote li i.bx{width:14px;height:14px;flex:none;border:2px solid #a8486e;background:#fff;box-sizing:border-box}
.qnote li.ok{color:#a08890;text-decoration:line-through}.qnote li.ok i.bx{background:#5cc98a}
.qnote li.now{color:#c8507a}
.qnote .qr{display:flex;flex-wrap:wrap;gap:6px 14px;align-items:center;font-size:22px;margin-top:4px}.qnote .qr .ic{width:26px;height:26px;margin-right:4px}
.qnote .stampv{position:absolute;right:-18px;top:-26px;width:96px;height:96px;image-rendering:pixelated;animation:qstamp .5s steps(4) both .25s}
@keyframes qstamp{from{transform:scale(2.4) rotate(-20deg);opacity:0}70%{transform:scale(.9) rotate(4deg);opacity:1}}
.qnote .qbig{display:flex;align-items:center;gap:10px;font-size:24px}.qnote .qbig .ic{width:52px;height:52px}
.qnote .qsay{font-size:19px;color:var(--ink2);margin:6px 0 0}
@media (max-height:430px){.qnote{padding:16px 16px 10px;font-size:19px}.qnote .qh{font-size:24px}.qnote li{min-height:26px}}
`;

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// mây suy nghĩ pixel: hình bầu dục + các bướu, nền kem, viền mận; vẽ ở cỡ nhỏ rồi phóng to (k)
function drawCloud(cv, w, h, k = 3) {
  const W = Math.ceil(w / k), H = Math.ceil(h / k);
  cv.width = W; cv.height = H;
  const g = cv.getContext("2d"), m = new Uint8Array(W * H);
  const blob = (cx, cy, rx, ry) => { for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (((x + 0.5 - cx) / rx) ** 2 + ((y + 0.5 - cy) / ry) ** 2 <= 1) m[y * W + x] = 1; };
  blob(W / 2, H / 2, W / 2 - 2, H / 2 - 4);
  const n = Math.max(3, Math.round(W / 16));
  for (let i = 0; i < n; i++) {   // bướu trên, dưới
    const x = 6 + (i + 0.5) * (W - 12) / n;
    blob(x, 5.5, (W - 12) / n / 1.6, 4.5); blob(x + 3, H - 5.5, (W - 12) / n / 1.7, 4.2);
  }
  blob(5.5, H / 2, 4.5, H / 3); blob(W - 5.5, H / 2, 4.5, H / 3);
  const at = (x, y) => x >= 0 && y >= 0 && x < W && y < H && m[y * W + x];
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    if (at(x, y)) {
      const edge = !at(x - 1, y) || !at(x + 1, y) || !at(x, y - 1) || !at(x, y + 1);
      g.fillStyle = edge ? "#7a4a6a" : !at(x, y + 2) ? "#f1e2d0" : !at(x, y - 2) || !at(x - 2, y) ? "#ffffff" : "#fff8ee";
      g.fillRect(x, y, 1, 1);
    }
  }
}
function drawDot(cv, r) {
  const s = r * 2 + 2; cv.width = cv.height = s; const g = cv.getContext("2d");
  for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) {
    const d = Math.hypot(x + 0.5 - s / 2, y + 0.5 - s / 2);
    if (d <= r + 0.6) { g.fillStyle = d > r - 0.6 ? "#7a4a6a" : "#fff8ee"; g.fillRect(x, y, 1, 1); }
  }
}

export function mountQuestUI(api) {
  const { tr } = api;
  const st = document.createElement("style"); st.textContent = CSS; document.head.append(st);
  questIcons();
  const wrap = document.getElementById("roomWrap");
  const line = document.createElement("button"); line.id = "qline"; line.className = "px"; line.hidden = true;
  wrap.append(line);
  line.addEventListener("click", () => api.onLine());
  const fx = document.createElement("div"); fx.id = "qfx"; fx.hidden = true; document.body.append(fx);
  let busy = null;   // { next: hàm khi chạm }
  fx.addEventListener("click", () => { if (busy && busy.next) busy.next(); });
  addEventListener("keydown", (e) => { if (busy && !fx.hidden && (e.key === "Enter" || e.key === " " || e.key === "Escape")) { e.preventDefault(); busy.next && busy.next(); } });

  // ---------- dòng nhắc ----------
  let lineKey = "";
  function setLine(s) {
    const key = JSON.stringify(s || null); if (key === lineKey) return; lineKey = key;
    if (!s) { line.hidden = true; return; }
    line.hidden = false; line.classList.toggle("think", s.mode === "think");
    const arrow = s.dir === "L" ? qic("arrowL") : s.dir === "R" ? qic("arrowR") : s.dir === "map" ? qic("pin") : s.dir === "here" ? qic("gem") : "";
    line.innerHTML = `<span class="qi">${qic(s.mode === "think" ? "note" : s.icon || "star").replace('class="ic', 'style="width:100%;height:100%" class="ic')}</span>
      <span>${s.small ? `<small>${esc(s.small)}</small>` : ""}${esc(s.text)}</span>${arrow ? `<span class="qa ${s.dir === "L" || s.dir === "R" ? "go" : ""}">${arrow.replace('class="ic', 'style="width:100%;height:100%" class="ic')}</span>` : ""}`;
    line.setAttribute("aria-label", (s.small ? s.small + ": " : "") + s.text);
  }

  // ---------- mây suy nghĩ trên đầu Lina ----------
  function cloudAt(text) {
    const L = api.linaScreen(), vw = innerWidth, vh = innerHeight;
    const w = Math.min(360, vw * 0.46), right = L.x < vw * 0.55;
    const gap = L.hw || 70;   // chừa chỗ cho đầu Lina, mây không đè lên tóc
    const left = Math.max(10, Math.min(vw - w - 10, right ? L.x + gap : L.x - gap - w));
    const el = document.createElement("div"); el.className = "cloud"; el.style.setProperty("--w", w + "px");
    el.innerHTML = `<canvas></canvas><p>${esc(text)}</p>`;
    el.style.left = left + "px"; el.style.visibility = "hidden";
    fx.append(el);
    const h = Math.max(96, el.offsetHeight);
    const top = Math.max(70, Math.min(vh - h - 60, L.top - h + 24));
    el.style.top = top + "px"; el.style.visibility = "";
    drawCloud(el.querySelector("canvas"), w, h);
    // ba chấm nhỏ dẫn từ mây về đầu Lina
    const bx = right ? left + 26 : left + w - 26, by = top + h - 10;
    [[0.25, 7], [0.55, 5], [0.82, 3]].forEach(([f, r]) => {
      const d = document.createElement("canvas"); d.className = "trail"; drawDot(d, r);
      const k = 3, x = bx + (L.x - bx) * f, y = by + (L.top + 8 - by) * f;
      d.style.width = d.style.height = d.width * k + "px"; d.style.left = x - d.width * k / 2 + "px"; d.style.top = y - d.width * k / 2 + "px";
      fx.append(d);
    });
  }
  function open() { fx.hidden = false; fx.innerHTML = ""; api.hold(); }
  function close() { fx.hidden = true; fx.innerHTML = ""; busy = null; api.release(); }
  function tapHint() { const t = document.createElement("div"); t.className = "tap"; t.textContent = tr("qTap"); fx.append(t); }

  // tờ giấy nhiệm vụ: icon + tên + các bước (đánh dấu bước xong) + thưởng
  function noteHTML(c, o = {}) {
    const steps = c.steps.map((s, i) => `<li class="${i < c.at ? "ok" : i === c.at && !o.done ? "now" : ""}"><i class="bx"></i>${esc(s)}</li>`).join("");
    return `<div class="qnote in"><span class="qk">${esc(o.kicker || (c.kind === "daily" ? tr("qDaily") : tr("qMain")))}</span>
      <div class="qh">${qic(c.kind === "daily" ? "sun" : "star")}<span>${esc(c.name)}</span></div>
      <ol>${steps}</ol><div class="qr">${rewardHTML(c.reward)}</div>${o.say ? `<p class="qsay">${esc(o.say)}</p>` : ""}${o.done ? `<canvas class="stampv" width="16" height="16"></canvas>` : ""}</div>`;
  }
  const rewardHTML = (r) => [r.coins ? `<span>${qic("bag")}${r.coins.toLocaleString()}</span>` : "", r.fans ? `<span>${api.fansIcon}+${r.fans.toLocaleString()}</span>` : "",
    ...Object.entries(r.fabric || {}).filter(([, n]) => n).map(([k, n]) => `<span>${qic("fabric")}${esc(api.fabricName(k))} ×${n}</span>`),
    ...Object.entries(r.items || {}).filter(([, n]) => n).map(([k, n]) => api.itemHTML ? api.itemHTML(k, n) : "")].join("");   // L.3: món vào túi đồ

  // Lina tự nghĩ: lines (từng câu) rồi các tờ việc mới (cards); xong thì done()
  function think(lines, cards, done) {
    open(); api.expr("curious");
    let i = 0, j = 0;
    const step = () => {
      fx.innerHTML = "";
      if (i < lines.length) { cloudAt(lines[i++]); tapHint(); api.sfx("page"); if (i === lines.length) api.expr("happy"); return; }
      if (j < cards.length) { fx.insertAdjacentHTML("beforeend", noteHTML(cards[j++], { kicker: tr("qNew") })); tapHint(); api.sfx("notify"); return; }
      close(); done && done();
    };
    busy = { next: step }; step();
  }
  // xong việc: tờ giấy có con dấu + thưởng; say = câu Lina nói
  function finish(card, done) {
    open(); api.expr("excited");
    fx.insertAdjacentHTML("beforeend", noteHTML({ ...card, at: card.steps.length }, { done: true, say: card.say, kicker: tr("qDoneT") }));
    const sv = fx.querySelector(".stampv"); if (sv) drawQIcon(sv.getContext("2d"), "stamp");
    tapHint(); api.sfx("win");
    busy = { next: () => { close(); done && done(); } };
  }
  // quà lớn / quà bù: tờ giấy chỉ có icon to + thưởng
  function gift(title, icon, reward, lines, done) {
    const show = () => {
      open(); api.expr("excited");
      fx.insertAdjacentHTML("beforeend", `<div class="qnote in"><div class="qbig">${qic(icon)}<span>${esc(title)}</span></div><div class="qr">${rewardHTML(reward)}</div></div>`);
      tapHint(); api.sfx("sparkle");
      busy = { next: () => { close(); done && done(); } };
    };
    if (lines && lines.length) think(lines, [], show); else show();
  }

  // ---------- dấu chỉ đường vẽ vào cảnh ----------
  // aim: { sx (x trên canvas cảnh), y (đỉnh chỗ cần tới) }; ra ngoài màn thì mũi tên ở mép
  function marks(g, aim, now, RW) {
    if (!aim) return;
    const bob = Math.round(Math.sin(now / 180) * 2.5);
    if (aim.sx < 10) { drawQIcon(g, "arrowL", 4 + (Math.floor(now / 300) % 2 ? 0 : -2), 92); return; }
    if (aim.sx > RW - 10) { drawQIcon(g, "arrowR", RW - 20 + (Math.floor(now / 300) % 2 ? 0 : 2), 92); return; }
    g.fillStyle = "rgba(90,40,70,.22)"; g.fillRect(Math.round(aim.sx) - 4, aim.y + 18, 8, 2);   // bóng nhỏ dưới viên kim cương
    drawQIcon(g, "gem", Math.round(aim.sx - 8), aim.y + bob);
  }

  return { setLine, think, finish, gift, marks, busy: () => !!busy };
}

// ---------- app Nhiệm vụ trong điện thoại ----------
// d = { main: card | null, daily: [card], streak: { cells, n, all }, offer: bool }; card = { name, kind, steps, at, reward, done }
export function questAppView(d, tr, fabricName, itemHTML = () => "") {
  const card = (c) => `<div class="qcard ${c.done ? "done" : ""}"><div class="qct">${qic(c.kind === "daily" ? "sun" : "star")}<b>${esc(c.name)}</b>${c.done ? qic("stamp") : ""}</div>
    <ol>${c.steps.map((s, i) => `<li class="${i < c.at || c.done ? "ok" : i === c.at ? "now" : ""}">${esc(s)}</li>`).join("")}</ol>
    ${c.hours ? `<p class="qhrs${c.late ? " late" : ""}">${esc(c.hours)}</p>` : ""}
    <div class="qcr">${c.reward.coins ? `<span>${qic("bag")}${c.reward.coins}</span>` : ""}${c.reward.fans ? `<span><i class="ic ic-fans"></i>+${c.reward.fans}</span>` : ""}${Object.entries(c.reward.fabric || {}).map(([k, n]) => `<span>${qic("fabric")}${esc(fabricName(k))} ×${n}</span>`).join("")}${Object.entries(c.reward.items || {}).map(([k, n]) => itemHTML(k, n)).join("")}</div></div>`;
  const offer = d.offer ? `<button class="btn qoffer" data-act="qthink">${qic("note")} ${esc(tr("qTapThink"))}</button>` : "";
  const main = d.main ? `<div class="qsec">${esc(tr("qMain"))}</div>${card(d.main)}` : "";
  const daily = d.daily.length ? `<div class="qsec">${esc(tr("qDaily"))}</div>${d.daily.map(card).join("")}${d.dailyMore ? `<p class="muted qmore">${esc(d.dailyMore)}</p>` : ""}` : "";   // 12/12: việc chưa tới lượt
  const streak = d.streak.show ? `<div class="qsec">${esc(tr("qStreakT"))}</div><div class="qstreak">${Array.from({ length: d.streak.all }, (_, i) => qic(i < d.streak.cells ? "heart" : "heartO")).join("")}${qic("gift7")}</div><p class="muted">${esc(tr("qStreakP"))}</p>` : "";
  const fav = d.favor ? `<div class="qsec">${qic("heart")} ${esc(d.favor)}</div>` : "";   // 5.4: lời nhờ mua giùm đang mở
  // 09/12: giữa hai chapter (chapter mới chờ tới sáng mai, hoặc còn thiếu follower): nói rõ thay vì để trống
  const next = !main && d.next ? `<div class="qcard qnext"><div class="qct">${qic("star")}<b>${esc(d.next.name)}</b></div><p class="muted">${esc(d.next.text)}</p></div>` : "";
  const none = !offer && !main && !next && !daily && !fav ? `<div class="hint c">${esc(tr("qNone"))}</div>` : "";
  const save = d.save ? `<div class="qsec">${qic("bag")} ${esc(d.save)}</div>` : "";   // L.4: để dành mua nhà (Chapter 2)
  return `<div class="ppad qapp">${offer}${main}${next}${fav}${save}${daily}${none}${streak}</div>`;
}
