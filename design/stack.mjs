// One row per thing on the profile. Order inside a tier = how much it is used (first = most).
// tier: ai | main (каждый день) | active (активно) | tried (трогал)
// cat colours the periodic table; sym is its element symbol.
// score: the user's own 1-10 rating (2026-11-27); higher sits closer to the centre.
export const tiers = ['ai', 'main', 'active', 'tried'];

export const stack = [
  { id: 'claude', name: 'Claude', icon: 'siClaude', tier: 'ai', cat: 'ai', sym: 'Cl', tag: 'main' },
  { id: 'gemini', name: 'Gemini', icon: 'siGooglegemini', tier: 'ai', cat: 'ai', sym: 'Gm', tag: 'second' },
  { id: 'chatgpt', name: 'ChatGPT', icon: 'siOpenai', color: '#10A37F', tier: 'ai', cat: 'ai', sym: 'Gp', tag: 'images' },

  { id: 'windows', name: 'Windows', icon: 'siWindows', tier: 'main', cat: 'os', sym: 'Wn', score: 10 },
  { id: 'vscode', name: 'VS Code', icon: 'siVisualstudiocode', tier: 'main', cat: 'editor', sym: 'Vs', score: 10 },
  { id: 'typescript', name: 'TypeScript', icon: 'siTypescript', tier: 'main', cat: 'lang', sym: 'Ts', score: 9 },
  { id: 'javascript', name: 'JavaScript', icon: 'siJavascript', tier: 'main', cat: 'lang', sym: 'Js', score: 9 },
  { id: 'nodejs', name: 'Node.js', icon: 'siNodedotjs', tier: 'main', cat: 'web', sym: 'Nd', score: 9 },
  { id: 'bun', name: 'Bun', icon: 'siBun', tier: 'main', cat: 'web', sym: 'Bn', score: 10 },
  { id: 'vue', name: 'Vue', icon: 'siVuedotjs', tier: 'main', cat: 'web', sym: 'Vu', score: 9 },
  { id: 'nuxt', name: 'Nuxt', icon: 'siNuxt', tier: 'main', cat: 'web', sym: 'Nx', score: 10 },
  { id: 'java', name: 'Java', icon: 'java', tier: 'main', cat: 'lang', sym: 'Jv', score: 7 },
  { id: 'git', name: 'Git', icon: 'siGit', tier: 'main', cat: 'tool', sym: 'Gt', score: 10 },
  { id: 'actions', name: 'Actions', icon: 'siGithubactions', tier: 'main', cat: 'infra', sym: 'Ac', score: 7 },
  { id: 'obsidian', name: 'Obsidian', icon: 'siObsidian', tier: 'main', cat: 'apps', sym: 'Ob', score: 10 },
  { id: 'kotlin', name: 'Kotlin', icon: 'siKotlin', tier: 'main', cat: 'lang', sym: 'Kt', score: 6 },
  { id: 'gradle', name: 'Gradle', icon: 'siGradle', tier: 'main', cat: 'tool', sym: 'Gr', score: 8 },

  { id: 'docker', name: 'Docker', icon: 'siDocker', tier: 'active', cat: 'infra', sym: 'Dk', score: 6 },
  { id: 'csharp', name: 'C#', icon: 'siCsharp', tier: 'active', cat: 'lang', sym: 'Cs', score: 7 },
  { id: 'python', name: 'Python', icon: 'siPython', tier: 'active', cat: 'lang', sym: 'Py', score: 8 },
  { id: 'react', name: 'React', icon: 'siReact', tier: 'active', cat: 'web', sym: 'Re', score: 6 },
  { id: 'html', name: 'HTML', icon: 'siHtml5', tier: 'active', cat: 'web', sym: 'Ht', score: 10 },
  { id: 'css', name: 'CSS', icon: 'siCss', tier: 'active', cat: 'web', sym: 'Cc', score: 8 },
  { id: 'sass', name: 'Sass', icon: 'siSass', tier: 'active', cat: 'web', sym: 'Sa', score: 8 },
  { id: 'postgresql', name: 'PostgreSQL', icon: 'siPostgresql', tier: 'active', cat: 'data', sym: 'Pg', score: 10 },
  { id: 'redis', name: 'Redis', icon: 'siRedis', tier: 'active', cat: 'data', sym: 'Rd', score: 9 },
  { id: 'sqlite', name: 'SQLite', icon: 'siSqlite', color: '#5BA4DB', tier: 'active', cat: 'data', sym: 'Sq', score: 10 },
  { id: 'nginx', name: 'Nginx', icon: 'siNginx', tier: 'active', cat: 'infra', sym: 'Ng', score: 10 },
  { id: 'debian', name: 'Debian', icon: 'siDebian', color: '#D70A53', tier: 'active', cat: 'os', sym: 'Db', score: 10 },
  { id: 'intellij', name: 'IntelliJ', icon: 'siIntellijidea', tier: 'active', cat: 'editor', sym: 'Ij', score: 7 },
  { id: 'go', name: 'Go', icon: 'siGo', tier: 'active', cat: 'lang', sym: 'Go', score: 9 },
  { id: 'rust', name: 'Rust', icon: 'siRust', tier: 'active', cat: 'lang', sym: 'Rs', score: 9 },
  { id: 'firebase', name: 'Firebase', icon: 'siFirebase', tier: 'active', cat: 'data', sym: 'Fb', score: 9 },
  { id: 'mysql', name: 'MySQL', icon: 'siMysql', color: '#5D9BC4', tier: 'active', cat: 'data', sym: 'My', score: 8 },
  { id: 'lmdb', name: 'LMDB', icon: 'siDatabricks', tier: 'active', cat: 'data', sym: 'Lm', score: 10 },
  { id: 'vite', name: 'Vite', icon: 'siVite', tier: 'active', cat: 'web', sym: 'Vt', score: 9 },
  { id: 'tailwind', name: 'Tailwind', icon: 'siTailwindcss', tier: 'active', cat: 'web', sym: 'Tw', score: 10 },
  { id: 'discordjs', name: 'discord.js', icon: 'siDiscorddotjs', tier: 'active', cat: 'web', sym: 'Dj', score: 10 },
  { id: 'mindustry', name: 'Mindustry', icon: 'custom:mindustry', tier: 'active', cat: 'game', sym: 'Mi', score: 10 },
  { id: 'minecraft', name: 'Minecraft', icon: 'custom:minecraft', tier: 'active', cat: 'game', sym: 'Mc', score: 10 },
  { id: 'lavalink', name: 'Lavalink', icon: 'custom:lavalink', tier: 'active', cat: 'infra', sym: 'Ll', score: 10 },

  { id: 'mongodb', name: 'MongoDB', icon: 'siMongodb', tier: 'tried', cat: 'data', sym: 'Mg', score: 9 },
  { id: 'ubuntu', name: 'Ubuntu', icon: 'siUbuntu', tier: 'tried', cat: 'os', sym: 'Ub', score: 10 },
  { id: 'android', name: 'Android', icon: 'siAndroid', tier: 'tried', cat: 'os', sym: 'An', score: 10 },
  { id: 'unity', name: 'Unity', icon: 'siUnity', tier: 'tried', cat: 'game', sym: 'Un', score: 5 },
  { id: 'sublime', name: 'Sublime', icon: 'siSublimetext', tier: 'tried', cat: 'editor', sym: 'Sb', score: 10 },
  { id: 'ejs', name: 'EJS', icon: 'siEjs', tier: 'tried', cat: 'web', sym: 'Ej', score: 5 },
  { id: 'figma', name: 'Figma', icon: 'siFigma', tier: 'tried', cat: 'apps', sym: 'Fg', score: 8 },
  { id: 'drawio', name: 'draw.io', icon: 'siDiagramsdotnet', tier: 'tried', cat: 'apps', sym: 'Dw', score: 4 },
  { id: 'notion', name: 'Notion', icon: 'siNotion', tier: 'tried', cat: 'apps', sym: 'No', score: 7 },
  { id: 'gdrive', name: 'Drive', icon: 'siGoogledrive', tier: 'tried', cat: 'apps', sym: 'Gd', score: 4 },
  { id: 'pterodactyl', name: 'Pterodactyl', icon: 'siPterodactyl', color: '#4F8FD6', tier: 'tried', cat: 'infra', sym: 'Pt', score: 7 },
  { id: 'json', name: 'JSON', icon: 'siJson', tier: 'tried', cat: 'format', sym: 'Jn', score: 9 },
  { id: 'yaml', name: 'YAML', icon: 'siYaml', color: '#E8434F', tier: 'tried', cat: 'format', sym: 'Ym', score: 10 },
  { id: 'toml', name: 'TOML', icon: 'siToml', color: '#C9693B', tier: 'tried', cat: 'format', sym: 'Tm', score: 9 },
  { id: 'csv', name: 'CSV', icon: 'custom:csv', tier: 'tried', cat: 'format', sym: 'Cv', score: 10 },
  { id: 'env', name: '.env', icon: 'siDotenv', tier: 'tried', cat: 'format', sym: 'Ev', score: 10 },

  // Picked by the user 2026-11-27 from file counts across LiveProjects (no score yet).
  { id: 'bash', name: 'Bash', icon: 'siGnubash', tier: 'tried', cat: 'lang', sym: 'Sh', score: 8 },
  { id: 'powershell', name: 'PowerShell', icon: 'siGnubash', tier: 'tried', cat: 'lang', sym: 'Ps', score: 10 },
  { id: 'batch', name: 'Batch', icon: 'custom:batch', tier: 'tried', cat: 'lang', sym: 'Bt', score: 8 },
  { id: 'glsl', name: 'GLSL', icon: 'custom:glsl', tier: 'tried', cat: 'lang', sym: 'Gl', score: 5 },
  { id: 'sql', name: 'SQL', icon: 'custom:sql', tier: 'tried', cat: 'data', sym: 'Sl', score: 8 },
  { id: 'slint', name: 'Slint', icon: 'siSlint', tier: 'tried', cat: 'ui', sym: 'Si', score: 4 },
  { id: 'avalonia', name: 'Avalonia', icon: 'siAvaloniaui', tier: 'tried', cat: 'ui', sym: 'Av', score: 3 },
  { id: 'diff', name: 'Diff', icon: 'custom:diff', tier: 'tried', cat: 'tool', sym: 'Df', score: 10 },
  { id: 'markdown', name: 'Markdown', icon: 'siMarkdown', tier: 'tried', cat: 'format', sym: 'Md', score: 10 },
  { id: 'xml', name: 'XML', icon: 'siXml', tier: 'tried', cat: 'format', sym: 'Xm', score: 9 },
  { id: 'properties', name: 'Properties', icon: 'custom:properties', tier: 'tried', cat: 'format', sym: 'Pr', score: 9 },
  { id: 'svg', name: 'SVG', icon: 'siSvg', tier: 'tried', cat: 'format', sym: 'Sv', score: 7 },

  // Picked by the user 2026-11-27 ("help me remember"); modern tools only, no ESLint/Prettier. No score yet.
  { id: 'oxc', name: 'oxlint / oxfmt', icon: 'siOxc', tier: 'tried', cat: 'tool', sym: 'Ox', score: 10 },
  { id: 'playwright', name: 'Playwright', icon: 'custom:playwright', tier: 'tried', cat: 'tool', sym: 'Pw', score: 8 },
  { id: 'vitest', name: 'Vitest', icon: 'siVitest', tier: 'tried', cat: 'tool', sym: 'Vi', score: 10 },
  { id: 'zod', name: 'Zod', icon: 'siZod', tier: 'tried', cat: 'tool', sym: 'Zd', score: 9 },
  { id: 'prisma', name: 'Prisma', icon: 'siPrisma', tier: 'tried', cat: 'data', sym: 'Pm', score: 8 },
  { id: 'drizzle', name: 'Drizzle', icon: 'siDrizzle', tier: 'tried', cat: 'data', sym: 'Dz', score: 2 },
  { id: 'mariadb', name: 'MariaDB', icon: 'siMariadb', tier: 'tried', cat: 'data', sym: 'Ma', score: 8 },
  { id: 'fastify', name: 'Fastify', icon: 'siFastify', tier: 'tried', cat: 'web', sym: 'Fy', score: 9 },
  { id: 'elysia', name: 'Elysia', icon: 'custom:elysia', tier: 'tried', cat: 'web', sym: 'El', score: 8 },
  { id: 'ffmpeg', name: 'FFmpeg', icon: 'siFfmpeg', tier: 'tried', cat: 'media', sym: 'Ff', score: 8 },
  { id: 'ytdlp', name: 'yt-dlp', icon: 'custom:ytdlp', tier: 'tried', cat: 'media', sym: 'Yt', score: 9 },
  { id: 'obs', name: 'OBS', icon: 'siObsstudio', tier: 'tried', cat: 'media', sym: 'Ob', score: 6 },
  { id: 'davinci', name: 'DaVinci', icon: 'siDavinciresolve', tier: 'tried', cat: 'media', sym: 'Dv', score: 4 },
  { id: 'aseprite', name: 'Aseprite', icon: 'siAseprite', tier: 'tried', cat: 'media', sym: 'As', score: 8 },
];

