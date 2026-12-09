// Chữ L.5 sạp vải của Wren + Đoạn 9 Chapter 2 (08/12/2026). Nạp SAU chu-chapter-2.js: trộn vào các bảng chữ đã có.
// Thoại Đoạn 9 lấy nguyên văn bản Clair đã chốt (cot-truyen/nhap-chapter-2.md, "Đoạn 9 · Sạp vải ở Vintage Market").
// Câu ghi "TẠM" là Claude viết thêm (chữ trên sạp, câu Lina ngắm đồ, tên việc…), chờ Clair duyệt.
import { STRINGS } from "./chu.js";

const en = {
  scene: {
    // Đoạn 9: lần tới Lina sang Vintage Market, cạnh sạp Hazel có sạp mới phủ vải màu
    c2WrenMeet: [["hazel", "Lina! Come meet Wren. She just set up her stall!"],
      ["wren", "Hi! I dye all my own fabric. Rare colors, and one new pattern a day."], ["wren", "When it's gone, it's gone."],
      ["lina", "This blue… I can already see the dress."]],
    c2WrenIn: [["lina", "If only I had a sewing room…"], ["lina", "Okay, piggy bank. I'm counting on you."]],
  },
  wrLabel: "Wren's fabric stall. Tap the fabric shelf, the counter or the pattern easel.",   // TẠM
  hintWren: "Tap the bolts or the counter to buy fabric, the easel for today's pattern.",      // TẠM
  toWren: "Wren's Dye House", leaveWren: "Back to Vintage Market",
  closingWren: "Wren is packing up for the day. Lina heads back out.",                       // TẠM
  wrenEmptyT: ["Two flower barrels. Someone keeps this spot very tidy.", "An empty spot next to Hazel's stall… what will go here?"],   // TẠM
  wrenClosedT: "Wren's stall is covered up. Open 9:00–18:00, closed Mondays.",                // TẠM
  wrenLook: {   // TẠM
    dry: ["Indigo, rose, saffron, moss, lilac… all drying in the breeze.", "The shibori circles look like little moons."],
    tubs: ["Three dye tubs. Lina's fingers want to touch. Wren's face says no.", "Indigo, rose madder, saffron. It smells like rain and tea."],
    cut: ["Big tailor scissors. Wren cuts fabric in one long swish.", "A measuring tape, a pin cushion, a half-cut dress."],
    gone: ["\"When it's gone, it's gone.\" She means it.", "No restocks. Every colour is a one-day colour."],
  },
  wrenT: "Wren's fabric",
  wrenP: "Three colours today, hand-dyed by Wren. {p} coins a piece. When it's gone, it's gone.",
  wrenLeft: "{n} left", wrenGone: "Gone",
  wrenNoRoom: "No sewing room yet… fabric keeps until Lina has one.",                          // TẠM
  wrenToPlan: "Today's pattern", wrenToFab: "Fabric",
  wrenPlanT: "Pattern of the day",
  wrenPlanP: "Wren pins one new pattern a day: a very rare piece you can sew in the sewing room.",   // TẠM
  wrenPlanToday: "You took today's pattern. Wren pins a new one tomorrow!",
};
const vi = {
  scene: {
    c2WrenMeet: [["hazel", "Lina! Lại đây gặp Wren nè. Bạn ấy mới dọn sạp xong!"],
      ["wren", "Chào cậu! Vải ở đây tớ tự nhuộm hết. Màu hiếm, mỗi ngày một bản vẽ mới."], ["wren", "Hết là hết nha."],
      ["lina", "Màu xanh này… tớ thấy luôn cái váy trong đầu rồi."]],
    c2WrenIn: [["lina", "Phải chi có phòng may…"], ["lina", "Thôi, heo đất ơi. Trông cả vào mày đó."]],
  },
  wrLabel: "Sạp vải của Wren. Chạm kệ vải, quầy hoặc giá vẽ.",
  hintWren: "Chạm kệ vải hoặc quầy để mua vải, chạm giá vẽ xem bản vẽ hôm nay.",
  toWren: "Wren's Dye House", leaveWren: "Ra lại Vintage Market",
  closingWren: "Wren dọn sạp rồi. Lina ra lại phố.",
  wrenEmptyT: ["Hai thùng hoa. Có ai đó giữ chỗ này sạch sẽ ghê.", "Chỗ trống cạnh sạp Hazel… rồi sẽ có gì ở đây ta?"],
  wrenClosedT: "Sạp Wren đang phủ bạt. Mở 9:00–18:00, thứ Hai nghỉ.",
  wrenLook: {
    dry: ["Chàm, hồng điều, nghệ, rêu, tím… phơi bay phấp phới.", "Mấy vòng shibori nhìn như trăng nhỏ."],
    tubs: ["Ba thùng nhuộm. Tay Lina muốn chạm. Mặt Wren bảo đừng.", "Chàm, hồng điều, nghệ. Mùi như mưa với trà."],
    cut: ["Cây kéo may to đùng. Wren cắt vải một đường là xong.", "Thước dây, gối ghim, một cái váy cắt dở."],
    gone: ["\"Hết là hết.\" Wren nói thật đó.", "Không nhập thêm. Màu nào cũng chỉ có một ngày."],
  },
  wrenT: "Vải của Wren",
  wrenP: "Hôm nay có ba màu, Wren tự nhuộm. {p} xu một tấm. Hết là hết.",
  wrenLeft: "còn {n}", wrenGone: "Hết",
  wrenNoRoom: "Chưa có phòng may… vải cứ cất đó, có phòng rồi may.",
  wrenToPlan: "Bản vẽ hôm nay", wrenToFab: "Vải",
  wrenPlanT: "Bản vẽ của ngày",
  wrenPlanP: "Mỗi ngày Wren ghim một bản vẽ mới: một món rất hiếm, mua về may ở phòng may.",
  wrenPlanToday: "Cậu lấy bản vẽ hôm nay rồi. Mai Wren ghim bản mới!",
};

// việc Đoạn 9 (cùng thứ tự bước với song/nhiem-vu.js c2Wren)
const qEn = {
  c2Wren: {
    name: "A new stall",                                                     // TẠM
    think: ["Hazel said someone's setting up right next to her stall…", "Let's go see!"],   // TẠM
    steps: ["Talk to Hazel at Vintage Market", "Visit the fabric stall"],
    done: "",
  },
};
const qVi = {
  c2Wren: {
    name: "Sạp mới ở chợ",
    think: ["Hazel bảo có người mới dọn sạp ngay cạnh sạp cậu ấy…", "Ra xem thử!"],
    steps: ["Nói chuyện với Hazel ở Vintage Market", "Ghé sạp vải"],
    done: "",
  },
};

for (const [L, add, q] of [["en", en, qEn], ["vi", vi, qVi]]) {
  const S = STRINGS[L];
  for (const [k, v] of Object.entries(add)) S[k] = v && typeof v === "object" && !Array.isArray(v) && S[k] ? { ...S[k], ...v } : v;
  S.qText = { ...S.qText, ...q };
}
