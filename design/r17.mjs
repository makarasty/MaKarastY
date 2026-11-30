// Round 17 (2026-11-30): none of the round-16 centres won ("нечего не нравиться"), so the flower loses its centre
// and takes a shape: a full disc that still turns, a heart, a star (r17-shapes.mjs).
// Run: node design/r17.mjs -> variants/r17-*.md and the review page.
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const run = (file, env = {}) => execFileSync(process.execPath, [fileURLToPath(new URL(file, import.meta.url))],
  { env: { ...process.env, ...env }, stdio: 'inherit' });
const shape = (SHAPE, NAME) => run('./r17-shapes.mjs', { SET: 'clean', AIK: 'mix', CENTER: 'none', SHAPE, NAME });

shape('disc', 'Круг без центра (крутится, как сейчас)');
shape('heartc', 'Сердечко из самих иконок, без контура (стоит на месте)');
shape('starc', 'Звезда из самих иконок, без контура (стоит на месте)');
// Round 18 (2026-11-30, the user: "Да, собери перелёт"): the three shapes in one picture, the icons flying between them.
run('./r17-shapes.mjs', { SET: 'clean', AIK: 'mix', CENTER: 'none', SHAPE: 'morph', OUT: 'r18-morph', NAME: 'Перелёт: круг → сердце → звезда, каждая форма 7 секунд' });
run('./build.mjs', { SET: 'all' });
