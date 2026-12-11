#!/usr/bin/env python3
# Vẽ lại set Sunny Splash từ tờ vẽ lại (11/12/2026, tham-khao/lo-trinh/ve-lai/splash.png, đồ mặc sẵn trên người xám).
#   python3 cat-splash.py  -> cut/*.png
#   python3 dung.py        -> ghi games/fashionista/do/set/sunny-splash.js (giữ mã món, tên, nhãn)
# Cách làm như thu-candy-2/dung.py (bản mẫu): ép màu về bảng set, viền theo màu vật, tách tay áo sang "arm" qua to_old_arm(),
# rồi khớp chiều cao với món cũ cùng mã (luật giữ chiều cao Lina, README pixel-hoa).
import os, re, json, numpy as np
from PIL import Image
HERE = os.path.dirname(os.path.abspath(__file__))
CUT = os.path.join(HERE, 'cut')
OUT = os.path.join(HERE, '../../../games/fashionista/do/set/sunny-splash.js')
RAW = os.environ.get('RAW')
PAL = {   # giữ bảng màu set cũ
  'straw': ["#7a4a2c", "#a8703e", "#c99556", "#e2b878", "#f3d59c", "#fff0c8"],
  'lemon': ["#8a5a1a", "#c98e22", "#e8b42e", "#ffd84a", "#fff08a", "#fffbe0"],
  'white': ["#7c84a6", "#b4bad0", "#dadff0", "#f4f6fc", "#ffffff", "#ffffff"],
  'sky': ["#3a5a8e", "#5c86c4", "#7fa9de", "#a6cbf2", "#cce4ff", "#f0f8ff"],
  'navy': ["#1f2a5e", "#2f3f8c", "#4258b0", "#5670cc", "#7c93e2", "#aebef4"],
  'pink': ["#8a2a55", "#c0407a", "#e0608f", "#f78bb0", "#ffc4d8", "#fff0f6"],
  'lav': ["#5c4a8e", "#8270b8", "#a594d8", "#c6b8f0", "#e2d8ff", "#f6f2ff"],
  'green': ["#2c5a34", "#3f7f46", "#5aa55c", "#7fc874", "#b2e49a", "#e4f8d0"],
  'melon': ["#7a1f34", "#b8304a", "#e04a5e", "#f2707c", "#ff9aa2", "#ffd0d4"],
  'mint': ["#2a6a6a", "#3f9a9a", "#5ec0bc", "#8adcd4", "#bcf0e8", "#eafffb"],
}
def hx(h): n = int(h[1:], 16); return ((n >> 16) & 255, (n >> 8) & 255, n & 255)
def lab(c):
    c = np.asarray(c, float) / 255; c = np.where(c > .04045, ((c + .055) / 1.055) ** 2.4, c / 12.92)
    M = np.array([[.4124, .3576, .1805], [.2126, .7152, .0722], [.0193, .1192, .9505]])
    xyz = c @ M.T / np.array([.9505, 1, 1.089])
    f = np.where(xyz > .008856, np.cbrt(xyz), 7.787 * xyz + 16 / 116)
    return np.stack([116 * f[..., 1] - 16, 500 * (f[..., 0] - f[..., 1]), 200 * (f[..., 1] - f[..., 2])], -1)

def load(name):
    return np.asarray(Image.open(f'{CUT}/{name}.png').convert('RGBA'))

def quant(a, fams, box=None, drop=None):
    """a: RGBA 144×72 -> {(x,y): (họ, sắc)}; box=(x0,y0,x1,y1) chỉ lấy trong vùng; drop(x,y)->True bỏ"""
    cands = [(f, s) for f in fams for s in range(6)]
    L = lab([hx(PAL[f][s]) for f, s in cands])
    g = {}
    for y in range(144):
        for x in range(72):
            if a[y, x, 3] == 0: continue
            if box and not (box[0] <= x <= box[2] and box[1] <= y <= box[3]): continue
            if drop and drop(x, y): continue
            d = ((L - lab(a[y, x, :3])) ** 2).sum(1)
            g[(x, y)] = cands[int(d.argmin())]
    return g

