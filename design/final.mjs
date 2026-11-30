// Builds the live profile: README.md + profile/ at the repo root, and the two vote pages.
// Kept from the earlier rounds: no header image, the user's cleanup (SET=clean, fate-picks.json), labelled
// areas with the AI as their own area and the earlier tools dim, contacts as cards and the other links as small
// icons, the whole stack in the alt text, no folded blocks ("открывашки запрещено использовать").
// Round 18 (the user's pick 2026-11-30, "давай оставим вариант R18-MORPH"): no centre, the icons fly
// disc -> heart -> star (r17-shapes.mjs SHAPE=morph). Env set here can be overridden from the command line.
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

// The script writes to variants/<OUT>/..., so OUT=../profile lands in <repo>/profile/ and its page in <repo>/profile.md.
execFileSync(process.execPath, [fileURLToPath(new URL('./r17-shapes.mjs', import.meta.url))], {
  env: { SET: 'clean', AIK: 'mix', CENTER: 'none', SHAPE: 'morph', ...process.env, OUT: '../profile', NAME: 'profile' },
  stdio: 'inherit',
});
execFileSync(process.execPath, [fileURLToPath(new URL('./classic.mjs', import.meta.url))], { stdio: 'inherit' });
const root = new URL('../', import.meta.url);
const page = new URL('profile.md', root);
const noTitle = (s) => s.replace(/^<!--.*-->\n/, '');
// The page links ../profile/... (relative to variants/); from the repo root that is profile/...
const readme = noTitle(fs.readFileSync(page, 'utf8')).replaceAll('../profile/', 'profile/');
fs.rmSync(page);
fs.writeFileSync(new URL('README.md', root), readme);
// Vote pages (the user sends two links to friends): GitHub renders any .md in the repo like a README.
// vote/new.md = this README, vote/old.md = the old badge profile brought up to date (classic.mjs).
fs.mkdirSync(new URL('vote/', root), { recursive: true });
fs.writeFileSync(new URL('vote/new.md', root), readme.replaceAll('profile/', '../profile/'));
fs.writeFileSync(new URL('vote/old.md', root), noTitle(fs.readFileSync(new URL('variants/classic.md', root), 'utf8'))
  .replaceAll('src="classic/', 'src="../variants/classic/'));
console.log('README.md, vote/new.md, vote/old.md written');
