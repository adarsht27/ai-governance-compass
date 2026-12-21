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

import { readFileSync, readdirSync } from 'node:fs'
import { CHANGELOG } from '../src/data/changelog.js'
test('UK, comparison and changelog entries are sourced', () => {
  for (const n of ['UK_PRINCIPLES','UK_REGULATORS','UK_KEY_LAWS','UK_COMPLIANCE_STEPS','UK_NOTES','COMPARISON','COMPARISON_NOTES']) checkSourced(n, g[n])
  checkSourced('CHANGELOG', CHANGELOG)
})
test('regulators are unique', () => {
  const names = g.UK_REGULATORS.map(r => r.name)
  assert.equal(new Set(names).size, names.length)
})
test('no component has hand-typed dates or the wrong DUAA link', () => {
  for (const f of readdirSync('src/components').filter(f => f.endsWith('.jsx'))) {
    const text = readFileSync(`src/components/${f}`, 'utf8')
    assert.doesNotMatch(text, /ukpga\/2025\/9\//, f)
    if (f !== 'About.jsx') assert.doesNotMatch(text, /\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]* 20\d\d\b/, f)
  }
})

test('entries not re-checked are marked', () => {
  for (const n of ['UK_PRINCIPLES', 'COMPARISON', 'COMPARISON_NOTES']) assert.ok(g[n].every(e => e.verified === false), n)
})
test('a compliance step cites the law it states', () =>
  assert.match(g.UK_COMPLIANCE_STEPS.find(s => s.step === 8).source, /uksi\/2026\/82/))
