# anh.json (xuat-js.py) -> games/fashionista/bieu-cam-anh.js
import sys, json
d = json.load(open(sys.argv[1]))
L = ["// Nét mặt 48 biểu cảm Lina lấy từ tờ ChatGPT (dây chuyền thiet-ke/bieu-cam-moi/cong-cu, 09/12). FILE TẠO BẰNG MÁY, đừng sửa tay:",
     "// sửa thì chạy lại công cụ (hướng dẫn ở thiet-ke/bieu-cam-moi/README.md).",
     "// face: lưới vai màu trên khung 72 × 144 (g mi · U D B k S L W mắt theo look.eye · b mày theo màu tóc · l o q w miệng · t T nước mắt).",
     "// sym: dấu hiệu quanh đầu, màu cố định (pal).",
     "export const ANH = {"]
for k, v in d.items():
    L.append(f"  {k}: {json.dumps(v, ensure_ascii=False, separators=(',', ':'))},")
L.append("};")
open(sys.argv[2], "w").write("\n".join(L) + "\n")
