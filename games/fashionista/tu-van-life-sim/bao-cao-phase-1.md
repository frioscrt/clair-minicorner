# Fashionista: Life-sim design review (Phase 1, read-only)

Audit of `frioscrt/clair-minicorner` `main` at commit `8b42e41` (07/12/2026). No repo file was changed. Paths are relative to `games/fashionista/`.

---

## Tóm tắt nhanh (VI)

- **Phát hiện lớn nhất:** ý A, B và một nửa C **đã có trong game** từ 05–06/12. Maple House (mua 1.500 xu ở Maple Lane, không khoá theo chapter), phòng may (vải, bản vẽ, may đồ), phòng trưng bày ảnh, 3 ma-nơ-canh, vườn trang trí (hoa theo mùa, chỉ để ngắm). Mua nhà là mở luôn phòng may + trưng bày, đúng luật Cle muốn.
- Nên **không làm lại** mà **nối thêm**: một câu truyện gợi ý mua nhà, vườn trồng hoa nhỏ theo ngày trong game, kệ cúp/kỷ niệm trong phòng trưng bày.
- NPC "sống" và drama: làm bản nhẹ, chạy bằng dữ liệu (cờ nhớ chuyện, câu thoại theo điều kiện, "sự kiện đời thường" có 2–3 lựa chọn), dựng trên khung nhiệm vụ đã có. Không mô phỏng thị trấn.
- Thiếu một thứ nền mà nhiều ý cần: **túi đồ dùng được** (hoa, món cà phê, quà tặng). Đợt 5 đã định có túi; nên làm túi chung một lần.
- Tớ nghiêng về **Phương án B (Cân bằng)**. 7 câu cần Cle chốt ở Phần 6.

---

## Part 1. Current game status

### Architecture and constraints (verified)

- Static site, vanilla JS ES modules, canvas pixel art drawn in code, no build step, no server. One game page `index.html` (3,788 lines: UI + wiring) plus logic/art modules in `song/` (≈80 files) and the 514-item wardrobe in `do/`.
- **Save:** one `localStorage` key `fashionista`, format `V = 12` (`song/luu.js`). New systems add an optional field through a `withX()` helper and a `cleanX()` function, so adding fields does not need a version bump and old saves keep working. Backup to file exists. Not yet tested on Clair's real devices (open item in LO-TRINH Part 2).
- **Time:** in-game clock, 1 real minute = 1 game hour, runs only while playing and pauses in menus (`song/dong-ho.js`). 7-day seasons, 28-day year (`song/lich.js`). Sleep = next morning. Anything time-based (gardens) must use **game days**, not real time.
- Logic modules are pure data + functions and can be tested in Node (`song/kiem-gio.mjs`). The main cost of each new system is UI and art in `index.html`, plus a ChatGPT reference sheet before any new scene.
- Rules in force: no energy bar, no system emoji in game, new art = ChatGPT ref then redraw in code, "no penalty" is no longer a hard rule (Clair 07/12).

### System status

