import json, math
from PIL import Image
PAL = {
 "M":"#2f6a5a","m":"#5aa890","n":"#8fdcc0","N":"#ccf4e2",
 "P":"#a4506e","p":"#e0708f","q":"#ff9fb8","Q":"#ffd3de",
 "L":"#6e5a9a","l":"#9a84d0","v":"#c9b6ff","V":"#ece4ff",
 "S":"#4e5274","s":"#8a90b0","t":"#c8d0e2","T":"#eef2fa",
 "Y":"#a8783a","y":"#ecbc4e","u":"#ffd86b","U":"#fff2c0",
 "B":"#5e3a2e","b":"#8a5a3c","c":"#b9805a","C":"#dca474",
 "W":"#34508a","w":"#7fb0f0","x":"#dcefff",
 "E":"#9c7a7e","e":"#efe0d0","f":"#fff6ea","F":"#ffffff",
 "G":"#8a5a2e","g":"#d99a3a","h":"#ffcf5a","H":"#fff6c8","#":"#5a3a4a",
 # thêm riêng cho bộ icon trend
 "X":"#5f8fdc","Z":"#b4d6fa",
 "A":"#2f6a4a","a":"#3d9a60","z":"#5bbf7f","I":"#a8e6a0",
 "O":"#5e2e4a","o":"#8a4a6a","R":"#a8607f","r":"#c888a8",
 "D":"#2a6574","d":"#2f8290","i":"#3aa3b0","1":"#79cfd3",
}
FAM = {"mint":"MmnN","pink":"Ppq Q".replace(" ",""),"lav":"LlvV","silver":"SstT","butter":"YyuU","brown":"BbcC",
       "blue":"WXwZ","cream":"EefF","brass":"GghH","green":"AazI","plum":"OoRr","teal":"Ddi1"}
class Ic:
  def __init__(s): s.g=[["."]*16 for _ in range(16)]
  def layer(s, mask, fam, flat=False):
    o,sh,b,l = FAM[fam]; m=set(mask)
    for (x,y) in m:
      if not(0<=x<16 and 0<=y<16): continue
      if any((x+dx,y+dy) not in m for dx,dy in((1,0),(-1,0),(0,1),(0,-1))): c=o
      elif flat: c=b
      elif (x+2,y) not in m or (x,y+2) not in m: c=sh
      elif (x-2,y) not in m or (x,y-2) not in m: c=l
      else: c=b
      s.g[y][x]=c
    return s
  def px(s, pts, ch):
    for x,y in pts:
      if 0<=x<16 and 0<=y<16: s.g[y][x]=ch
    return s
  def stamp(s,x0,y0,lines):
    for j,r in enumerate(lines):
      for i,ch in enumerate(r):
        if ch!="." and 0<=x0+i<16 and 0<=y0+j<16: s.g[y0+j][x0+i]=ch
    return s
  def rows(s): return ["".join(r) for r in s.g]
def spans(y0, rows):
  out=[]
  for j,r in enumerate(rows):
    if isinstance(r,tuple): r=[r]
    for a,b in r: out+= [(x,y0+j) for x in range(a,b)]
  return out
def circ(cx,cy,r,ry=None):
  ry=ry or r
  return [(x,y) for y in range(16) for x in range(16) if ((x+.5-cx)/r)**2+((y+.5-cy)/ry)**2<=1]
def minus(a,b): b=set(b); return [p for p in a if p not in b]
I={}
# ---- tờ 1: style ----
I["casual"]=Ic().layer(spans(2,[[(4,7),(9,12)],(2,14),(1,15),(0,16),(0,16)]+[(3,13)]*6),"blue").stamp(5,6,["qq.qq","qQqqq",".qqq.","..q.."]).px([(7,2),(8,2)],".").rows()
I["cute"]=(Ic().layer(spans(0,[[(2,5),(11,14)]]+[[(1,6),(10,15)]]*6+[[(2,6),(10,14)],[(3,6),(10,13)]]),"cream")
  .px([(3,y) for y in range(2,7)]+[(12,y) for y in range(2,7)],"Q").px([(4,y) for y in range(3,7)]+[(11,y) for y in range(3,7)],"q")
  .stamp(2,8,["PPP......PPP","PqqPP..PPqqP","PqQqqPPqqQqP","PqqqPpqPqqqP","PqqPPPPPPqqP","PPP......PPP"]).rows())
