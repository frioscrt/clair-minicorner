// Điện thoại của Lina (Đợt 3 phiên 3.3c): hộp tin nhắn + bảng tin Innex. Chỉ là phép tính, kiểm bằng máy (song/kiem-gio.mjs).
// Phần nhìn lấy từ Your Idol (song/dien-thoai-ui.js). Ván riêng của Fashionista, không đọc ván Your Idol.

export const PEOPLE = ["mira", "rose", "kai", "juno", "suri", "hazel", "willow", "audrey", "roxy", "coco", "coral", "nova", "vex", "vivi", "bella", "doris", "pw"];   // 10/12: doris (chủ căn hộ), pw (Lighthouse Utilities) nhắn đòi nợ (song/sinh-hoat.js)   // C6.3 phần 3: vivi (LUMI, nhắn khi thua vòng truyện Chương 6) · C5.3 phần 3: nova (đối thủ khu Neon, nhắn từ Chương 5 Đoạn 7), vex (Ne.On, nhánh C)   // 08/12: thêm coral (trước thiếu nên tin chào của Coral bị bỏ). juno, suri: chủ tiệm giày, salon (chỉ nhắn chuyện ca làm thêm); hazel: phiên 3.4; coco: đối thủ Runway, nhắn thách đấu ở Chapter 1
const POSTERS = ["mira", "rose", "kai", "hazel", "willow", "audrey", "roxy"];                            // người đăng bài trên Innex (thêm ở cuối để bài của người cũ không đổi)
export const POSTER_LV = { hazel: 2, willow: 3, audrey: 4, roxy: 5 };                                       // bài của bạn ở khu mới chỉ hiện khi Lina tới cấp mở khu đó
export const INBOX_MAX = 60;

