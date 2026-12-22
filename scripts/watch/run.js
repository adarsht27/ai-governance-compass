// Weekly check: read the watched sources, open GitHub issues for changes, refresh news, save state.
// Usage: node scripts/watch/run.js [--dry-run]
import { readFileSync, writeFileSync, existsSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { WATCHED, NEWS, MANUAL, USER_AGENT } from './sources.js'
import { parseItems, httpsOnly, check, planIssues, buildNews, quarterKey, staleFacts } from './lib.js'
import { ALL_FACTS } from '../../src/data/all.js'
import { todayISO } from '../../src/lib/dates.js'

const DRY = process.argv.includes('--dry-run')
const FILES = { state: 'scripts/watch/state.json', news: 'src/data/news.json', status: 'src/data/watch-status.json' }
const read = (f, fallback) => existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : fallback

async function get(source) {
  for (let attempt = 0; attempt < 2; attempt++) {
    try {
      const r = await fetch(source.url, { headers: { 'User-Agent': USER_AGENT, ...source.headers }, signal: AbortSignal.timeout(20000), redirect: 'follow' })
      return { status: r.status, body: await r.text() }
    } catch { /* try once more, then report as unreadable */ }
  }
  return null
}

const gh = (args, input) => execFileSync('gh', args, { input, encoding: 'utf8', stdio: ['pipe', 'pipe', 'inherit'] })

const state = read(FILES.state, { sources: {}, lastQuarter: null })
const today = todayISO()
const reports = []
const failing = []

// All sources are fetched at once, so one slow site cannot use up the job's time.
const [responses, newsResponses] = await Promise.all([
  Promise.all(WATCHED.map(get)),
  Promise.all(Object.values(NEWS).map(get)),
])

for (const [i, source] of WATCHED.entries()) {
  const result = check(source, state.sources[source.id], responses[i])
  state.sources[source.id] = result.state
  if (result.state.failures) failing.push(source.label)
  if (result.report) reports.push(result.report)
  console.log(`${result.state.failures ? 'FAILING' : 'ok     '} ${source.label} (${result.state.items.length} items)${result.report ? ' -> ' + result.report.title : ''}`)
}

const quarter = quarterKey(today)
if (state.lastQuarter && state.lastQuarter !== quarter) {
  const stale = staleFacts(ALL_FACTS, today)
  reports.push({
    title: `Quarterly check: ${quarter}`,
    body: `${failing.length ? `Sources failing right now: ${failing.join(', ')}\n\n` : ''}Pages the weekly check cannot read:\n${MANUAL.map(([n, u]) => `- ${n}: ${u}`).join('\n')}\n\nFacts not checked for six months (${stale.length}):\n${stale.slice(0, 40).map(f => `- ${f.label ?? f.title ?? f.q ?? f.id ?? f.role ?? f.name ?? f.dimension ?? 'entry'} (checked ${f.lastChecked})`).join('\n')}\n\nTo act: follow docs/MAINTAINING.md.`,
  })
}
state.lastQuarter = quarter

const fetchedNews = {}
for (const [i, [region, feed]] of Object.entries(NEWS).entries()) {
  const res = newsResponses[i]
  try {
    const items = res?.status === 200 ? parseItems(feed, res.body) : []
    fetchedNews[region] = httpsOnly(feed.onlyAI ? items.filter(i => /\b(AI|artificial intelligence)\b/i.test(i.title)) : items)
  } catch { fetchedNews[region] = null }
}
const news = buildNews(fetchedNews, read(FILES.news, { EU: [], UK: [], fetchedAt: {} }), new Date().toISOString())
for (const region of Object.keys(NEWS)) if (!fetchedNews[region]?.length) failing.push(`${region} news`)
console.log(`news: ${news.EU.length} EU, ${news.UK.length} UK${failing.some(f => f.endsWith('news')) ? ' (a feed failed; old headlines kept)' : ''}`)

if (DRY) {
  console.log(`dry run: ${reports.length} issue(s) would be written, nothing saved`)
  for (const r of reports) console.log(`\n--- ${r.title}\n${r.body}`)
  process.exit(0)
}

// Issues first: if GitHub fails, no state is saved and the change is found again next week.
if (reports.length) {
  try { gh(['label', 'create', 'update', '--color', '1a3a6e', '--description', 'A watched source changed', '--force']) } catch { /* label exists */ }
  const open = JSON.parse(gh(['issue', 'list', '--label', 'update', '--state', 'open', '--json', 'number,title', '--limit', '100']))
  for (const a of planIssues(reports, open)) {
    if (a.type === 'create') gh(['issue', 'create', '--title', a.title, '--body-file', '-', '--label', 'update'], a.body)
    else gh(['issue', 'comment', String(a.number), '--body-file', '-'], a.body)
  }
}
writeFileSync(FILES.state, JSON.stringify(state, null, 2) + '\n')
writeFileSync(FILES.news, JSON.stringify(news, null, 2) + '\n')
writeFileSync(FILES.status, JSON.stringify({ lastRun: new Date().toISOString(), failing }, null, 2) + '\n')
console.log(`saved. ${reports.length} issue(s) written, ${failing.length} source(s) failing`)