def clean(g, minsz=4):
    seen = set()
    for p in list(g):
        if p in seen: continue
        st, c = [p], [p]; seen.add(p)
        while st:
            x, y = st.pop()
            for q in ((x+1,y),(x-1,y),(x,y+1),(x,y-1),(x+1,y+1),(x-1,y-1),(x+1,y-1),(x-1,y+1)):
                if q in g and q not in seen: seen.add(q); st.append(q); c.append(q)
        if len(c) < minsz:
            for q in c: del g[q]
    return g

def edge(g, fam=None):
    """mép ngoài thành sắc 0 (viền theo màu vật; fam: ép một họ viền cho cả món)"""
    o = dict(g)
    for (x, y), (f, s) in g.items():
        if any((x + a, y + b) not in g for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1))): o[(x, y)] = (fam or f, 0)
    return o

def split(g, xl, xr, y0, y1=999):
    """tay áo: x <= xl từ hàng y0 thành phần arm (tay trái màn hình); x >= xr bỏ (tay phải tự soi gương)"""
    body, arm = {}, {}
    for (x, y), v in g.items():
        if y0 <= y <= y1 and x <= xl: arm[(x, y)] = v
        elif y0 <= y <= y1 and x >= xr: pass
        else: body[(x, y)] = v
    return body, arm

def mirror_x(g): return {(71 - x, y): v for (x, y), v in g.items()}

def squash(g, y0, y1):
    """nén dọc món về hàng y0..y1 (lấy hàng gần nhất), giữ đáy"""
    ys = [y for _, y in g]; a, b = min(ys), max(ys); o = {}
    for y in range(y0, y1 + 1):
        sy = round(a + (y - y0) * (b - a) / (y1 - y0))
        for (x, yy), v in g.items():
            if yy == sy: o[(x, y)] = v
    return o
def strap(x0, y0, x1, y1):
    g = {}; n = max(abs(x1 - x0), abs(y1 - y0))
    for i in range(n + 1):
        x = round(x0 + (x1 - x0) * i / n); y = round(y0 + (y1 - y0) * i / n)
        g[(x, y)] = ('gold', 3 if i % 3 else 4); g.setdefault((x, y + 1), ('gold', 0))
    return g
def shift(g, dx, dy): return {(x + dx, y + dy): v for (x, y), v in g.items()}
def keep_big(g):
    """chỉ giữ cụm to nhất (bỏ vệt lẻ của viền người xám)"""
    seen, best = set(), []
    for p in g:
        if p in seen: continue
        st, c = [p], [p]; seen.add(p)
        while st:
            x, y = st.pop()
            for q in ((x+1,y),(x-1,y),(x,y+1),(x,y-1),(x+1,y+1),(x-1,y-1),(x+1,y-1),(x-1,y+1)):
                if q in g and q not in seen: seen.add(q); st.append(q); c.append(q)
        if len(c) > len(best): best = c
    return {p: g[p] for p in best}


# tay áo: do/pixel.js vẽ phần "arm" theo tay CŨ (ARM0, tay chĩa ra ngoài) rồi bẻ sang tay hiện tại. Tờ vẽ tay khép (tay mới REST),
# nên cắt thẳng thì đứng yên vẫn ổn nhưng gập tay (chống hông, chạy) cẳng tay chỉ còn vệt viền trắng. Chuyển lưới tay áo sang khung tay cũ:
# mỗi điểm quanh tay REST lấy chỗ pixel.js sẽ đọc (cùng công thức) và đặt màu cắt được vào đó.
REST = [[28, 54], [26, 67.2], [24.7, 78.9]]; ARM0 = [[28, 54], [22.5, 71], [21, 86]]
def on_bone(p, bone):
    best = None
    for s_ in range(2):
        a, b = bone[s_], bone[s_ + 1]; vx, vy = b[0] - a[0], b[1] - a[1]; L2 = vx * vx + vy * vy; L = L2 ** .5
        t = ((p[0] - a[0]) * vx + (p[1] - a[1]) * vy) / L2
        if (t > 1 if s_ == 0 else t < 0): continue
        off = ((p[0] - a[0]) * -vy + (p[1] - a[1]) * vx) / L
        if best is None or abs(off) < abs(best[2]): best = (s_, t, off)
    return best
