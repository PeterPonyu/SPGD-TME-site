/* The page: a line A to B through the tissue, a chain of round patches on it, and under each patch the bar with its mix. */
(() => {
'use strict';
const { W, H, TYPES, cells, fibres, vessels, patch } = Tumour, { sin, cos, min, max, abs, round, floor, hypot, atan2 } = Math;
const $ = (q) => document.querySelector(q), $$ = (q) => [...document.querySelectorAll(q)], SPOT = 55, pc = (v) => round(v * 100) + ' %';
const view = $('.view'), quiet = $('.quiet'), live = $('.live'), steps = $('.steps'), ends = $$('.end'), rows = $$('.mix button'), calm = matchMedia('(prefers-reduced-motion: reduce)');
const css = (n) => getComputedStyle(document.querySelector('.field')).getPropertyValue(n).trim(), rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), mix = (a, b, t) => a.map((v, i) => round(v + (b[i] - v) * t)), ink = (c, a = 1) => `rgba(${c},${a})`;
const COL = TYPES.map((_, i) => css('--c' + i)), GROUND = rgb(css('--field'));
// quiet cells: shades of one plum (body, border, nucleus), so that colour appears only where the tissue is measured
const PLUM = [[[92, 56, 112], [142, 98, 164], [62, 34, 82]], [[70, 40, 92], [124, 84, 146], [50, 26, 68]], [[58, 34, 80], [104, 72, 132], [128, 98, 154]], [[58, 34, 80], [104, 72, 132], [128, 98, 154]], [[104, 54, 104], [150, 92, 142], [70, 32, 74]], [[52, 30, 72], [84, 56, 108], [96, 68, 122]]];
let s = 1, X0 = 0, w = 0, tall = 0, top = 0, D = 1, line = { x1: 0, y1: 0, x2: 0, y2: 0 }, patches = [], at = 0, pick = -1, turn = 0;

const path = (g, P, soft) => { const n = P.length; g.beginPath(); P.forEach((a, i) => { const b = P[(i + 1) % n]; if (!soft) return i ? g.lineTo(a[0], a[1]) : g.moveTo(a[0], a[1]); if (!i) { const z = P[n - 1]; g.moveTo((z[0] + a[0]) / 2, (z[1] + a[1]) / 2); } g.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); }); g.closePath(); };
function cell(g, c, lit) {
  const q = PLUM[c.k]; path(g, c.P, c.k); g.fillStyle = lit ? ink(mix(rgb(COL[c.k]), [255, 255, 255], c.v * .14)) : ink(mix(q[0], GROUND, c.v * .3)); g.fill(); if (!lit) { g.lineWidth = .7; g.strokeStyle = ink(q[1], .75); g.stroke(); }
  g.beginPath(); g.ellipse(...c.n, c.a, 0, 7); g.fillStyle = lit ? ink(GROUND, .66) : ink(mix(q[2], GROUND, c.v * .2)); g.fill();
}
function tissue(g, x0, y0, x1, y1, lit) {
  const hit = (x, y) => x > x0 - 24 && x < x1 + 24 && y > y0 - 24 && y < y1 + 24; g.lineCap = 'round';
  for (const [x, y, a, L, b, v] of fibres) if (hit(x, y)) { const u = L / 2 * cos(a), t = L / 2 * sin(a); g.beginPath(); g.moveTo(x - u, y - t); g.quadraticCurveTo(x - b * sin(a), y + b * cos(a), x + u, y + t); g.strokeStyle = ink(mix([44, 24, 60], [78, 50, 100], v), .85); g.lineWidth = .6 + v * .8; g.stroke(); }
  for (const c of cells) if (hit(c.x, c.y)) cell(g, c, lit(c));
}
const fit = (c, a, b) => { c.width = round(a * D); c.height = round(b * D); c.style.height = b + 'px'; const g = c.getContext('2d'); g.setTransform(D, 0, 0, D, 0, 0); return g; };
const px = (x) => (x - X0) * s, py = (y) => y * s, BAR = () => (innerWidth < 640 ? 128 : 138);

