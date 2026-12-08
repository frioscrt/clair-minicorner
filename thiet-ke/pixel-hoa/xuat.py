#!/usr/bin/env python3
# Bước 3 dây chuyền ảnh ref → pixel art: lưới ký tự (ra.json của ep-mau.py) → đoạn code dán vào game.
# Bản gốc: repo clair-minicorner, thiet-ke/pixel-hoa/. Bản chép: repo tools, pixel-hoa/. Sửa thì sửa cả hai.
#
#   python3 xuat.py mon.json [--kieu pixelitem|mang] [--at x,y] [--mode body] [--group bag] > doan.js
#
# --kieu pixelitem (mặc định): PAL + KEY + một phần { mode, group, grid: { at, rows } } cho pixelItem() của Fashionista
#                              (games/fashionista/do/pixel.js).
# --kieu mang: mảng màu từng điểm ảnh { w, h, px: ["#rrggbb" | null, ...] } cho game nào chỉ cần vẽ thẳng lên canvas.
import sys, json, argparse


def js(v):
    return json.dumps(v, ensure_ascii=False)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("vao")
    ap.add_argument("--kieu", default="pixelitem", choices=["pixelitem", "mang"])
    ap.add_argument("--at", default="0,0", help="góc trên trái trên khung người 72 × 144")
    ap.add_argument("--mode", default="body", choices=["body", "arm", "hand"])
    ap.add_argument("--group", default="item")
    a = ap.parse_args()
    d = json.load(open(a.vao))
    if a.kieu == "mang":
        w = max(len(r) for r in d["rows"])
        px = []
        for r in d["rows"]:
            for ch in r.ljust(w):
                if ch == " ":
                    px.append(None)
                else:
                    k = d["key"][ch]
                    px.append(d["pal"][k[:-1]][int(k[-1])])
        print("export const MON = " + js({"w": w, "h": len(d["rows"]), "px": px}) + ";")
        return
    print("// 0 viền · 1 bóng đậm · 2 bóng · 3 gốc · 4 sáng · 5 lóa (tạo bằng thiet-ke/pixel-hoa, đã chỉnh tay thì ghi lại)")
    print("const PAL = {")
    for h, s in d["pal"].items():
        print(f"  {h}: {js(s)},")
    print("};")
    print("const KEY = { " + ", ".join(f"{js(k)}: {js(v)}" for k, v in d["key"].items()) + " };")
    x, y = (int(v) for v in a.at.split(","))
    print(f'// phần dán vào parts: [...] của món')
    print(f'{{ mode: "{a.mode}", group: "{a.group}", grid: {{ at: [{x}, {y}], rows: [')
    for r in d["rows"]:
        print(f"  {js(r)},")
    print("] } },")


if __name__ == "__main__":
    main()
