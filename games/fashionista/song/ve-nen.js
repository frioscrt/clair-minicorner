// Vẽ Lina ở luồng phụ (06/12): drawLina tốn 100–400 ms mỗi khung, vẽ ở luồng chính thì game khựng khi Lina đang đi.
// Nhận { id, look } trả { id, buf } (RGBA W×H); nhận { id, look, walkDir } trả { id, bufs } (8 khung đi bộ, di-bo.js; run = true thì 6 khung chạy). Không đụng tới trang.
import { drawLina } from "../lina-hd.js";
import { drawWalk } from "../di-bo.js";
self.onmessage = (e) => {
  const { id, look, walkDir, run } = e.data;
  try {
    if (walkDir) { const bufs = drawWalk(look, walkDir, !!run); self.postMessage({ id, bufs }, bufs.map((b) => b.buffer)); return; }
    const buf = drawLina(look); self.postMessage({ id, buf }, [buf.buffer]);
  }
  catch (err) { self.postMessage({ id, err: String(err) }); }
};