function layout() {
  D = min(3, devicePixelRatio || 1); w = view.clientWidth; const small = w < 700; s = small ? max(.8, w / 640) : w / W; X0 = small ? 300 : 0; tall = round(H * s); top = tall + (small ? 16 : 14);
  view.style.height = top + BAR() + 26 + 'px'; const g = fit(quiet, w, tall); g.setTransform(D * s, 0, 0, D * s, -X0 * s * D, 0); tissue(g, X0, 0, X0 + w / s, H, () => false);
  fit(live, w, top + BAR() + 26); steps.style.top = top + 'px'; steps.style.height = BAR() + 'px'; $('.scale i').style.width = 100 * s + 'px'; view.style.setProperty('--end', max(19, min(30, SPOT * s * .5)) + 'px'); portraits();
}
const edges = () => ({ l: X0 + SPOT / 2 + 14 / s, r: X0 + w / s - SPOT / 2 - 14 / s, t: SPOT / 2 + 8, b: H - SPOT / 2 - 8 });
const hold = (x, y) => { const e = edges(); return [min(e.r, max(e.l, x)), min(e.b, max(e.t, y))]; };
function lay(x1, y1, x2, y2) { // the longest chain of touching patches that fits between the two ends
  [x1, y1] = hold(x1, y1); [x2, y2] = hold(x2, y2); const L = hypot(x2 - x1, y2 - y1) || 1, n = max(1, floor(L / SPOT + .02)), a = atan2(y2 - y1, x2 - x1); line = { x1, y1, x2, y2 };
  patches = Array.from({ length: n + 1 }, (_, i) => { const x = x1 + cos(a) * SPOT * i, y = y1 + sin(a) * SPOT * i; return { x, y, ...patch(x, y, SPOT / 2) }; }); at = min(at, n); show();
}
function show() {
  const g = live.getContext('2d'), r = SPOT / 2, B = BAR(), n = patches.length, A = patches[0], Z = patches[n - 1], back = Z.x < A.x - 1, d = SPOT * s, x0 = min(w - n * d - 6, max(6, px(back ? Z.x : A.x) - d / 2)), bx = (i) => x0 + (back ? n - 1 - i : i) * d; g.clearRect(0, 0, w, live.height);
  if (pick >= 0) { g.save(); g.scale(s, s); g.translate(-X0, 0); for (const c of cells) if (c.k === pick) cell(g, c, true); g.restore(); }
  // the cells on the patches, in colour
  g.save(); g.beginPath(); for (const p of patches) { g.moveTo(px(p.x) + r * s, py(p.y)); g.arc(px(p.x), py(p.y), r * s, 0, 7); } g.fillStyle = ink(GROUND); g.fill(); g.clip(); g.scale(s, s); g.translate(-X0, 0);
  for (const c of cells) if (patches.some((p) => abs(c.x - p.x) < r + 22 && abs(c.y - p.y) < r + 22)) { g.globalAlpha = pick < 0 || pick === c.k ? 1 : .3; cell(g, c, true); } g.restore();
  g.strokeStyle = '#fff'; g.lineWidth = 1.3; for (const p of patches) { g.beginPath(); g.arc(px(p.x), py(p.y), r * s, 0, 7); g.stroke(); }
  // from the patch to its bar
  const join = (i, k) => { const p = patches[i], u = bx(i) + d / 2; g.lineWidth = k; g.beginPath(); g.moveTo(px(p.x), py(p.y) + r * s); g.bezierCurveTo(px(p.x), py(p.y) + r * s + (top - py(p.y) - r * s) * .5, u, top - (top - py(p.y) - r * s) * .5, u, top - 3); g.stroke(); };
  g.globalAlpha = .55; join(0, 1); if (n > 1) join(n - 1, 1); g.globalAlpha = 1; join(at, 2); { const p = patches[at]; g.lineWidth = 4; g.beginPath(); g.arc(px(p.x), py(p.y), r * s, 0, 7); g.stroke(); }
  patches.forEach((p, i) => { let y = top + B; p.share.forEach((v, k) => { const t = v * B; if (t < .7) return; g.globalAlpha = pick < 0 || pick === k ? 1 : .25; g.fillStyle = COL[k]; g.fillRect(bx(i) + 1, y - t + 1, d - 2, max(1, t - 2)); y -= t; }); });
  g.globalAlpha = 1; g.lineWidth = 3; g.strokeRect(bx(at) - .5, top - 1.5, d + 1, B + 3);
  // the axis: distance from A
  g.fillStyle = '#e6d9ee'; g.font = `400 14px "Field Sans", sans-serif`; g.textAlign = 'center'; const each = d * n > 700 ? 200 : 100; for (let v = 0; v <= (n - 1) * SPOT + 1; v += each) { const u = bx(0) + d / 2 + (back ? -1 : 1) * v * s; g.fillRect(u - .5, top + B + 3, 1, 5); g.textAlign = v ? 'center' : back ? 'right' : 'left'; g.fillText(v ? v + (v === each ? ' µm from A' : '') : '0', v ? u : u - 4, top + B + 21); }
  ends.forEach((e, i) => { const p = i ? Z : A; e.style.transform = `translate(${px(p.x)}px,${py(p.y)}px)`; });
  say();
}
const words = () => { const p = patches[at]; return `Patch ${at + 1} of ${patches.length}, ${at * SPOT} µm from A, ${p.cells} cells`; };
function say() {
  const p = patches[at]; $('.where').textContent = `Patch ${at + 1}: ${p.cells} cells`; rows.forEach((r, k) => { r.querySelector('b').textContent = pc(p.share[k]); r.classList.toggle('none', p.share[k] < .005); });
  steps.setAttribute('aria-valuemax', patches.length); steps.setAttribute('aria-valuenow', at + 1); steps.setAttribute('aria-valuetext', words() + ': ' + p.share.map((v, k) => [v, TYPES[k].replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase())]).filter((v) => v[0] >= .005).sort((a, b) => b[0] - a[0]).map(([v, t]) => `${t} ${pc(v)}`).join(', '));
}
const go = (i) => { i = min(patches.length - 1, max(0, i)); if (i !== at) { at = i; show(); } };
const glide = (to) => { cancelAnimationFrame(turn); const from = [line.x1, line.y1, line.x2, line.y2], t0 = performance.now(), f = (t) => { const u = calm.matches ? 1 : min(1, (t - t0) / 600), e = u < .5 ? 2 * u * u : 1 - (2 - 2 * u) ** 2 / 2; lay(...from.map((v, i) => v + (to[i] - v) * e)); if (u < 1) turn = requestAnimationFrame(f); }; turn = requestAnimationFrame(f); };

