import { test } from 'node:test'
import assert from 'node:assert/strict'
import { extractBlocks, check, planIssues, buildNews, quarterKey, staleFacts, parseItems } from '../scripts/watch/lib.js'

const src = { id: 'p', label: 'Policy page', url: 'https://example.org', kind: 'page' }
const para = n => `<p>This is watched paragraph number ${n} of the page.</p>`
const page = (...n) => ({ status: 200, body: `<main>${n.map(para).join('')}</main>` })
const baseline = check(src, undefined, page(1, 2, 3, 4, 5))

test('menus, scripts and short blocks are ignored', () =>
  assert.deepEqual(extractBlocks(`<nav>A long navigation menu outside of main</nav><main><script>var aVeryLongVariableName = 1</script><p>Short</p>${para(1)}</main>`),
    ['This is watched paragraph number 1 of the page.']))
test('first run is a silent baseline', () => assert.equal(baseline.report, null))
test('a change is reported once', () => {
  const next = check(src, baseline.state, page(1, 2, 3, 4, 6))
  assert.equal(next.report.title, 'Update: Policy page')
  assert.match(next.report.body, /number 6/)
  assert.match(next.report.body, /number 5/)
  assert.equal(check(src, next.state, page(1, 2, 3, 4, 6)).report, null)
})
test('a bot-check page is a failure, not a change', () => {
  const one = check(src, baseline.state, { status: 200, body: '<main><p>Please enable JavaScript to continue.</p></main>' })
  assert.equal(one.report, null)
  assert.deepEqual(one.state.items, baseline.state.items)
  assert.equal(check(src, one.state, { status: 202, body: '' }).report.title, 'Watch failing: Policy page')
})
test('a missing response is a failure and recovery resets the count', () => {
  const failed = check(src, baseline.state, null)
  assert.equal(failed.state.failures, 1)
  assert.equal(check(src, failed.state, page(1, 2, 3, 4, 5)).state.failures, 0)
})
test('mentions and markup are neutralised', () => {
  const feed = { ...src, kind: 'feed' }
  const rss = t => ({ status: 200, body: `<rss><channel><item><title>${t}</title><link>https://example.org/${t.length}</link></item></channel></rss>` })
  const r = check(feed, check(feed, undefined, rss('old')).state, rss('Hello @octocat &lt;img src=x&gt;')).report
  assert.doesNotMatch(r.body, /@octocat/)
  assert.doesNotMatch(r.body, /<img/)
})
test('feeds only report new items and remember old ones', () => {
  const feed = { ...src, kind: 'feed' }
  const rss = (...t) => ({ status: 200, body: `<rss><channel>${t.map(x => `<item><title>${x}</title><link>https://example.org/${x}</link></item>`).join('')}</channel></rss>` })
  const first = check(feed, undefined, rss('a', 'b'))
  const second = check(feed, first.state, rss('b', 'c'))
  assert.match(second.report.body, /- c \(https:\/\/example\.org\/c\)/)
  assert.equal(check(feed, second.state, rss('a', 'c')).report, null)
})
test('the other source formats yield items', () => {
  assert.equal(parseItems({ kind: 'sparql' }, '"celex","date"\n"32026R1744",2026-07-08\n').length, 1)
  assert.equal(parseItems({ kind: 'govuk' }, JSON.stringify({ results: [{ title: 'AI chatbots consultation', link: '/a', public_timestamp: '2026-12-08' }, { title: 'Anti-doping policy', link: '/b' }] })).length, 1)
  assert.equal(parseItems({ kind: 'feed' }, '<feed><entry><title>T</title><link href="https://x.org/t"/><id>urn:1</id></entry></feed>')[0].url, 'https://x.org/t')
})
test('an open issue gets a comment instead of a duplicate', () => {
  assert.equal(planIssues([{ title: 'Update: A', body: 'b' }], [{ number: 3, title: 'Update: A' }])[0].type, 'comment')
  assert.equal(planIssues([{ title: 'Update: A', body: 'b' }], [])[0].type, 'create')
})
test('a failed news feed keeps its headlines and its old date', () => {
  const old = { EU: [{ id: '1', title: 't', url: 'u' }], UK: [], fetchedAt: { EU: '2026-12-01T00:00:00Z', UK: null } }
  const news = buildNews({ EU: null, UK: [{ id: '2', title: 'u', url: 'v' }] }, old, '2026-12-22T00:00:00Z')
  assert.deepEqual(news.EU, old.EU)
  assert.deepEqual(news.fetchedAt, { EU: '2026-12-01T00:00:00Z', UK: '2026-12-22T00:00:00Z' })
})
test('quarter and staleness', () => {
  assert.equal(quarterKey('2027-04-01'), '2027-Q2')
  assert.equal(staleFacts([{ lastChecked: '2026-12-21' }, { lastChecked: '2026-01-01' }], '2026-12-21').length, 1)
})

import { httpsOnly } from '../scripts/watch/lib.js'
import { readFileSync } from 'node:fs'
test('news links must be https addresses', () => {
  assert.deepEqual(httpsOnly([{ url: 'https://a.org/x' }, { url: 'javascript:alert(1)' }, { url: 'http://a.org' }, { url: '' }]), [{ url: 'https://a.org/x' }])
  const news = JSON.parse(readFileSync('src/data/news.json', 'utf8'))
  for (const item of [...news.EU, ...news.UK]) assert.match(item.url, /^https:\/\//, item.title)
})

const legislation = { id: 'osa', label: 'OSA changes', kind: 'feed', url: 'https://www.legislation.gov.uk/changes/affected/ukpga/2023/50/data.feed' }
const change = (key, stamp, title = 'Crime Act 2026 effect on Online Safety Act 2023') =>
  `<entry><id>http://www.legislation.gov.uk/changes/affected/ukpga/2023/50/affecting/ukpga/2026/9/key-${key}/modified/${stamp}</id><title>${title}</title></entry>`
const feedOf = (...entries) => ({ status: 200, body: `<feed>${entries.join('')}</feed>` })

test('a legislation change re-stamped by an editor is not new', () => {
  const first = check(legislation, undefined, feedOf(change('aaa', '2026-12-16T10:00:00Z')))
  assert.equal(check(legislation, first.state, feedOf(change('aaa', '2026-12-18T14:50:46Z'))).report, null)
})
test('a really new legislation change is reported once, with its title grouped and an https address', () => {
  const first = check(legislation, undefined, feedOf(change('aaa', '2026-12-16T10:00:00Z')))
  const next = check(legislation, first.state, feedOf(change('bbb', '2026-12-20T10:00:00Z'), change('ccc', '2026-12-20T10:00:00Z'), change('aaa', '2026-12-16T10:00:00Z')))
  assert.equal((next.report.body.match(/Crime Act 2026 effect/g) || []).length, 1)
  assert.match(next.report.body, /×2/)
  assert.match(next.report.body, /\(https:\/\/www\.legislation\.gov\.uk\//)
})
test('a page can be read only down to a heading', () => {
  const html = `<main><h2>Application timeline</h2>${para(1)}${para(2)}<h2>Latest News</h2>${para(3)}${para(4)}</main>`
  assert.deepEqual(extractBlocks(html, 'Latest News').length, 2)
  assert.equal(extractBlocks(html).length, 4)
})
test('numeric character references are decoded', () =>
  assert.deepEqual(extractBlocks(`<main><p>The Commission&#039;s page &#8211; section number one of this page</p></main>`), ['The Commission\x27s page – section number one of this page']))
test('a source that keeps failing is reported again every few weeks', () => {
  let state; const reports = []
  for (let week = 1; week <= 11; week++) { const r = check(src, state ?? baseline.state, null); state = r.state; if (r.report) reports.push(week) }
  assert.deepEqual(reports, [2, 6, 10])
})