off=Ic().layer(spans(3,[(3,13),(1,15)]+[(0,16)]*10),"lav")
off.stamp(3,2,[".EE....EE.","EFFE..EFFE",".LEFppFEL.","..LEpqEL..","..lLpqLl..","..l.pq.l..","..l.qp.l..","..l..p.l.."])
off.px([(2,13),(13,13)],"h")
I["office"]=off.rows()
sp=Ic().layer(spans(3,[(2,7),(1,8),(1,10),(1,12),(1,14),(0,15),(0,16)]),"mint")
sp.layer(spans(10,[(0,16),(0,16),(1,15)]),"cream").px([(3,4),(4,4),(3,5)],"M").px([(6,5),(8,6),(10,7)],"F").px([(5,7),(5,8),(6,9),(4,9)],"f")
I["sporty"]=sp.rows()
vi=Ic().layer(spans(3,[[(2,6)],(1,15)]+[(0,16)]*8+[(1,15)]),"cream")
vi.layer(circ(8,8.5,4.2),"silver").layer(circ(8,8.5,2.3),"plum").px([(7,7)],"F").px([(8,8)],"r")
vi.px([(2,6),(3,6),(4,6)],"u").stamp(11,5,["##","#x"]).px([(0,8),(0,9),(0,10)],"c")
I["vintage"]=vi.rows()
bo=Ic().layer(circ(8,6.5,6.2,5.8),"butter").layer(circ(8,6.5,2.8),"brown").px([(7,5)],"C")
bo.px([(3,2),(12,2),(3,10),(12,10),(8,0)],".").px([(8,1),(2,6),(13,6),(8,12)],"Y")
bo.layer(circ(3.5,12,3,1.7),"green").layer(circ(12.5,12,3,1.7),"green").px([(2,12),(12,12)],"I")
bo.layer(spans(13,[(2,14),(1,15)]),"brown",True).px([(x,13) for x in range(3,14,2)]+[(x,14) for x in range(2,15,2)],"C")
I["boho"]=bo.rows()
st=Ic().layer(spans(3,[(6,10),(4,12),(3,13),(2,14)]+[(1,15)]*5),"plum")
st.layer(spans(7,[(1,7),(1,7)]),"plum",True).stamp(2,8,["#####","#t#t#"]).px([(1,7),(1,8),(1,9)],"O")
st.stamp(9,5,[".h.","hHh",".h."]).px([(8,2),(7,2)],"O")
st.layer(spans(12,[(1,15)]),"plum",True).px([(x,12) for x in range(1,15)],"O")
I["street"]=st.rows()
y2=Ic().layer(circ(6.5,9,6.5),"silver").layer(circ(6.5,9,1.8),"silver")
y2.px([(4,5),(5,4),(3,6),(2,7)],"q").px([(5,5),(6,4),(4,6),(3,7)],"V").px([(9,12),(10,11),(8,13)],"N").px([(10,12),(9,13),(11,11)],"U").px([(6,9)],"F")
y2.stamp(10,0,["PP..PP","PqPPqP","PQqpqP","PqPPqP","PP..PP"])
I["y2k"]=y2.rows()
el=Ic().layer(minus(circ(8,11.5,4.5),circ(8,11.5,2.4)),"brass")
el.layer(spans(1,[(5,11),(4,12),(5,11),(6,10),(7,9)]),"blue").px([(6,2),(7,2)],"F").px([(8,2),(9,2)],"x")
el.stamp(0,3,[".h.","hHh",".h."]).stamp(13,5,[".h.","hHh",".h."])
I["elegant"]=el.rows()
# ---- tờ 2: dịp + phụ ----
da=Ic().layer(spans(2,[[(2,5),(7,10)],(1,11),(1,11),(1,11),(2,10),(3,9),(4,8),(5,7)]),"pink").px([(3,4),(3,3)],"F")
da.layer(spans(7,[[(8,10),(12,14)],(7,15),(7,15),(8,14),(9,13),(10,12)]),"lav").px([(9,9)],"F")
da.stamp(12,0,[".h.","hHh",".h."])
I["date"]=da.rows()
be=Ic().layer(spans(1,[(5,11),(3,13),(2,14),(1,15),(1,15)]),"pink")
be.px([(x,y) for y in range(2,6) for x in (5,6,10,11) if be.g[y][x] not in "P"],"f").px([(1,6),(4,6),(7,6),(10,6),(13,6)],"P").px([(x,6) for x in (2,3,5,6,8,9,11,12,14)],".")
be.layer(spans(6,[(7,9)]*7),"brown",True)
be.layer(spans(11,[[(1,5),(10,14)],(0,16),(0,16),(0,16)]),"blue").px([(2,11),(11,11),(5,12)],"x")
I["beach"]=be.rows()
def tri(P):
  (x1,y1),(x2,y2),(x3,y3)=P
  def sd(ax,ay,bx,by,cx,cy): return (ax-cx)*(by-cy)-(bx-cx)*(ay-cy)
  out=[]
  for y in range(16):
    for x in range(16):
      px,py=x+.5,y+.5; d1=sd(px,py,x1,y1,x2,y2); d2=sd(px,py,x2,y2,x3,y3); d3=sd(px,py,x3,y3,x1,y1)
      if not((d1<0 or d2<0 or d3<0) and (d1>0 or d2>0 or d3>0)): out.append((x,y))
  return out
