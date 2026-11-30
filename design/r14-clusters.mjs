// Round 14, "Клумба": the vote's comments said the tools are "не поделены по областям", so here every area is
// its own small sunflower around the avatar, with its name under it; the three AI circle the avatar.
// Inside a small flower the user's favourite sits in the middle (higher score = closer to the flower's centre).
// Run: node design/r14-clusters.mjs (env OUT, SET=clean) -> variants/<OUT>/ and variants/<OUT>.md
import assert from 'node:assert/strict';
import { F, text, out, mix, icon, iconColor, svg, stack, areas, AREA_TITLE, AI_K, me, linkCards, linkRow, pic, stackAlt, LINK_STYLES, r2, SET, isLegacy } from './lib.mjs';

assert.equal(SET, 'clean', 'r14-clusters is drawn for the cleaned stack (SET=clean)');
const D = process.env.OUT ?? 'r14-e';
const BG = '#0d1117', TILE = '#161b22', LINE = '#30363d', SEC = 240;
const GOLDEN = (137.508 * Math.PI) / 180;
const ai = stack.filter((s) => s.tier === 'ai');
const groups = areas.filter((g) => g.a !== 'ai');

// A small Vogel flower for n discs of radius d: the tightest spacing that keeps `gap` between every pair.
function flower(n, d, gap) {
  const pts = (c) => Array.from({ length: n }, (_, k) => ({ r: c * Math.sqrt(k + 0.5), a: k * GOLDEN }));
  const ok = (p) => p.every((u, i) => p.slice(i + 1).every((v) =>
    Math.hypot(u.r * Math.cos(u.a) - v.r * Math.cos(v.a), u.r * Math.sin(u.a) - v.r * Math.sin(v.a)) >= 2 * d + gap));
  let c = d;
  while (!ok(pts(c))) c += 0.25;
  const p = pts(c);
  return { p, R: Math.max(...p.map((u) => u.r)) + d };
}

