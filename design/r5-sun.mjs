// Round 5, "Подсолнух": the user in the centre, everything else on Vogel's phyllotaxis spiral
// (angle n * 137.508 deg), so density is even. AI first, then techs in the PLACE order.
// Round 10 (env): SIZE = disc size per tech by the user's score, PLACE = where each tech sits,
// LIVE=1 = every disc is a link (for an HTML page; GitHub shows an SVG as <img>, so links there never work),
// STACK_HREF = a link around the whole picture in the .md.
import assert from 'node:assert/strict';
import { F, text as label, measure, out, mix, icon, iconColor, svg, stack, CAT, CAT_ORDER, linkCards, linkRow, pic, r2, me as avatar, OUT_DIR, SET,
  sizeK, stackAlt, keyLine, kinds, isLegacy, areaOf, AREA_ORDER, AREA_TITLE, LINK_STYLES, logoFromRef } from './lib.mjs';
import { hrefs } from './stack.mjs';
// Output folder and title follow the selection (env SET / OUT, see lib.mjs).
const D = OUT_DIR ?? 'r5d';
const TITLE = 'Подсолнух' + (SET === 'all' ? '' : ' · ' + { top: '8-10', modern: 'без старого' }[SET]);

const BG = '#0d1117', TILE = '#161b22', LINE = '#30363d';
const GOLDEN = (137.508 * Math.PI) / 180;
const idx = new Map(stack.map((s, i) => [s, i]));
// Round 14: env LEGACY=ring puts the "earlier" tools on their own dim outer orbit instead of in the spiral.
const LEGACY = process.env.LEGACY ?? 'inline';
if (!['inline', 'ring'].includes(LEGACY)) throw new Error(`unknown LEGACY=${LEGACY}`);
const outer = LEGACY === 'ring' ? stack.filter(isLegacy) : [];
const ai = stack.filter((s) => s.tier === 'ai'), techs = stack.filter((s) => s.tier !== 'ai' && !outer.includes(s));
const nAi = ai.length;

const SIZE = process.env.SIZE ?? 'equal', PLACE = process.env.PLACE ?? 'score', LIVE = process.env.LIVE === '1';
// env AIR: spiral = AI first on the spiral (rounds 5-12), ring = the three AI on the first orbit (round 13),
// mix = AI in among the favourites (round 14: "ближе какие-то ишки стоят, хотя есть мои другие любимые").
const AIR = process.env.AIR ?? 'spiral';
if (!['spiral', 'ring', 'mix'].includes(AIR)) throw new Error(`unknown AIR=${AIR}`);
// With PLACE=area, mix gives the AI their own labelled wedge, at a favourite's size.
if (AIR === 'mix' && !['score', 'area'].includes(PLACE)) throw new Error('AIR=mix needs PLACE=score or area');
const kOf = (it) => sizeK(it, SIZE);

const byScore = (a, b) => (b.score ?? 0) - (a.score ?? 0) || CAT_ORDER.indexOf(a.cat) - CAT_ORDER.indexOf(b.cat) || idx.get(a) - idx.get(b);
// Fixed seed, so "mixed" is the same picture on every build.
function shuffled(list, seed = 7) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    seed = (seed * 1103515245 + 12345) % 2147483648;
    const j = seed % (i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}
const ORDERS = {
  score: () => [...techs].sort(byScore), // higher score = closer to the centre
  kind: () => [...techs].sort((a, b) => CAT_ORDER.indexOf(a.cat) - CAT_ORDER.indexOf(b.cat) || byScore(a, b)), // one band per kind
  mixed: () => shuffled(techs), // big and small spread over the whole flower
  sector: () => [...techs].sort((a, b) => kOf(b) - kOf(a) || byScore(a, b)), // slots only; items go to wedges below
  area: () => [...techs].sort((a, b) => kOf(b) - kOf(a) || byScore(a, b)), // round 14: wedges by area, labelled
};
if (!ORDERS[PLACE]) throw new Error(`unknown PLACE=${PLACE}`);