// Where each stack item links to (round 10, clickable techs). The ones the old README on main had are
// kept as they were there; the rest point at the project's own site.
export const hrefs = {
  claude: 'https://claude.ai/', gemini: 'https://gemini.google.com/', chatgpt: 'https://chatgpt.com/',
  windows: 'https://www.microsoft.com/', vscode: 'https://code.visualstudio.com/', typescript: 'https://www.typescriptlang.org/',
  javascript: 'https://developer.mozilla.org/ru/docs/Learn/JavaScript/First_steps/What_is_JavaScript/',
  nodejs: 'https://nodejs.org/en/', bun: 'https://bun.sh/', vue: 'https://vuejs.org/', nuxt: 'https://nuxt.com/',
  java: 'https://en.wikipedia.org/wiki/Java_(programming_language)', git: 'https://git-scm.com/',
  actions: 'https://github.com/features/actions', obsidian: 'https://obsidian.md/about', kotlin: 'https://kotlinlang.org/',
  gradle: 'https://gradle.org/', docker: 'https://www.docker.com/', csharp: 'https://en.wikipedia.org/wiki/C_Sharp_%28programming_language%29',
  python: 'https://www.python.org/', react: 'https://react.dev/', html: 'https://ru.wikipedia.org/wiki/HTML5/',
  css: 'https://developer.mozilla.org/ru/docs/Web/CSS/Reference/', sass: 'https://sass-lang.com/',
  postgresql: 'https://www.postgresql.org/', redis: 'https://redis.io/', sqlite: 'https://www.sqlite.org/', nginx: 'https://nginx.org/',
  debian: 'https://www.debian.org/', intellij: 'https://www.jetbrains.com/idea/', go: 'https://go.dev/', rust: 'https://www.rust-lang.org/',
  firebase: 'https://firebase.google.com/', mysql: 'https://www.mysql.com/', lmdb: 'https://www.npmjs.com/package/lmdb/',
  vite: 'https://vite.dev/', tailwind: 'https://tailwindcss.com/', discordjs: 'https://discord.js.org/',
  mindustry: 'https://mindustrygame.github.io/', minecraft: 'https://www.minecraft.net/', lavalink: 'https://lavalink.dev/',
  mongodb: 'https://www.mongodb.com/', ubuntu: 'https://ubuntu.com/', android: 'https://www.android.com/', unity: 'https://unity.com/',
  sublime: 'https://www.sublimetext.com/', ejs: 'https://ejs.co/', figma: 'https://www.figma.com/', drawio: 'https://www.drawio.com/',
  notion: 'https://www.notion.com/', gdrive: 'https://drive.google.com/', pterodactyl: 'https://pterodactyl.io/',
  json: 'https://developer.mozilla.org/ru/docs/Learn/JavaScript/Objects/JSON/', yaml: 'https://ru.wikipedia.org/wiki/YAML/',
  toml: 'https://toml.io/en/', csv: 'https://en.wikipedia.org/wiki/Comma-separated_values', env: 'https://www.dotenv.org/docs/security/env.html',
  bash: 'https://www.gnu.org/software/bash/', powershell: 'https://learn.microsoft.com/powershell/', batch: 'https://en.wikipedia.org/wiki/Batch_file',
  glsl: 'https://www.khronos.org/opengl/wiki/OpenGL_Shading_Language', sql: 'https://en.wikipedia.org/wiki/SQL', slint: 'https://slint.dev/',
  avalonia: 'https://avaloniaui.net/', diff: 'https://en.wikipedia.org/wiki/Diff', markdown: 'https://commonmark.org/',
  xml: 'https://en.wikipedia.org/wiki/XML', properties: 'https://en.wikipedia.org/wiki/.properties', svg: 'https://developer.mozilla.org/ru/docs/Web/SVG',
  oxc: 'https://oxc.rs/', playwright: 'https://playwright.dev/', vitest: 'https://vitest.dev/', zod: 'https://zod.dev/',
  prisma: 'https://www.prisma.io/', drizzle: 'https://orm.drizzle.team/', mariadb: 'https://mariadb.org/', fastify: 'https://fastify.dev/',
  elysia: 'https://elysiajs.com/', ffmpeg: 'https://ffmpeg.org/', ytdlp: 'https://github.com/yt-dlp/yt-dlp', obs: 'https://obsproject.com/',
  davinci: 'https://www.blackmagicdesign.com/products/davinciresolve', aseprite: 'https://www.aseprite.org/',
};
for (const s of stack) if (!hrefs[s.id]) throw new Error(`no href for ${s.id}`);

