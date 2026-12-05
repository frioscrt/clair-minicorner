// Hình pixel vẽ bằng chuỗi ký tự: mỗi ký tự là một ô, "." là trong suốt.
export const INK = "#2d2a32";

export function check(name, rows) {
  const w = rows[0].length;
  rows.forEach((r, i) => { if (r.length !== w) throw new Error(`sprite ${name} dòng ${i} dài ${r.length}, cần ${w}`); });
  return rows;
}

export function paint(ctx, rows, pal, x = 0, y = 0, s = 1) {
  rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) {
    const c = pal[r[i]]; if (!c) continue; ctx.fillStyle = c; ctx.fillRect(x + i * s, y + j * s, s, s);
  } });
}

// Ra SVG (dùng cho icon thanh dưới, đổi màu theo CSS currentColor).
export function svg(rows, cls = "") {
  let rects = "";
  rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) if (r[i] !== ".") rects += `<rect x="${i}" y="${j}" width="1" height="1"/>`; });
  return `<svg class="${cls}" viewBox="0 0 ${rows[0].length} ${rows.length}" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true">${rects}</svg>`;
}

const PAL = { k: INK, w: "#ffffff", p: "#ff7aa0", r: "#e0435c", y: "#ffd25a", o: "#f29a3d", b: "#6fa8e8",
  g: "#5aa85a", a: "#4bb8d6", c: "#a07850" };

// Hình minh hoạ cho từng chủ đề (12×12).
export const TOPIC_ART = {
  fashion: ["............", "...kk..kk...", "..kppkkppk..", ".kppppppppk.", "kppppppppppk", "kkkppppppkkk",
            "..kppwwppk..", "..kppppppk..", "..kppppppk..", "..kppppppk..", "..kkkkkkkk..", "............"],
  food:    ["............", "...w..w..w..", "..w..w..w...", "...w..w..w..", "............", "kkkkkkkkkkkk",
            "kyyoyyyoyyyk", ".kbbbbbbbbk.", ".kbbwbbbbbk.", "..kbbbbbbk..", "...kkkkkk...", "............"],
  travel:  ["............", "........yy..", ".......yyyy.", "........yy..", "...k........", "..kgk.......",
            ".kgggk..k...", "kgggggkkgggk", "gggggggggggg", "aaaaaaaaaaaa", "aawaaaaawaaa", "aaaaaaaaaaaa"],
  study:   ["............", "............", "kkkkk..kkkkk", "kwwwwkkwwwwk", "kwkkwkkwkkwk", "kwwwwkkwwwwk",
            "kwkkwkkwkkwk", "kwwwwkkwwwwk", "kwkkwkkwkkwk", "kwwwwkkwwwwk", "kkkkkkkkkkkk", ".....rr....."],
  funny:   ["...kkkkkk...", "..kyyyyyyk..", ".kyyyyyyyyk.", "kyykyyyykyyk", "kykykyykykyk", "kyyyyyyyyyyk",
            "kykkkkkkkkyk", "kyykrrrrkyyk", ".kyykkkkyyk.", "..kyyyyyyk..", "...kkkkkk...", "............"],
  beauty:  ["............", ".....rr.....", "....rrrr....", "....rrrr....", "....rrrr....", "...kkkkkk...",
            "...kyyyyk...", "...kyyyyk...", "..kppppppk..", "..kppppppk..", "..kppppppk..", "..kkkkkkkk.."],
  pets:    ["............", ".k........k.", ".kok....kok.", ".koookkoook.", "kooooooooook", "kookooookook",
            "kooooooooook", "kooooppooook", "kooookkooook", ".kooooooook.", "..kkkkkkkk..", "............"],
  life:    ["............", "....w..w....", ".....w..w...", "....w..w....", "............", ".kkkkkkkk...",
            ".kwwwwwwkkk.", ".kppppppk.k.", ".kwwwwwwk.k.", ".kwwwwwwkkk.", "..kwwwwk....", "...kkkk....."],
};
for (const [k, v] of Object.entries(TOPIC_ART)) check(k, v);

// Vẽ "ảnh" của một bài: nền màu chủ đề, hoạ tiết chấm, hình chủ đề ở giữa.
export function drawPostArt(canvas, topicKey, bg, seed = 0) {
  const ctx = canvas.getContext("2d"), W = canvas.width, H = canvas.height;
  ctx.imageSmoothingEnabled = false;
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = "rgba(255,255,255,.55)";
  for (let y = 2; y < H; y += 6) for (let x = (y / 6 + seed) % 2 ? 2 : 5; x < W; x += 6) ctx.fillRect(x, y, 1, 1);
  const art = TOPIC_ART[topicKey], s = Math.floor(Math.min(W, H) / 20);
  paint(ctx, art, PAL, Math.round((W - 12 * s) / 2), Math.round((H - 12 * s) / 2), s);
}