pa=Ic().layer(tri([(0.5,15.5),(4,5),(11,12)]),"pink").px([(4,8),(5,10),(7,11),(3,11)],"Q").px([(6,7),(8,9)],"u")
pa.stamp(5,0,["..V....h..","......hHh.","N..q...h..","....w...q.","..U...N...","........U.",".......w.q","......q..."]).px([(10,7),(11,6),(12,7),(13,6),(14,7)],"p")
I["party"]=pa.rows()
sc=Ic().layer(spans(1,[(6,10),[(5,7),(9,11)]]),"lav",True).px([(x,1) for x in range(6,10)]+[(5,2),(10,2)],"L")
sc.layer(spans(3,[(3,13)]+[(2,14)]*9+[(3,13)]),"lav").layer(spans(9,[(4,12)]*3),"lav")
sc.stamp(6,5,["qq.qq","qQqqq",".qqq.","..q.."]).stamp(11,6,["...p","..uh",".uh.","yu..","Y..."])
I["school"]=sc.rows()
pi=Ic().layer(minus(circ(8,6,5.5,5),circ(8,6,4,3.8)),"brown")
pi.layer(spans(6,[(1,15)]+[(2,14)]*7),"butter").px([(x,y) for y in range(8,13) for x in range(3,13) if (x+y)%3==0],"y")
pi.layer(spans(6,[(4,12),(5,11),(6,10),(7,9)]),"pink").px([(6,7),(8,7)],"F").px([(5,6),(9,6)],"Q")
pi.stamp(10,1,["P.P","qpq","P.P"])
I["picnic"]=pi.rows()
co=Ic().layer([(x,y) for x in range(16) for y in range(16) if abs((x+y)-14)<=2.2 and 2<=x<=9 and 6<=y<=14],"pink")
co.layer(circ(10.5,5,3.8),"lav").px([(x,y) for y in range(3,7) for x in range(9,13) if (x+y)%2==0],"V").px([(13,0),(14,1),(15,0)],"h")
co.stamp(12,8,["..qq","..qP",".P.P","qq.P","qq.."])
I["concert"]=co.rows()
tv=Ic().layer(spans(1,[(5,11),[(5,7),(9,11)]]),"silver",True).px([(x,1) for x in range(5,11)]+[(5,2),(10,2)],"S")
tv.layer(spans(3,[(2,14)]*10),"butter").px([(4,y) for y in range(5,12)]+[(11,y) for y in range(5,12)],"y")
tv.stamp(6,6,["..L.","LvvL",".vL.","..L."]).px([(2,14),(3,14),(12,14),(13,14)],"#")
I["travel"]=tv.rows()
iv=Ic().layer(minus(spans(1,[(5,11),(5,11),(4,12)]),spans(2,[(7,9),(6,10)])),"plum",True)
iv.layer(spans(4,[(1,15)]*9),"plum").px([(x,8) for x in range(2,14)],"o").stamp(7,7,["GG","hg"]).stamp(13,0,[".h.","hHh",".h."])
I["interview"]=iv.rows()
sb=Ic().layer(circ(8,8,7),"cream").stamp(6,6,[".ii.","iDDi","iddi",".ii."])
sb.stamp(6,1,["iiii",".dd."]).stamp(1,6,["i.","id","id","i."]).stamp(13,6,[".i","di","di",".i"]).stamp(3,11,["d.","ii","ii"]).stamp(11,11,[".d","ii","ii"]).px([(4,4),(5,3)],"F")
I["sports"]=sb.rows()
I["life"]=Ic().layer(spans(2,[[(2,6),(10,14)],[(1,7),(9,15)],(0,16),(0,16),(0,16),(1,15),(2,14),(3,13),(4,12),(5,11),(6,10),(7,9)]),"pink").px([(3,4),(3,5),(4,4)],"F").rows()
r=Ic().layer(circ(8,8,7.5),"teal").stamp(3,5,[".........F",  "........FF",".F.....FF.","FF....FF..",".FF..FF...","..FFFF....","...FF....."])
I["right"]=r.rows()
w=Ic().layer(circ(8,8,7.5),"pink").stamp(4,4,["FF....FF","FFF..FFF",".FFFFFF.","..FFFF..","..FFFF..",".FFFFFF.","FFF..FFF","FF....FF"])
I["wrong"]=w.rows()
json.dump({"pal":{k:v for k,v in PAL.items() if k in "XZAazIOoRrDdi1"},"icons":I},open("/tmp/ve/icons.json","w"))
# preview: mỗi icon x12 + cỡ thật x3
names=list(I); W=len(names)
im=Image.new("RGB",(6*220,((W+5)//6)*230),"#fff6ea")
from PIL import ImageDraw
d=ImageDraw.Draw(im)
for k,n in enumerate(names):
  ox,oy=(k%6)*220+10,(k//6)*230+10
  for y,row in enumerate(I[n]):
    for x,ch in enumerate(row):
      if ch!=".": d.rectangle([ox+x*12,oy+y*12,ox+x*12+11,oy+y*12+11],fill=PAL[ch])
      if ch!=".": d.rectangle([ox+160+x*2,oy+196+y*2,ox+161+x*2,oy+197+y*2],fill=PAL[ch])
  d.text((ox,oy+196),n,fill="#5a3a4a")
im.save("/tmp/ve/xem.png")
print("ok", {n:len(I[n]) for n in I if len(I[n])!=16})