const CSS = `<style>
@keyframes cw{to{transform:rotate(360deg)}}@keyframes ccw{to{transform:rotate(-360deg)}}
.up{transform-box:fill-box;transform-origin:center}
${LIVE ? 'a{cursor:pointer}a:hover .d,a:focus .d{stroke:#e6edf3;stroke-opacity:1;stroke-width:2}' : ''}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}
</style>`;
const SEC = 240;
const upright = `class="up" style="animation:ccw ${SEC}s linear infinite"`;
// Frame around the spiral (env FRAME): box = dark card with an edge, flat = card without the edge,
// circle = one dark disc behind the spiral, none = no background at all.
const FRAME = process.env.FRAME ?? 'box';
const panel = (w, h) => {
  const r = Math.min(w, h) / 2;
  const frames = {
    box: `<rect width="${w}" height="${h}" rx="16" fill="${BG}"/><rect x="0.5" y="0.5" width="${w - 1}" height="${h - 1}" rx="15.5" stroke="#21262d"/>`,
    flat: `<rect width="${w}" height="${h}" rx="16" fill="${BG}"/>`,
    circle: `<circle cx="${w / 2}" cy="${h / 2}" r="${r}" fill="${BG}"/><circle cx="${w / 2}" cy="${h / 2}" r="${r - 0.5}" stroke="#21262d"/>`,
    none: '',
  };
  if (!(FRAME in frames)) throw new Error(`unknown FRAME=${FRAME}`);
  return frames[FRAME];
};

// The centre (env CENTER): avatar = the user's GitHub avatar in a ring (round 5, "почему в центре не я?");
// round 16, because the profile page already shows that avatar right beside the README ("две аватарки"):
// site = the pixel icon of the user's site, mono = "MKY" as on the site's title "MKY Starlight",
// seeds = an empty sunflower heart, small = the avatar at 60%.
const CENTER = process.env.CENTER ?? 'avatar';
function me(cx, cy, r) {
  const ring = (rr, o) => `<circle cx="${cx}" cy="${cy}" r="${r2(rr)}" stroke="#e6edf3" stroke-opacity="${o}"/>`;
  const disc = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${TILE}"/>`;
  const centres = {
    avatar: () => avatar(cx, cy, r) + ring(r, 0.35),
    small: () => avatar(cx, cy, r2(r * 0.6)) + ring(r * 0.6, 0.35),
    site: () => {
      const s = Math.round(r * 1.1), logo = logoFromRef('pngpx:logos/site.png');
      return disc + ring(r, 0.35) + `<svg x="${r2(cx - s / 2)}" y="${r2(cy - s / 2)}" width="${s}" height="${s}" viewBox="${logo.vb}">${logo.raw}</svg>`;
    },
    mono: () => disc + ring(r, 0.35) + label(F.bold, 'MKY', cx, cy + r * 0.36 * 0.62, r * 0.62, { anchor: 'middle', ls: r * 0.06, fill: '#e6edf3' }),
    seeds: () => {
      // Vogel again, at seed scale: the heart of the flower the icons grow out of.
      let dots = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#1c1710"/>`;
      const n = 90, c = (r - 4) / Math.sqrt(n);
      for (let k = 1; k < n; k++) {
        const rr = c * Math.sqrt(k), a = k * GOLDEN;
        dots += `<circle cx="${r2(cx + rr * Math.cos(a))}" cy="${r2(cy + rr * Math.sin(a))}" r="${r2(0.9 + (1.6 * rr) / r)}" fill="${mix('#5a4120', '#c8913a', rr / r)}"/>`;
      }
      return dots + ring(r, 0.2);
    },
  };
  if (!centres[CENTER]) throw new Error(`unknown CENTER=${CENTER}`);
  return ring((CENTER === 'small' ? r * 0.6 : r) + 9, 0.08) + centres[CENTER]();
}

