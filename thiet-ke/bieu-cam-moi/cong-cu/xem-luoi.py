import sys, json, numpy as np
from PIL import Image
sys.path.insert(0, __file__.rsplit("/", 1)[0])
from importlib import import_module
grid = import_module("lay-o").grid
sheet = Image.open(sys.argv[1]); F = json.load(open(sys.argv[2]))
game = np.asarray(Image.open(__file__.rsplit("/", 1)[0] + "/../mat-lina-hien-tai.png").convert("RGB"))[5::10, 5::10]
tiles = [game] + [grid(sheet, f) for f in F]
s = 5; W = 52 * s; H = 62 * s
img = Image.new("RGB", (5 * (W + 6), 3 * (H + 6)), (255, 240, 245))
for n, t in enumerate(tiles):
    im = Image.fromarray(np.uint8(t)).resize((W, H), Image.NEAREST)
    img.paste(im, ((n % 5) * (W + 6), (n // 5) * (H + 6)))
img.save(sys.argv[3])