/* pointing at a patch, drawing a new line, moving an end */
const where = (e) => { const r = live.getBoundingClientRect(); return [(e.clientX - r.left) / s + X0, (e.clientY - r.top) / s]; }; let from = null;
live.addEventListener('pointerdown', (e) => { if (e.pointerType === 'mouse') { from = where(e); live.setPointerCapture(e.pointerId); } else near(e); });
live.addEventListener('pointermove', (e) => { if (from && e.buttons) { const q = where(e); if (hypot(q[0] - from[0], q[1] - from[1]) > SPOT) { cancelAnimationFrame(turn); lay(...from, ...q); } } else if (e.pointerType === 'mouse') near(e); }); live.addEventListener('pointerup', () => { from = null; });
function near(e) { const [x, y] = where(e); let best = SPOT * .8, i = -1; patches.forEach((p, j) => { const d = hypot(p.x - x, p.y - y); if (d < best) { best = d; i = j; } }); if (i >= 0) go(i); }
const onBar = (e) => { const r = steps.getBoundingClientRect(), n = patches.length, back = patches[n - 1].x < patches[0].x - 1, d = SPOT * s, x0 = min(w - n * d - 6, max(6, px(back ? patches[n - 1].x : patches[0].x) - d / 2)), i = floor((e.clientX - r.left - x0) / d); if (i >= 0 && i < n) go(back ? n - 1 - i : i); };
steps.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse' || e.buttons) onBar(e); }); steps.addEventListener('pointerdown', onBar);
steps.addEventListener('keydown', (e) => { const i = { ArrowLeft: at - 1, ArrowDown: at - 1, ArrowRight: at + 1, ArrowUp: at + 1, Home: 0, End: patches.length - 1 }[e.key]; if (i !== undefined) { e.preventDefault(); go(i); } });
ends.forEach((h, i) => { let on = false; const move = (x, y) => { cancelAnimationFrame(turn); i ? lay(line.x1, line.y1, x, y) : lay(x, y, line.x2, line.y2); };
  h.addEventListener('pointerdown', (e) => { on = true; h.setPointerCapture(e.pointerId); }); h.addEventListener('pointermove', (e) => { if (on) move(...where(e)); }); for (const t of ['pointerup', 'pointercancel']) h.addEventListener(t, () => { on = false; });
  h.addEventListener('keydown', (e) => { const d = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (d) { e.preventDefault(); const k = e.shiftKey ? 55 : 11; move((i ? line.x2 : line.x1) + d[0] * k, (i ? line.y2 : line.y1) + d[1] * k); } }); });