// o: panel w/h, avatar radius, AI disc radius, tech disc radius, icon size ratio, first orbit radius r0.
function build(file, o) {
  const { W, H, meR, aiR, tR, r0 } = o, cx = W / 2, cy = H / 2;
  const rFull = Math.min(W, H) / 2 - o.margin - aiR; // keeps the whole turning spiral inside the panel
  // Room taken from the spiral's outer edge: the legacy orbit (LEGACY=ring) and the area labels (PLACE=area).
  const lr = tR * 0.8, labels = PLACE === 'area' && o.labels;
  const rMax = rFull - (outer.length ? 2 * lr + 8 : 0) - (labels ? o.room ?? 26 : 0);
  let seq = [...ai, ...ORDERS[PLACE]()];
  // AIR=mix: Claude, Gemini and ChatGPT go in among the first favourites (spiral slots 3, 7, 11).
  if (AIR === 'mix' && PLACE === 'score') { seq = ORDERS.score(); ai.forEach((it, i) => seq.splice(3 + i * 4, 0, it)); }
  if (AIR === 'mix' && PLACE === 'area') seq = [...techs, ...ai].sort((a, b) => kOf(b) - kOf(a) || byScore(a, b));
  const lead = AIR === 'mix' ? 0 : nAi; // spiral slots taken by the AI before the wedges start
  const base = (it) => (outer.includes(it) ? lr : (it.tier === 'ai' ? aiR : tR) * kOf(it));
  // Each slot takes ring area in proportion to its disc's area; with equal sizes this is r0 + c * sqrt(n).
  const cum = [0];
  seq.forEach((it, n) => n && cum.push(cum[n - 1] + (base(seq[n - 1]) ** 2 + base(it) ** 2) / 2));
  // env AIR=ring (round 13): the three AI share the first orbit, 120 degrees apart, so Gemini and ChatGPT sit
  // as close to the avatar as Claude ("подтянул Джимини ближе ко мне", "GPT тоже немножко ближе").
  const ring = AIR === 'ring';
  // With the AI on a ring the techs' spiral starts at rIn (inside the ring's reach) instead of after the AI.
  const makeSlots = (rOut, rIn = r0) => seq.map((it, n) => {
    const onRing = ring && n < nAi;
    const a = onRing ? (n * 2 * Math.PI) / nAi : n * GOLDEN;
    const t = ring && rIn !== r0 ? (cum[n] - cum[nAi]) / (cum[seq.length - 1] - cum[nAi]) : cum[n] / cum[seq.length - 1];
    const r = onRing ? r0 : rIn + (rOut - rIn) * Math.sqrt(t);
    return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a), r0: r, a: ((a % (2 * Math.PI)) + 2 * Math.PI) % (2 * Math.PI) };
  });
  // env TIGHT=1 (round 13, "можно всё прижать сильнее"): same disc sizes, the spiral drawn in as far as it goes
  // with 3px gaps, so the icons sit closer to each other and to the avatar.
  const tight = process.env.TIGHT === '1';
  if (tight && ['sector', 'area'].includes(PLACE)) throw new Error(`TIGHT and PLACE=${PLACE} are not combined`);
  // LEGACY=ring: the earlier tools evenly on one outer orbit, at the edge the spiral used to reach.
  const Rl = rFull + aiR - lr;
  const legacySlots = outer.map((it, k) => {
    const a = ((k + 0.5) * 2 * Math.PI) / outer.length;
    return { x: cx + Rl * Math.cos(a), y: cy + Rl * Math.sin(a), r0: Rl, a };
  });
  let slots = [...makeSlots(rMax), ...legacySlots];
  let items = [...seq, ...outer];
  const wedgeOf = new Map();
  if (['sector', 'area'].includes(PLACE)) {
    // One wedge per kind (sector) or area (area), sized by how many items it has; inside a wedge, higher
    // score sits closer to the centre.
    const [keys, keyOf] = PLACE === 'area' ? [AREA_ORDER.filter((a) => a !== 'ai' || !lead), areaOf] : [CAT_ORDER, (t) => t.cat];
    const pool = lead ? techs : [...ai, ...techs];
    const free = slots.slice(lead, seq.length).map((s, i) => ({ s, i: i + lead })).sort((p, q) => p.s.a - q.s.a);
    const assigned = [];
    let at = 0;
    for (const key of keys) {
      // AI keep their stack order (Claude, Gemini, ChatGPT), the rest go by score.
      const group = pool.filter((t) => keyOf(t) === key).sort(key === 'ai' ? () => 0 : byScore);
      const wedge = free.slice(at, at + group.length).sort((p, q) => p.s.r0 - q.s.r0);
      wedge.forEach((w, k) => { assigned[w.i] = group[k]; wedgeOf.set(group[k], key); });
      at += group.length;
    }
    assert.equal(at, pool.length, `${file}: an item has no wedge`);
    items = [...seq.map((it, n) => (n < lead ? it : assigned[n])), ...outer];
    assert.equal(new Set(items).size, items.length, `${file}: sector lost an item`);
  }
  const place = (s) => items.map((it, n) => ({ it, ...slots[n], r: outer.includes(it) ? lr : base(it) * s }));
  // No overlaps (2px gap) with each other and with the avatar ring; always inside the panel, at any rotation.
  const fits = (discs, gap = 2) => discs.every((d, i) =>
    d.r0 + d.r <= Math.min(W, H) / 2 - 4 && Math.hypot(d.x - cx, d.y - cy) >= d.r + meR + 9 + 2 &&
    discs.slice(i + 1).every((e) => Math.hypot(d.x - e.x, d.y - e.y) >= d.r + e.r + gap));
  if (tight) {
    // Smallest outer radius, with the techs starting as close to the AI ring as fits; every pair keeps 3px.
    // Fit is not monotonic in either radius, so this scans the whole grid (about 20k layouts, under a second).
    let best = { rOut: rMax, rIn: r0 };
    for (let rIn = r0; rIn <= r0 + aiR * 2; rIn += 2) {
      for (let rOut = rMax; rOut > rIn + 60; rOut -= 1) {
        slots = [...makeSlots(rOut, rIn), ...legacySlots];
        if (rOut < best.rOut && fits(place(1), 3)) best = { rOut, rIn };
      }
    }
    slots = [...makeSlots(best.rOut, best.rIn), ...legacySlots];
    console.log(`${file}: drawn in to r=${best.rOut} (was ${r2(rMax)}), techs from r=${best.rIn}`);
  }
  // The largest scale that still fits; equal sizes never grow past the rated layout (scale 1), unless
  // env GROW=1 (round 14: after the cleanup there are fewer discs, so they may fill the old density back up,
  // the rated layout's 5px desktop gap).
  const grow = process.env.GROW === '1', growGap = o.labels ? 5 : 2.5;
  let s = 1;
  if (SIZE !== 'equal' || grow || !fits(place(1))) {
    let lo = 0.3, hi = SIZE === 'equal' && !grow ? 1 : 1.5;
    for (let k = 0; k < 30; k++) { const m = (lo + hi) / 2; if (fits(place(m), grow ? growGap : 2)) lo = m; else hi = m; }
    s = Math.floor(lo * 1000) / 1000;
  }
  const discs = place(s);
  let min = Infinity;
  discs.forEach((d, i) => {
    assert(d.r0 + d.r <= Math.min(W, H) / 2 - 4, `${file}: disc ${d.it.id} leaves the panel`);
    assert(Math.hypot(d.x - cx, d.y - cy) >= d.r + meR + 9 + 2, `${file}: disc ${d.it.id} hits the avatar`);
    for (const e of discs.slice(i + 1)) {
      const dist = Math.hypot(d.x - e.x, d.y - e.y);
      min = Math.min(min, dist - d.r - e.r);
      assert(dist >= d.r + e.r + 2, `${file}: ${d.it.id} overlaps ${e.it.id} (${r2(dist)} < ${d.r + e.r + 2})`);
    }
  });
  // Claude biggest; ChatGPT at least as big as Gemini (the user, 2026-11-27), on the picture, not only in AI_K.
  const rOf = (id) => discs.find((d) => d.it.id === id).r;
  assert(rOf('claude') > rOf('gemini') && rOf('chatgpt') >= rOf('gemini'), `${file}: AI sizes out of order`);
  if (ring) for (const id of ['gemini', 'chatgpt']) assert(Math.abs(discs.find((d) => d.it.id === id).r0 - r0) < 0.01, `${file}: ${id} left the AI ring`);
  let spiral = `<g style="transform-origin:${cx}px ${cy}px;animation:cw ${SEC}s linear infinite">`;
  discs.forEach(({ it, x, y, r }) => {
    let body;
    if (it.tier === 'ai') {
      const col = iconColor(it, TILE);
      body = `<circle class="d" cx="${r2(x)}" cy="${r2(y)}" r="${r2(r)}" fill="${mix(BG, col, 0.16)}" stroke="${col}" stroke-opacity="0.85" stroke-width="1.5"/>` +
        icon(it, x - r * 0.5, y - r * 0.5, Math.round(r), TILE);
    } else {
      // env RING=grey: one neutral edge for every tech instead of the colour of its kind.
      const col = CAT[it.cat][0], sz = Math.round(r * o.icon);
      const edge = process.env.RING === 'grey' ? LINE : mix(BG, col, 0.45);
      body = `<circle class="d" cx="${r2(x)}" cy="${r2(y)}" r="${r2(r)}" fill="${TILE}" stroke="${edge}"/>` +
        icon(it, x - sz / 2, y - sz / 2, sz, TILE);
    }
    if (LIVE) body = `<a href="${hrefs[it.id]}" target="_blank" rel="noopener" data-id="${it.id}" aria-label="${it.name}">${body}</a>`;
    // Earlier tools stay visible but step back.
    spiral += `<g ${upright}${isLegacy(it) ? ' opacity="0.45"' : ''}>${body}</g>`;
  });
  if (labels) {
    // One label per area, just outside the flower, in the middle of its wedge; it turns with the flower
    // but stays upright like the icons, so relative to the discs it can point any way: each label keeps a
    // whole circle (its half-diagonal) clear of every disc, of the other labels and of the panel edge.
    // When they do not fit, the spiral gives up 4px more room and is drawn again.
    const SIZE_L = 10, LS = 1.2, edge = Math.min(W, H) / 2;
    const Rbase = Math.max(...discs.map((d) => d.r0 + d.r)) + 6;
    const placed = [];
    for (const key of new Set(wedgeOf.values())) {
      const title = AREA_TITLE[key].toUpperCase();
      const half = Math.hypot(measure(F.semi, title, SIZE_L, LS) / 2, SIZE_L * 0.45) + 3;
      const ds = discs.filter((d) => wedgeOf.get(d.it) === key);
      const a = Math.atan2(ds.reduce((t, d) => t + Math.sin(d.a), 0), ds.reduce((t, d) => t + Math.cos(d.a), 0));
      let R = Rbase;
      const clear = (x, y) => discs.every((d) => Math.hypot(d.x - x, d.y - y) >= d.r + half) &&
        placed.every((p) => Math.hypot(p.x - x, p.y - y) >= p.half + half);
      while (!clear(cx + R * Math.cos(a), cy + R * Math.sin(a)) && R + half <= edge) R += 1;
      if (R + half > edge) return build(file, { ...o, room: (o.room ?? 26) + 4 });
      placed.push({ key, title, half, x: cx + R * Math.cos(a), y: cy + R * Math.sin(a) });
    }
    for (const p of placed)
      spiral += `<g ${upright}>${label(F.semi, p.title, p.x, p.y + SIZE_L * 0.36, SIZE_L, { anchor: 'middle', ls: LS, fill: p.key === 'legacy' ? '#6e7681' : '#9da5ae' })}</g>`;
  }
  const picture = svg(W, H, panel(W, H) + spiral + '</g>' + me(cx, cy, meR), CSS);
  out(file, picture);
  return { file, picture, s, gap: r2(min) };
}

