// Round 19 (2026-11-30): the heart, but not lined up ("слишком ровно выровненное"); a dense pile of icons whose
// overall outline is the heart (r19-chaos.mjs). Run: node design/r19.mjs -> variants/r19-*.md and the review page.
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const run = (file, env = {}) => execFileSync(process.execPath, [fileURLToPath(new URL(file, import.meta.url))],
  { env: { ...process.env, ...env }, stdio: 'inherit' });
const heart = (CHAOS, NAME) => run('./r19-chaos.mjs', { SET: 'clean', CENTER: 'none', CHAOS, NAME });

heart('scatter', 'Сердце-куча: иконки вперемешку, один размер');
heart('sizes', 'Сердце-куча: любимые крупнее, размеры чуть случайные');
heart('drift', 'Как предыдущее, и каждая иконка медленно плавает на месте');
run('./build.mjs', { SET: 'all' });
