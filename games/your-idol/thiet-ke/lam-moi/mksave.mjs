import { cpSync, mkdirSync, writeFileSync, rmSync } from "fs";
const SRC = "/home/claude/clair-minicorner/games/your-idol/js", DST = "/tmp/yi/sim";
rmSync(DST, { recursive: true, force: true }); mkdirSync(DST, { recursive: true });
cpSync(SRC, DST + "/js", { recursive: true }); writeFileSync(DST + "/package.json", '{"type":"module"}');
const st = await import(DST + "/js/state.js"), P = await import(DST + "/js/posts.js");
const { seeded } = await import(DST + "/js/rand.js");
const rnd = seeded(7);
const s = st.newGame({ name: "Cle", handle: "cle", niche: "food", look: "a" }, rnd);
const types=["photo","text","photo","video"];
for (let d = 1; d < 14; d++) {
  let i=0; while (s.energy > 0 && i<3) { const type = d>4 && i==0 ? "video":types[i%3]; const ch = { type, topic: s.niche, trendTag: s.trends[0]?.tag||null, slot: "toi", caption: "honest" };
    if (P.canPost(s,type)) { i++; continue; } const r = P.scorePost(s, ch, rnd); P.applyPost(s, ch, r); i++; }
  if (d<13) st.sleep(s, rnd);
}
writeFileSync("/tmp/yi/save.json", JSON.stringify(s)); console.log(s.followers, s.day, s.posts.length);
