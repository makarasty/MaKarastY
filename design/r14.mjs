// Round 14 (2026-11-30): the vote picked the sunflower; its comments asked for fewer useless tools and a split by
// area. All variants use the cleaned stack (SET=clean: lib.mjs FATE), drop the first sentence of the line
// (TEXT=fun3), and let the discs grow back to the old density now that there are fewer (GROW=1).
// Run: node design/r14.mjs -> variants/r14-*.md and the review page.
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const run = (file, env = {}) => execFileSync(process.execPath, [fileURLToPath(new URL(file, import.meta.url))],
  { env: { ...process.env, ...env }, stdio: 'inherit' });
const base = { SET: 'clean', FRAME: 'none', SIZE: 'equal', PLACE: 'score', RING: 'grey', LINKS: 'contacts', TEXT: 'fun3',
  AIR: 'ring', AIK: 'near', GROW: '1' };
const sun = (OUT, NAME, env = {}) => run('./r5-sun.mjs', { ...base, OUT, NAME, ...env });

sun('r14-a', 'Как в голосовании, но без лишнего; старые бледные прямо в спирали');
sun('r14-b', 'Старые вынесены на отдельную бледную внешнюю орбиту', { LEGACY: 'ring' });
sun('r14-c', 'Как B, но Claude, Gemini и ChatGPT стоят среди любимых, размером как они', { LEGACY: 'ring', AIR: 'mix', AIK: 'mix' });
sun('r14-d', 'Сектора по областям с подписями (Languages, Web, Data...), старые - свой бледный сектор', { PLACE: 'area' });
// The flower line is not true here (favourites sit in the middle of each small flower, not next to the avatar).
run('./r14-clusters.mjs', { ...base, OUT: 'r14-e', NAME: 'Клумба: каждая область - свой маленький цветок с подписью' });
run('./build.mjs', { SET: 'all' });
