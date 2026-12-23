/* A made-up piece of tumour tissue: nests of tumour cells, the stroma around them, immune cells at the rim, small vessels.
   Computed here, always from the same random numbers. Lengths are micrometres. Nothing in it is data. */
window.Tumour = (() => {
'use strict';
const { sin, cos, PI, hypot, abs, min, max, round, floor, sqrt, atan2, exp } = Math, TAU = 2 * PI;
let seed = 5;
const rnd = () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const nrm = () => sqrt(-2 * Math.log(rnd() + 1e-9)) * cos(TAU * rnd());

const TYPES = ['Tumour cells', 'Macrophages', 'T cells', 'B cells', 'Vessel cells', 'Fibroblasts'];
const W = 1536, H = 404, cells = [], fibres = [], red = [];
const nests = [[655, 202, 238, 146, 0], [92, 322, 84, 54, 2], [1196, 92, 112, 62, 4], [1010, 338, 60, 36, 1], [352, 58, 42, 27, 3], [398, 350, 32, 20, 5], [306, 226, 13, 11, 2], [934, 236, 17, 12, 1], [1238, 346, 42, 26, 3], [118, 60, 26, 18, 5], [1424, 246, 96, 84, 2]];
const lobes = (t, p) => 1 + .105 * sin(3 * t + p) + .075 * sin(5 * t + 2 * p + 1) + .04 * sin(9 * t + p);
const depth = (x, y) => { let d = -1e9; for (const [cx, cy, a, b, p] of nests) { const u = (x - cx) / a, v = (y - cy) / b; d = max(d, (lobes(atan2(v, u), p) - hypot(u, v)) * min(a, b)); } return d; }; // µm inside a nest; below 0 outside
const inside = (x, y, m = 0) => y > 15 + 9 * sin(x / 120) + 5 * sin(x / 43 + 2) + 3 * sin(x / 17) + m && y < 387 + 9 * sin(x / 150 + 2) + 5 * sin(x / 37) + 3 * sin(x / 19) - m;
const follicle = (x, y) => 1 - hypot((x - 232) / 64, (y - 128) / 52);
const vessels = [[404, 272, 25, 15, .5], [40, 158, 30, 17, 1.1], [952, 150, 21, 13, 1.2], [796, 364, 27, 13, .1], [874, 42, 21, 11, -.2], [1124, 236, 27, 17, .7], [512, 34, 15, 10, .4], [238, 352, 22, 13, -.3], [1056, 40, 16, 10, .3], [1346, 118, 23, 13, -.5], [1500, 74, 25, 14, .9], [1318, 366, 18, 10, .2]];
const inVessel = (x, y, m) => vessels.some(([vx, vy, a, b, t]) => { const dx = x - vx, dy = y - vy; return hypot((dx * cos(t) + dy * sin(t)) / (a + m), (dy * cos(t) - dx * sin(t)) / (b + m)) < 1; });
const along = (x, y) => { for (const [vx, vy, a] of vessels) if (hypot(x - vx, y - vy) < a + 20) return atan2(y - vy, x - vx) + PI / 2; const e = 3, gx = depth(x + e, y) - depth(x - e, y), gy = depth(x, y + e) - depth(x, y - e); return atan2(gx, -gy) + .3 * sin(x / 50 + y / 31); }; // fibres run around the nests

const cut = (P, nx, ny, c) => { const Q = []; for (let i = 0; i < P.length; i++) { const a = P[i], b = P[(i + 1) % P.length], p = nx * a[0] + ny * a[1] - c, q = nx * b[0] + ny * b[1] - c; if (p <= 0) Q.push(a); if (p < 0 !== q < 0) { const t = p / (p - q); Q.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]); } } return Q; };
const bins = new Map(), near = (x, y, f) => { const i = floor(x / 18) + 50, j = floor(y / 18) + 50; for (let a = i - 1; a <= i + 1; a++) for (let b = j - 1; b <= j + 1; b++) for (const c of bins.get(a * 1e3 + b) || []) if (f(c)) return true; return false; };
for (const [vx, vy, a, b, t] of vessels) { // flat cells around an opening
  const n = round(hypot(a, b) / 3.6); for (let i = 0; i < n; i++) { const P = [], s = i / n * TAU + vx, L = TAU / n * .47, at = (u, m) => { const x = (a + m) * cos(u), y = (b + m) * sin(u); return [vx + x * cos(t) - y * sin(t), vy + x * sin(t) + y * cos(t)]; }; for (let k = -4; k <= 4; k++) P.push(at(s + k / 4 * L, 0)); for (let k = 4; k >= -4; k--) P.push(at(s + k / 4 * L, 5.4 * (1 - (k / 4.6) ** 2) + 1.2)); const [x, y] = at(s, 2.8), [x1, y1] = at(s + .1, 2.8); cells.push({ k: 4, x, y, P, v: rnd(), a: atan2(y1 - y, x1 - x), n: [x, y, 4.6, 1.7] }); }
  for (let i = 0; i < 260; i++) { const u = rnd() * TAU, r = sqrt(rnd()) * .82, dx = a * r * cos(u), dy = b * r * sin(u), x = vx + dx * cos(t) - dy * sin(t), y = vy + dx * sin(t) + dy * cos(t); if (red.every((q) => hypot(q[0] - x, q[1] - y) > 5.8)) red.push([x, y, 2.8]); }
}
const free = [];
for (let i = 0; i < 106000; i++) {
  const x = rnd() * W, y = rnd() * H; if (!inside(x, y, 5) || near(x, y, (c) => hypot(c.x - x, c.y - y) < c.r + 3.5) || inVessel(x, y, 9)) continue;
  const d = depth(x, y), f = follicle(x, y), u = rnd(), hot = .5 + .5 * sin(2 * atan2(y - 202, x - 655) + 2.6); let k;
  if (f > 0 && d < 0) k = u < .74 + f * .2 ? 3 : u < .96 ? 2 : 1;
  else if (d > 0) { const t = .02 + .2 * exp(-d / 20) * hot; k = u < t ? 2 : u < t + .035 + .05 * exp(-d / 30) ? 1 : 0; }
  else { const t = .035 + .8 * exp(d / 21) * (.2 + .8 * hot); k = u < t ? 2 : u < t + .05 + .12 * exp(d / 40) ? 1 : u < t + .075 + .12 * exp(d / 40) ? 3 : 5; if (k === 5 && rnd() > .8) continue; }
  const r = [7.1 + 1.9 * rnd() * rnd(), 7.2, 3.9, 4.1, 0, 5.8][k]; if (k === 0 && d < 3) continue;
  if (near(x, y, (c) => hypot(c.x - x, c.y - y) < (c.r + r) * (k === 0 && c.k === 0 ? .9 : 1))) continue;
  const c = { k, x, y, r, v: rnd(), a: rnd() * PI }, q = (floor(x / 18) + 50) * 1e3 + floor(y / 18) + 50; free.push(c); (bins.get(q) || bins.set(q, []).get(q)).push(c);
}
for (const c of free) {
  const thin = c.k === 5, e = sqrt(thin ? 3.1 : c.k === 1 ? 1.35 : c.k ? 1.05 : 1.12), R = c.r * [1.42, 1.25, 1.22, 1.22, 0, 1.6][c.k]; if (thin) c.a = along(c.x, c.y) + nrm() * .17;
  let P = []; const n = c.k === 1 ? 18 : 14; for (let i = 0; i < n; i++) { const t = i / n * TAU, w = c.k === 1 ? 1 + .13 * sin(i * 2.4 + c.v * 9) : 1, u = R * e * w * cos(t), v = R * w * sin(t) / e * (thin ? .62 : 1); P.push([c.x + u * cos(c.a) - v * sin(c.a), c.y + u * sin(c.a) + v * cos(c.a)]); }
  near(c.x, c.y, (n) => { const dx = n.x - c.x, dy = n.y - c.y, l = hypot(dx, dy); if (l) P = cut(P, dx / l, dy / l, (dx * c.x + dy * c.y) / l + l * c.r / (c.r + n.r) - .45); });
  const big = .82 + .3 * c.v; c.P = P; c.n = [c.x + (c.k === 1 ? 2 * cos(c.a) : 0), c.y + (c.k === 1 ? 2 * sin(c.a) : 0), ...[[4.5 * big, 3.7 * big], [3.4, 2.5], [2.9, 2.7], [2.8, 2.6], 0, [5.6, 1.5]][c.k]]; if (P.length > 2) cells.push(c);
}
for (let i = 0; i < 7300; i++) { const x = rnd() * W, y = rnd() * H, d = depth(x, y); if (d < -4 && inside(x, y, 6) && !inVessel(x, y, 7) && follicle(x, y) < -.1) fibres.push([x, y, along(x, y) + nrm() * .1, 14 + rnd() * 34, nrm() * 4, rnd()]); }

