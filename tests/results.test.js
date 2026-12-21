import { test } from 'node:test'
import assert from 'node:assert/strict'
import { RESULT_CARDS } from '../src/data/results.js'
import { DATES } from '../src/data/dates.js'

test('every finding has a sourced card', () => {
  for (const id of ['prohibited','high_annex3','high_annex1a','high_annex1b','transparency','gpai','gpai_systemic','uk_workplace','uk_platform','minimal','unsure_definition']) {
    const c = RESULT_CARDS[id]
    assert.ok(c.title && c.source.startsWith('https://'), id)
    assert.match(c.lastChecked, /^\d{4}-\d{2}-\d{2}$/, id)
    if (c.dateKey) assert.ok(DATES[c.dateKey], id)
  }
})
