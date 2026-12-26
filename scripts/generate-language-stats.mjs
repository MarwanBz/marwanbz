import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'

const USER = 'MarwanBz';
const TOP_N = 4;
const SIZE = 144;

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

async function gh(path) {
  const res = await fetch(`https://api.github.com${path}`, {
    headers: {
      ...(process.env.GITHUB_TOKEN && { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }),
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
  const repos = (await allOwnedRepos()).filter((r) => !r.private && !r.fork && !r.disabled)
  const bytes = new Map()
  for (const repo of repos) {
    const langs = await gh(`/repos/${repo.full_name}/languages`)
    for (const [name, size] of Object.entries(langs)) {
      bytes.set(name, (bytes.get(name) ?? 0) + size)
    }
  }
  if (bytes.size === 0) throw new Error('no language data found')

  const total = [...bytes.values()].reduce((a, b) => a + b, 0)
  const ranked = [...bytes.entries()]
    .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
  const groups = ranked.slice(0, TOP_N)
  const other = ranked.slice(TOP_N).reduce((sum, [, size]) => sum + size, 0)
  if (other) groups.push(['Other', other])
  const summary = groups.map(([name, size]) => {
    const pct = size / total * 100
    return `- ${esc(name)}: ${pct < 0.05 ? '&lt;0.1' : pct.toFixed(1)}%`
  }).join('\n')

  const readme = readFileSync('README.md', 'utf8')
  const marker = /<!-- language-summary:start -->[\s\S]*?<!-- language-summary:end -->/
  if (!marker.test(readme)) throw new Error('Language summary markers missing from README.md')
  mkdirSync('assets', { recursive: true })
  writeFileSync('assets/languages.svg', renderDonut(groups, total))
  writeFileSync('README.md', readme.replace(marker, () =>
    `<!-- language-summary:start -->\n\n${summary}\n\n<!-- language-summary:end -->`))
}

const esc = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')

function renderDonut(groups, total) {
  const center = SIZE / 2
  let bytes = 0
  const segments = groups.map(([name, size]) => {
    const start = bytes / total * 100
    bytes += size
    const share = size / total * 100
    return `    <circle cx="${center}" cy="${center}" r="58" pathLength="100" stroke="${COLORS[name] ?? '#8b949e'}" stroke-dasharray="${share.toFixed(6)} 100" stroke-dashoffset="${(-start).toFixed(6)}"/>`
  }).join('\n')
  return `<svg width="${SIZE}" height="${SIZE}" viewBox="0 0 ${SIZE} ${SIZE}" xmlns="http://www.w3.org/2000/svg">
  <g fill="none" stroke-width="20" transform="rotate(-90 ${center} ${center})">
${segments}
  </g>
</svg>
`
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
