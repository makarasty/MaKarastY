// Round 17 (2026-11-30): no centre at all ("мб форму поменять на звездочку, сердечко или такое без центра?").
// The icons fill a shape (env SHAPE: disc, heart, star) instead of circling an avatar. Same rules as the live
// README: one wedge per area round the shape's middle, labelled; the user's favourites nearest the middle;
// earlier tools dim; AI are their own wedge at the size of every other disc.
// Run: SET=clean node design/r17-shapes.mjs (env SHAPE, OUT, NAME)
import assert from 'node:assert/strict';
import { F, text, measure, out, mix, icon, iconColor, svg, stack, areas, isLegacy, linkCards, linkRow, pic, stackAlt, LINK_STYLES, r2, SET } from './lib.mjs';

assert.equal(SET, 'clean', 'r17-shapes is drawn for the cleaned stack (SET=clean)');
const SHAPE = process.env.SHAPE ?? 'disc', D = process.env.OUT ?? `r17-${SHAPE}`;
const BG = '#0d1117', TILE = '#161b22', LINE = '#30363d', SEC = 240;
const GOLDEN = (137.508 * Math.PI) / 180;
const groups = areas; // AI first, then Languages ... Earlier
const N = groups.reduce((t, g) => t + g.items.length, 0);
assert.equal(N, stack.length, 'every item is in an area');

// Unit shapes, centred on (0, 0), y down. `inside(x, y)` for a shape of size 1.
const STAR = Array.from({ length: 10 }, (_, k) => {
  const a = -Math.PI / 2 + (k * Math.PI) / 5, r = k % 2 ? 0.62 : 1; // fat arms: 62 discs cannot fill thin ones
  return [r * Math.cos(a), r * Math.sin(a)];
});
const inPoly = (poly, x, y) => {
  let c = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
};
const SHAPES = {
  // outline: a faint contour behind the discs, so 62 round icons still read as a heart or a star
  disc: { inside: (x, y) => x * x + y * y <= 1, spin: true, outline: false },
  // (x^2 + y^2 - 1)^3 - x^2 y^3 <= 0 with y up; shifted so the heart's middle sits at (0, 0)
  heart: { inside: (x, y) => { const X = x * 1.25, Y = -y * 1.25 + 0.15; return (X * X + Y * Y - 1) ** 3 - X * X * Y ** 3 <= 0; }, spin: false, outline: true },
  star: { inside: (x, y) => inPoly(STAR, x, y), spin: false, outline: true },
};
// Contour shapes (the user: no outline, "чтобы оно вырисовывало сердце аккуратно"): the outer row of icons runs
// along the shape's own line with an icon on every corner (the heart's notch and point, every star tip), and
// the rest fill the inside. `contour` is a list of runs, each a polyline from one corner to the next.
const heartSide = (from, to, n = 400) => Array.from({ length: n + 1 }, (_, k) => {
  const t = from + ((to - from) * k) / n;
  return [(16 * Math.sin(t) ** 3) / 17, -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 17];
});
const STAR5 = Array.from({ length: 10 }, (_, k) => {
  const a = -Math.PI / 2 + (k * Math.PI) / 5, r = k % 2 ? 0.5 : 1;
  return [r * Math.cos(a), r * Math.sin(a)];
});
const contourShape = (runs) => {
  const poly = runs.flatMap((r) => r.slice(0, -1));
  return { contour: runs, inside: (x, y) => inPoly(poly, x, y), spin: false, outline: false };
};
SHAPES.heartc = contourShape([heartSide(0, Math.PI), heartSide(Math.PI, 2 * Math.PI)]);
SHAPES.starc = contourShape(STAR5.map((v, i) => [v, STAR5[(i + 1) % STAR5.length]]));
// SHAPE=morph: the icons fly disc -> heart -> star and back (the user: "перелетало с формы на форму").
const MORPH = ['disc', 'heartc', 'starc'];
let shape = SHAPES[SHAPE === 'morph' ? MORPH[0] : SHAPE];
if (!shape) throw new Error(`unknown SHAPE=${SHAPE}`);

