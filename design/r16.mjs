// Round 16 (2026-11-30): the live profile shows the user's avatar twice (GitHub's own on the left, the flower's
// centre beside it), so the centre is tried four other ways (r5-sun.mjs env CENTER); everything else is the
// live README (final.mjs settings).
// Run: node design/r16.mjs -> variants/r16-*.md and the review page.
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const run = (file, env = {}) => execFileSync(process.execPath, [fileURLToPath(new URL(file, import.meta.url))],
  { env: { ...process.env, ...env }, stdio: 'inherit' });
const live = { SET: 'clean', FRAME: 'none', SIZE: 'equal', PLACE: 'area', RING: 'grey', LINKS: 'contacts', TEXT: 'fun3',
  AIR: 'mix', AIK: 'mix', GROW: '1' };
const sun = (OUT, NAME, CENTER) => run('./r5-sun.mjs', { ...live, OUT, NAME, CENTER });

sun('r16-avatar', 'Сейчас на GitHub: твой аватар в центре', 'avatar');
sun('r16-site', '1. Значок твоего сайта (пиксельный)', 'site');
sun('r16-mono', '2. Монограмма MKY, как в «MKY Starlight»', 'mono');
sun('r16-seeds', '3. Сердцевина подсолнуха: семечки по той же спирали', 'seeds');
sun('r16-small', '4. Аватар, но меньше', 'small');
run('./build.mjs', { SET: 'all' });