def from_bone(bb, bone):
    s_, t, off = bb; a, b = bone[s_], bone[s_ + 1]; vx, vy = b[0] - a[0], b[1] - a[1]; L = (vx * vx + vy * vy) ** .5
    return a[0] + vx * t + (-vy / L) * off, a[1] + vy * t + (vx / L) * off
def lina(x, y): return 36 + (x - 36) * .98, 55.85 + (y - 46.5) * .9      # LINA() của pixel.js ở vùng dưới cằm
def unlina(X, Y): return 36 + (X - 36) / .98, 46.5 + (Y - 55.85) / .9
def to_old_arm(arm):
    out = {}
    for iy in range(50 * 4, 100 * 4):
        for ix in range(0, 36 * 4):
            X, Y = ix / 4 + .125, iy / 4 + .125
            q = unlina(X, Y); bb = on_bone(q, REST)
            if bb is None or bb[2] ** 2 > 81: continue
            o = from_bone(bb, ARM0); r = from_bone(bb, REST)
            w = (lambda u: u * u * (3 - 2 * u))(max(0, min(1, bb[1]))) if bb[0] == 0 else 1
            sx, sy = lina(r[0] + (o[0] - r[0]) * w, r[1] + (o[1] - r[1]) * w)
            v = arm.get((int(X), int(Y)))
            if v: out.setdefault((int(sx), int(sy)), v)
    return out

def span(g): ys = [y for _, y in g]; return min(ys), max(ys)
ITEMS = {}
def put(k, *parts): ITEMS[k] = list(parts)

# mũ cói: vành trên tờ ôm đầu trọc, nhỏ hơn tóc Lina -> đặt theo HAT_DY/HAT_SC (xem ảnh so cũ/mới)
hat = edge(clean(quant(load('hat'), ['straw', 'lemon'], (0, 0, 71, 60)), 6))
HAT_DY = int(os.environ.get('HAT_DY', -6))   # vành ôm đầu trọc trên tờ thì lún vào tóc Lina (bài băng đô Candy) -> nhấc mũ lên
hat = shift(hat, 0, HAT_DY)
put('splashHat', ('body', 'hat', hat, {'cap': 'capHair'}))
# kính tim
GL_DY = int(os.environ.get('GL_DY', 5))   # 11/12 Clair: kính tờ đặt cao (ngang trán) -> hạ xuống
put('splashHearts', ('body', 'glasses', shift(edge(clean(quant(load('hearts'), ['pink', 'white'], (0, 25, 71, 55)), 4), 'pink'), 0, GL_DY), {}))
# áo thuỷ thủ: tay ngắn, tách tay áo (cột <= 29 từ hàng 61) sang tay
sl = edge(clean(quant(load('sailor'), ['sky', 'navy', 'white', 'lemon', 'green'], (0, 50, 71, 90)), 6))
b, a = split(sl, 29, 42, 61)
put('splashSailor', ('body', 'top', b, {}), ('arm', None, to_old_arm(a), {}))
# quần short
sh = clean(quant(load('shorts'), ['white', 'lemon', 'lav'], (0, 74, 71, 110)), 6)
# luật chiều cao: quần cũ 75–92, tờ vẽ dài tới 98 -> nén về mép trên tờ .. 92 (giữ cạp, gấu bèo bằng bản cũ)
sh = edge(sh if RAW else squash(sh, span(sh)[0], 92))
put('splashShorts', ('body', 'bottom', sh, {}))
# đầm bơi
sw = edge(clean(quant(load('swim'), ['lemon', 'white', 'green'], (0, 50, 71, 112)), 6))
put('splashSwim', ('body', 'dress', sw, {}))
# dép thạch
jl = clean(quant(load('jelly'), ['lav', 'lemon', 'white'], (0, 113, 71, 143)), 6)   # trên 113 là khe trắng giữa hai chân, bỏ
# luật chiều cao: dép tờ cao tới mắt cá (115–133, đế ngang gót) -> như dép cũ 129–138 (đế thò dưới gót, lộ chân dài như cũ)
jl = edge(jl if RAW else squash(jl, 129, 138))
put('splashJelly', ('body', 'shoes', jl, {}))
# túi dưa hấu
ml = edge(keep_big(clean(quant(load('melon'), ['melon', 'green', 'pink', 'white', 'lemon'], (0, 50, 35, 110)), 6)))
# quai xanh vòng qua vai (túi treo vai, tay rảnh tạo dáng); đáy túi tờ 98, túi cũ 95 -> nhấc 3 cho bằng
ml = ml if RAW else shift(ml, 0, 95 - span(ml)[1])
put('splashMelon', ('body', 'bag', ml, {}))
# phao donut: cầm tay phải màn hình; dời cho bàn tay người xám (47.3, 83.3) gần bàn tay cũ pixel.js đọc (51, 90.5)
fl = edge(keep_big(clean(quant(load('float'), ['pink', 'white', 'lemon', 'mint', 'sky', 'lav', 'green'], (36, 55, 71, 112)), 6)), 'pink')
put('splashFloat', ('hand', 'float', shift(fl, 0, 7), {'side': 'R'}))   # x chỉ dời 0 (đúng ra 4): phao to, dời 4 thì tràn quá cột 71 của lưới
# lắc chân vỏ sò
ak = edge(clean(quant(load('anklet'), ['pink', 'white', 'lemon'], (30, 115, 60, 135)), 3))
# tờ đeo ở bắp chân (116–123); lắc cũ nằm ngay trên dép (126–129) -> hạ xuống sát mép dép (129)
ak = ak if RAW else shift(ak, 0, 128 - span(ak)[1])
put('splashAnklet', ('body', 'bracelet', ak, {}))