// Round 14 cleanup (2026-11-30): the vote picked the sunflower, the comments said "too many useless tools,
// not split by area". My recommendation per item, the user decides on the review page:
// drop = gone from the profile, legacy = kept but shown apart as "earlier", anything else stays.
// The user's own words: IntelliJ "больше не использую"; EJS, MySQL, Pterodactyl, Firebase are old (2026-11-27).
export const fate = {
  // file formats: every developer reads and writes them, a reader learns nothing from seeing them listed
  json: 'drop', yaml: 'drop', toml: 'drop', csv: 'drop', env: 'drop', markdown: 'drop', xml: 'drop', properties: 'drop', svg: 'drop', diff: 'drop',
  // everyday apps, not development
  gdrive: 'drop', drawio: 'drop', notion: 'drop', obs: 'drop', davinci: 'drop', ytdlp: 'drop', aseprite: 'drop',
  drizzle: 'drop', // the user's score 2
  intellij: 'legacy', ejs: 'legacy', mysql: 'legacy', pterodactyl: 'legacy', firebase: 'legacy',
  sublime: 'legacy', batch: 'legacy', unity: 'legacy', slint: 'legacy', avalonia: 'legacy',
};
export const why = {
  json: 'формат файлов, его знает любой разработчик', yaml: 'формат файлов', toml: 'формат файлов', csv: 'формат файлов',
  env: 'файл настроек, не навык', markdown: 'формат текста, есть у всех', xml: 'формат файлов', properties: 'формат файлов',
  svg: 'формат картинок', diff: 'формат/утилита, есть у всех', gdrive: 'облако для файлов, не разработка',
  drawio: 'рисовалка схем, не разработка', notion: 'заметки, не разработка', obs: 'запись экрана, не разработка',
  davinci: 'монтаж видео, не разработка', ytdlp: 'качалка видео, мало говорит о навыках', aseprite: 'рисовалка пикселей, не разработка',
  drizzle: 'твоя оценка 2', intellij: 'ты сказал, что больше не используешь', ejs: 'ты назвал старым', mysql: 'ты назвал старым',
  pterodactyl: 'ты назвал старым', firebase: 'ты назвал старым', sublime: 'редактор, основной сейчас VS Code',
  batch: '.bat-скрипты, давно вытеснены PowerShell', unity: 'твоя оценка 5', slint: 'твоя оценка 4, пробовал',
  avalonia: 'твоя оценка 3, пробовал',
};
for (const id of Object.keys(fate)) if (!stack.some((s) => s.id === id) || !why[id]) throw new Error(`fate: bad id ${id}`);