const res = [
  build(`variants/${D}/stack.svg`, { W: 840, H: 680, meR: 48, aiR: 31, tR: 20, icon: 1.2, r0: 100, margin: 14, labels: true }),
  build(`variants/${D}/stack-m.svg`, { W: 360, H: 360, meR: 25, aiR: 18, tR: 11, icon: 1.55, r0: 55, margin: 4 }),
];
// env LINKS: one of lib.mjs LINK_STYLES.
const LINKS = process.env.LINKS ?? 'cards';
if (!LINK_STYLES[LINKS]) throw new Error(`unknown LINKS=${LINKS}`);
linkCards(D, LINK_STYLES[LINKS]);
// env TEXT (round 12, the stack as real text on the page as well as in the alt):
// line = one small line of the main web stack under the flower, details = the whole stack by kind, folded,
// both = the two together with a short alt, since the text below then carries the list (screen readers
// read a long alt in full, and every agent pipeline keeps plain text).
// fun1 / fun2 = a playful small line instead of the tech list ("можно написать что-то более прикольное");
// both only say what the picture really does.
const FUN = {
  fun1: `${stack.length} tools, one sunflower: each icon sits 137.5° after the last, like real seeds`,
  fun2: 'One slow turn every 4 minutes. The more I like a tool, the closer it sits to me',
  // round 14: the vote's comments found the first sentence needless
  fun3: 'The more I like a tool, the closer it sits to me',
};
const TEXT = process.env.TEXT ?? 'none';
if (!['none', 'line', 'details', 'both', ...Object.keys(FUN)].includes(TEXT)) throw new Error(`unknown TEXT=${TEXT}`);
assert.equal(SEC, 240, 'fun2 says one turn every 4 minutes');
const alt = TEXT === 'both' ? `Tech stack of makarasty: ${stack.length} tool icons around their avatar, listed as text below` : stackAlt;
const line = FUN[TEXT] ?? (['line', 'both'].includes(TEXT) ? keyLine.map((s) => s.name).join(' · ') : '');
const text = line ? `\n  <br>\n  <sub>${line}</sub>` : '';
const folded = ['details', 'both'].includes(TEXT) ? `\n\n<details>\n<summary><sub>Stack as text</sub></summary>\n\n` +
  kinds.map((k) => `**${k.title}:** ${k.items.map((s) => s.name).join(', ')}`).join('<br>\n') + `\n\n</details>` : '';
// Round 8: no header image and no "+N more" block (the user: "шапку видимо прийдеться убрать", "+21 more фигня").
const stackPic = pic(`${D}/stack.svg`, alt, process.env.STACK_HREF ? 'stack: click for the clickable version' : '');
const top = process.env.STACK_HREF ? `<a href="${process.env.STACK_HREF}">${stackPic}</a>` : stackPic;
out(`variants/${D}.md`, `<!-- ${process.env.NAME ?? TITLE} -->\n<div align="center">\n  ${top}${text}\n</div>\n\n<br>\n\n${linkRow(D)}${folded}\n`);
console.log(`built ${D} | SIZE=${SIZE} PLACE=${PLACE} |`, stack.length, 'items |', res.map((r) => `${r.file} scale=${r.s} min gap=${r.gap}`).join(' | '));
