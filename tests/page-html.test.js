import { test } from 'node:test'
import assert from 'node:assert/strict'
import { pageHtml, sitemap } from '../scripts/page-html.js'

const template = '<html><head><title>x</title>\n<meta name="description" content="x" /></head><body><div id="root"></div></body></html>'
const page = { slug: 'about', title: 'A & "B"', description: 'Costs $& more' }
const site = { url: 'https://example.org/site/', name: 'N', goatcounter: '' }

test('fills in the page head and body, escaped', () => {
  const html = pageHtml(template, page, '<p>$& body</p>', site)
  assert.match(html, /<title>A &amp; &quot;B&quot;<\/title>/)
  assert.match(html, /content="Costs \$&amp; more"/)
  assert.match(html, /<link rel="canonical" href="https:\/\/example\.org\/site\/about\/">/)
  assert.match(html, /og:image" content="https:\/\/example\.org\/site\/og\.png"/)
  assert.ok(html.includes('<div id="root"><p>$& body</p></div>'))
  assert.doesNotMatch(html, /goatcounter/)
})
test('adds the visitor counter only when a code is set', () =>
  assert.match(pageHtml(template, page, '', { ...site, goatcounter: 'me' }), /data-goatcounter="https:\/\/me\.goatcounter\.com\/count"/))
test('sitemap lists every page', () => {
  const xml = sitemap([{ slug: '' }, { slug: 'about' }], site)
  assert.match(xml, /<loc>https:\/\/example\.org\/site\/<\/loc>/)
  assert.match(xml, /<loc>https:\/\/example\.org\/site\/about\/<\/loc>/)
})