META = {   # giữ tên, độ hiếm, nhãn, thuộc tính từ file cũ
  'splashHat': ('hat', 'Lemon ribbon straw hat', 'super', ['cute', 'boho'], ['beach', 'picnic', 'travel'], {}, ['straw', 'lemon']),
  'splashHearts': ('glasses', 'Heart sunglasses', 'rare', ['cute', 'y2k'], ['beach', 'party', 'concert'], {}, ['pink']),
  'splashSailor': ('top', 'Lemon sailor crop top', 'rare', ['cute', 'casual'], ['beach', 'school', 'picnic'], {'tuck': True}, ['sky', 'navy']),
  'splashShorts': ('bottom', 'Scallop high-waist shorts', 'rare', ['cute', 'casual'], ['beach', 'picnic', 'travel'], {}, ['white']),
  'splashSwim': ('dress', 'Lemon gingham swim dress', 'super', ['cute'], ['beach', 'picnic', 'party'], {}, ['lemon']),
  'splashJelly': ('shoes', 'Star jelly sandals', 'rare', ['cute', 'y2k'], ['beach', 'travel', 'picnic'], {}, ['lav']),
  'splashMelon': ('bag', 'Watermelon tote', 'super', ['cute'], ['beach', 'picnic', 'travel'], {}, ['melon', 'green']),
  'splashFloat': ('other', 'Sprinkle donut float', 'super', ['cute'], ['beach', 'party'],   # hold: tay cầm phao giữ buông khi chụp (như đũa Candy), phao không bay lên mặt
                  {'hold': {'arm': [[28, 54], [26, 67.2], [24.7, 78.9]], 'hand': [24.7, 83.3]}}, ['pink']),
  'splashAnklet': ('bracelet', 'Shell anklet', 'rare', ['boho', 'cute'], ['beach', 'travel'], {}, ['pink']),
}
def bbox(parts):
    xs = [x for _, _, g, _ in parts for x, _ in g]; ys = [y for _, _, g, _ in parts for _, y in g]
    return min(xs), min(ys), max(xs), max(ys)
