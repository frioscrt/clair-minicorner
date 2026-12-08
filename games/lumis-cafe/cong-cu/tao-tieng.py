# Tạo các tiếng tự tạo cho Lumis Café (máy pha, rót, xúc cacao, chuông cửa) -> wav, rồi ffmpeg đổi sang mp3.
# Chạy: python3 tao-tieng.py <thư mục ra>
import sys, wave, numpy as np
SR = 44100
rng = np.random.default_rng(7)
out = sys.argv[1]

def biquad_bp(x, fc, q):
    """bandpass có tần số giữa đổi theo thời gian (fc là mảng)"""
    y = np.zeros_like(x); x1 = x2 = y1 = y2 = 0.0
    for n in range(len(x)):
        w = 2 * np.pi * fc[n] / SR; a = np.sin(w) / (2 * q); c = np.cos(w)
        b0, b2, a0, a1, a2 = a, -a, 1 + a, -2 * c, 1 - a
        yn = (b0 * x[n] + b2 * x2 - a1 * y1 - a2 * y2) / a0
        x2, x1, y2, y1 = x1, x[n], y1, yn; y[n] = yn
    return y
def lp(x, a):  # lowpass một cực
    y = np.zeros_like(x); s = 0.0
    for n in range(len(x)): s += a * (x[n] - s); y[n] = s
    return y
def env(n, att, rel):
    e = np.ones(n); a = int(att * SR); r = int(rel * SR)
    if a: e[:a] = np.linspace(0, 1, a)
    if r: e[-r:] *= np.linspace(1, 0, r) ** 1.5
    return e
def norm(x, peak=0.89): return x / (np.abs(x).max() + 1e-9) * peak
def save(name, x):
    x = np.clip(x, -1, 1); d = (x * 32767).astype(np.int16)
    with wave.open(f"{out}/{name}.wav", "wb") as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(SR); w.writeframes(d.tobytes())

def bubbles(n, k, lo, hi, vol):
    y = np.zeros(n)
    for _ in range(k):
        s = rng.integers(0, max(1, n - 2500)); L = rng.integers(500, 1400); t = np.arange(L) / SR
        f0 = rng.uniform(lo, hi); f = f0 * (1 + 2.2 * t / t[-1])          # bong bóng: nốt ngắn trượt lên
        ph = 2 * np.pi * np.cumsum(f) / SR
        y[s:s + L] += np.sin(ph) * np.exp(-t * 55) * np.sin(np.linspace(0, np.pi, L)) ** 0.5 * vol * rng.uniform(0.5, 1)
    return y

def pour(dur, lo=520, hi=1500, bright=1.0):
    """rót nước vào ly: tiếng nước chảy có cao độ lên dần (ly đầy dần) + bong bóng"""
    n = int(dur * SR); t = np.linspace(0, 1, n)
    fc = lo + (hi - lo) * t ** 0.8
    x = lp(rng.standard_normal(n), 0.25)
    y = biquad_bp(x, fc, 9) * 0.9 + biquad_bp(x, fc * 1.9 * bright, 12) * 0.3
    y = norm(y, 0.6) + bubbles(n, int(14 * dur + 3), 600, 1400, 0.35)
    return norm(y * env(n, 0.03, min(0.12, dur * 0.35)))

def espresso(dur):
    """máy pha: bơm rì rì + dòng cà phê nhỏ giọt, hơi xì cuối"""
    n = int(dur * SR); t = np.arange(n) / SR
    hum = sum(np.sin(2 * np.pi * 118 * k * t + k) / k for k in range(1, 6)) * (0.6 + 0.4 * np.sin(2 * np.pi * 9 * t))
    hum = lp(hum, 0.08) * 0.55 * env(n, 0.06, 0.08)
    x = rng.standard_normal(n)
    stream = biquad_bp(lp(x, 0.3), np.full(n, 1400.0) * (1 + 0.15 * np.sin(2 * np.pi * 3 * t)), 7) * 0.5 * env(n, 0.18, 0.1)
    drips = bubbles(n, int(8 * dur + 2), 900, 1500, 0.3)
    hiss = biquad_bp(rng.standard_normal(n), np.full(n, 5200.0), 1.4) * 0.2 * np.clip((t - dur * 0.7) / (dur * 0.3), 0, 1) * env(n, 0, 0.05)
    return norm(hum + stream + drips + hiss)

def scoop():
    """xúc bột cacao: hai tiếng sột soạt mềm"""
    n = int(0.42 * SR); y = np.zeros(n)
    for s, L, v in [(0, 0.13, 1.0), (0.2, 0.17, 0.8)]:
        a = int(s * SR); m = int(L * SR); g = biquad_bp(rng.standard_normal(m), np.full(m, 2600.0), 0.9)
        y[a:a + m] += g * v * np.sin(np.linspace(0, np.pi, m)) ** 0.7
    return norm(y, 0.8)

def doorbell():
    """chuông đồng nhỏ treo trên cửa: hai tiếng leng keng"""
    n = int(1.3 * SR); y = np.zeros(n)
    for s, f, v in [(0.0, 1568, 1.0), (0.11, 1975, 0.75), (0.26, 1568, 0.45)]:
        a = int(s * SR); t = np.arange(n - a) / SR
        for r, amp, dec in [(1, 1, 3.5), (2.76, 0.35, 7), (5.4, 0.15, 12), (1.003, 0.6, 3.5)]:
            y[a:] += np.sin(2 * np.pi * f * r * t) * amp * np.exp(-t * dec) * v
        y[a:a + 80] *= np.linspace(0, 1, 80)
    return norm(y, 0.8)

save("rot-sua", pour(0.5)); save("rot-sua-nhanh", pour(0.26, 600, 1500))
save("rot-tra", pour(0.5, 600, 1700, 1.15)); save("rot-tra-nhanh", pour(0.26, 700, 1700, 1.15))
save("may-pha", espresso(0.9)); save("may-pha-nhanh", espresso(0.46))
save("xuc-cacao", scoop()); save("chuong-cua", doorbell())
