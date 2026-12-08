// Chữ Chapter 4 "Fine Print" (C4.3 phần 1: Đoạn 1–3). Nạp SAU chu-chapter-3.js: trộn vào các bảng chữ đã có.
// Thoại lấy nguyên văn bản Clair đã chốt 08/12 (cot-truyen/nhap-chapter-4.md).
// Câu ghi "TẠM" là Claude viết thêm cho chỗ bản nháp chưa có chữ (tên việc, từng bước, câu Lina nghĩ lúc nhận việc…), chờ Clair duyệt.
// Người nói "audrey" = Fubuki (giữ id cũ để ván không lệch), "ivy" = cô Ivy chủ Crisp & Co. Cô Ivy không nói lóng.
import { STRINGS } from "./chu.js";

const en = {
  scene: {
    // Đoạn 2: vừa tới phố
    c4Glass: [["lina", "Everything here is glass. I can see myself in every window."],
      ["lina", "Okay. Hair fine, outfit fine. I look like a professional. Probably."]],
    // Đoạn 3: lần đầu vào Crisp & Co.
    c4Ivy: [["ivy", "Fubuki sent you. She sends me everyone who's nervous."],
      ["ivy", "I'm Ivy. Forty years of cutting suits. A good jacket is armor, child."],
      ["lina", "Armor against what?"],
      ["ivy", "Against people who decide who you are before you open your mouth."]],
    c4Suit: [["lina", "Sharp lines. I feel like I could sign a contract in this."]],
    // Đoạn 3: mở hộp Linea
    c4Box: [["lina", "A free gift for one post? So this is what \"working with brands\" means."], ["lina", "…it can't always be this easy. Right?"]],
  },
  storyMsg: {
    c4h1: "Hi Lina! Sorry for the random message.", c4h2: "I'm Fubuki. I do PR for fashion brands at Glassway Tower.",
    c4h3: "One of my brands saw your posts. They want to meet you.", c4h4: "It's a big one. I can't say the name in a DM. Come to Glass Office?",
    c4hMe: "On my way!",
    c4l1: "Ivy says you chose well. She never says that.", c4l2: "Before Maison Pearl, a little test run. Linea, my office brand.",
    c4l3: "Post a look with two office pieces. If they like it, there'll be a gift in the lobby locker.",
  },
};
const vi = {
  scene: {
    c4Glass: [["lina", "Ở đây cái gì cũng bằng kính. Cửa sổ nào cũng thấy mình trong đó."],
      ["lina", "Được rồi. Tóc ổn, đồ ổn. Nhìn cũng ra dáng dân chuyên. Chắc vậy."]],
    c4Ivy: [["ivy", "Fubuki gửi cháu qua đây. Ai đang run là Fubuki gửi qua cô hết."],
      ["ivy", "Cô là Ivy. Bốn mươi năm cắt vest. Một cái áo khoác tốt là áo giáp đó cháu."],
      ["lina", "Áo giáp chống lại cái gì hả cô?"],
      ["ivy", "Chống lại những người quyết định cháu là ai trước khi cháu kịp mở miệng."]],
    c4Suit: [["lina", "Đường cắt gọn ghê. Mặc vô thấy ký hợp đồng được luôn."]],
    c4Box: [["lina", "Đăng một bài mà được quà? Vậy ra \"làm với nhãn hàng\" là vầy."], ["lina", "…chắc đâu phải lúc nào cũng dễ vậy. Đúng không?"]],
  },
  storyMsg: {
    c4h1: "Chào Lina! Xin lỗi tự nhiên nhắn vậy nha.", c4h2: "Tớ là Fubuki. Tớ làm PR cho mấy nhãn thời trang ở toà Glassway.",
    c4h3: "Một nhãn của tớ thấy bài cậu đăng. Họ muốn gặp cậu.", c4h4: "Nhãn lớn lắm. Nhắn tin không nói tên được. Cậu qua Glass Office nha?",
    c4hMe: "Tớ tới liền!",
    c4l1: "Cô Ivy khen cậu chọn khéo. Cô ấy chẳng bao giờ khen ai.", c4l2: "Trước Maison Pearl, chạy thử một vụ nhỏ nha. Linea, nhãn công sở của tớ.",
    c4l3: "Đăng một bộ có hai món công sở. Họ ưng thì sẽ có quà trong tủ gửi đồ ở sảnh.",
  },
};

// Đoạn 2: lời Fubuki lúc gặp (thay lời chào lần đầu). Câu cuối khác nhau: đang mang dép đi biển (talk_@sandals) hay không.
const FB_EN = ["Lina! You're even cuter in person. I'm Fubuki.", "Okay, I can say it now. The brand is Maison Pearl.",
  ["lina", "MAISON PEARL? The one with the pearl buttons? The one my professors talked about?"],
  "That one. They're launching a Special Limited collection. Lantern Tide Gala.",
  "They want a fresh face for the campaign. Not a model. Someone real.",
  "Things are about to get serious.", ["lina", "(Lina covers her face; Fubuki laughs)"]];
