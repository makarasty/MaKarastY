// Round 15 (2026-11-30): the user's cleanup picks (fate-picks.json: 52 keep, 10 earlier, 18 dropped) and the two
// round-14 winners, C (AI among the favourites, earlier tools on an outer orbit) and D (labelled area sectors),
// both rated 8, plus the two together.
// Run: node design/r15.mjs -> variants/r15-*.md and the review page.
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const run = (file, env = {}) => execFileSync(process.execPath, [fileURLToPath(new URL(file, import.meta.url))],
  { env: { ...process.env, ...env }, stdio: 'inherit' });
const base = { SET: 'clean', FRAME: 'none', SIZE: 'equal', PLACE: 'score', RING: 'grey', LINKS: 'contacts', TEXT: 'fun3',
  AIR: 'ring', AIK: 'near', GROW: '1' };
const sun = (OUT, NAME, env = {}) => run('./r5-sun.mjs', { ...base, OUT, NAME, ...env });

sun('r15-c', 'C: AI среди любимых, старое на внешней орбите', { LEGACY: 'ring', AIR: 'mix', AIK: 'mix' });
sun('r15-d', 'D: сектора по областям с подписями, AI вокруг тебя', { PLACE: 'area' });
sun('r15-cd', 'C + D: сектора с подписями, AI - свой сектор размером с любимых', { PLACE: 'area', AIR: 'mix', AIK: 'mix' });
run('./build.mjs', { SET: 'all' });
