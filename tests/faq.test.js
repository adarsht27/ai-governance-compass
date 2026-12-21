import { test } from 'node:test'
import assert from 'node:assert/strict'
import { FAQ } from '../src/data/faq.js'
import { PAGES } from '../src/data/pages.js'
import { DATES } from '../src/data/dates.js'
import { formatDate } from '../src/lib/dates.js'
import { pageHtml } from '../scripts/page-html.js'

test('every answer is sourced and leads to a real page', () => {
  for (const f of FAQ) {
    assert.ok(f.source.startsWith('https://'), f.q)
    assert.match(f.lastChecked, /^\d{4}-\d{2}-\d{2}$/, f.q)
    assert.ok(PAGES.some(p => p.id === f.page), f.q)
    assert.ok(f.q.endsWith('?'), f.q)
  }
})
test('the deadline answer follows the dates file', () => {
  const answer = FAQ.find(f => /high-risk rules apply/.test(f.q)).a
  for (const d of [DATES.annexIII, DATES.annexI]) assert.ok(answer.includes(formatDate(d)), d)
})
test('the home page describes itself to search engines, others do not', () => {
  const template = '<html><head><title>x</title><meta name="description" content="x"></head><body><div id="root"></div></body></html>'
  const site = { url: 'https://example.org/', name: 'N</script>', goatcounter: '' }
  const home = pageHtml(template, { slug: '', title: 't', description: 'd' }, '', site)
  const json = home.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1]
  assert.equal(JSON.parse(json)['@type'], 'WebApplication')
  assert.equal(JSON.parse(json).name, 'N</script>')
  assert.doesNotMatch(pageHtml(template, { slug: 'about', title: 't', description: 'd' }, '', site), /ld\+json/)
})
test('the deadline answer does not date the new bans to the first ones', () =>
  assert.ok(FAQ.find(f => /high-risk rules apply/.test(f.q)).a.includes(formatDate(DATES.newBans))))
test('the exemption answer names what is still owed', () =>
  assert.match(FAQ.find(f => /high-risk under/.test(f.q)).a, /register/))