def js(v): return json.dumps(v).replace('{"', '{ ').replace('": ', ': ').replace(', "', ', ').replace('}', ' }') if isinstance(v, dict) else json.dumps(v)
CH = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!#$%&*+=?@'
def write():
    fams = list(PAL); KEY = {}; i = 0
    for f in fams:
        for s in range(6): KEY[f + str(s)] = CH[i]; i += 1
    L = ['// Set giới hạn Beach Day "Sunny Splash". Vẽ lại 11/12/2026 từ tờ tham-khao/lo-trinh/ve-lai/splash.png (đồ mặc sẵn trên người xám).',
         '// Sinh bằng thiet-ke/pixel-hoa/thu-splash/dung.py; sửa ở đó rồi chạy lại, đừng sửa tay ở đây. Cách vẽ ở do/pixel.js.',
         'import { pixelItem } from "../pixel.js";', 'import { capHair } from "../dau.js";', 'import { tag } from "../../the.js";', '',
         '// bảng màu: 0 viền · 1 bóng đậm · 2 bóng · 3 gốc · 4 sáng · 5 lóa', 'const PAL = {']
    for f in fams: L.append(f'  {f}: [' + ', '.join(f'"{c}"' for c in PAL[f]) + '],')
    L += ['};', 'const KEY = {']
    for f in fams: L.append('  ' + ', '.join(f'{json.dumps(KEY[f + str(s)])}: "{f}{s}"' for s in range(6)) + ',')
    L += ['};', 'const T = (rarity, styles, themes) => tag(rarity, ["seasonal", ...styles], themes);', 'const SET = { set: "splash" };', '']
    for k, parts in ITEMS.items():
        slot, name, rar, sty, th, ex, rc = META[k]
        ex = dict(ex)
        if slot in ('other', 'bracelet', 'glasses', 'hat', 'bag'):   # khung ảnh nhỏ theo hình mới (vuông, đệm)
            x0, y0, x1, y1 = bbox(parts)
            if parts[0][0] == 'hand':   # đồ cầm tay: lúc đứng nằm ở bàn tay thật (47.3, 83.3), không phải bàn tay cũ (51, 90.5)
                x0, y0, x1, y1 = x0, y0 - 7, x1, y1 - 7
            s = max(x1 - x0, y1 - y0) + 5; cx, cy = (x0 + x1) // 2, (y0 + y1) // 2
            ex['crop'] = [max(0, cx - s // 2), max(0, cy - s // 2), s, s]
        exs = ''.join(f'{a}: {js(b)}, ' for a, b in ex.items())
        L.append(f'export const {slot} = {{')
        L.append(f'  {k}: {{ name: {json.dumps(name)}, ...SET, {exs}tags: T("{rar}", {json.dumps(sty)}, {json.dumps(th)}),')
        L.append(f'    ...pixelItem({{ pal: PAL, key: KEY, recolor: {json.dumps(rc)}, parts: [')
        for mode, grp, g, e2 in parts:
            xs = [p[0] for p in g]; ys = [p[1] for p in g]; x0, y0 = min(xs), min(ys)
            extra = ''.join(f', {a}: {b}' if b == 'capHair' else f', {a}: {json.dumps(b)}' for a, b in e2.items())
            gp = f', group: "{grp}"' if grp else ''
            L.append(f'    {{ mode: "{mode}"{gp}{extra}, grid: {{ at: [{x0}, {y0}], rows: [')
            for y in range(y0, max(ys) + 1):
                r = ''.join(KEY[g[(x, y)][0] + str(g[(x, y)][1])] if (x, y) in g else ' ' for x in range(x0, max(xs) + 1)).rstrip()
                L.append('      ' + json.dumps(r) + ',')
            L.append('    ] } },')
        L += ['    ] }) },', '};', '']
    open(OUT, 'w').write('\n'.join(L))
    print('ghi', os.path.relpath(OUT))
    for k, parts in ITEMS.items():
        x0, y0, x1, y1 = bbox([p for p in parts if p[0] != 'arm']); print(f'  {k}: x {x0}–{x1}, y {y0}–{y1}')
write()
