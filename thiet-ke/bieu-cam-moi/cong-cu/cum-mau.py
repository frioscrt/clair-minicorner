import sys, json, numpy as np
from PIL import Image
from importlib import import_module
sys.path.insert(0, __file__.rsplit("/", 1)[0])
fg = import_module("tach").frame_grid
sheet = Image.open(sys.argv[1]); F = json.load(open(sys.argv[2])); da = np.array(json.load(open(sys.argv[3])))
px = np.concatenate([fg(sheet, f)[da == 1] for f in F]).astype(float)
rng = np.random.default_rng(0); C = px[rng.choice(len(px), 24, replace=False)]
for _ in range(30):
    lab = ((px[:, None] - C[None]) ** 2).sum(-1).argmin(1)
    C = np.array([px[lab == k].mean(0) if (lab == k).any() else C[k] for k in range(len(C))])
for k in np.argsort(-np.bincount(lab, minlength=len(C))): print(np.round(C[k]).astype(int), (lab == k).sum())