// Clickable cards under the stack, in two groups: how to reach me, and everything else.
// Services link is kept as it is in README.md.
export const links = [
  { id: 'telegram', group: 'contact', name: 'Telegram', icon: 'siTelegram', href: 'https://t.me/makarasty/' },
  { id: 'proton', group: 'contact', name: 'Proton', icon: 'siProtonmail', href: 'mailto:makarasty@proton.me' },
  { id: 'gmail', group: 'contact', name: 'Gmail', icon: 'siGmail', href: 'mailto:makarastydev@gmail.com' },
  { id: 'npm', group: 'other', name: 'npm', icon: 'siNpm', href: 'https://www.npmjs.com/~makarasty' },
  { id: 'codewars', group: 'other', name: 'Codewars', icon: 'siCodewars', href: 'https://www.codewars.com/users/MaKarastY' },
  { id: 'monkeytype', group: 'other', name: 'Monkeytype', icon: 'siMonkeytype', href: 'https://monkeytype.com/profile/MaKarastY' },
  { id: 'services', group: 'other', name: 'Services', icon: 'siUptimekuma', color: '#5CDD8B', href: 'https://stats.uptimerobot.com/knqRXIY3qY' },
  // The old header image linked here; shown only with env SITE=1 until the user picks.
  { id: 'site', group: 'other', name: 'Site', icon: 'custom:site', href: 'https://makarasty.github.io/', optional: true },
];
