// Số ngẫu nhiên. Truyền rnd riêng vào để kiểm thử cho ra kết quả cố định.
export const rand = (rnd, a, b) => a + rnd() * (b - a);
export const randInt = (rnd, a, b) => Math.floor(rand(rnd, a, b + 1));
export const pick = (rnd, arr) => arr[Math.floor(rnd() * arr.length)];
export const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
export function seeded(seed = 1) { // mulberry32
  return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