// ---------- tin nhắn ----------
// một tin: { from, day, min, k: loại ("hi" chào máy mới, "lv" chúc mừng lên cấp), n: số kèm (cấp), read }
// chữ không lưu trong ván, chỉ lưu loại + số, để đổi ngôn ngữ vẫn đọc đúng.
// phiên 3.3c PR 2: việc làm thêm. me = Lina gửi (bong bóng bên phải). n = mã tiệm (số thứ tự trong JOBS) hoặc số xu.
//   ask (Lina xin ca) · ok (chủ tiệm nhận, n = số thứ tự tiệm) · off (Lina xin nghỉ) · offOk · remind (sáng hôm có ca)
//   paid (cảm ơn sau ca, n = xu) · noshow (bỏ ca, n = xu phạt)
// phiên 3.6b: hộp quà nhãn hàng (Audrey nhắn, n = số thứ tự nhãn trong BRANDS của nhan-hang.js):
//   bAsk (nhãn nhờ đăng bài) · bDone (đăng đạt, hộp có sáng mai) · bBox (sáng nay hộp đã ở tủ)
// phiên 3.7b: nShow (Roxy báo sáng hôm có đêm diễn, n = số thứ tự chủ đề trong SHOW_THEMES của dem-dien.js)
// 08/12 5.4 nhờ mua giùm (song/nho-mua.js, n = favorCode: món + người nhận): fAsk (nhờ) · fOk (Lina nhận, me) · fThx (người nhờ cảm ơn khi Lina nhận)
//   · fDone (kiểu đưa người khác: người nhờ cảm ơn sau khi đưa) · fMiss (hết hạn chưa đưa: "thôi không sao")
// 07/12 Chapter 1: story (tin nhắn theo truyện, n = số thứ tự mã tin trong STORY_MSGS của song/chuyen.js)
export const KINDS = ["hi", "lv", "ask", "ok", "off", "offOk", "remind", "paid", "noshow", "bAsk", "bDone", "bBox", "nShow", "story", "fAsk", "fOk", "fThx", "fDone", "fMiss", "life", "rent"];
const DAILY = ["ask", "ok", "off", "offOk", "remind", "paid", "noshow", "bAsk", "bDone", "bBox", "nShow", "fAsk", "fOk", "fThx", "fDone", "fMiss", "rent"];   // các tin này mỗi ngày gửi lại được
export function cleanInbox(a) {
  if (!Array.isArray(a)) return [];
  return a.filter((m) => m && PEOPLE.includes(m.from) && KINDS.includes(m.k) && Number.isFinite(+m.day))
    .map((m) => { const o = { from: m.from, day: Math.max(0, Math.floor(+m.day)), min: Math.max(0, Math.floor(+m.min || 0)), k: m.k, n: Math.floor(+m.n || 0), read: !!m.read }; if (m.me) o.me = true; return o; })
    .slice(-INBOX_MAX);
}
const same = (a, b) => a.from === b.from && a.k === b.k && a.n === b.n && (!DAILY.includes(a.k) || (a.day === b.day && a.min === b.min));
// thêm một tin (trùng loại + số với tin cũ thì bỏ qua). Trả về hộp mới.
export function addMsg(inbox, m) {
  const msg = { from: m.from, day: m.day, min: m.min || 0, k: m.k, n: m.n || 0, read: !!m.read || !!m.me };
  if (m.me) msg.me = true;
  if (inbox.some((x) => same(x, msg))) return inbox;
  return [...inbox, msg].slice(-INBOX_MAX);
}
export const unreadCount = (inbox) => inbox.filter((m) => !m.read).length;
export const markRead = (inbox, from) => inbox.map((m) => (m.from === from && !m.read ? { ...m, read: true } : m));
const when = (m) => m.day * 1440 + m.min;
// các cuộc trò chuyện, mới nhất lên đầu: [{ from, msgs (cũ → mới), unread }]
// 08/12: trong một ngày giữ đúng thứ tự gửi (thứ tự trong hộp), không xếp theo phút: tin người kia được cộng 1 phút
//   (để "ok" nằm sau "ask"), nên cả cuộc nhắn diễn ra trong cùng phút thì mọi câu của Lina bị dồn lên trước.
//   Chỉ xếp theo ngày (xếp ổn định) để tin bù lúc nạp ván (chúc mừng lên cấp, ngày 0) vẫn nằm trên cùng.
export function threadsOf(inbox) {
  return PEOPLE.map((from) => {
    const msgs = inbox.filter((m) => m.from === from).sort((a, b) => a.day - b.day);
    return { from, msgs, unread: msgs.filter((m) => !m.read).length };
  }).filter((t) => t.msgs.length).sort((a, b) => when(b.msgs[b.msgs.length - 1]) - when(a.msgs[a.msgs.length - 1]));
}
// lần đầu mở game có điện thoại mới: ba người bạn nhắn chào; ván cũ đã lên cấp thì bù tin chúc mừng (đã đọc).
// levels: LEVELS của mang.js (cấp nào có from thì người đó nhắn)
export function seedInbox(inbox, t, seenLv, levels) {
  let box = inbox;
  const hi = [["mira", 0], ["rose", 1], ["kai", 2]];
  for (const [from, i] of hi) box = addMsg(box, { from, day: t.day, min: Math.floor(t.min) + i, k: "hi" });
  for (const L of levels) if (L.from && L.n <= seenLv) box = addMsg(box, { from: L.from, day: 0, min: 0, k: "lv", n: L.n, read: true });
  return box;
}