// For a contour shape at size S: icons every (2d + gap) along each run, corners included, then Vogel points
// inside that keep clear of them. Returns null when two icons would touch (a too sharp corner at this size).
function contourAt(S, d, gap) {
  const step = 2 * d + gap;
  const clear = (q, set) => set.every((r) => Math.hypot(q[0] - r[0], q[1] - r[1]) >= step - 1e-6);
  // Corners first (they make the silhouette), then a walk along every run, dropping an icon wherever it is
  // clear of all icons already on the rim; on a curve or round a sharp tip this keeps every pair apart.
  const runs = shape.contour.map((run) => run.map(([x, y]) => [x * S, y * S]));
  const rim = runs.map((r) => r[0]);
  if (!rim.every((q, i) => clear(q, rim.slice(i + 1)))) return null;
  for (const p of runs) {
    for (let i = 1; i < p.length; i++) {
      const len = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]), n = Math.max(1, Math.ceil(len / 2));
      for (let k = 1; k <= n; k++) {
        const q = [p[i - 1][0] + ((p[i][0] - p[i - 1][0]) * k) / n, p[i - 1][1] + ((p[i][1] - p[i - 1][1]) * k) / n];
        if (clear(q, rim)) rim.push(q);
      }
    }
  }
  const ox = rim.reduce((t, q) => t + q[0], 0) / rim.length, oy = rim.reduce((t, q) => t + q[1], 0) / rim.length;
  let c = d;
  const vogel = (cc, m) => Array.from({ length: m }, (_, k) => [ox + cc * Math.sqrt(k + 0.5) * Math.cos(k * GOLDEN), oy + cc * Math.sqrt(k + 0.5) * Math.sin(k * GOLDEN)]);
  while (!vogel(c, 200).every((q, i, a) => clear(q, a.slice(i + 1, i + 40)))) c += 0.25;
  const inner = vogel(c, N * 8).filter(([x, y]) => shape.inside(x / S, y / S) && clear([x, y], rim));
  return { rim, inner };
}

