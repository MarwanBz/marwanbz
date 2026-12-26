// Generates assets/languages-{light,dark}.svg — a compact "most used
// languages" card built from all public repos, restyled to match GitHub's
// own light/dark UI palettes. Runs locally or in CI (weekly schedule).
// No dependencies — plain Node 18+ fetch.

const USER = 'MarwanBz';
const TOP_N = 8;
const WIDTH = 350;
const BAR_WIDTH = 300;

// GitHub Linguist language colors (subset), fallback to gray.
const COLORS = {
  TypeScript: '#3178c6', JavaScript: '#f1e05a', CSS: '#663399', SCSS: '#c6538c',
  HTML: '#e34c26', Vue: '#41b883', Rust: '#dea584', Shell: '#89e051',
  Java: '#b07219', Python: '#3572A5', Go: '#00ADD8', Ruby: '#701516',
  PHP: '#4F5D95', C: '#555555', 'C++': '#f34b7d', 'C#': '#178600',
  Swift: '#F05138', Kotlin: '#A97BFF', Dart: '#00B4AB', Elixir: '#6e4a7e',
  Lua: '#000080', Haskell: '#5e5086', Zig: '#ec915c', Solidity: '#AA6746',
  Nunjucks: '#3d8137', MDX: '#fcb32c', 'Jinja': '#a52a22', Nix: '#7e7eff',
  Dockerfile: '#384d54', Makefile: '#427819', PowerShell: '#012456',
  Batchfile: '#C1F12E', Astro: '#ff5a03', Svelte: '#ff3e00', R: '#198CE7',
}

const PALETTES = {
  light: { text: '#1f2328', muted: '#59636e', track: 'rgba(31,35,40,0.08)' },
  dark: { text: '#e6edf3', muted: '#9198a1', track: 'rgba(240,246,252,0.1)' },
}

const FONT = "'Segoe UI', Ubuntu, Sans-Serif"

async function gh(path) {
  const res = await fetch(`https://api.github.com${path}`, {
    headers: {
      Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
      Accept: 'application/vnd.github+json',
      'User-Agent': 'language-stats-generator',
    },
  })
  if (!res.ok) throw new Error(`${path} -> ${res.status} ${await res.text()}`)
  return res.json()
}

async function allOwnedRepos() {
  const repos = []
  for (let page = 1; ; page++) {
    const batch = await gh(`/users/${USER}/repos?type=owner&per_page=100&page=${page}`)
    repos.push(...batch)
    if (batch.length < 100) return repos
  }
}

async function main() {
  const repos = (await allOwnedRepos()).filter((r) => !r.fork && !r.disabled)
  const bytes = new Map()
  for (const repo of repos) {
    const langs = await gh(`/repos/${repo.full_name}/languages`)
    for (const [name, size] of Object.entries(langs)) {
      bytes.set(name, (bytes.get(name) ?? 0) + size)
    }
  }
  if (bytes.size === 0) throw new Error('no language data found')

  const total = [...bytes.values()].reduce((a, b) => a + b, 0)
  const top = [...bytes.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
    .slice(0, TOP_N)
    .map(([name, size]) => ({ name, pct: (size / total) * 100 }))

  for (const [theme, palette] of Object.entries(PALETTES)) {
    const svg = renderCard(top, palette)
    const { writeFileSync, mkdirSync } = await import('node:fs')
    mkdirSync('assets', { recursive: true })
    writeFileSync(`assets/languages-${theme}.svg`, svg)
    console.log(`wrote assets/languages-${theme}.svg (${top.length} languages)`)
  }
}

const esc = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

function renderCard(langs, palette) {
  const rowH = 28
  const height = 58 + (langs.length - 1) * rowH + 30
  const rows = langs
    .map((lang, i) => {
      const y = 58 + i * rowH
      const color = COLORS[lang.name] ?? '#8b949e'
      const bar = BAR_WIDTH * (lang.pct / 100)
      return [
        `<circle cx="25" cy="${y - 4}" r="6" fill="${color}"/>`,
        `<text x="37" y="${y}" class="name">${esc(lang.name)}</text>`,
        `<text x="${WIDTH - 25}" y="${y}" class="pct" text-anchor="end">${lang.pct.toFixed(1)}%</text>`,
        `<rect x="25" y="${y + 6}" width="${BAR_WIDTH}" height="6" rx="3" fill="${palette.track}"/>`,
        `<rect x="25" y="${y + 6}" width="${bar.toFixed(1)}" height="6" rx="3" fill="${color}"/>`,
      ].join('\n      ')
    })
    .join('\n      ')

  return `<svg width="${WIDTH}" height="${height}" viewBox="0 0 ${WIDTH} ${height}" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Most used languages">
  <style>
    .title { font: 600 16px ${FONT}; fill: ${palette.text}; }
    .name { font: 400 12px ${FONT}; fill: ${palette.text}; }
    .pct { font: 400 12px ${FONT}; fill: ${palette.muted}; }
  </style>
  <title>Most used languages</title>
  <text x="25" y="32" class="title">Most used languages</text>
  ${rows}
</svg>
`
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