// ---------- bảng tin Innex: bài của Mira, Rose, Kai ----------
// Mỗi người đăng ở những chỗ quen trên phố chính (x là toạ độ trên phố, để chụp ảnh từ đúng chỗ đó),
// h: khung giờ đăng ở chỗ đó (khớp giờ giấc NPC), bài hôm nay chỉ hiện khi đã tới giờ.
// selfie: người đăng đứng trong ảnh; Kai là nhiếp ảnh gia nên chụp cảnh, không có mình.
export const SPOTS = {
  mira: [{ at: "cafe", x: 772, h: [8, 14] }, { at: "bench", x: 1150, h: [15, 18] }, { at: "sea", x: 1000, h: [18, 20] }],
  rose: [{ at: "shopFront", x: 636, h: [8, 12] }, { at: "shopFront", x: 600, h: [8, 12] }],
  kai: [{ at: "sea", x: 1206, h: [8, 13] }, { at: "park", x: 1062, h: [16, 20] }, { at: "cafe", x: 706, h: [13, 15] }],
  // street: ảnh chụp trên phố Vintage Market (song/pho-3.js) thay cho phố chính
  hazel: [{ at: "stall", x: 200, h: [9, 17], street: "vmarket" }, { at: "fountain", x: 848, h: [18, 20], street: "vmarket" }],
  // phiên 3.5a: ảnh chụp trên phố Boho Beach (song/pho-4.js)
  willow: [{ at: "hut", x: 200, h: [10, 16], street: "bbeach" }, { at: "hammock", x: 690, h: [17, 18], street: "bbeach" }, { at: "bonfire", x: 1186, h: [19, 21], street: "bbeach" }],
  // phiên 3.6a: ảnh chụp trên phố Glass Office (song/pho-5.js)
  audrey: [{ at: "kiosk", x: 1100, h: [8, 9], street: "goffice" }, { at: "bench", x: 650, h: [12, 13], street: "goffice" }, { at: "fountain", x: 1392, h: [18, 19], street: "goffice" }],
  // phiên 3.7a: ảnh chụp trên phố Neon Y2K (song/pho-6.js)
  roxy: [{ at: "booth", x: 984, h: [15, 17], street: "neon" }, { at: "truck", x: 1268, h: [18, 19], street: "neon" }, { at: "stage", x: 1212, h: [20, 22], street: "neon" }],
};
export const SELFIE = { mira: true, rose: true, kai: false, hazel: true, willow: true, audrey: true, roxy: true };
export const CHANCE = { mira: 0.75, rose: 0.55, kai: 0.7, hazel: 0.6, willow: 0.65, audrey: 0.6, roxy: 0.65 };
export const CAPTIONS = 3;   // mỗi chỗ có 3 câu (chữ ở chu.js: feedCap[người][chỗ][i])

// số ngẫu nhiên cố định theo hạt (cùng ngày ra cùng bài)
function rnd(seed) { let s = (seed * 2654435761) >>> 0; return () => { s = (s + 0x6d2b79f5) >>> 0; let t = s; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; }

// bài của một ngày: [{ who, day, min, at, x, cap, likes, selfie }]
export function postsOn(day) {
  const out = [];
  POSTERS.forEach((who, k) => {
    const r = rnd(day * 31 + k * 7 + 3);
    if (r() >= CHANCE[who]) return;
    const sp = SPOTS[who][Math.floor(r() * SPOTS[who].length)], [h0, h1] = sp.h;
    const p = { who, day, min: Math.floor((h0 + r() * (h1 - h0)) * 60), at: sp.at, x: sp.x, cap: Math.floor(r() * CAPTIONS), likes: 40 + Math.floor(r() * 260) + day * 3, selfie: SELFIE[who] };
    if (sp.street) p.street = sp.street;
    out.push(p);
  });
  return out;
}
// bảng tin tới giờ t: bài mấy ngày gần nhất (back ngày), bài hôm nay chỉ khi đã tới giờ đăng; mới nhất lên đầu
// lv: cấp Lina (bạn ở khu chưa mở thì chưa thấy bài)
export function feedAt(t, back = 3, lv = 99) {
  const out = [];
  for (let d = t.day; d >= Math.max(1, t.day - back + 1); d--) for (const p of postsOn(d)) if ((d < t.day || p.min <= t.min) && lv >= (POSTER_LV[p.who] || 1)) out.push(p);
  return out.sort((a, b) => (b.day * 1440 + b.min) - (a.day * 1440 + a.min));
}