// mode.solve: return the best layout instead of drawing it; mode.at: the layout at that exact disc radius.
function build(file, { W, H, labels, gap }, mode = {}) {
  const cx = W / 2, cy = H / 2, edge = 3;
  // A disc of radius d sits inside the shape when its centre and 8 points on its rim are inside.
  const fitsShape = (x, y, d, s) => [[0, 0], ...Array.from({ length: 8 }, (_, k) => [Math.cos(k * Math.PI / 4) * d, Math.sin(k * Math.PI / 4) * d])]
    .every(([u, v]) => shape.inside((x + u) / s, (y + v) / s));
  const contourLayout = (d) => {
    // The smallest size whose rim plus inside holds all N icons; extra inside points nearest the rim are left out.
    let lo = 20, hi = 2000, got = null, gotS = 0;
    for (let k = 0; k < 40; k++) {
      const m = (lo + hi) / 2, c = contourAt(m, d, gap);
      // touching corners or too few places: grow; more rim icons than items: shrink; otherwise try smaller
      if (!c || c.rim.length + c.inner.length < N) lo = m;
      else { hi = m; if (c.rim.length <= N) { got = c; gotS = m; } }
    }
    if (!got) return null;
    const near = (q) => Math.min(...got.rim.map((r) => Math.hypot(q[0] - r[0], q[1] - r[1])));
    const inner = [...got.inner].sort((p, q) => near(q) - near(p)).slice(0, N - got.rim.length);
    const pts = [...got.rim, ...inner];
    const mx = pts.reduce((t, p) => t + p[0], 0) / N, my = pts.reduce((t, p) => t + p[1], 0) / N;
    return { d, s: gotS, mx, my, outline: [], pts: pts.map(([x, y]) => ({ x: x - mx, y: y - my, a: Math.atan2(y - my, x - mx), r: Math.hypot(x - mx, y - my) })) };
  };
  const layout = (d) => {
    if (shape.contour) return contourLayout(d);
    // Vogel points, as tight as `gap` allows, then the smallest shape size that holds all N discs.
    let c = d;
    const near = (pts) => pts.every((p, i) => pts.slice(i + 1, i + 40).every((q) => Math.hypot(p[0] - q[0], p[1] - q[1]) >= 2 * d + gap));
    const vogel = (cc, m) => Array.from({ length: m }, (_, k) => [cc * Math.sqrt(k + 0.5) * Math.cos(k * GOLDEN), cc * Math.sqrt(k + 0.5) * Math.sin(k * GOLDEN)]);
    while (!near(vogel(c, 200))) c += 0.25;
    const pool = vogel(c, N * 6);
    let lo = 10, hi = 2000;
    for (let k = 0; k < 40; k++) { const m = (lo + hi) / 2; if (pool.filter(([x, y]) => fitsShape(x, y, d, m)).length >= N) hi = m; else lo = m; }
    const s = hi;
    const pts = pool.filter(([x, y]) => fitsShape(x, y, d, s)).slice(0, N);
    // Middle of the drawn shape, so "nearer the middle" reads right for the heart too.
    const mx = pts.reduce((t, p) => t + p[0], 0) / N, my = pts.reduce((t, p) => t + p[1], 0) / N;
    // The shape's edge, found along 240 rays from its own origin, pushed out a little past the discs' rims.
    const outline = !shape.outline ? [] : Array.from({ length: 240 }, (_, k) => {
      const t = (k / 240) * 2 * Math.PI;
      let a = 0, b = 2;
      for (let i = 0; i < 30; i++) { const m = (a + b) / 2; if (shape.inside(m * Math.cos(t), m * Math.sin(t))) a = m; else b = m; }
      const R = a * s + d * 0.4;
      return { x: R * Math.cos(t) - mx, y: R * Math.sin(t) - my };
    });
    return { d, s, mx, my, outline, pts: pts.map(([x, y]) => ({ x: x - mx, y: y - my, a: Math.atan2(y - my, x - mx), r: Math.hypot(x - mx, y - my) })) };
  };
  // Wedges: points by angle, one run per area; inside a run the nearest points go to the highest scores.
  const assign = (pts) => {
    const byAngle = [...pts].sort((p, q) => p.a - q.a), out = [];
    let at = 0;
    for (const g of groups) {
      const run = byAngle.slice(at, at + g.items.length).sort((p, q) => p.r - q.r);
      g.items.forEach((it, k) => out.push({ it, g, ...run[k] }));
      at += g.items.length;
    }
    return out;
  };
  // Labels just outside their wedge; each keeps a circle of its half-diagonal clear of discs, labels and edge.
  const placeLabels = (discs, d, outline, l) => {
    const placed = [];
    for (const g of groups) {
      const title = g.title.toUpperCase(), half = Math.hypot(measure(F.semi, title, 10, 1.2) / 2, 4.5) + 3;
      const ds = discs.filter((p) => p.g === g);
      const a = Math.atan2(ds.reduce((t, p) => t + Math.sin(p.a), 0), ds.reduce((t, p) => t + Math.cos(p.a), 0));
      let R = Math.max(...ds.map((p) => p.r)) + d + 4;
      const ok = (x, y) => discs.every((p) => Math.hypot(p.x - x, p.y - y) >= d + half) && placed.every((q) => Math.hypot(q.x - x, q.y - y) >= q.half + half) &&
        outline.every((o) => Math.hypot(o.x - x, o.y - y) >= half + 2) && !((outline.length || shape.contour) && shape.inside((x + l.mx) / l.s, (y + l.my) / l.s));
      while (!ok(R * Math.cos(a), R * Math.sin(a)) && R < 1000) R += 1;
      const x = R * Math.cos(a), y = R * Math.sin(a);
      const inPanel = shape.spin ? R + half <= Math.min(W, H) / 2 - edge : Math.abs(x) + half <= W / 2 - edge && Math.abs(y) + half <= H / 2 - edge;
      if (!inPanel) return null;
      placed.push({ g, title, half, x, y });
    }
    return placed;
  };
  const tryD = (d) => {
    const l = layout(d);
    if (!l) return null;
    const discs = assign(l.pts);
    const inPanel = discs.every((p) => shape.spin ? p.r + d <= Math.min(W, H) / 2 - edge
      : Math.abs(p.x) + d <= W / 2 - edge && Math.abs(p.y) + d <= H / 2 - edge) &&
      l.outline.every((o) => Math.abs(o.x) <= W / 2 - edge && Math.abs(o.y) <= H / 2 - edge);
    if (!inPanel) return null;
    const labs = labels ? placeLabels(discs, d, l.outline, l) : [];
    return labs ? { d, discs, labs, outline: l.outline } : null;
  };
  if (mode.at) return tryD(mode.at);
  let lo = 4, hi = 40, best = null;
  for (let k = 0; k < 24; k++) { const m = (lo + hi) / 2, t = tryD(m); if (t) { lo = m; best = t; } else hi = m; }
  assert(best, `${file}: nothing fits`);
  if (mode.solve) return best;
  const { d, discs, labs, outline } = best;
  // No two discs touch (the Vogel spacing guarantees it; checked here anyway).
  discs.forEach((p, i) => discs.slice(i + 1).forEach((q) => assert(Math.hypot(p.x - q.x, p.y - q.y) >= 2 * d + gap - 0.01, `${file}: ${p.it.id} touches ${q.it.id}`)));

  const up = shape.spin ? ` style="transform-box:fill-box;transform-origin:center;animation:ccw ${SEC}s linear infinite"` : '';
  let body = shape.spin ? `<g style="transform-origin:${cx}px ${cy}px;animation:cw ${SEC}s linear infinite">` : '<g>';
  if (outline.length) body += `<path d="M${outline.map((o) => `${r2(cx + o.x)} ${r2(cy + o.y)}`).join('L')}Z" fill="#11161d" stroke="#30363d" stroke-width="1.5" stroke-linejoin="round"/>`;
  for (const { it, x: px, y: py } of discs) {
    const x = cx + px, y = cy + py;
    let disc;
    if (it.tier === 'ai') {
      const col = iconColor(it, TILE);
      disc = `<circle cx="${r2(x)}" cy="${r2(y)}" r="${r2(d)}" fill="${mix(BG, col, 0.16)}" stroke="${col}" stroke-opacity="0.85" stroke-width="1.5"/>` + icon(it, x - d * 0.55, y - d * 0.55, r2(d * 1.1), TILE);
    } else {
      const sz = r2(d * 1.2);
      disc = `<circle cx="${r2(x)}" cy="${r2(y)}" r="${r2(d)}" fill="${TILE}" stroke="${LINE}"/>` + icon(it, x - sz / 2, y - sz / 2, sz, TILE);
    }
    body += `<g${up}${isLegacy(it) ? ' opacity="0.45"' : ''}>${disc}</g>`;
  }
  for (const l of labs)
    body += `<g${up}>${text(F.semi, l.title, cx + l.x, cy + l.y + 3.6, 10, { anchor: 'middle', ls: 1.2, fill: l.g.a === 'legacy' ? '#6e7681' : '#9da5ae' })}</g>`;
  body += '</g>';
  const css = `<style>@keyframes cw{to{transform:rotate(360deg)}}@keyframes ccw{to{transform:rotate(-360deg)}}@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style>`;
  out(file, svg(W, H, body, css));
  return `${file} disc r=${r2(d)}`;
}

