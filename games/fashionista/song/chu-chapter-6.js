// Chữ Chapter 6 "Signature" (C6.3 phần 1: Đoạn 1–3). Nạp SAU chu-chapter-5.js: trộn vào các bảng chữ đã có.
// Thoại lấy nguyên văn bản Clair đã chốt 09/12 (cot-truyen/nhap-chapter-6.md).
// Câu ghi "TẠM" là Claude viết thêm cho chỗ bản nháp chưa có chữ (tên việc, từng bước, câu Lina nghĩ lúc nhận việc, lời Madame Rose
// cho mượn phòng may, chữ trên tấm thư / bảng ghim ngoài các dòng có sẵn…), chờ Clair duyệt.
// Vivi, Bella, Rose không nói lóng. Bella nói chậm, lịch sự.
import { STRINGS } from "./chu.js";

// Đoạn 2: Lina nghĩ lúc vừa tới quảng trường, câu "Mới thứ Hai" đổi theo ngày thật (0 = thứ Hai … 5 = thứ Bảy; Chủ nhật bỏ câu này)
const WD_EN = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const WD_VI = ["thứ Hai", "thứ Ba", "thứ Tư", "thứ Năm", "thứ Sáu", "thứ Bảy"];
const square = (wd, f) => Object.fromEntries([...wd.map((d, i) => ["c6Sq" + i, [["lina", f(d)]]]), ["c6Sq6", []]]);

// Đoạn 2: Bella (cuối cảnh Lina nghĩ)
const BELLA_EN = [["bella", "So you're this year's new designer."],
  ["bella", "There's one every year. They're very brave on Monday."],
  ["bella", "None of them make it to a second Sunday."],
  ["lina", "I only need one Sunday."],
  ["bella", "(smiles softly) I like that. Don't be boring, Lina."],
  ["lina", "Okay. A collection. In a few days. Against someone who's never lost."],
  ["lina", "First step: go home and stare at the sewing table."]];
const BELLA_VI = [["bella", "Vậy cô là nhà thiết kế mới năm nay."],
  ["bella", "Năm nào cũng có một người. Thứ Hai ai cũng gan lắm."],
  ["bella", "Chưa ai trụ được tới Chủ nhật thứ hai."],
  ["lina", "Tớ chỉ cần một Chủ nhật thôi."],
  ["bella", "(cười nhẹ) Thích câu đó. Đừng nhàm chán nha, Lina."],
  ["lina", "Rồi. Một bộ sưu tập. Trong vài ngày. Đấu với người chưa thua bao giờ."],
  ["lina", "Bước một: về nhà ngồi nhìn bàn may."]];

