# python3 drive2.py cfg.json [ten]: cắt, tô vùng thừa (poly), kéo dãn từng đoạn dọc, dọn, ép màu
import json, sys, subprocess, os, re
from PIL import Image, ImageDraw
c=json.load(open(sys.argv[1])); D=c['dir']; os.makedirs(D,exist_ok=True)
P='/home/user/clair-minicorner/thiet-ke/pixel-hoa'
s=open(c['setjs']).read(); b=s[s.index('const PAL'):s.index('};',s.index('const PAL'))]
json.dump({k:json.loads('['+v+']') for k,v in re.findall(r'(\w+): \[([^\]]*)\]',b)},open(D+'set.json','w'))
sheet=Image.open(c['sheet']).convert('RGB'); BG=(0,255,0)
for it in c['items']:
    n=it['name']
    if len(sys.argv)>2 and n not in sys.argv[2:]: continue
    sh=sheet.copy(); d=ImageDraw.Draw(sh)
    for poly in it.get('erase',[]):
        col=tuple(int(poly[0][i:i+2],16) for i in (1,3,5)) if isinstance(poly[0],str) else BG
        pts=[tuple(p) for p in (poly[1:] if isinstance(poly[0],str) else poly)]
        d.polygon(pts,fill=col)
        if it.get('mirrorErase'):
            cx=it['mirrorErase']; d.polygon([(2*cx-x,y) for x,y in pts],fill=col)
    x0,y0,x1,y1=it['box']; im=sh.crop(it['box'])
    if it.get('flood',1):   # nền tờ -> xanh lá thuần, để don.py không ăn mất vải trắng/nhạt
        W_,H_=im.size
        for p in [(x,0) for x in range(0,W_,3)]+[(x,H_-1) for x in range(0,W_,3)]+[(0,y) for y in range(0,H_,3)]+[(W_-1,y) for y in range(0,H_,3)]:
            if im.getpixel(p)!=BG and sum(abs(a-b) for a,b in zip(im.getpixel(p),(250,233,234)))<40: ImageDraw.floodfill(im,p,BG,thresh=it.get('thresh',14))
    if 'seg' in it:   # [[y đầu (toạ độ tờ), hệ số], ...] mỗi đoạn tới đoạn sau
        segs=it['seg']; parts=[]
        for k,sg in enumerate(segs):
            ya,f=sg[0],sg[1]; hx=sg[2] if len(sg)>2 else 1
            yb=segs[k+1][0] if k+1<len(segs) else y1
            p=im.crop((0,ya-y0,im.width,yb-y0)); parts.append(p.resize((round(p.width*hx),round(p.height*f)),Image.BICUBIC))
        top=im.crop((0,0,im.width,segs[0][0]-y0)); parts.insert(0,top)
        H=sum(p.height for p in parts); WW=max(p.width for p in parts); o=Image.new('RGB',(WW,H),(0,255,0)); yy=0
        for p in parts: o.paste(p,((WW-p.width)//2,yy)); yy+=p.height
        im=o
    im.save(D+n+'_src.png')
    args=['python3',P+'/don.py',D+n+'_src.png',D+n+'_d.png','--vat',str(it['vat'])]+it.get('don',[])
    r=subprocess.run(args,capture_output=True,text=True)
    if r.returncode: print(r.stderr); continue
    r2=subprocess.run(['python3',P+'/ep-mau.py',D+n+'_d.png',D+'set.json',D+n+'.json','--ho',it['ho'],'--vien','--xem',D+n+'_e.png'],capture_output=True,text=True)
    if r2.returncode: print(r2.stderr); continue
    dd=json.load(open(D+n+'.json')); print(n, max(map(len,dd['rows'])), 'x', len(dd['rows']), r2.stdout.splitlines()[0][:80])