const FB_VI = ["Lina! Ngoài đời còn xinh hơn trên ảnh. Tớ là Fubuki nè.", "Rồi, giờ nói được rồi. Nhãn đó là Maison Pearl.",
  ["lina", "MAISON PEARL? Cái nhãn nút ngọc trai đó hả? Cái mà thầy cô tớ nhắc suốt hồi đi học?"],
  "Đúng nó. Họ sắp ra mắt một bộ Special Limited. Tên là Lantern Tide Gala.",
  "Họ muốn một gương mặt mới cho chiến dịch. Không phải người mẫu. Một người thật.",
  "Tới công chuyện rồi.", ["lina", "(Lina ôm mặt; Fubuki bật cười)"]];
const FB_END_EN = ["Crisp & Co., right there. Tell Ivy I sent you."], FB_END_VI = ["Crisp & Co. ngay kia. Nói với cô Ivy là tớ giới thiệu."];

const qEn = {
  c4Hi: {
    name: "A message from a stranger",   // TẠM
    think: ["Level 4. Four! Mira's going to make me a cake again.", "…why does my Innex have a message from someone I don't know?"],
    steps: ["Read Fubuki's messages", "Go to Glass Office"],   // TẠM
    done: "",
  },
  c4Fubuki: {
    name: "Fubuki",   // TẠM
    think: ["Someone who does PR for fashion brands. Fubuki said Glass Office… she must be around here."],   // TẠM
    steps: ["Meet Fubuki at the kiosk (7:00–21:00)"],   // TẠM
    talk: { 0: [...FB_EN, "But first. You can't walk into a Maison Pearl meeting looking like a weekend.", ...FB_END_EN] },
    "talk_@sandals": { 0: [...FB_EN, "But first. You can't walk into a Maison Pearl meeting in beach sandals.", ["lina", "(Lina looks down at her feet)"], ...FB_END_EN] },
    done: "",
  },
  c4Ivy: {
    name: "Armor",   // TẠM
    think: ["Crisp & Co. Fubuki said to tell Ivy she sent me."],   // TẠM
    steps: ["Visit Crisp & Co.", "Buy one office piece"],
    done: "",
  },
  c4Linea: {
    name: "A little test run",   // TẠM
    think: ["Two office pieces, one post. For Linea. I can do that."],   // TẠM
    steps: ["Post a look with 2+ office pieces", "Open the gift in the Glassway lobby locker (next morning)"],   // TẠM
    done: "",
  },
};
const qVi = {
  c4Hi: {
    name: "Tin nhắn người lạ",   // TẠM
    think: ["Cấp 4. Bốn luôn! Thế nào Mira cũng lại làm bánh cho coi.", "…ủa sao Innex có tin nhắn của người lạ vậy?"],
    steps: ["Đọc tin nhắn của Fubuki", "Tới Glass Office"],
    done: "",
  },
  c4Fubuki: {
    name: "Fubuki",
    think: ["Người làm PR cho nhãn thời trang. Fubuki bảo Glass Office… chắc đang đứng đâu quanh đây."],   // TẠM
    steps: ["Gặp Fubuki ở quầy cà phê (7:00–21:00)"],
    talk: { 0: [...FB_VI, "Mà trước hết nè. Không ai bước vào phòng họp Maison Pearl với bộ đồ cuối tuần hết.", ...FB_END_VI] },
    "talk_@sandals": { 0: [...FB_VI, "Mà trước hết nè. Không ai bước vào phòng họp của Maison Pearl bằng dép đi biển hết.", ["lina", "(Lina nhìn xuống chân)"], ...FB_END_VI] },
    done: "",
  },
  c4Ivy: {
    name: "Áo giáp",   // TẠM
    think: ["Crisp & Co. Fubuki dặn nói với cô Ivy là Fubuki giới thiệu."],   // TẠM
    steps: ["Ghé Crisp & Co.", "Mua một món công sở"],
    done: "",
  },
  c4Linea: {
    name: "Chạy thử một vụ nhỏ",   // TẠM
    think: ["Hai món công sở, một bài đăng. Cho Linea. Dễ mà."],   // TẠM
    steps: ["Đăng bài mặc ít nhất 2 món công sở", "Sáng hôm sau mở hộp quà ở tủ gửi đồ sảnh Glassway"],
    done: "",
  },
};

for (const [L, add, q] of [["en", en, qEn], ["vi", vi, qVi]]) {
  const S = STRINGS[L];
  for (const [k, v] of Object.entries(add)) S[k] = v && typeof v === "object" && !Array.isArray(v) && S[k] ? { ...S[k], ...v } : v;
  S.qText = { ...S.qText, ...q };
}
