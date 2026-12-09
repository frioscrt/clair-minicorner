import sys,json; sys.path.insert(0,'/tmp/cm/py'); sys.path.insert(0,'/home/user/clair-minicorner/thiet-ke/pixel-hoa')
from mau import ramp
import step3 as S3
I={k:{(a,b):c for a,b,c in v} for k,v in json.load(open('/tmp/cm/items.json')).items()}
OFF={'top':(-13,4),'top_arm':(-13,4),'bottom':(-14,-1),'shoes':(-14,-1),'bag':(-13,2)}
pal=S3.S['pal']
used=sorted({c for v in I.values() for c in v.values()})
CH="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
ch={c:CH[n] for n,c in enumerate(used)}
def grid(cells, dx, dy, keep=lambda X,Y:True):
    P={(i+dx,j+dy):c for (i,j),c in cells.items() if keep(i+dx,j+dy) and 0<=i+dx<72 and 0<=j+dy<144}
    xs=[p[0] for p in P]; ys=[p[1] for p in P]; x0,y0=min(xs),min(ys)
    rows=[''.join(ch[P[(x,y)]] if (x,y) in P else ' ' for x in range(x0,max(xs)+1)).rstrip() for y in range(y0,max(ys)+1)]
    return x0,y0,rows
def js_grid(g, ind):
    x0,y0,rows=g; pad=' '*ind
    return f'{{ at: [{x0}, {y0}], rows: [\n'+''.join(f'{pad}  {json.dumps(r)},\n' for r in rows)+f'{pad}] }}'
top=grid(I['top'],*OFF['top'],keep=lambda X,Y:Y>=56)
arm=grid(I['top_arm'],*OFF['top_arm'],keep=lambda X,Y:X<36)
bot=grid(I['bottom'],*OFF['bottom'])
sho=grid(I['shoes'],*OFF['shoes'])
bag=grid(I['bag'],*OFF['bag'])
L=[]
L.append('// Set "Comfy Move" (09/12): bộ đồ ChatGPT thiết kế cho Lina đi làm, đi phiêu lưu (tờ tham-khao/bo-di-chuyen/to-1-xoay.jpg, ô Front).')
L.append('// Áo khoác hồng + áo thun kem, quần túi hộp be, giày thể thao hồng, túi đeo chéo. TỰ SINH bằng thiet-ke/bo-di-chuyen/ (cắt thẳng từ tờ,')
L.append('// chấm theo lưới, mỗi màu của tờ là một họ màu riêng, sắc 3 = đúng màu tờ). Không nằm trong kho (hidden: không bán, không thưởng),')
L.append('// chỉ mặc qua thẻ set trong My closet (bo-di-chuyen.js). Đi / chạy dùng hình góc nghiêng riêng ở bo-di-chuyen-hinh.js.')
L.append('import { pixelItem } from "../pixel.js";')
L.append('import { tag } from "../../the.js";\n')
L.append('const PAL = {')
for c in used: L.append(f'  k{c}: {json.dumps(ramp(pal[c]))},')
L.append('};')
L.append('const KEY = { '+', '.join(f'{ch[c]}: "k{c}3"' for c in used)+' };')
L.append('const SET = { set: "comfyMove", hidden: true };')
L.append('const item = (name, styles, themes, def) => ({ name, ...SET, tags: tag("common", styles, themes), ...pixelItem({ pal: PAL, key: KEY, ...def }) });\n')
L.append('export const top = {')
L.append('  comfyJacket: item("Comfy crop jacket", ["casual", "y2k"], ["travel"], { parts: [')
L.append('    { mode: "body", group: "top", grid: '+js_grid(top,4)+' },')
L.append('    { mode: "arm", group: "sleeve", grid: '+js_grid(arm,4)+' },')
L.append('  ] }),\n};')
L.append('export const bottom = {')
L.append('  comfyCargo: item("Comfy cargo pants", ["casual", "street"], ["travel"], { parts: [')
L.append('    { mode: "body", group: "bottom", underArm: true, grid: '+js_grid(bot,4)+' },')
L.append('  ] }),\n};')
L.append('export const shoes = {')
L.append('  comfySneaker: item("Comfy sneakers", ["casual", "sporty"], ["travel"], { parts: [')
L.append('    { mode: "body", group: "shoes", grid: '+js_grid(sho,4)+' },')
L.append('  ] }),\n};')
L.append('export const bag = {')
L.append('  comfyBag: item("Comfy crossbody bag", ["casual", "cute"], ["travel"], { parts: [')
L.append('    { mode: "body", group: "bag", grid: '+js_grid(bag,4)+' },')
L.append('  ] }),\n};')
open(sys.argv[1],'w').write('\n'.join(L)+'\n')