// Icon thanh dưới (9×9).
export const ICONS = {
  feed:    check("feed", ["....k....", "...kkk...", "..kkkkk..", ".kkkkkkk.", "kkkkkkkkk", ".kkkkkkk.", ".kkk.kkk.", ".kkk.kkk.", ".kkk.kkk."]),
  trend:   check("trend", ["....k....", "...kk....", "...kkk...", "..kkkk.k.", ".kkkkkkk.", ".kkk.kkk.", ".kk...kk.", ".kkk.kkk.", "..kkkkk.."]),
  post:    check("post", ["kkkkkkkkk", "k.......k", "k...k...k", "k...k...k", "k.kkkkk.k", "k...k...k", "k...k...k", "k.......k", "kkkkkkkkk"]),
  inbox:   check("inbox", [".........", "kkkkkkkkk", "kk.....kk", "k.k...k.k", "k..k.k..k", "k...k...k", "k.......k", "kkkkkkkkk", "........."]),
  profile: check("profile", ["...kkk...", "..kkkkk..", "..kkkkk..", "..kkkkk..", "...kkk...", ".........", ".kkkkkkk.", "kkkkkkkkk", "kkkkkkkkk"]),
  moon:    check("moon", ["..kkk..", ".kk....", "kk.....", "kk.....", "kk.....", ".kk....", "..kkk.."]),
  bolt:    check("bolt", ["...kk", "..kk.", ".kkkk", "..kk.", ".kk..", "kk..."]),
  heart:   check("heart", [".kk.kk.", "kkkkkkk", "kkkkkkk", ".kkkkk.", "..kkk..", "...k..."]),
  flame:   check("flame", ["..k..", ".kk..", ".kkk.", "kkkkk", "kk.kk", ".kkk."]),
  lock:    check("lock", [".kkk.", "k...k", "k...k", "kkkkk", "kk.kk", "kkkkk"]),
};

// Icon nhỏ thêm cho điện thoại (Phiên 1b).
ICONS.back = check("back", ["...k", "..kk", ".kk.", "kk..", ".kk.", "..kk", "...k"]);
ICONS.sun = check("sun", ["....k....", ".k..k..k.", "..kkkkk..", "..kkkkk..", "kkkkkkkkk", "..kkkkk..", "..kkkkk..", ".k..k..k.", "....k...."]);
ICONS.chat = check("chat", [".kkkkkkk.", "kkkkkkkkk", "kk.k.k.kk", "kkkkkkkkk", ".kkkkkkk.", "..kk.....", ".kk......"]);

// Icon kiểu app mạng xã hội (Phiên 1b vòng 3), 9×9.
ICONS.heartO = check("heartO", [".kk...kk.", "k..k.k..k", "k...k...k", "k.......k", ".k.....k.", "..k...k..", "...k.k...", "....k....", "........."]);
ICONS.heartF = check("heartF", [".kk...kk.", "kkkk.kkkk", "kkkkkkkkk", "kkkkkkkkk", ".kkkkkkk.", "..kkkkk..", "...kkk...", "....k....", "........."]);
ICONS.comment = check("comment", ["..kkkkk..", ".k.....k.", "k.......k", "k.......k", "k.......k", ".k.....k.", "..kk.kk..", "...kk....", "...k....."]);
ICONS.share = check("share", ["........k", "......kkk", "....kk.k.", "..kk..k..", "kk...k...", "..k.k....", "...kk....", "...k.....", "........."]);
ICONS.save = check("save", [".kkkkkkk.", ".k.....k.", ".k.....k.", ".k.....k.", ".k.....k.", ".k.....k.", ".k..k..k.", ".k.k.k.k.", ".kk...kk."]);
ICONS.repost = check("repost", ["..k......", ".kkkkkk..", "..k...k..", "......k..", "..k......", "..k...k..", "..kkkkkk.", "......k..", "........."]);
ICONS.dots = check("dots", [".........", ".........", ".........", ".........", "k...k...k", ".........", ".........", ".........", "........."]);
ICONS.search = check("search", ["..kkk....", ".k...k...", "k.....k..", "k.....k..", "k.....k..", ".k...k...", "..kkkk...", "......kk.", ".......kk"]);
ICONS.grid = check("grid", ["kk.kk.kk.", "kk.kk.kk.", ".........", "kk.kk.kk.", "kk.kk.kk.", ".........", "kk.kk.kk.", "kk.kk.kk.", "........."]);
ICONS.lines = check("lines", ["kkkkkkkkk", ".........", "kkkkkkkkk", ".........", "kkkkkk...", ".........", "kkkkkkkkk", ".........", "kkkk....."]);
ICONS.plusS = check("plusS", ["..k..", "..k..", "kkkkk", "..k..", "..k.."]);

// Phiên 2: video ngắn + livestream.
ICONS.play = check("play", ["k......", "kkk....", "kkkkk..", "kkkkkkk", "kkkkk..", "kkk....", "k......"]);
ICONS.eye = check("eye", ["..kkkkk..", ".k.....k.", "k...k...k", ".k.....k.", "..kkkkk.."]);
ICONS.close = check("close", ["k.....k", ".k...k.", "..k.k..", "...k...", "..k.k..", ".k...k.", "k.....k"]);
ICONS.note = check("note", ["..kkk", "..k.k", "..k.k", "..k..", "kkk..", "kkk.."]);
ICONS.gift = check("gift", ["..k.k..", "...k...", "kkkkkkk", "k..k..k", "kkkkkkk", "k..k..k", "kkkkkkk"]);