| System | Status | Evidence |
|---|---|---|
| Wardrobe, fitting room, color, saved looks | Fully implemented | `do/*.js` (514 items), `kho.js`, `lina-hd.js` |
| Coins economy | Fully implemented | shop prices 40/120/360 (`song/cua-hang.js`), morning gifts 30–60, shift wages 60–180 (`song/lam-them.js` JOBS), duels 80–160 |
| Shops (8 clothing/shoe shops + salon, daily shelves, digging) | Fully implemented | `song/tiem*.js`, save `shops` |
| Apartment decor (10 fixed slots, 4 sets) + Lumi Home shop | Fully implemented | `song/noi-that.js`, `song/noi-that-moi.js` |
| **Maple House purchase** (1,500 coins, Maple Lane, any time) | Fully implemented | `song/nha.js` `HOUSE_PRICE`, `buyHouse()`; save `house.bought` |
| House: dressing room + 3 mannequins (show first 3 saved looks) | Fully implemented | `HOUSE_SPOTS`, `MANNEQUINS`, `index.html` `mannequinSprite` |
| **Sewing room** (6 fabrics, fabric rack 20 coins, blueprints for very-rare, auto recipes, sewing takes game hours) | Fully implemented | `song/may.js`, PR #57 |
| **Photo gallery** (10 frames, best photo per Kai shoot, re-wear look) | Fully implemented (photos only) | `song/trung-bay.js`, PR #52 |
| Garden in Maple House | Decorative only: seasonal flower bed, birdbath, swing; tapping shows a toast | `song/nha.js` lines 33–35, `index.html` ~1852 |
| Awards / trophies at home | Not present (trophy case exists in Runway lobby, `song/sanh.js`) | |
| Consumable item bag (food, flowers, gifts) | Not present. Only `sew.fabric` and `sew.plans` exist | `song/luu.js` |
| NPCs: 7 street NPCs + shop owners | Implemented: data-driven schedules (days/from/to/place), 4 seasonal looks, taste comments | `song/npc.js` |
| Friendship | Implemented (hearts 0–10, +1 talk/day, +1 outfit taste, milestones 5/10). Roadmap 5.3 plans to replace it | `song/npc.js` `talk()` |
| NPC-to-NPC relationships, NPC reactions to Lina's actions | Not present | |
| Quest framework | Implemented, **linear only**: one main quest at a time, steps advance on reported events (talk, go, dig, shoot, post, duel, buy, sew…). Daily list is empty | `song/nhiem-vu.js` (PR #142/143) |
| Choices / branching | Not present in quests. Phone messages have canned reply buttons (used for shifts, brand requests) | `song/dien-thoai-ui.js` ~144 |
| Calendar events | Partial: 4 holidays show a greeting only | `song/lich.js` EVENTS |
| Recurring events | Implemented: Fashion Week every Sunday, Neon night shows Wed/Fri/Sat, brand post requests, daily beach chest, auction | `song/tuan-le.js`, `dem-dien.js`, `nhan-hang.js`, `ruong.js`, `dau-gia.js` |
| Weather | Not present (season visuals only) | |
| Innex social | Implemented: posting, trends, followers, NPC posts by day with captions, random comments, inbox | `song/mang.js`, `song/dien-thoai.js` |
| Levels and zones | Implemented by followers only (`levelOf` in `song/mang.js`) | |
| Chapter gating (level needs chapter done + followers) | **Decided, not coded** (LO-TRINH Part 3, to do in C1.3) | |
| Chapter 1 | Story final (project files `chapter-1/nhap-chapter-1.md`), opening cutscene done (PR #148), quest chain not yet rewritten (C1.3) | |
| Chapters 2–6 | Planned (one paragraph each in LO-TRINH) | |
| Post-Chapter-6 play | Planned (LO-TRINH Part 5 "Đợt 9", Part 6 updates = Chapter 7+) | |

### Reusable pieces for the new ideas

- `song/nha.js` garden area (x 832–1100) already drawn and has tap spots.
- `song/may.js` recipe/fabric/blueprint logic, `SEW_LIMITED` hook for sewing-only limited sets.
- `song/nhiem-vu.js` `report(ev)` event pipe: any new activity (plant, harvest, gift) just reports an event and quests can count it.
- `song/npc.js` schedule rows: scripted NPC days can be added as extra rows with a `when` condition.
- Phone reply buttons (`dien-thoai-ui.js`) and Innex feed (`dien-thoai.js` `feedAt`) for drama delivery.
- `games/chung/goc-tiem.js` is the coin-sink decor corner of the job mini-games; not needed for the house (Lumi Home already covers house decor).
- **Sunny Farm** (`games/sunny-farm/index.html`): growth uses real timestamps (grows while closed), emoji UI, all inside one HTML file. Reuse the **ideas** (water, thirsty, harvest) only, not the code: it conflicts with Fashionista's game-day clock and no-emoji rule.

---

## Part 2. Feature evaluation

### 1. Home ownership — KEEP BUT SIMPLIFY (mostly already built)

- **What exists:** buy Maple House for 1,500 coins any time, no chapter lock, moves in immediately; old apartment kept.
- **What is missing:** the narrative hook and a sense of a long-term goal. With wages 60–180 per shift plus gifts, 1,500 coins is about 6–8 game days, so it is reached around level 2: it does not feel like a big life goal.
- **Proposal:** (a) one story beat where someone mentions buying a house, and Lina turns it into her own thought (fits the rule "Lina gives herself quests"); (b) an optional goal line in the Quest app "Save for a house: 420 / 1,500" that disappears once bought; (c) Clair decides whether to raise the price (see Q2).
- Complexity: **Low**. Dependencies: quest app UI (exists). Next roadmap revision: **yes**.

### 2. Personal Gallery — KEEP BUT SIMPLIFY (partially built)

- **Exists:** photo hallway with 10 Kai-shoot frames; 3 mannequins in the dressing room show the first 3 saved looks.
- **Missing:** awards, Fashion Week titles, magazine covers, achievement items.
- **Proposal:** add one "memory shelf" section at the end of the gallery: trophies per rival beaten, FW title cups, the LUMI cover when Lina won, achievement plaques (after Đợt 6). Let each mannequin pick any saved look instead of "first 3". No free placement (Clair rejected drag-and-drop decor on 06/12).
- Complexity: **Low–Medium** (one art sheet). Dependency: achievements (Đợt 6) for the plaques; trophies can go first. Roadmap: **yes, as a small item after Đợt 6**.

### 3. Sewing Studio — KEEP (already built, do not rebuild)

- **Exists fully:** fabrics, recipes, blueprints for very-rare items, sewing time, reward fabric from shoots and duels.
- **Honest issue:** sewing only makes catalog items Lina does not own, the same items shops sell. "Exclusive outfits" do not exist yet. The hook for them is already there: `SEW_LIMITED` (limited sets Clair allows to be sewn), still empty.
- **Proposal:** no new crafting system. Give sewing its own identity cheaply: (a) mark 1–2 of the 8 planned limited sets (Đợt 7) as **sew-only**, needing blueprints from events/achievements; (b) optional later: sewn items get one extra color slot or a "handmade" tag that a few NPC requests ask for.
- Reject: original clothing designer (new shapes from parts). Every item is hand-drawn code; a free-form designer is a different, very large game.
- Complexity: **Low**. Dependencies: Đợt 7 sets. Roadmap: **yes, as a note on Đợt 7**.

### 4. Materials Shop — OPTIONAL / POSTPONE

- **Exists in practice:** the fabric rack (20 coins, 6/day) and blueprint board (1 per day, 1,000 coins) inside the sewing room already act as the shop.
- A separate building needs a new scene sheet, an owner NPC and shop UI, and mostly duplicates the rack.
- **If Clair wants it:** a small fabric stall in Vintage Market (fits the style), selling rare fabric colors and 1 blueprint, reusing a shop room drawer. "Patterns" as a separate item: **reject**, recipes are auto-computed, a pattern would duplicate blueprints.
- Complexity: **Medium** (art). Roadmap: **future possibilities list only**.

### 5. Gardening — KEEP BUT SIMPLIFY

- **Exists:** a drawn garden with seasonal flowers, decoration only.
- **Proposal (small daily activity):** 4–6 flower beds in the existing garden. Seeds from Lumi Home or a stall. Plant → water once per game day → blooms after 2–3 game days → harvest into the bag. About 6 flowers, some seasonal. Uses: gift to NPCs (each NPC likes certain flowers), NPC requests, sell for small coins, 1–2 fabric dye recipes optional. A missed watering day just pauses growth (no wilting) unless Clair wants a penalty.
- Not recommended: fertilizer, bugs, plot levels, real-time growth (Sunny Farm style). Those exist in Sunny Farm already; Fashionista's garden should stay a 1-minute morning routine.
- **Overlap to resolve:** LO-TRINH Part 6 already lists "Farm (from Sunny Farm)" as a later update. A flower garden plus a farm is two crop systems. See Q4.
- Complexity: **Medium**. Dependencies: item bag, new friendship model (5.3) to make gifting matter. Roadmap: **yes**, after the bag exists.

### 6. NPC life simulation — KEEP BUT SIMPLIFY (lightweight only)

- **Exists:** schedules as data, seasonal outfits, taste comments, hearts, NPC Innex posts, inbox.
- **Do not build:** autonomous NPC needs/AI, simulated NPC-to-NPC relationship values. High cost, hard to test, players rarely see it.
- **Build instead (all data-driven):**
  1. **Story flags** per NPC and global (`flags` field in save): "helped Hazel", "sided with Mira".
  2. **Conditional dialogue:** lines with `when` (level, chapter, flag, friendship tier, weekday, season).
  3. **Scripted schedule overrides:** extra schedule rows with a condition, e.g. "Saturdays after Chapter 3, Mira and Willow at the juice stand". Makes NPCs look like they have lives for almost no code.
  4. **NPC-to-NPC relations as static data** (friends/rivals list) used only to pick dialogue and events.
  5. **Reactions:** NPCs comment on Lina's recent wins, posts, house purchase (read existing save fields).
- Complexity: **Medium**. Dependencies: 5.3 friendship rework (do them together). Roadmap: **yes**.

### 7. Dynamic events and drama — KEEP BUT SIMPLIFY (one reusable framework)

- **Exists:** linear quests, canned phone replies, random Innex comments, recurring events. **No choices with consequences anywhere yet.** Chapter 1 itself already needs "Lina replies" and a win/lose branch, so a small choice mechanism is needed anyway.
- **Proposal: "life events" = data cards**, one engine, many cards:
  - `when`: day range, weekday, level/chapter, place, flag, friendship, coins, random chance.
  - `show` via an existing surface: phone message, Innex comment/post, NPC talk, street moment.
  - `choices`: 2–3, each with small outcomes: coins ±, followers ±, friendship ±, set flag, start a short quest. No "always correct" option (e.g. defend a friend publicly = followers −, friendship +).
  - **Branching rule:** outcomes only change numbers and flags; flags are used by at most 1–2 later lines or events. The main story never forks. This keeps writing manageable.
  - Pace: at most one event every 2–3 game days, never during shifts or duels.
- Start with ~15–20 cards across the 5 categories (relationships, money, career, town, Innex). Weather: **postpone**. Temporary shop closures: fine as a card that sets a one-day closed flag.
- Merge with roadmap 7.1 (calendar event framework): same condition engine, so do not build two.
- Complexity: **Medium–High** for the engine (once), Low per card after. Dependencies: flags (item 6), quest framework (exists), Chapter 1 branch needs. Roadmap: **yes**.

### 8. Open-world chapter structure — KEEP (structure mostly right, needs a clear unlock table)

- **Current:** level = chapter; level up needs followers + chapter done (decided, not coded); zones, jobs, rivals, gacha, FW unlock by level. House has no gate. Everyday activities are never locked by quest progress. This already matches the open-world direction.
- **Risks:** (a) the double gate could make a player who ignores story stuck at a level: fine by design, but the UI must say "finish Chapter N to level up" (already noted for C1.3). (b) Chapter 6 = FW = level 6 is the top level: post-game needs Part 5 systems ready, otherwise the game feels finished.
- **Proposal:** add an explicit unlock table to LO-TRINH (Part 4 below): story *introduces*, action or level *unlocks*, nothing is taken away. Chapter 6 ends with a hook (an invitation from outside Port Lumi / a new district) that Chapter 7 can pick up. LEVELS and ZONES tables already extend by adding rows.
- Complexity: **Low** (docs). Roadmap: **yes**.

---

## Part 3. System dependencies

| Feature | Needs (exists ✓ / missing ✗) |
|---|---|
| House goal hook | Maple House ✓, quest app ✓, Chapter 1/2 text (C1/C2 draft) |
| Gallery memory shelf | Gallery ✓, duel/FW records ✓, achievements ✗ (Đợt 6) for plaques |
| Sew-only sets | Sewing ✓, `SEW_LIMITED` ✓, limited sets ✗ (Đợt 7) |
| Gardening | Garden area ✓, game-day clock ✓, **item bag ✗**, seed shop ✗, friendship rework ✗ (5.3) for gifting value |
| NPC gifts / requests (5.4) | **item bag ✗**, quests ✓, friendship rework ✗ |
| Café items + buffs (Đợt 5) | **item bag ✗** |
| NPC flags + conditional dialogue | save field ✗ (easy), NPC dialogue ✓ |
| Life events | flags ✗, choice UI ✗ (phone reply ✓ can be reused), quests ✓, Innex ✓ |
| Calendar events (7.1) | same condition engine as life events |
| Level gate by chapter | `levelOf` change ✗ (C1.3) |

```
item bag ──┬── café items/buffs (Đợt 5)
           ├── gardening ──┐
           └── NPC gifts ──┼── friendship rework (5.3) ── NPC requests (5.4)
                           │
flags + conditional lines ─┴── life events engine ── calendar events (7.1) ── limited sets (7.3) ── sew-only sets
                                                                         └── achievements (Đợt 6) ── gallery memory shelf
```

Key finding: the **item bag** and the **flags/condition engine** are the two missing foundations. Each should be built once and shared.

---

## Part 4. Chapter integration proposal (not applied)

| Chapter | Narrative introduction | Mechanical unlock |
|---|---|---|
| 1 Hello, Port Lumi | Lina's first night: a line about the tiny apartment ("one day, a place of my own"). Keep the chapter as approved; only one line, if Clair wants | Nothing new |
| 2 Vintage Market | Madame Rose or Hazel mentions the Maple Lane house for sale; Lina thinks "save for it". Quest app shows the savings goal. Mira's café menu (already planned) introduces the item bag | House stays buyable any time (as now). Bag opens with café menu |
| 3 Boho Beach | Willow gives Lina seeds (beach flowers) and teaches gifting; new friendship model starts here (already planned 5.3/5.4) | Garden activity unlocks **when Lina owns the house** and has seeds; buying the house earlier just means the beds wait for seeds, or seeds sold at Lumi Home from purchase (Q3) |
| 4 Glass Office | First workplace drama life events (brand criticism, customer complaint at a shift) | Life events engine already running from after Chapter 1, career cards gated here |
| 5 Neon Y2K | Innex rumor arc (Nova / Roxy), first big "take a side" choice | — |
| 6 Fashion Week | Story arc ends: Lina's name known in Port Lumi. Gallery memory shelf shows her journey. Ending hook: an invitation from outside / new district teaser | Post-game systems (Part 5 of LO-TRINH) |
| 7+ | New zone = new level + chapter (already the plan) | Add rows to LEVELS/ZONES |

Principles: story introduces, ownership/level unlocks, nothing re-locks, no life-sim activity is required to finish a chapter (main quests may *suggest* but must never require buying the house or gardening).

---

## Part 5. Recommended scope

### Option A — Minimal
- Include: house goal hook + savings line; gallery memory shelf (trophies, FW cups, cover); NPC flags + conditional lines; mannequins pick any look.
- Exclude: gardening, life events engine, materials shop.
- Pros: 2–3 sessions, low risk, uses only what exists. Cons: no real drama or choices; garden stays decorative.
- Complexity: Low. Order: flags → house hook (with Chapter 2) → gallery shelf.

### Option B — Balanced (recommended)
- Include everything in A, plus: shared item bag (built with Đợt 5 café), small flower garden, life events engine with ~15–20 cards, scripted schedule overrides, sew-only limited sets.
- Postpone: separate materials shop, weather, NPC-to-NPC simulation, farm (decide vs garden).
- Pros: town feels alive and has choices; every piece reuses quest/phone/Innex surfaces; the two foundations serve the already-approved Đợt 5–7. Cons: ~8–10 sessions spread across chapters; event writing is ongoing work (Claude drafts, Clair approves, like chapters).
- Complexity: Medium. Order: (1) flags + conditional lines (also helps C1.3 replies) → (2) life events engine + 5 starter cards → (3) item bag with café 5.1 → (4) friendship rework 5.3 + gifts 5.4 → (5) garden → (6) more event cards per chapter → (7) gallery shelf after Đợt 6 → (8) sew-only sets with Đợt 7.

### Option C — Ambitious
- B plus: materials shop building + NPC, weather (rain days change NPC schedules and trends), NPC-to-NPC relationship values that change over time, multi-step drama arcs with lasting branches, farm suburb.
- Pros: closest to a "real" life sim. Cons: many new art sheets, branching text grows fast, balancing and testing cost high; risks slowing the chapters, which are the current priority.
- Complexity: High. Order: B first, then weather → materials shop → relationship values → arcs.

**My recommendation: B.** Most of A–C in Clair's brief is already built; the real gaps are choices/drama and a reason to come home every day. B adds exactly those two foundations, each built once and reused by systems Clair already approved (café, friendship, events), so it does not add a parallel track to the roadmap.

---

## Part 6. Questions for Clair

1. **Scope:** A, B (recommended) or C?
2. **House price/goal:** keep 1,500 coins (reached ~day 6–8), or raise it (e.g. 5,000–8,000) so it is a real long-term goal? Raising changes current balance; the old house stays the same otherwise.
3. **Garden unlock:** garden works as soon as the house is bought (seeds sold at Lumi Home), or the first seeds come from Willow in Chapter 3 (house earlier = empty beds until then)?
4. **Garden vs farm:** flower garden at home replaces the planned farm (LO-TRINH Part 6), or both (garden = flowers/gifts, farm later = crops/cooking)?
5. **Drama tone:** can choices cost something (followers, friendship, coins) with no "safe" option, or should every option give something and differ only in who is happier?
6. **Who brings up the house in the story:** Madame Rose (Chapter 2, practical advice), Hazel (Chapter 2, she knows old houses), or Lina's own thought after a night in the small apartment (Chapter 1 end)?
7. **Materials shop:** drop it (fabric rack + blueprint board are enough), or keep as a future idea (fabric stall in Vintage Market)?

Phase 1 ends here. Nothing in the repo was changed. Waiting for Clair's decisions before Phase 2 (docs-only roadmap revision).
