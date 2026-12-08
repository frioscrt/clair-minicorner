// Chữ bên trong Lumis Café (5.1b, 08/12/2026). Nạp SAU chu-mon-quan.js: trộn vào các bảng chữ đã có.
// Câu nào cũng là câu TẠM Claude viết, chờ Clair duyệt.
import { STRINGS } from "./chu.js";

const en = {
  cfLabel: "Inside Lumis Café. Tap the counter or Mira to order, the door to go back out.",
  hintCafeIn: "Tap the counter to order. Tap the door to leave.",
  toCafe: "Lumis Café", leaveCafe: "Back to Main Street",
  cafeShut: "Lumis Café is closed. Open {s}–{e}.",
  closingCafe: "Lumis Café is closing for the night. Lina heads out.",
  cafeLook: {
    window: ["The sea is so blue today. Best seat in the café.", "A little sailboat out there. One day, Lina…"],
    windowNight: ["The lighthouse is on. Port Lumi at night is so cosy.", "Stars over the sea. One more sip, then home."],
    shelf: ["Take-away bags with a little star. So cute.", "Cups, lids, straws… Mira keeps everything so neat."],
    jars: ["Pink, yellow, lilac jars. Is that tea? Sugar? Secrets?", "Mira's jar shelf. Lina wants one for her room."],
    sofa: ["The comfiest sofa in Port Lumi. Five minutes… just five.", "Pink cushions, fresh flowers. Lina could stay all day."],
    cork: ["\"NEW MENU\"! Mira's been busy.", "Notes from regulars. Someone drew a cat."],
  },
};
const vi = {
  cfLabel: "Bên trong Lumis Café. Chạm quầy hoặc Mira để gọi món, chạm cửa để ra phố.",
  hintCafeIn: "Chạm quầy để gọi món. Chạm cửa để ra ngoài.",
  toCafe: "Lumis Café", leaveCafe: "Ra phố chính",
  cafeShut: "Lumis Café đóng cửa rồi. Quán mở từ {s} tới {e}.",
  closingCafe: "Quán sắp đóng cửa. Lina ra về thôi.",
  cafeLook: {
    window: ["Biển hôm nay xanh ghê. Chỗ ngồi đẹp nhất quán.", "Ngoài kia có chiếc thuyền buồm nhỏ. Mai mốt mình cũng đi."],
    windowNight: ["Hải đăng sáng đèn rồi. Port Lumi buổi tối ấm ghê.", "Sao trên biển. Uống thêm ngụm nữa rồi về."],
    shelf: ["Túi mang về có hình ngôi sao nhỏ. Dễ thương quá.", "Ly, nắp, ống hút… Mira xếp gọn gàng ghê."],
    jars: ["Hũ hồng, hũ vàng, hũ tím. Trà? Đường? Hay bí mật?", "Kệ hũ của Mira. Lina muốn có một cái trong phòng."],
    sofa: ["Ghế sofa êm nhất Port Lumi. Năm phút thôi… năm phút.", "Gối hồng, hoa tươi. Ngồi đây cả ngày cũng được."],
    cork: ["\"NEW MENU\"! Mira chăm ghê.", "Giấy nhắn của khách quen. Ai đó vẽ con mèo."],
  },
};
for (const [lang, t] of [["en", en], ["vi", vi]]) Object.assign(STRINGS[lang], t);
