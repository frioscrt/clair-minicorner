# Ghép bảng so: cũ | mới | ảnh ChatGPT, kèm tên. python3 so-sanh.py cu-moi.png to.jpg canh.json ten1,ten2,... ra.png [s]
import sys, json
from PIL import Image, ImageDraw
cm, to, canh, ten, ra = sys.argv[1:6]; s = int(sys.argv[6]) if len(sys.argv) > 6 else 6
A = Image.open(cm).convert("RGB"); T = Image.open(to).convert("RGB"); F = json.load(open(canh)); K = ten.split(",")
gap, CH, W = 4, 72 * s, 72 * s
cols = 2
n = len(K); per = 3 * W + 4 * gap
G = Image.new("RGB", (cols * per, ((n + cols - 1) // cols) * (CH + gap + 22) + gap), (255, 240, 245))
d = ImageDraw.Draw(G)
for i, k in enumerate(K):
    X = (i % cols) * per; Y = (i // cols) * (CH + gap + 22)
    G.paste(A.crop((gap, gap + i * (CH + gap), gap + 2 * W + gap, gap + i * (CH + gap) + CH)), (X + gap, Y + 22))
    f = F[i]; sc = f["sc"]; x0, y0 = f["x"] - 10 * sc, f["y"] - 4 * sc
    G.paste(T.crop((int(x0), int(y0), int(x0 + 72 * sc), int(y0 + 72 * sc))).resize((W, CH), Image.LANCZOS), (X + 3 * gap + 2 * W, Y + 22))
    d.text((X + gap, Y + 5), f"{k}:  cu | moi | anh ChatGPT", fill=(120, 60, 80))
G.save(ra)
