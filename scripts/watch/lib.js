// Pure logic for the weekly source check; fetching and files are in run.js.
const AI = /\b(AI|artificial intelligence)\b/i
const MAX_LISTED = 15
const MAX_KEPT = 2000

const decode = s => s.replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16))).replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n))).replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&amp;/g, '&')
const text = s => decode(s.replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim()

// Text from outside sources goes into GitHub issues, so it is shown as plain text and cannot mention anyone.
const esc = s => s.replace(/[<>\[\]]/g, c => ({ '<': '&lt;', '>': '&gt;', '[': '\\[', ']': '\\]' })[c]).replace(/@(?=\w)/g, '@\u200b')
const safeUrl = u => /^https:\/\/[^\s)<>]+$/.test(u ?? '') ? u : ''

export const httpsOnly = items => items.filter(i => safeUrl(i.url))

// `until` is a heading after which the page only lists news and links; text from there on is ignored.
export function extractBlocks(html, until) {
  let main = html.match(/<main[\s\S]*<\/main>/i)?.[0] ?? ''
  if (until) {
    const cut = main.search(new RegExp(`<h[1-6][^>]*>\\s*${until}`, 'i'))
    if (cut > 0) main = main.slice(0, cut)
  }
  const body = main.replace(/<(script|style|nav)[\s\S]*?<\/\1>/gi, '')
  const blocks = body.split(/<\/?(?:p|li|h[1-6]|div|section|article|tr|td|th|ul|ol|table|br)\b[^>]*>/i).map(text).filter(t => t.length >= 25)
  return [...new Set(blocks)]
}

function feedItems(xml) {
  return [...xml.matchAll(/<(item|entry)\b[^>]*>([\s\S]*?)<\/\1>/gi)].map(([, , block]) => {
    const tag = name => block.match(new RegExp(`<${name}\\b[^>]*>([\\s\\S]*?)</${name}>`, 'i'))?.[1]
    const atomLink = block.match(/<link\b[^>]*href="([^"]+)"[^>]*\/?>/i)?.[1]
    const raw = text(tag('guid') ?? tag('id') ?? '')
    const url = decode(atomLink ?? text(tag('link') ?? '')).replace(/^http:/, 'https:') || raw.replace(/^http:/, 'https:')
    // legislation.gov.uk stamps each id with the time an editor last touched it; the change itself is what matters
    return { id: raw.replace(/\/modified\/[^/]*$/, '') || url, title: text(tag('title') ?? ''), url, date: text(tag('pubDate') ?? tag('published') ?? tag('updated') ?? '') }
  }).filter(i => i.id && i.title)
}

export function parseItems(source, body) {
  switch (source.kind) {
    case 'page': return extractBlocks(body, source.until).map(t => ({ id: t, title: t, url: source.url }))
    case 'sparql': return body.split(/\r?\n/).slice(1).map(l => l.match(/^"([^"]+)",?"?([^"]*)"?$/)).filter(Boolean)
      .map(([, celex, date]) => ({ id: celex, title: `${celex}${date ? ` (${date})` : ''}`, url: `https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:${celex}` }))
    case 'govuk': return JSON.parse(body).results.filter(r => AI.test(r.title))
      .map(r => ({ id: r.link, title: r.title, url: `https://www.gov.uk${r.link}`, date: r.public_timestamp }))
    default: return feedItems(body)
  }
}

// Items that share a title (one Act changing many provisions) are listed once, with a count.
const grouped = items => [...items.reduce((m, i) => m.set(i.title, { ...(m.get(i.title) ?? i), n: (m.get(i.title)?.n ?? 0) + 1 }), new Map()).values()]
const list = (heading, items, withLinks) => items.length
  ? `**${heading}**\n${grouped(items).slice(0, MAX_LISTED).map(i => `- ${esc(i.title)}${i.n > 1 ? ` ×${i.n}` : ''}${withLinks && safeUrl(i.url) ? ` (${safeUrl(i.url)})` : ''}`).join('\n')}${grouped(items).length > MAX_LISTED ? `\n- …and ${grouped(items).length - MAX_LISTED} more` : ''}\n\n`
  : ''
const ACT = 'To act: follow docs/MAINTAINING.md.'

// state: {items, failures}. A failed fetch never replaces the last good items.
export function check(source, prev, res) {
  let items = []
  try { if (res?.status === 200) items = parseItems(source, res.body) } catch { items = [] }
  if (items.length < (source.kind === 'page' ? 5 : 1)) {
    const failures = (prev?.failures ?? 0) + 1
    return {
      state: { items: prev?.items ?? [], failures },
      report: failures === 2 || (failures > 2 && failures % 4 === 2) ? { title: `Watch failing: ${source.label}`, body: `This source could not be read on two runs in a row, so changes to it are not being noticed.\n\n${source.url}\n\n${ACT}` } : null,
    }
  }
  if (!prev?.items?.length) return { state: { items, failures: 0 }, report: null }

  const known = new Set(prev.items.map(i => i.id))
  const now = new Set(items.map(i => i.id))
  const added = items.filter(i => !known.has(i.id))
  const removed = source.kind === 'page' ? prev.items.filter(i => !now.has(i.id)) : []
  const kept = source.kind === 'page' ? items : [...added, ...prev.items].slice(0, MAX_KEPT)
  const report = added.length || removed.length
    ? { title: `Update: ${source.label}`, body: `**Source:** ${safeUrl(source.url)}\n\n${list('Added', added, source.kind !== 'page')}${list('Removed', removed, false)}${ACT}` }
    : null
  return { state: { items: kept, failures: 0 }, report }
}

export function planIssues(reports, open) {
  return reports.map(r => {
    const existing = open.find(i => i.title === r.title)
    return existing ? { type: 'comment', number: existing.number, body: r.body } : { type: 'create', title: r.title, body: r.body }
  })
}

// A region whose feed failed keeps its old headlines and its old date.
export function buildNews(fetched, previous, now) {
  const news = { EU: [], UK: [], fetchedAt: {} }
  for (const region of ['EU', 'UK']) {
    const fresh = fetched[region]?.length > 0
    news[region] = fresh ? fetched[region].slice(0, 10) : previous[region] ?? []
    news.fetchedAt[region] = fresh ? now : previous.fetchedAt?.[region] ?? null
  }
  return news
}

export const quarterKey = iso => `${iso.slice(0, 4)}-Q${Math.floor((Number(iso.slice(5, 7)) - 1) / 3) + 1}`

export const staleFacts = (entries, today) =>
  entries.filter(e => (Date.parse(today) - Date.parse(e.lastChecked)) / 864e5 > 183)