// Each shape is laid out on its own, then all three again at the smallest of their disc sizes, so an icon keeps
// its size in flight. Every icon is drawn once at (0, 0) and moved by its own keyframes; each shape holds HOLD
// seconds, a flight takes MOVE. Area labels belong to one shape and fade in after it lands, out before it leaves.
// With reduced motion (or no CSS animation at all) the SVG transform attributes show the disc, still.
const HOLD = 7, MOVE = 1.5, FADE = 0.4;
function morph(file, o) {
  const cx = o.W / 2, cy = o.H / 2;
  const first = MORPH.map((k) => { shape = SHAPES[k]; return build(file, o, { solve: true }); });
  const d = Math.min(...first.map((t) => t.d));
  const at = MORPH.map((k) => { shape = SHAPES[k]; const t = build(file, o, { at: d }); assert(t, `${file}: ${k} does not fit at r=${r2(d)}`); return t; });
  shape = SHAPES[MORPH[0]];
  const T = MORPH.length * (HOLD + MOVE), pct = (s) => r2((s / T) * 100);
  const pos = (k, it) => { const p = at[k].discs.find((q) => q.it === it); return [r2(cx + p.x), r2(cy + p.y)]; };
  let css = '', body = '';
  stack.forEach((it, i) => {
    const P = MORPH.map((_, k) => pos(k, it)), tr = ([x, y]) => `{transform:translate(${x}px,${y}px)}`;
    css += `@keyframes m${i}{` + MORPH.map((_, k) => `${pct(k * (HOLD + MOVE))}%,${pct(k * (HOLD + MOVE) + HOLD)}%${tr(P[k])}`).join('') + `100%${tr(P[0])}}`;
    let disc;
    if (it.tier === 'ai') {
      const col = iconColor(it, TILE);
      disc = `<circle r="${r2(d)}" fill="${mix(BG, col, 0.16)}" stroke="${col}" stroke-opacity="0.85" stroke-width="1.5"/>` + icon(it, -d * 0.55, -d * 0.55, r2(d * 1.1), TILE);
    } else {
      const sz = r2(d * 1.2);
      disc = `<circle r="${r2(d)}" fill="${TILE}" stroke="${LINE}"/>` + icon(it, -sz / 2, -sz / 2, sz, TILE);
    }
    body += `<g transform="translate(${P[0][0]} ${P[0][1]})" style="animation:m${i} ${T}s ease-in-out infinite"><g${isLegacy(it) ? ' opacity="0.45"' : ''}>${disc}</g></g>`;
  });
  MORPH.forEach((_, k) => {
    if (!at[k].labs.length) return;
    const on = k * (HOLD + MOVE), off = on + HOLD;
    css += `@keyframes l${k}{0%{opacity:0}${pct(on)}%{opacity:0}${pct(on + FADE)}%{opacity:1}${pct(off - FADE)}%{opacity:1}${pct(off)}%{opacity:0}100%{opacity:0}}`;
    body += `<g opacity="${k === 0 ? 1 : 0}" style="animation:l${k} ${T}s linear infinite">` + at[k].labs.map((l) =>
      text(F.semi, l.title, cx + l.x, cy + l.y + 3.6, 10, { anchor: 'middle', ls: 1.2, fill: l.g.a === 'legacy' ? '#6e7681' : '#9da5ae' })).join('') + '</g>';
  });
  out(file, svg(o.W, o.H, body, `<style>${css}@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style>`));
  return `${file} disc r=${r2(d)}, cycle ${T}s`;
}
const make = SHAPE === 'morph' ? morph : build;
const res = [
  make(`variants/${D}/stack.svg`, { W: 840, H: 680, labels: true, gap: 5 }),
  make(`variants/${D}/stack-m.svg`, { W: 360, H: 360, labels: false, gap: 2.5 }),
];
linkCards(D, LINK_STYLES.contacts);
const line = { disc: 'The more I like a tool, the closer it sits to the middle', heart: 'The more I like a tool, the closer it sits to the heart',
  star: 'The more I like a tool, the closer it sits to the middle' }[SHAPE.replace(/c$/, '')] ?? 'The more I like a tool, the closer it sits to the middle';
out(`variants/${D}.md`, `<!-- ${process.env.NAME ?? SHAPE} -->\n<div align="center">\n  ${pic(`${D}/stack.svg`, stackAlt)}\n  <br>\n  <sub>${line}</sub>\n</div>\n\n<br>\n\n${linkRow(D)}\n`);
console.log('built', D, '|', res.join(' | '));
