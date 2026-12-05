// Dựng lại PROMPT-ICON.md từ kho đồ. Chạy (ở thư mục games/fashionista):
//   node --experimental-default-type=module icon/tao-prompt.js
import { writeFileSync } from "node:fs";
import { BATCHES, promptFor, STYLE, SLOTS } from "./lo.js";
const VI = Object.fromEntries(SLOTS.map((s) => [s.k, s.vi.toLowerCase()]));

const DAYS = [7, 7, 7, 6, 6, 6, 6];   // 45 lượt rải trong 7 ngày
const dayOf = []; DAYS.forEach((n, d) => { for (let i = 0; i < n; i++) dayOf.push(d + 1); });
const total = BATCHES.reduce((s, b) => s + b.items.length, 0);

let md = `# Prompt vẽ icon kho đồ Fashionista (ChatGPT)

${total} món, chia ${BATCHES.length} lượt, mỗi lượt một ảnh lưới 4 × 3 (10–12 món). Rải trong 7 ngày, khoảng 6–7 ảnh một ngày; hết lượt ảnh trong ngày thì để mai làm tiếp, thứ tự không quan trọng.

## Cách làm mỗi lượt

1. Mở một cuộc trò chuyện ChatGPT mới (cùng một cuộc cho cả ngày cũng được), dán nguyên khối prompt của lượt đó.
2. Ảnh ra thì tải về, đặt tên \`lo-01.png\`, \`lo-02.png\`... theo số lượt.
3. Mở trang cắt icon \`games/fashionista/icon/cat.html\`, chọn số lượt, chọn ảnh: trang cắt ra từng icon, ghi tên món dưới mỗi ô để cậu soát. Đúng thì bấm tải file zip.
4. Ô nào vẽ sai món (lệch thứ tự, thiếu món): xin ChatGPT vẽ lại cả ảnh, hoặc vẽ riêng món đó bằng prompt "vẽ một món" (trang cắt có nút chép prompt này) rồi cắt ở chế độ "một món".

Mẹo: lượt đầu tiên mà ảnh lệch phong cách, cứ chỉnh khối STYLE cho tới khi ưng rồi giữ nguyên nó cho mọi lượt sau, để cả bộ icon đồng đều.

## Khối STYLE dùng chung (đã có sẵn trong từng lượt bên dưới)

\`\`\`
${STYLE}
\`\`\`

## Lịch

| Ngày | Lượt |
|---|---|
${DAYS.map((n, d) => { const a = dayOf.indexOf(d + 1) + 1; return `| ${d + 1} | ${a}–${a + n - 1} |`; }).join("\n")}
`;
let day = 0;
for (const b of BATCHES) {
  if (dayOf[b.no - 1] !== day) { day = dayOf[b.no - 1]; md += `\n## Ngày ${day}\n`; }
  const slots = [...new Set(b.items.map((c) => VI[c.slot]))].join(", ");
  md += `\n### Lượt ${String(b.no).padStart(2, "0")} · ${b.group.vi} (${b.items.length} món: ${slots})\n\n\`\`\`\n${promptFor(b)}\n\`\`\`\n`;
}
writeFileSync(new URL("./PROMPT-ICON.md", import.meta.url), md);
console.log("PROMPT-ICON.md:", BATCHES.length, "lượt,", total, "món");
