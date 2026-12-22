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
  assert.match(second.report.body, /c/)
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
test('an empty feed keeps the old headlines', () => {
  const old = { EU: [{ id: '1', title: 't', url: 'u' }], UK: [] }
  assert.deepEqual(buildNews({ EU: null, UK: [] }, old), old)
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
