import { test } from 'node:test'
import assert from 'node:assert/strict'
import { tabFromPath, pathFor } from '../src/lib/route.js'
import { PAGES } from '../src/data/pages.js'

const base = '/site/'
test('each page has its own address and reads back', () => {
  for (const p of PAGES) assert.equal(tabFromPath(pathFor(p.id, base), base), p.id, p.id)
  assert.equal(pathFor('home', base), '/site/')
  assert.equal(pathFor('timeline', base), '/site/eu-ai-act-timeline/')
})
test('a missing slash or index.html still opens the page', () => {
  assert.equal(tabFromPath('/site/eu-ai-act-timeline', base), 'timeline')
  assert.equal(tabFromPath('/site/eu-ai-act-timeline/index.html', base), 'timeline')
})
test('anything else is home', () => {
  for (const path of ['/site', '/site/nope/', '/other/about/', '/site/about/x']) assert.equal(tabFromPath(path, base), 'home', path)
})
test('search listings are distinct and fit', () => {
  for (const key of ['slug', 'title', 'description']) assert.equal(new Set(PAGES.map(p => p[key])).size, PAGES.length, key)
  for (const p of PAGES) {
    assert.ok(p.title.length <= 65, `${p.id} title ${p.title.length}`)
    assert.ok(p.description.length >= 70 && p.description.length <= 165, `${p.id} description ${p.description.length}`)
  }
})
