// Chữ L.6 NPC có đời sống riêng (song/doi-song-npc.js) + lịch riêng (SPECIAL ở song/npc.js). Nạp sau chu.js.
// Câu nào cũng là câu TẠM Claude viết (08/12), chờ Clair duyệt.
import { STRINGS } from "./chu.js";

const en = {
  places: { photo: "at the Fashion Week photo wall", arch: "under the rose arch at Fashion Week", stall: "at the stall", fountain: "by the fountain", hut: "at Willow's macramé hut", hammock: "in the hammock", bonfire: "at the bonfire",
    bsea: "on Boho Beach", kiosk: "at the coffee kiosk", booth: "at the photo booth", truck: "at the snack truck", stage: "on the little stage" },
  bdMorning: "Today is {name}'s birthday! A little gift would be sweet.",
  bdGift: "Birthday gift, double the friendship!", fBirthday: "Birthday: {s} {d}", fBdToday: "today!",
  bdLine: {
    bella: "It's my birthday. I'm wearing white, so you won't miss me.",
    mira: "It's my birthday! Did you know? Ahh, you remembered!",
    rose: "Another year older, darling. And more elegant, of course.",
    kai: "My birthday? I'd rather be behind the camera today, haha.",
    hazel: "It's my birthday! Old things, new year. That's my motto.",
    wren: "Birthday today. I dyed a scarf just for myself, first time all year.",
    willow: "Birthday on the beach, best kind. Sit with me a while?",
    coral: "Birthday! I caught the best wave of my life this morning!",
    audrey: "Yes, it's my birthday. No, I'm not taking the day off. Okay, maybe the afternoon.",
    roxy: "BIRTHDAY GIRL in the house! Tonight's set is all my favourite songs.",
  },
  relLine: {
    mira: { willow: "Willow taught me to sit still for ten whole minutes. A record!", kai: "Kai always sits by the window and never finishes his coffee." },
    willow: { mira: "Mira brings me croissants when she comes to the beach. She's sunshine.", coral: "Coral surfs, I watch. We're a good team." },
    coral: { willow: "Willow's the only one who can make me sit down after a shift." },
    hazel: { wren: "Wren's stall is right next to mine. She dyes, I hunt. We swap gossip." },
    wren: { hazel: "Hazel finds the old buttons, I find the old colours." },
    kai: { mira: "Mira saves me the window seat. Best light in Port Lumi." },
    audrey: { roxy: "Roxy? Her neon would clash with every brand I work with." },
    roxy: { audrey: "Fubuki from the glass tower? She'd never survive one night on Neon Street, haha." },
  },
};
const vi = {
  places: { photo: "trước tường chụp ảnh Fashion Week", arch: "dưới cổng hoa hồng Fashion Week", stall: "ở sạp", fountain: "cạnh đài phun nước", hut: "ở chòi macramé của Willow", hammock: "nằm võng", bonfire: "bên lửa trại",
    bsea: "ở biển Boho", kiosk: "ở quầy cà phê", booth: "ở buồng chụp ảnh", truck: "ở xe đồ ăn", stage: "trên sân khấu nhỏ" },
  bdMorning: "Hôm nay sinh nhật {name}! Có món quà nhỏ thì dễ thương ghê.",
  bdGift: "Quà sinh nhật, điểm thân nhân đôi!", fBirthday: "Sinh nhật: ngày {d} mùa {s}", fBdToday: "hôm nay!",
  bdLine: {
    bella: "Hôm nay sinh nhật tôi. Tôi mặc trắng, để cô khỏi tìm.",
    mira: "Hôm nay sinh nhật tớ á! Cậu nhớ hả? Ahh, vui xỉu!",
    rose: "Thêm một tuổi rồi, cưng à. Và thanh lịch hơn, tất nhiên.",
    kai: "Sinh nhật tớ hả? Hôm nay tớ chỉ muốn đứng sau máy ảnh thôi, haha.",
    hazel: "Sinh nhật tớ nè! Đồ cũ, tuổi mới. Châm ngôn của tớ đó.",
    wren: "Hôm nay sinh nhật tớ. Lần đầu trong năm tớ nhuộm một cái khăn cho riêng mình.",
    willow: "Sinh nhật trên bãi biển là nhất. Ngồi với tớ một lát nha?",
    coral: "Sinh nhật! Sáng nay tớ bắt được con sóng đẹp nhất đời!",
    audrey: "Ừ, sinh nhật tớ. Không, tớ không nghỉ đâu. Thôi được, nghỉ buổi chiều.",
    roxy: "Chủ xị sinh nhật tới rồi đây! Tối nay toàn nhạc tớ thích nha.",
  },
  relLine: {
    mira: { willow: "Willow dạy tớ ngồi yên được mười phút liền. Kỷ lục đó!", kai: "Kai lúc nào cũng ngồi cạnh cửa sổ, mà chưa bao giờ uống hết ly cà phê." },
    willow: { mira: "Mira ra biển là mang croissant cho tớ. Mira như nắng vậy đó.", coral: "Coral lướt sóng, tớ ngồi ngắm. Hai đứa hợp ghê." },
    coral: { willow: "Chỉ có Willow mới bắt được tớ ngồi xuống sau ca." },
    hazel: { wren: "Sạp Wren sát sạp tớ. Wren nhuộm, tớ săn đồ. Rảnh là hai đứa buôn chuyện." },
    wren: { hazel: "Hazel tìm cúc áo cũ, tớ tìm màu cũ." },
    kai: { mira: "Mira giữ cho tớ chỗ cạnh cửa sổ. Ánh sáng đẹp nhất Port Lumi." },
    audrey: { roxy: "Roxy hả? Đèn neon của cô ấy đặt cạnh nhãn nào của tớ cũng chỏi." },
    roxy: { audrey: "Fubuki trên toà kính hả? Một đêm ở phố Neon là chị ấy xỉu, haha." },
  },
};
for (const [S, x] of [[STRINGS.en, en], [STRINGS.vi, vi]]) { const p = { ...S.places, ...x.places }; Object.assign(S, x); S.places = p; }
