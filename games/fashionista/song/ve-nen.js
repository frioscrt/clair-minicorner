// Vẽ Lina ở luồng phụ (06/12): drawLina tốn 100–400 ms mỗi khung, vẽ ở luồng chính thì game khựng khi Lina đang đi.
// Nhận { id, look }, trả { id, buf } (RGBA W×H). Không đụng tới trang, chỉ gọi drawLina.
import { drawLina } from "../lina-hd.js";
self.onmessage = (e) => {
  const { id, look } = e.data;
  try { const buf = drawLina(look); self.postMessage({ id, buf }, [buf.buffer]); }
  catch (err) { self.postMessage({ id, err: String(err) }); }
};
