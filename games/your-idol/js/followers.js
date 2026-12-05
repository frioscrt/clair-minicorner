// Follower: cấp bậc và tỉ lệ người xem bấm follow (uy tín quyết định).
import { RANKS } from "./noi-dung.js";

export function rankOf(followers) {
  let r = RANKS[0];
  for (const x of RANKS) if (followers >= x.at) r = x;
  return r;
}
export function nextRank(followers) { return RANKS.find(x => x.at > followers) || null; }

export function followRate(rep, { followMul = 1, niche = false } = {}) {
  return (0.02 + (rep / 100) * 0.05) * followMul * (niche ? 1.15 : 1);
}

export function fmt(n) {
  if (n >= 1e6) return (n / 1e6).toFixed(n >= 1e7 ? 0 : 1).replace(".0", "") + "M";
  if (n >= 1e4) return Math.floor(n / 1e3) + "K";
  if (n >= 1e3) return (n / 1e3).toFixed(1).replace(".0", "") + "K";
  return String(n);
}
