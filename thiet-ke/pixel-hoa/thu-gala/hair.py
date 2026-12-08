import math
bow=[" VV  z  VV ","VxwVzjzVwxV","VxwwGJGwwxV","VxwVzGzVwxV"," VV zuz VV ","   Vw wV   ","  Vw   wV  ","  V     V  "]
rows=list(bow)
for r in range(8,64):
    off=round(1.5*math.sin(r/4)); col=3+off
    rows.append(' '*col+('j' if r%3==0 else ('G' if r%3==1 else 'u')))
rows='\n'.join('      "%s",'%x.rstrip() for x in rows)
f='/home/user/clair-minicorner/games/fashionista/do/set/lantern-tide-gala.js'
s=open(f).read()
s=s.replace('import { tag } from "../../the.js";','import { tag } from "../../the.js";\nimport { hair as HAIR } from "../toc.js";')
add='''// Kiểu tóc riêng của set (Clair dặn 08/12: set đặc biệt có kèm kiểu tóc). Dáng tóc dùng lại "Wavy Long" nên đổi màu tóc được như mọi kiểu;
// phần riêng là đồ cài (nơ voan sao vàng hai bên + dây hạt vàng luồn trong tóc), vẽ từng điểm ảnh, không đổi theo màu tóc.
const galaDeco = pixelItem({ pal: PAL, key: KEY, parts: [
  { mode: "body", group: "deco", grid: { at: [12, 18], mirror: true, rows: [
%s
  ] } },
] });
export const hair = {
  galaWaves: { name: "Lantern tide waves", ...SET, tags: tag("super", ["fantasy", "elegant"], ["party", "wedding"]),
    ties: HAIR.wavyLong.ties, back: HAIR.wavyLong.back, front: HAIR.wavyLong.front, deco: (cv) => galaDeco.draw(cv) },
};

''' % rows
s=s.replace('export const hat = {', add+'export const hat = {',1)
open(f,'w').write(s)