// which cell covers which square micrometre
const map = new Int16Array(W * H).fill(-1);
cells.forEach((c, id) => { let lo = 1e9, hi = -1e9; for (const p of c.P) { lo = min(lo, p[1]); hi = max(hi, p[1]); } for (let y = max(0, Math.ceil(lo - .5)); y <= min(H - 1, hi - .5); y++) { let a = 1e9, b = -1e9; const Y = y + .5; c.P.forEach((p, i) => { const q = c.P[(i + 1) % c.P.length]; if (p[1] <= Y !== q[1] <= Y) { const X = p[0] + (Y - p[1]) / (q[1] - p[1]) * (q[0] - p[0]); a = min(a, X); b = max(b, X); } }); for (let x = max(0, Math.ceil(a - .5)); x <= min(W - 1, b - .5); x++) map[y * W + x] = id; } });
const patch = (x, y, r) => { // the cell types in a round patch, by area
  const w = [0, 0, 0, 0, 0, 0], ids = new Set(); let sum = 0;
  for (let v = max(0, floor(y - r)); v < min(H, y + r); v++) for (let u = max(0, floor(x - r)); u < min(W, x + r); u++) { if (hypot(u + .5 - x, v + .5 - y) > r) continue; const id = map[v * W + u]; if (id >= 0) { w[cells[id].k]++; sum++; ids.add(id); } }
  return { share: w.map((v) => sum ? v / sum : 0), cells: ids.size };
};
return { W, H, TYPES, cells, fibres, red, vessels, inside, depth, patch };
})();