rows.forEach((r, k) => r.addEventListener('click', () => { pick = pick === k ? -1 : k; rows.forEach((t, i) => t.setAttribute('aria-pressed', String(i === pick))); show(); }));

/* six portraits from the same tissue */
const FACE = [[655, 210], [0, 0], [0, 0], [232, 128], [952, 150], [0, 0]];
function portraits() { $$('.cast canvas').forEach((c, k) => {
  const W2 = c.clientWidth, H2 = c.clientHeight; if (!W2) return; const g = fit(c, W2, H2), m = k === 4 ? 2.9 : k === 2 || k === 3 ? 6 : 5, half = [W2 / m / 2, H2 / m / 2]; let [x, y] = FACE[k];
  if (!x) { let best = -1; for (const q of cells) if (q.k === k && q.x > 60 && q.x < W - 60 && q.y > 50 && q.y < H - 50) { const n = cells.filter((o) => abs(o.x - q.x) < half[0] && abs(o.y - q.y) < half[1]), v = n.filter((o) => o.k === k).length - (k === 2 ? .4 : 1.2) * abs(n.length * .4 - n.filter((o) => o.k === k).length) + (n.some((o) => o.k === 0) ? 2 : 0); if (v > best) { best = v; x = q.x; y = q.y; } } FACE[k] = [x, y]; }
  g.setTransform(D * m, 0, 0, D * m, D * (W2 / 2 - x * m), D * (H2 / 2 - y * m)); tissue(g, x - half[0], y - half[1], x + half[0], y + half[1], (q) => q.k === k);
}); }

/* start */
const WAYS = { across: [-50, 202, 2000, 202], rim: [389, 338, 829, 330], stroma: [240, 30, 440, 372] };
$$('.ways button').forEach((b) => b.addEventListener('click', () => { const e = edges(), v = WAYS[b.value].slice(); glide([min(e.r, max(e.l, v[0])), v[1], min(e.r, max(e.l, v[2])), v[3]]); }));
let last = innerWidth; layout(); at = w < 700 ? 2 : 7; lay(...WAYS.across);
addEventListener('resize', () => { if (innerWidth !== last) { last = innerWidth; layout(); lay(line.x1, line.y1, line.x2, line.y2); } }); document.fonts?.ready.then(show);
for (const box of document.querySelectorAll('.cite')) { const copy = box.querySelector('.copy'), text = box.querySelector('p'); copy.addEventListener('click', async () => { try { await navigator.clipboard.writeText(text.textContent.trim()); copy.textContent = 'Copied'; } catch { getSelection().selectAllChildren(text); copy.textContent = 'Selected'; } setTimeout(() => { copy.textContent = 'Copy'; }, 2000); }); }
})();