const en = {
  scene: {
    // Đoạn 1: đọc thư xong · Mira tới cửa (chỉ thoại)
    c6Letter: [["lina", "My own collection. Made by me."],
      ["lina", "I have a design degree. I have a sewing room. And I've never made a single look of my own."]],
    c6MiraDoor: [["mira", "You have to do it. You moved here with a degree and a truck full of clothes. This is what the degree is for."],
      ["lina", "What if I make something and it's just… nothing?"],
      ["mira", "Then you'll have made something. That's already more than nothing."]],
    c6Square: [["lina", "The flags are already up. It's only Monday."]],
    ...square(WD_EN, (d) => `The flags are already up. It's only ${d}.`),
    // Đoạn 2: Vivi cạnh quầy vé · Bella ở PHOTO WALL
    c6Vivi: [["vivi", "Lina. New Designer Showcase. I'm Vivi, LUMI magazine. I'm covering you."],
      ["vivi", "Rules. Three rounds, one Sunday. Your collection in every round. Nothing from a shop, nothing from a label."],
      ["vivi", "Round one, Sienna. Round two, Shika. Final round, Bella."],
      ["lina", "Bella. The one who's never lost?"],
      ["vivi", "I have a spreadsheet of everyone she's beaten. It needs a second page."]],
    c6Bella: BELLA_EN,
    // Đoạn 3: chưa có Maple House, Madame Rose cho mượn phòng may sau tiệm (TẠM: bản nháp chỉ ghi "không nói vì sao")
    c6Rose: [["rose", "A collection, darling? Then you need more than a fitting room."],
      ["rose", "There's a sewing room behind the shop. No one has used it in a long time."],
      ["lina", "You'd lend it to me? Why?"],
      ["rose", "Use it until your show is over. Mind the third drawer, it sticks."]],
    // Đoạn 3: trước bảng ghim, hai tiếng sau
    c6Board: [["lina", "Two hours. One sketch. I erased it."],
      ["lina", "Every look I've ever loved, someone else made. Hazel's vintage. Willow's flowers. Ivy's jackets. Roxy's neon."],
      ["lina", "…wait."],
      ["lina", "That's not a problem. That's the collection."],
      ["lina", "Five streets. Five people who taught me something. One piece from each."]],
  },
  // Đoạn 1: tấm thư (khung giấy kem, dấu sáp vàng). Nhãn ở c6LetterTap, c6Sign là TẠM.
  c6LetterHead: "PORT LUMI FASHION WEEK · New Designer Showcase",
  c6LetterBody: ["Dear Lina. We saw you under the neon lights. We'd like to see what you make, not only what you wear.",
    "{w}, three rounds. One collection, made by your own hands. No label but yours."],
  c6ThisSun: "This Sunday", c6NextSun: "Next Sunday",
  c6Sign: "Sponsor:", c6LetterTap: "Tap to fold the letter",   // TẠM
  // Đoạn 3: bảng ghim (tên khu theo bản nháp; tiêu đề, dòng nhắc là TẠM)
  c6PinT: "My collection", c6PinNote: "Five streets. One piece from each.", c6PinTap: "Tap to close",
  c6PinZones: ["MAIN STREET", "VINTAGE MARKET", "BOHO BEACH", "GLASS OFFICE", "NEON Y2K", "?"],
  c6Hours: "Two hours later…",   // TẠM: chữ trên màn mờ
  c6RoomT: "Madame Rose's sewing room",   // TẠM: dòng báo lúc bước vào phòng may mượn
  c6RoomOut: "Back in Lumi Boutique",   // TẠM
  c6SqAway: "Vivi and Bella come by the square between 9:00 and 20:00.",   // TẠM
  c6BellaWait: "Bella is busy with the cameras. The ticket booth first.",   // TẠM
  storyMsg: {
    c6m1: "LINA", c6m2: "Kai says there's a gold letter going around. Is it yours. Tell me it's yours.",
    c6mMe: "It's mine.", c6m3: "…", c6m4: "Coming over. Bringing croissants. Don't move.",
  },
};
const vi = {
  scene: {
    c6Letter: [["lina", "Bộ sưu tập của mình. Do mình làm."],
      ["lina", "Mình có bằng thiết kế. Mình có phòng may. Vậy mà chưa từng làm ra một bộ nào của chính mình."]],
    c6MiraDoor: [["mira", "Cậu phải đi. Cậu chuyển tới đây với tấm bằng và một xe tải quần áo. Tấm bằng là để dành cho lúc này đó."],
      ["lina", "Lỡ tớ làm ra cái gì đó mà nó… chẳng ra gì thì sao?"],
      ["mira", "Thì cậu cũng đã làm ra một cái gì đó. Vậy là hơn chẳng ra gì rồi."]],
    c6Square: [["lina", "Cờ treo hết rồi. Mới thứ Hai thôi mà."]],
    ...square(WD_VI, (d) => `Cờ treo hết rồi. Mới ${d} thôi mà.`),
    c6Vivi: [["vivi", "Lina. Suất Nhà Thiết Kế Mới. Tôi là Vivi, tạp chí LUMI. Tôi phụ trách viết về cô."],
      ["vivi", "Luật. Ba vòng, một ngày Chủ nhật. Vòng nào cũng mặc bộ sưu tập của cô. Không đồ mua ở tiệm, không đồ của nhãn nào."],
      ["vivi", "Vòng một, Sienna. Vòng hai, Shika. Vòng cuối, Bella."],
      ["lina", "Bella. Người chưa thua ai đó hả?"],
      ["vivi", "Tôi có bảng tính những người cô ấy đã thắng. Sắp phải sang trang thứ hai."]],
    c6Bella: BELLA_VI,
    c6Rose: [["rose", "Một bộ sưu tập hả cưng? Vậy cưng cần nhiều hơn một phòng thử đồ."],
      ["rose", "Sau tiệm có một phòng may. Lâu lắm rồi không ai dùng."],
      ["lina", "Cô cho con mượn ạ? Sao vậy cô?"],
      ["rose", "Cứ dùng tới khi diễn xong. Ngăn kéo thứ ba hơi kẹt đó."]],
    c6Board: [["lina", "Hai tiếng. Một bản phác. Mình xoá rồi."],
      ["lina", "Bộ nào mình từng thích cũng là người khác làm. Đồ vintage của Hazel. Hoa của Willow. Áo khoác của cô Ivy. Neon của Roxy."],
      ["lina", "…khoan."],
      ["lina", "Đó đâu phải vấn đề. Đó chính là bộ sưu tập."],
      ["lina", "Năm con phố. Năm người đã dạy mình một điều. Mỗi nơi một món."]],
  },
  c6LetterHead: "PORT LUMI FASHION WEEK · Suất Nhà Thiết Kế Mới",
  c6LetterBody: ["Gửi Lina. Tụi tôi đã thấy cô dưới ánh neon. Tụi tôi muốn xem cô làm ra gì, không chỉ cô mặc gì.",
    "{w}, ba vòng. Một bộ sưu tập do chính tay cô làm. Không nhãn nào ngoài tên cô."],
  c6ThisSun: "Chủ nhật này", c6NextSun: "Chủ nhật tuần sau",
  c6Sign: "Người bảo lãnh:", c6LetterTap: "Chạm để gấp thư lại",   // TẠM
  c6PinT: "Bộ sưu tập của mình", c6PinNote: "Năm con phố. Mỗi nơi một món.", c6PinTap: "Chạm để đóng",
  c6PinZones: ["MAIN STREET", "VINTAGE MARKET", "BOHO BEACH", "GLASS OFFICE", "NEON Y2K", "?"],
  c6Hours: "Hai tiếng sau…",   // TẠM
  c6RoomT: "Phòng may của Madame Rose",   // TẠM
  c6RoomOut: "Về lại Lumi Boutique",   // TẠM
  c6SqAway: "Vivi với Bella chỉ ở quảng trường từ 9:00 tới 20:00.",   // TẠM
  c6BellaWait: "Bella đang bận với máy ảnh. Ghé quầy vé trước đã.",   // TẠM
  storyMsg: {
    c6m1: "LINA", c6m2: "Kai nói có lá thư dấu vàng đang được gửi đi. Của cậu hả. Nói là của cậu đi.",
    c6mMe: "Của tớ.", c6m3: "…", c6m4: "Tớ qua liền. Mang croissant theo. Đứng yên đó.",
  },
};

