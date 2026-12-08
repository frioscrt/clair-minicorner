# Màu dùng chung cho dây chuyền pixel-hoa. Bản gốc: repo clair-minicorner, thiet-ke/pixel-hoa/. Bản chép: repo tools, pixel-hoa/.
# ramp() chép đúng công thức ramp() trong games/fashionista/hd.js (6 sắc: 0 viền · 1 bóng đậm · 2 bóng · 3 gốc · 4 sáng · 5 lóa).
import numpy as np


def hex_rgb(h):
    h = h.lstrip("#")
    if len(h) == 3:
        h = "".join(c * 2 for c in h)
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def rgb_hex(c):
    return "#%02x%02x%02x" % tuple(int(v) for v in c)


def _hex_hsl(hx):
    r, g, b = (v / 255 for v in hex_rgb(hx))
    mx, mn = max(r, g, b), min(r, g, b)
    l = (mx + mn) / 2
    s = hu = 0.0
    if mx != mn:
        d = mx - mn
        s = d / (2 - mx - mn) if l > 0.5 else d / (mx + mn)
        hu = ((g - b) / d + (6 if g < b else 0)) if mx == r else ((b - r) / d + 2) if mx == g else ((r - g) / d + 4)
        hu *= 60
    return hu, s, l


def _js_round(v):   # Math.round của JS (0,5 làm tròn lên)
    return int(np.floor(v + 0.5))


def _hsl(h, s, l):
    h = ((h % 360) + 360) % 360
    s = max(0.0, min(1.0, s))
    l = max(0.0, min(1.0, l))
    c = (1 - abs(2 * l - 1)) * s
    x = c * (1 - abs(((h / 60) % 2) - 1))
    m = l - c / 2
    r, g, b = (c, x, 0) if h < 60 else (x, c, 0) if h < 120 else (0, c, x) if h < 180 else (0, x, c) if h < 240 else (x, 0, c) if h < 300 else (c, 0, x)
    return rgb_hex((_js_round((r + m) * 255), _js_round((g + m) * 255), _js_round((b + m) * 255)))


def _toward(h, t, a):
    return h + ((((t - h + 540) % 360) - 180) * a)


def ramp(hx, kind=None):
    h, s, l = _hex_hsl(hx)
    cool = lambda a: _toward(h, 265, a)
    warm = lambda a: _toward(h, 50, a)
    if kind == "hair":
        return [_hsl(cool(0.15), s * 0.6 + 0.06, max(0.12, l * 0.42)), _hsl(cool(0.15), s * 0.8, l * 0.66),
                _hsl(cool(0.08), s * 0.9, l * 0.83), _hsl(h, s, l), _hsl(warm(0.1), s * 0.95, l + (1 - l) * 0.3),
                _hsl(warm(0.15), s * 0.7, l + (1 - l) * 0.68)]
    if kind == "skin":
        return [_hsl(h - 6, s * 0.45, l * 0.58), _hsl(h - 8, s * 0.9, l * 0.8), _hsl(h - 5, s * 0.95, l * 0.9), _hsl(h, s, l),
                _hsl(h + 4, s * 0.9, l + (1 - l) * 0.35), _hsl(h + 4, s * 0.6, l + (1 - l) * 0.7)]
    return [_hsl(cool(0.2), s * 0.5 + 0.08, max(0.1, l * 0.34)), _hsl(cool(0.2), s * 0.75, l * 0.62), _hsl(cool(0.1), s * 0.9, l * 0.8),
            _hsl(h, s, l), _hsl(warm(0.1), s * 0.95, l + (1 - l) * 0.35), _hsl(warm(0.15), s * 0.7, l + (1 - l) * 0.72)]


def lab(rgb):
    """RGB 0..255 (mảng ... × 3) -> CIE Lab, để đo màu gần xa theo mắt người."""
    c = np.asarray(rgb, np.float64) / 255
    c = np.where(c > 0.04045, ((c + 0.055) / 1.055) ** 2.4, c / 12.92)
    M = np.array([[0.4124, 0.3576, 0.1805], [0.2126, 0.7152, 0.0722], [0.0193, 0.1192, 0.9505]])
    xyz = c @ M.T / np.array([0.95047, 1.0, 1.08883])
    f = np.where(xyz > 0.008856, np.cbrt(xyz), 7.787 * xyz + 16 / 116)
    return np.stack([116 * f[..., 1] - 16, 500 * (f[..., 0] - f[..., 1]), 200 * (f[..., 1] - f[..., 2])], -1)
