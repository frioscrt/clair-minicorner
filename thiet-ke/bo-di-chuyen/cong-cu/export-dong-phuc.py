import sys,pickle,json; sys.path.insert(0,'/tmp/cm/py')
import step3 as S3
S=S3.S
CH="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*+=?!<>~^"
key={}; inv={}
def ch(v):
    v=tuple(v)
    if v not in inv: c=CH[len(inv)]; inv[v]=c; key[c]=list(v)
    return inv[v]
FW=128; faceX=82   # tóc bay khi chạy dài ~80 ô sau mặt: khung 128, giữa x 64 trùng giữa người đứng
out={}
for sh,n in (('walk',8),('run',6)):
    ks=[f'{sh}{i}' for i in range(n)]; g=S3.ground(ks); fr=[]
    for k in ks:
        # mỗi khung tự chạm đất (khung Up trên tờ nhấc cả người); khung Float nhấc 5 ô (tờ nhấc ~20 ô, quá cao)
        px=S3.place(k,S3.ground([k])+(5*S['frames'][k]['s'] if k in ('run2','run5') else 0),faceX)
        px={p:v for p,v in px.items() if 0<=p[0]<FW and 0<=p[1]<144}
        ys=[p[1] for p in px]; y0,y1=min(ys),max(ys)
        rows=[''.join(ch(px[(x,y)]) if (x,y) in px else ' ' for x in range(FW)).rstrip() for y in range(y0,y1+1)]
        fr.append({'y':y0,'rows':rows})
    out[sh]=fr
pal=S['pal']
js=["// Hình đi / chạy góc nghiêng của Lina mặc đồng phục (09/12). TỰ SINH, đừng sửa tay.",
"// Nguồn: tham-khao/bo-di-chuyen/dong-phuc-di.jpg (8 khung đi), nhìn sang phải. dong-phuc-chay.jpg (6 khung chạy).",
"// Cách làm: cắt người khỏi thẻ, chấm theo lưới (mỗi ô lấy màu nhiều nhất), da / tóc / mắt lưu theo vai màu",
"// (s, h, e + sắc 0–5 như ramp() của hd.js) để đổi theo người chơi; màu đồ giữ màu tờ ref (PAL). Dụng cụ: thiet-ke/bo-di-chuyen/.",
"// Khung rộng FW = 128 (tóc bay khi chạy không vừa 72), giữa khung x = 64 trùng giữa người đứng; chân chạm y = 139.",
f"export const FW = {FW};",
"export const PAL = "+json.dumps(pal)+";",
"export const KEY = "+json.dumps(key)+";",
"export const WALK = "+json.dumps(out['walk'],ensure_ascii=False).replace('{"y"','\n  {"y"')+";",
"export const RUN = "+json.dumps(out['run'],ensure_ascii=False).replace('{"y"','\n  {"y"')+";",""]
open(sys.argv[1],'w').write('\n'.join(js))
print(len(key),'ký tự')
