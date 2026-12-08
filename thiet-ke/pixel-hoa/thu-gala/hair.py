import math
bow=['   VV    VV', '  VvwV  VwvV', ' VvwwVzzVwwvV', ' VvwwzGJzwwvV', '  VvVzGgzVvV', '   VVxzzxVV', '   VxXXxxXV', '  VxXxxxxxV', '  VxXxxzxxV', '  VxXxzjzxwV', ' VxXxxxzxxwV', ' VxXxxxxxxwV', ' VxXxxxxxxwwV', 'VxXxzxxxxxwwV', 'VxXzjzxxxxwwV', 'VxxxzxxxxzwwV', 'VxxxxxxxzjzwV', 'VxxxxwVxxzxwV', 'VxxwwV VxxwwV', ' VVVV   VVVV']
g=[list(r.ljust(24)) for r in bow]+[[' ']*24 for _ in range(100)]
# dây hạt vàng uốn chữ S trên lọn tóc hai bên (như tờ ref)
for y in range(36,84):
    x=int(round(12+4.5*math.sin((y-34)/7.5)))
    if y%3==0: g[y][x]='G'; g[y][x+1]='j'; g[y-1][x]='u'
    else: g[y][x]='u'
    if y%12==0: g[y-1][x]='J'; g[y][x-1]='G'; g[y+1][x]='G'
while g and not ''.join(g[-1]).strip(): g.pop()
rows=[''.join(r) for r in g]
rows='\n'.join('      "%s",'%x.rstrip() for x in rows)
f='/home/user/clair-minicorner/games/fashionista/do/set/lantern-tide-gala.js'
s=open(f).read()
s=s.replace('import { tag } from "../../the.js";','import { tag } from "../../the.js";\nimport { hair as HAIR, wavyFront, GALA_BANGS } from "../toc.js";')
add='''// Kiểu tóc riêng của set (Clair dặn 08/12: set đặc biệt có kèm kiểu tóc). Dáng tóc dùng lại "Wavy Long" (mái riêng GALA_BANGS ở do/toc.js) nên đổi màu tóc được như mọi kiểu;
// phần riêng là đồ cài (nơ voan to có đuôi rủ hai bên + dây hạt vàng uốn chữ S trên lọn tóc), vẽ từng điểm ảnh, không đổi theo màu tóc.
const galaDeco = pixelItem({ pal: PAL, key: KEY, parts: [
  { mode: "body", group: "deco", grid: { at: [1, 18], mirror: true, rows: [
%s
  ] } },
] });
export const hair = {
  galaWaves: { name: "Lantern tide waves", ...SET, tags: tag("super", ["fantasy", "elegant"], ["party", "wedding"]),
    ties: HAIR.wavyLong.ties, back: HAIR.wavyLong.back, front: wavyFront(GALA_BANGS), deco: (cv) => galaDeco.draw(cv) },
};

''' % rows
s=s.replace('export const hat = {', add+'export const hat = {',1)
open(f,'w').write(s)