const qEn = {
  c6Letter: {
    name: "The gold letter",   // TẠM (theo tên Đoạn 1)
    think: ["Level 6. Port Lumi Icon. …I'm going to need a minute.", "There's something under the door."],
    steps: ["Open the letter by the door", "Read your messages", "Go to the Fashion Week square"],   // TẠM
    done: "",
  },
  c6Square: {
    name: "Who's next",   // TẠM
    think: ["LUMI magazine runs the showcase. Someone at the ticket booth will know the rules."],   // TẠM
    steps: ["Talk to Vivi by the ticket booth (9:00–20:00)", "Meet Bella at the PHOTO WALL"],   // TẠM
    done: "",
  },
  c6Board: {
    name: "The empty board",   // TẠM (theo tên Đoạn 3)
    think: ["A sewing table and a pin board. Let's see what I've got."],   // TẠM
    thinkNoHouse: ["I need a sewing room. A real one. …Madame Rose would know."],   // TẠM: chưa có Maple House
    steps: ["Go to your sewing room", "Sit at the pin board"],   // TẠM
    stepsNoHouse: ["Ask Madame Rose for a sewing room", "Sit at the pin board"],   // TẠM
    done: "",
  },
};
const qVi = {
  c6Letter: {
    name: "Lá thư dấu vàng",
    think: ["Cấp 6. Port Lumi Icon. …Cho mình một phút đã.", "Có gì đó dưới khe cửa."],
    steps: ["Mở phong thư ở cửa", "Đọc tin nhắn", "Tới quảng trường Fashion Week"],   // TẠM
    done: "",
  },
  c6Square: {
    name: "Ai là người tiếp theo",   // TẠM
    think: ["Tạp chí LUMI lo suất này. Chắc ở quầy vé có người biết luật."],   // TẠM
    steps: ["Gặp Vivi cạnh quầy vé (9:00–20:00)", "Gặp Bella ở tường PHOTO WALL"],   // TẠM
    done: "",
  },
  c6Board: {
    name: "Bảng ghim trống",
    think: ["Một cái bàn may với một bảng ghim. Coi mình có gì nào."],   // TẠM
    thinkNoHouse: ["Mình cần một phòng may. Phòng may thật. …Madame Rose chắc biết chỗ."],   // TẠM
    steps: ["Vào phòng may", "Ngồi trước bảng ghim"],   // TẠM
    stepsNoHouse: ["Hỏi Madame Rose chỗ may đồ", "Ngồi trước bảng ghim"],   // TẠM
    done: "",
  },
};

for (const [L, add, q] of [["en", en, qEn], ["vi", vi, qVi]]) {
  const S = STRINGS[L];
  for (const [k, v] of Object.entries(add)) S[k] = v && typeof v === "object" && !Array.isArray(v) && S[k] ? { ...S[k], ...v } : v;
  S.qText = { ...S.qText, ...q };
}
