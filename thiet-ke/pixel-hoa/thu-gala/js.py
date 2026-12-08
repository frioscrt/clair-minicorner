import json
d=json.load(open('/tmp/lt/grids.json')); G=d['grids']; KEY=d['key']; PAL=d['pal']
used=set(c for k,(x,y,r) in G.items() for row in r for c in row if c!=' ')
fams=[f for f in PAL if any(KEY[c].startswith(f) for c in used)]
def grid(k, mirror=True):
    x,y,r=G[k]
    body='\n'.join('      "%s",'%row for row in r)
    return '{ at: [%d, %d]%s, rows: [\n%s\n    ] }'%(x,y,', mirror: true' if mirror else '',body)
I=[ # (ô, mã, tên, hiếm, styles, themes, extra, recolor, parts)
 ('hat','galaTiara','Floating lantern tiara','super',['elegant'],['party','wedding'],'{}','[]',[('body','',"hat",'head',True)]),
 ('dress','galaGown','Firework night ball gown','super',['elegant'],['party','wedding'],'{}','["navy", "plum"]',[('body','',"dress",'gown',True)]),
 ('back','galaCape','Starlit sheer cape','super',['elegant'],['party','wedding'],'{}','["veil"]',[('body','back',"cape",'cape',True)]),
 ('necklace','galaChoker','Sea-glass drop choker','rare',['elegant'],['party','date'],'{}','[]',[('body','',"necklace",'neck',True)]),
 ('earrings','galaLanterns','Tiny lantern earrings','rare',['cute','elegant'],['party','date'],'{}','[]',[('body','',"earrings",'ear',True)]),
 ('bracelet','galaCuff','Gold ribbon cuff','rare',['elegant'],['party','wedding'],'{}','[]',[('body','',"bracelet",'brace',False)]),
 ('shoes','galaHeels','Glass star heels','super',['elegant','cute'],['party','wedding'],'{}','[]',[('body','',"shoes",'shoes',True)]),
 ('bag','galaClutch','Lantern glow clutch','super',['cute','elegant'],['party','date'],'{ crop: [0, 68, 32, 32] }','[]',[('body','',"bag",'bag',False)]),
 ('other','galaWand','Lantern star wand','super',['elegant'],['party','wedding'],'{ hold: { arm: [[28, 54], [17.5, 69], [20, 59.5]], hand: [20.5, 56] }, crop: [24, 26, 40, 44] }','[]',[('hand','afterHair',"wand",'hand',False)]),
]
o=['// Set gacha ĐẶC BIỆT "Lantern Tide Gala" (tờ 39: tham-khao/lo-trinh/39-set-lantern-tide-gala.jpg). Không phải 8 set thường niên.',
'// Đầm, áo choàng, vương miện qua dây chuyền thiet-ke/pixel-hoa/ rồi chỉnh tay; 6 món nhỏ vẽ tay từng điểm ảnh (do/pixel.js).',
'import { pixelItem } from "../pixel.js";','import { tag } from "../../the.js";','',
'// 0 viền · 1 bóng đậm · 2 bóng · 3 gốc · 4 sáng · 5 lóa','const PAL = {']
for f in fams: o.append('  %s: [%s],'%(f,', '.join('"%s"'%h for h in PAL[f])))
o+=['};','const KEY = {']
for f in fams: o.append('  '+', '.join('%s: "%s"'%(c,v) for c,v in KEY.items() if v[:-1]==f)+',')
o+=['};','const T = (rarity, styles, themes) => tag(rarity, ["fantasy", ...styles], themes);',
'const SET = { set: "gala" };',
'const item = (name, rarity, styles, themes, extra, def) => ({ name, ...SET, ...extra, tags: T(rarity, styles, themes), ...pixelItem({ pal: PAL, key: KEY, ...def }) });','']
by={}
for it in I: by.setdefault(it[0],[]).append(it)
for slot,its in by.items():
    o.append('export const %s = {'%slot)
    for s,id,name,r,st,th,ex,rc,parts in its:
        o.append('  %s: item("%s", "%s", %s, %s, %s, { %sparts: ['%(id,name,r,json.dumps(st).replace('","','", "'),json.dumps(th).replace('","','", "'),ex,('recolor: %s, '%rc) if rc!='[]' else ''))
        for mode,when,grp,k,mir in parts:
            o.append('    { mode: "%s"%s%s, group: "%s", grid: %s },'%(mode,', when: "%s"'%when if when else '',', side: "R"' if mode=='hand' else '',grp,grid(k,mir)))
        o.append('  ] }),')
    o.append('};'); o.append('')
open('/home/user/clair-minicorner/games/fashionista/do/set/lantern-tide-gala.js','w').write('\n'.join(o))
