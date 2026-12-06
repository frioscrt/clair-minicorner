// Livestream: màn phát trực tiếp với chat chạy, quà, và 3 tình huống người chơi chọn cách đáp.
// Không đụng vào ván: chạy xong gọi onEnd({ mul, rep, hot, mood, gift, peak, log }) để ui.js tính điểm và lưu.
import { LIVE, FANS, ANTIS } from "./noi-dung.js";
import { pick, randInt } from "./rand.js";
import { sfx } from "./sound.js";

const TICK = 850, GAP = 3; // mỗi nhịp chat; số nhịp giữa hai tình huống

// h = { screen, S, choice, preview, rnd, esc, svg, ICONS, rava, art, ava, paint, fmt, colorOf }
export function runLive(h, onEnd) {
  const { S, rnd, esc, fmt } = h;
  const events = [];
  const pool = LIVE.events.slice();
  while (events.length < 3 && pool.length) events.push(pool.splice(Math.floor(rnd() * pool.length), 1)[0]);
  const fill = t => t.replace("{fan}", pick(rnd, FANS)).replace("{anti}", pick(rnd, ANTIS)).replace("{ask}", LIVE.ask[h.choice.topic]);
  const texts = events.map(e => fill(e.text));
  const res = { mul: 1, rep: 0, hot: 0, mood: 0, gift: 1, peak: 0, log: [] };
  const full = Math.max(8, Math.round(h.preview.reach * 0.3)); // người xem cùng lúc khi đông nhất
  let viewers = Math.max(1, Math.round(full * 0.08)), tick = 0, next = GAP, idx = 0, pending = false, done = false, toast = null;
  const chat = [];

  const root = document.createElement("div");
  root.className = "live";
  h.screen.appendChild(root);
  const W = h.screen.clientWidth, H = h.screen.clientHeight;
  root.innerHTML = `${h.art(h.choice.topic, S.nextId, W, H, "live-bg")}
    <div class="live-ava">${h.ava(S.look, 64)}</div>
    <div class="live-top">${h.rava(16, "me")}<span class="who">${esc(S.handle)}</span><span class="live-tag">LIVE</span>
      <span class="live-eye">${h.svg(h.ICONS.eye)}<b class="num" id="lv-n"></b></span>
      <button class="live-x" data-l="end" aria-label="${LIVE.end}">${h.svg(h.ICONS.close)}</button></div>
    <div class="live-low"><div class="live-chat" id="lv-chat" aria-live="polite"></div><div id="lv-card"></div></div>`;
  h.paint(root);
  const $n = root.querySelector("#lv-n"), $chat = root.querySelector("#lv-chat"), $card = root.querySelector("#lv-card");

  const say = (who, text, cls = "") => { chat.push({ who, text, cls }); if (chat.length > 6) chat.shift(); drawChat(); };
  function drawChat() {
    $chat.innerHTML = (toast ? `<div class="live-toast ${toast.ok ? "ok" : "bad"}">${esc(toast.t)}</div>` : "") +
      chat.map(c => `<div class="lc ${c.cls}"><span class="lw" style="color:${h.colorOf(c.who)}">${esc(c.who)}</span> ${esc(c.text)}</div>`).join("");
  }
  const drawN = () => { $n.textContent = fmt(viewers); res.peak = Math.max(res.peak, viewers); };

  function showEvent() {
    pending = true;
    sfx("msg");
    const e = events[idx];
    $card.innerHTML = `<div class="live-card"><div class="lq">${esc(texts[idx])}</div>
      <div class="opts">${e.choices.map((c, i) => `<button class="opt" data-l="pick" data-v="${i}">${esc(c.label)}${c.risk ? `<small>Ăn nói ${S.skills.talk}</small>` : ""}</button>`).join("")}</div></div>`;
  }

  function pickChoice(i) {
    const c = events[idx].choices[i];
    const ok = !c.risk || rnd() < 0.35 + S.skills.talk * 0.06;
    const o = ok ? c.good : c.bad;
    res.mul *= o.mul || 1; res.rep += o.rep || 0; res.hot += o.hot || 0; res.mood += o.mood || 0; res.gift *= o.gift || 1;
    res.log.push({ id: events[idx].id, choice: i, ok });
    if (c.risk) toast = { ok, t: ok ? LIVE.ok : LIVE.fail };
    sfx(c.risk && !ok ? "bad" : "good");
    $card.innerHTML = "";
    say(pick(rnd, FANS), o.say);
    pending = false; idx++; next = tick + GAP;
  }

  function step() {
    if (done) return;
    tick++;
    const want = full * Math.min(1, 0.25 + tick * 0.07) * Math.min(1.3, res.mul);
    viewers = Math.max(1, Math.round(viewers + (want - viewers) * 0.4 + randInt(rnd, -2, 3)));
    drawN();
    if (toast && tick >= next) toast = null;
    const r = rnd();
    if (r < 0.2) say(pick(rnd, FANS), LIVE.joinLine, "join");
    else if (r < 0.38) { const g = pick(rnd, LIVE.gifts.slice(0, viewers > 200 ? 4 : 3)); sfx("coin"); say(pick(rnd, FANS), LIVE.giftLine.replace("{n}", randInt(rnd, 1, 5)).replace("{gift}", g.name), "gift"); }
    else say(pick(rnd, FANS), pick(rnd, LIVE.chatter));
    if (!pending && idx < events.length && tick >= next) showEvent();
    if (!pending && idx >= events.length && tick >= next) finish();
  }

  function finish() {
    if (done) return;
    done = true; clearInterval(timer);
    for (let k = idx; k < events.length; k++) res.mul *= 0.9; // kết thúc sớm
    root.remove();
    onEnd(res);
  }

  root.addEventListener("click", e => {
    const b = e.target.closest("[data-l]");
    if (!b) return;
    if (b.dataset.l !== "pick") sfx(b.dataset.l === "end-go" ? "back" : "tap");
    if (b.dataset.l === "pick" && pending) pickChoice(+b.dataset.v);
    if (b.dataset.l === "end") {
      if (idx >= events.length) { finish(); return; }
      $card.innerHTML = `<div class="live-card"><div class="lq">${LIVE.leaveAsk}</div>
        <button class="btn pink" data-l="end-go">${LIVE.end}</button><button class="btn alt" data-l="end-no">Live tiếp</button></div>`;
      pending = true;
    }
    if (b.dataset.l === "end-go") finish();
    if (b.dataset.l === "end-no") { pending = false; $card.innerHTML = ""; if (idx < events.length && tick >= next) showEvent(); }
  });

  say(S.handle, LIVE.start, "sys");
  drawN();
  const timer = setInterval(step, TICK);
  return { stop: finish };
}
