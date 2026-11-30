// Round 19 (2026-11-30): the heart won, but "всё слишком ровно выровненное... что-то более хаотичное".
// The icons are scattered at random inside the heart (seeded, so every build is the same picture) instead of
// sitting on a spiral. Still one wedge per area with its label, the favourites nearest the heart's middle.
// env CHAOS: scatter = random spots, one size; sizes = also bigger for higher scores, with a little noise;
// drift = sizes, and every icon floats a few pixels on its own slow loop.
// Run: SET=clean node design/r19-chaos.mjs (env CHAOS, OUT, NAME)
import assert from 'node:assert/strict';
import { F, text, measure, out, mix, icon, iconColor, svg, stack, areas, isLegacy, linkCards, linkRow, pic, stackAlt, LINK_STYLES, r2, SET } from './lib.mjs';

assert.equal(SET, 'clean', 'r19-chaos is drawn for the cleaned stack (SET=clean)');
const CHAOS = process.env.CHAOS ?? 'scatter', D = process.env.OUT ?? `r19-${CHAOS}`;
if (!['scatter', 'sizes', 'drift'].includes(CHAOS)) throw new Error(`unknown CHAOS=${CHAOS}`);
const BG = '#0d1117', TILE = '#161b22', LINE = '#30363d';

// The heart curve, the same one r17-shapes.mjs traces (y down, notch at the top, point at the bottom).
const HEART = Array.from({ length: 720 }, (_, k) => {
  const t = (k / 720) * 2 * Math.PI;
  return [(16 * Math.sin(t) ** 3) / 17, -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 17];
});
const inPoly = (poly, x, y) => {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
};
// Area centroid of the heart, the "middle" the favourites gather round.
const [HX, HY] = (() => {
  let a = 0, x = 0, y = 0;
  HEART.forEach(([x0, y0], i) => { const [x1, y1] = HEART[(i + 1) % HEART.length], f = x0 * y1 - x1 * y0; a += f; x += (x0 + x1) * f; y += (y0 + y1) * f; });
  return [x / (3 * a), y / (3 * a)];
})();
const rng = (seed) => () => { seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };

