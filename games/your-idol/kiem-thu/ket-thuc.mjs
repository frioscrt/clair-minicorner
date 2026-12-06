// Kiểm luật kết thúc mùa (Phiên 5): node kiem-thu/ket-thuc.mjs. Dòng nào FAIL là luật hỏng.
import { cpSync, mkdirSync, writeFileSync, rmSync } from "fs";
const SRC = new URL("../js", import.meta.url).pathname, DST = (await import("os")).tmpdir() + "/your-idol-sim";
rmSync(DST, { recursive: true, force: true }); mkdirSync(DST, { recursive: true });
cpSync(SRC, DST + "/js", { recursive: true }); writeFileSync(DST + "/package.json", '{"type":"module"}');
globalThis.localStorage = { d: {}, getItem(k) { return this.d[k] ?? null; }, setItem(k, v) { this.d[k] = v; }, removeItem(k) { delete this.d[k]; } };
const st = await import(DST + "/js/state.js"), E = await import(DST + "/js/events.js"), SE = await import(DST + "/js/season.js");
const { seeded } = await import(DST + "/js/rand.js");
const rnd = seeded(3);
const ok = (c, msg) => console.log((c ? "OK  " : "FAIL") + " " + msg);
// 1. tâm trạng chạm đáy → tin kt-met → nghỉ hẳn → kết thúc chill
let s = st.newGame({ name: "A", handle: "a", niche: "food", look: "a" }, rnd);
s.mood = 3; s.energy = 0; st.sleep(s, rnd);
let m = E.pendingEvents(s).find(m => m.ev === "kt-met"); ok(!!m, "có tin kt-met khi tâm trạng thấp (mood " + s.mood + ")");
if (m) { E.answerEvent(s, m, 0, rnd); ok(s.ended?.id === "chill", "chọn nghỉ hẳn → chill"); }
// 2. uy tín 0 → tẩy chay
s = st.newGame({ name: "B", handle: "b", niche: "food", look: "a" }, rnd); s.rep = 0; st.sleep(s, rnd); ok(s.ended?.id === "taychay", "uy tín 0 → tẩy chay");
SE.keepPlaying(s); ok(s.rep === 15 && s.ended.seen, "chơi tiếp sau tẩy chay: uy tín 15");
// 3. hết ngày 60
s = st.newGame({ name: "C", handle: "c", niche: "food", look: "a" }, rnd); s.day = 60; s.followers = 1200000; s.rep = 80; st.sleep(s, rnd);
ok(s.ended?.id === "quocdan" && s.over, "ngày 60, 1.2M, uy tín 80 → quốc dân");
SE.keepPlaying(s); for (let i = 0; i < 3; i++) st.sleep(s, rnd); ok(s.ended.seen && s.endings.length === 1, "chơi tiếp không ra kết thúc lần nữa");
s = st.newGame({ name: "D", handle: "d", niche: "food", look: "a" }, rnd); s.day = 60; s.followers = 300000; s.rep = 20; st.sleep(s, rnd); ok(s.ended?.id === "drama", "300K uy tín 20 → drama");
s = st.newGame({ name: "E", handle: "e", niche: "food", look: "a" }, rnd); s.day = 60; s.followers = 300000; s.rep = 70; s.money = 1.2e9; s.brand = { alive: true, q: "good" }; st.sleep(s, rnd); ok(s.ended?.id === "bachu", "có tiệm + 1,2 tỷ → bà chủ");
s = st.newGame({ name: "F", handle: "f", niche: "food", look: "a" }, rnd); s.day = 60; s.followers = 30000; st.sleep(s, rnd); ok(s.ended?.id === "danglen", "30K → đang lên");
// ca cố ý sai: ngày 59 không ra kết thúc
s = st.newGame({ name: "G", handle: "g", niche: "food", look: "a" }, rnd); s.day = 59; s.followers = 2e6; st.sleep(s, rnd); ok(!s.ended, "ngày 59 chưa ra kết thúc");
// 4. tuần bình chọn đang chạy thì chờ
s = st.newGame({ name: "H", handle: "h", niche: "food", look: "a" }, rnd); s.day = 60; s.followers = 2e6; s.vote = { start: 58, f0: 2e6, rep0: 80, pts: 0 }; st.sleep(s, rnd); ok(!s.ended, "đang bình chọn ở ngày 60 → chờ đêm trao giải");
// 5. thưởng chơi lại
ok(JSON.stringify(SE.bonusSkills({ skills: { photo: 7, video: 10, talk: 1, caption: 2 } })) === JSON.stringify({ photo: 4, video: 5, talk: 1, caption: 1 }), "thưởng: 7→4, 10→5, 1→1, 2→1");
const album = SE.loadAlbum(); ok(Object.keys(album).length === 6, "bộ sưu tập có 6 kết thúc khác nhau: " + Object.keys(album).join(","));
