// Chữ màn chào đầu game (08/12/2026), gộp vào bảng chữ chung (song/chu.js) lúc nạp.
import { STRINGS } from "./chu.js";

const en = {
  ttStart: "Start", ttCont: "Continue", ttNew: "New game", ttLang: "Language",
  ttNewSure: "Tap New game again to start over. Your current save will be erased.",
  ttLabel: "Fashionista title screen: Port Lumi main street at sunset",
};
const vi = {
  ttStart: "Bắt đầu", ttCont: "Chơi tiếp", ttNew: "Ván mới", ttLang: "Ngôn ngữ",
  ttNewSure: "Chạm Ván mới lần nữa để chơi lại từ đầu. Ván đang chơi sẽ bị xoá.",
  ttLabel: "Màn chào Fashionista: phố chính Port Lumi lúc hoàng hôn",
};
Object.assign(STRINGS.en, en);
Object.assign(STRINGS.vi, vi);
