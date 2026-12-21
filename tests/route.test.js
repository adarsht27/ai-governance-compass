import { test } from 'node:test'
import assert from 'node:assert/strict'
import { tabFromHash } from '../src/lib/route.js'
const ids = ['home', 'assess']
test('reads a tab', () => assert.equal(tabFromHash('#/assess', ids), 'assess'))
test('anything else is home', () => {
  for (const h of ['', '#', '#/nope', '#results', '#/assess/x']) assert.equal(tabFromHash(h, ids), 'home', h)
})