function build(file, { W, H, meR, aiR, r0, labels, margin, gap }) {
  const cx = W / 2, cy = H / 2, L = labels ? 20 : 0;
  const core = r0 + aiR * AI_K.claude + gap; // the avatar and the AI ring
  // For a disc radius d: each area's flower on its own ray, at distance T from the centre (or less where the
  // panel edge is nearer), so the flowers form one even ring instead of scattering to the corners.
  const layout = (d, T = Infinity) => {
    const fl = groups.map((g) => ({ g, ...flower(g.items.length, d, gap) }));
    const total = fl.reduce((t, f) => t + f.R, 0);
    let acc = 0;
    return fl.map((f) => {
      const th = -Math.PI / 2 + ((acc + f.R / 2) / total) * 2 * Math.PI;
      acc += f.R;
      const c = Math.cos(th), s = Math.sin(th);
      const lim = [
        c > 1e-9 ? (W - margin - f.R - cx) / c : c < -1e-9 ? (margin + f.R - cx) / c : Infinity,
        s > 1e-9 ? (H - margin - f.R - L - cy) / s : s < -1e-9 ? (margin + f.R - cy) / s : Infinity,
      ];
      const t = Math.min(T, ...lim);
      return { ...f, x: cx + t * c, y: cy + t * s, t };
    });
  };
  const fits = (fl) => fl.every((f, i) => f.t >= core + f.R &&
    fl.slice(i + 1).every((e) => Math.hypot(f.x - e.x, f.y - e.y) >= f.R + e.R + gap * 3));
  // Biggest discs that fit at all, then the smallest common ring radius that still fits with them.
  let lo = 4, hi = 40;
  for (let k = 0; k < 30; k++) { const m = (lo + hi) / 2; if (fits(layout(m))) lo = m; else hi = m; }
  const d = Math.floor(lo * 10) / 10;
  let T = core;
  while (!fits(layout(d, T))) T += 1;
  const fl = layout(d, T);
  assert(fits(fl), `${file}: the area flowers do not fit`);
  for (const f of fl) assert(f.x - f.R >= 0 && f.x + f.R <= W && f.y - f.R >= 0 && f.y + f.R + L <= H, `${file}: ${f.g.a} leaves the panel`);

  const up = `style="transform-box:fill-box;transform-origin:center;animation:ccw ${SEC}s linear infinite"`;
  const tech = (it, x, y, r) => {
    const sz = r2(r * 1.2);
    return `<g ${up}${isLegacy(it) ? ' opacity="0.45"' : ''}><circle cx="${r2(x)}" cy="${r2(y)}" r="${r2(r)}" fill="${TILE}" stroke="${LINE}"/>` +
      icon(it, x - sz / 2, y - sz / 2, sz, TILE) + '</g>';
  };
  let body = '';
  for (const f of fl) {
    body += `<g style="transform-origin:${r2(f.x)}px ${r2(f.y)}px;animation:cw ${SEC}s linear infinite">`;
    f.g.items.forEach((it, k) => { const u = f.p[k]; body += tech(it, f.x + u.r * Math.cos(u.a), f.y + u.r * Math.sin(u.a), d); });
    body += '</g>';
    if (labels) body += text(F.semi, f.g.title.toUpperCase(), f.x, f.y + f.R + 15, 10, { anchor: 'middle', ls: 1.2, fill: f.g.a === 'legacy' ? '#6e7681' : '#9da5ae' });
  }
  // The three AI on one orbit round the avatar (round 13), turning with it.
  body += `<g style="transform-origin:${cx}px ${cy}px;animation:cw ${SEC}s linear infinite">`;
  ai.forEach((it, n) => {
    const a = -Math.PI / 2 + (n * 2 * Math.PI) / ai.length, r = aiR * AI_K[it.id], x = cx + r0 * Math.cos(a), y = cy + r0 * Math.sin(a);
    const col = iconColor(it, TILE);
    body += `<g ${up}><circle cx="${r2(x)}" cy="${r2(y)}" r="${r2(r)}" fill="${mix(BG, col, 0.16)}" stroke="${col}" stroke-opacity="0.85" stroke-width="1.5"/>` +
      icon(it, x - r * 0.5, y - r * 0.5, Math.round(r), TILE) + '</g>';
  });
  body += '</g>';
  assert(r0 - aiR * AI_K.claude >= meR + 9 + 2, `${file}: the AI ring hits the avatar`);
  body += `<circle cx="${cx}" cy="${cy}" r="${meR + 9}" stroke="#e6edf3" stroke-opacity="0.08"/>` + me(cx, cy, meR) +
    `<circle cx="${cx}" cy="${cy}" r="${meR}" stroke="#e6edf3" stroke-opacity="0.35"/>`;
  const css = `<style>@keyframes cw{to{transform:rotate(360deg)}}@keyframes ccw{to{transform:rotate(-360deg)}}@media (prefers-reduced-motion:reduce){*{animation:none!important}}</style>`;
  out(file, svg(W, H, body, css));
  return `${file} disc r=${d}`;
}

const res = [
  build(`variants/${D}/stack.svg`, { W: 840, H: 680, meR: 48, aiR: 31, r0: 100, labels: true, margin: 6, gap: 3 }),
  build(`variants/${D}/stack-m.svg`, { W: 360, H: 360, meR: 25, aiR: 18, r0: 55, labels: false, margin: 2, gap: 2 }),
];
linkCards(D, LINK_STYLES.contacts);
out(`variants/${D}.md`, `<!-- ${process.env.NAME ?? 'Клумба: каждая область - свой цветок'} -->\n<div align="center">\n  ${pic(`${D}/stack.svg`, stackAlt)}\n</div>\n\n<br>\n\n${linkRow(D)}\n`);
console.log('built', D, '|', res.join(' | '));
