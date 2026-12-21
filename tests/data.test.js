import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as g from '../src/data/governance.js'

export const checkSourced = (name, list) => {
  for (const e of list) {
    assert.ok(e.source?.startsWith('https://'), `${name}: source`)
    assert.match(e.lastChecked ?? '', /^\d{4}-\d{2}-\d{2}$/, `${name}: lastChecked`)
  }
}
test('EU entries are sourced', () => {
  for (const n of ['EU_RISK_TIERS', 'GPAI_TIERS', 'GPAI_NOTES', 'EU_ROLES', 'VALUE_CHAIN']) checkSourced(n, g[n])
})
test('Annex I has both sections and machinery is in B', () => {
  const a = g.EU_RISK_TIERS.find(t => t.id === 'high').annexI
  assert.ok(a.some(x => x.section === 'A'))
  assert.equal(a.find(x => /machinery/i.test(x.sector)).section, 'B')
})

import { EU_MILESTONES, UK_MILESTONES } from '../src/data/timeline.js'
test('milestones are dated and sourced', () => {
  for (const [n, l] of [['EU', EU_MILESTONES], ['UK', UK_MILESTONES]]) {
    checkSourced(n, l)
    for (const m of l) assert.match(m.date, /^\d{4}-\d{2}-\d{2}$/, m.label)
  }
  assert.ok(EU_MILESTONES.some(m => m.date === '2028-08-02'))
})