function build(file, { W, H, labels, base, gap }) {
  const cx = W / 2, cy = H / 2, edge = 3;
  const N = stack.length;
  // Disc radius per item: one size, or by score (10 -> about 1.18x, 5 -> about 0.98x) with +-8% noise.
  const r0 = rng(7), k = new Map(stack.map((it) => [it,
    CHAOS === 'scatter' ? 1 : (it.tier === 'ai' ? 1.12 : 0.78 + 0.04 * (it.score ?? 5)) * (0.92 + 0.16 * r0())]));
  // Wedge per area, sized by its count, measured round the heart's middle.
  let acc = -Math.PI;
  const wedge = new Map(areas.map((g) => { const w = (g.items.length / N) * 2 * Math.PI, r = [acc, acc + w]; acc += w; return [g, r]; }));
  const inWedge = (a, [lo, hi]) => { let t = a; while (t < lo) t += 2 * Math.PI; while (t >= lo + 2 * Math.PI) t -= 2 * Math.PI; return t < hi; };
  // At heart size S: a dense, unordered pile (the user: not scattered, "общая картина дает форму сердца").
  // Every item starts in its area's wedge, favourites near the middle, with random jitter; then 600 rounds of
  // "balls in a jar": overlapping discs push each other apart, a disc poking out of the heart is pulled back in.
  // The heart's own edge comes out of the pile, no icon is put on a drawn line.
  const insideHeart = (x, y, r, S) => [[0, 0], ...Array.from({ length: 12 }, (_, i) => [Math.cos((i * Math.PI) / 6) * r, Math.sin((i * Math.PI) / 6) * r])]
    .every(([u, v]) => inPoly(HEART, (x + u) / S + HX, (y + v) / S + HY));
  const place = (S, d) => {
    const rnd = rng(42), ps = [];
    for (const g of areas) {
      const [lo, hi] = wedge.get(g);
      g.items.forEach((it, rank) => {
        const want = 0.15 + 0.75 * (rank / Math.max(1, g.items.length - 1)) ** 0.8; // 0.15 = favourite, 0.9 = edge
        const a = lo + (0.15 + 0.7 * rnd()) * (hi - lo), rr = S * want * (0.85 + 0.3 * rnd());
        ps.push({ it, g, x: rr * Math.cos(a), y: rr * Math.sin(a), r: d * k.get(it) });
      });
    }
    for (let round = 0; round < 600; round++) {
      let moved = false;
      for (let i = 0; i < ps.length; i++) for (let j = i + 1; j < ps.length; j++) {
        const p = ps[i], q = ps[j], dx = q.x - p.x, dy = q.y - p.y, dist = Math.hypot(dx, dy) || 0.01, need = p.r + q.r + gap;
        if (dist < need) { const push = (need - dist) / 2 + 0.05, ux = dx / dist, uy = dy / dist; p.x -= ux * push; p.y -= uy * push; q.x += ux * push; q.y += uy * push; moved = true; }
      }
      for (const p of ps) if (!insideHeart(p.x, p.y, p.r, S)) { const dist = Math.hypot(p.x, p.y) || 1; p.x -= (p.x / dist) * 1.5; p.y -= (p.y / dist) * 1.5; moved = true; }
      if (!moved) break;
    }
    const ok = ps.every((p, i) => insideHeart(p.x, p.y, p.r, S) && ps.slice(i + 1).every((q) => Math.hypot(p.x - q.x, p.y - q.y) >= p.r + q.r + gap - 0.01));
    return ok ? ps : null;
  };
  // Smallest heart that takes everything at this base size; then the base size shrinks until the heart and the
  // labels fit the panel.
  const labelsFor = (discs, S) => {
    const out = [];
    for (const g of areas) {
      const title = g.title.toUpperCase(), half = Math.hypot(measure(F.semi, title, 10, 1.2) / 2, 4.5) + 3;
      const ds = discs.filter((p) => p.g === g);
      const a = Math.atan2(ds.reduce((t, p) => t + p.y, 0), ds.reduce((t, p) => t + p.x, 0));
      let R = Math.max(...ds.map((p) => Math.hypot(p.x, p.y) + p.r)) + 4;
      const ok = (x, y) => discs.every((p) => Math.hypot(p.x - x, p.y - y) >= p.r + half) && out.every((q) => Math.hypot(q.x - x, q.y - y) >= q.half + half) &&
        !inPoly(HEART, x / S + HX, y / S + HY);
      while (!ok(R * Math.cos(a), R * Math.sin(a)) && R < 1000) R += 1;
      const x = R * Math.cos(a), y = R * Math.sin(a);
      if (Math.abs(x) + half > W / 2 - edge || Math.abs(y) + half > H / 2 - edge) return null;
      out.push({ g, title, half, x, y });
    }
    return out;
  };
  let d = base, res = null;
  for (; d > base * 0.4 && !res; d *= 0.95) {
    let lo = 50, hi = 900, got = null, gotS = 0;
    for (let i = 0; i < 14; i++) { const m = (lo + hi) / 2, p = place(m, d); if (p) { hi = m; got = p; gotS = m; } else lo = m; }
    if (!got) continue;
    const inPanel = got.every((p) => Math.abs(p.x) + p.r <= W / 2 - edge && Math.abs(p.y) + p.r <= H / 2 - edge);
    const labs = !inPanel ? null : labels ? labelsFor(got, gotS) : [];
    if (labs) res = { discs: got, labs, S: gotS, d };
  }
  assert(res, `${file}: nothing fits`);
  // Checked again on the final picture: inside the heart, no two icons closer than the gap.
  res.discs.forEach((p, i) => res.discs.slice(i + 1).forEach((q) => assert(Math.hypot(p.x - q.x, p.y - q.y) >= p.r + q.r + gap - 0.01, `${file}: ${p.it.id} touches ${q.it.id}`)));

  const r1 = rng(99);
  let css = '', body = '';
  res.discs.forEach(({ it, x: px, y: py, r }, i) => {
    const x = cx + px, y = cy + py;
    let disc;
    if (it.tier === 'ai') {
      const col = iconColor(it, TILE);
      disc = `<circle cx="${r2(x)}" cy="${r2(y)}" r="${r2(r)}" fill="${mix(BG, col, 0.16)}" stroke="${col}" stroke-opacity="0.85" stroke-width="1.5"/>` + icon(it, x - r * 0.55, y - r * 0.55, r2(r * 1.1), TILE);
    } else {
      const sz = r2(r * 1.2);
      disc = `<circle cx="${r2(x)}" cy="${r2(y)}" r="${r2(r)}" fill="${TILE}" stroke="${LINE}"/>` + icon(it, x - sz / 2, y - sz / 2, sz, TILE);
    }
    // drift: a small loop of its own (period 5-9 s, start anywhere), within half the gap, so icons never touch.
    let anim = '';
    if (CHAOS === 'drift') {
      const amp = gap / 2 - 0.3, a = r1() * 2 * Math.PI, per = r2(5 + 4 * r1()), del = r2(-per * r1());
      css += `@keyframes f${i}{0%,100%{transform:translate(0,0)}50%{transform:translate(${r2(amp * Math.cos(a))}px,${r2(amp * Math.sin(a))}px)}}`;
      anim = ` style="animation:f${i} ${per}s ease-in-out ${del}s infinite"`;
    }
    body += `<g${anim}${isLegacy(it) ? ' opacity="0.45"' : ''}>${disc}</g>`;
  });
  for (const l of res.labs)
    body += text(F.semi, l.title, cx + l.x, cy + l.y + 3.6, 10, { anchor: 'middle', ls: 1.2, fill: l.g.a === 'legacy' ? '#6e7681' : '#9da5ae' });
  out(file, svg(W, H, body, css ? `<style>${css}@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style>` : ''));
  return `${file} base r=${r2(res.d)}`;
}

const res = [
  build(`variants/${D}/stack.svg`, { W: 840, H: 680, labels: true, base: 21, gap: CHAOS === 'drift' ? 7 : 4 }),
  build(`variants/${D}/stack-m.svg`, { W: 360, H: 360, labels: false, base: 11, gap: CHAOS === 'drift' ? 4 : 2 }),
];
linkCards(D, LINK_STYLES.contacts);
out(`variants/${D}.md`, `<!-- ${process.env.NAME ?? CHAOS} -->\n<div align="center">\n  ${pic(`${D}/stack.svg`, stackAlt)}\n  <br>\n  <sub>The more I like a tool, the closer it sits to the heart</sub>\n</div>\n\n<br>\n\n${linkRow(D)}\n`);
console.log('built', D, '|', res.join(' | '));
