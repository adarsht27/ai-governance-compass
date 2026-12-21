import { test } from 'node:test'
import assert from 'node:assert/strict'
import { assess } from '../src/lib/assess.js'

const base = { q_role: 'provider', q_jurisdiction: ['eu'], q_is_ai: 'yes' }
const got = extra => assess({ ...base, ...extra }).findings.map(f => `${f.id}:${f.status}`)

test('unsure is never no', () => {
  assert.deepEqual(got({ q_high_1: 'unsure' }), ['high_annex3:maybe'])
  assert.equal(assess({ ...base, q_high_1: 'unsure' }).minimal, false)
})
test('transparency shows with high risk', () =>
  assert.deepEqual(got({ q_high_1: 'yes', q_limited_1: 'yes' }), ['high_annex3:applies', 'transparency:applies']))
test('Annex I is not minimal', () => {
  assert.deepEqual(got({ q_annex1b: 'yes' }), ['high_annex1b:applies'])
  assert.equal(assess({ ...base, q_annex1b: 'yes' }).minimal, false)
})
test('locked answers are ignored', () => {
  assert.deepEqual(got({ q_is_ai: 'no', q_prohibited_1: 'yes' }), [])
  assert.equal(assess({ ...base, q_is_ai: 'no' }).outOfScope, true)
  assert.deepEqual(got({ q_gpai_1: 'no', q_gpai_2: 'yes' }), [])
  assert.deepEqual(got({ q_uk_platform: 'yes' }), [])
})
test('an unsure parent caps the finding', () => {
  assert.deepEqual(got({ q_is_ai: 'unsure', q_prohibited_1: 'yes' }), ['prohibited:maybe'])
  assert.deepEqual(got({ q_gpai_1: 'unsure', q_gpai_2: 'yes' }), ['gpai:maybe', 'gpai_systemic:maybe'])
})
test('new bans are prohibited', () => assert.deepEqual(got({ q_prohibited_8: 'yes' }), ['prohibited:applies']))
test('real-time biometric identification: banned to use, high-risk to provide', () => {
  assert.deepEqual(got({ q_prohibited_10: 'yes' }), ['high_annex3:applies'])
  assert.deepEqual(got({ q_role: 'deployer', q_prohibited_10: 'yes' }), ['prohibited:applies'])
  assert.deepEqual(got({ q_role: 'both', q_prohibited_10: 'yes' }), ['prohibited:applies', 'high_annex3:applies'])
})
test('model duties fall on providers, not deployers', () => {
  assert.deepEqual(got({ q_role: 'deployer', q_gpai_1: 'yes', q_gpai_2: 'yes' }), [])
  assert.deepEqual(got({ q_role: 'both', q_gpai_1: 'yes' }), ['gpai:applies'])
})
test('transparency only counts duties the role holds', () => {
  assert.deepEqual(got({ q_role: 'deployer', q_limited_1: 'yes' }), [])
  assert.deepEqual(got({ q_role: 'provider', q_limited_3: 'yes' }), [])
  const mixed = assess({ ...base, q_role: 'deployer', q_limited_1: 'yes', q_limited_3: 'yes' }).findings[0]
  assert.deepEqual(mixed.questions, ['q_limited_3'])
})
test('EU results need the EU', () => assert.deepEqual(got({ q_jurisdiction: ['uk'], q_prohibited_1: 'yes' }), []))
test('role picks the duties', () => {
  assert.deepEqual(assess({ ...base, q_role: 'deployer' }).duties, { provider: false, deployer: true })
  assert.deepEqual(assess({ ...base, q_role: 'researcher' }).duties, { provider: true, deployer: true })
})
test('all clear is minimal; nothing answered is not', () => {
  assert.equal(assess(base).minimal, true)
  assert.equal(assess({}).minimal, false)
})

import { QUESTIONS } from '../src/data/questions.js'
import { RESULT_CARDS } from '../src/data/results.js'
test('question wording follows the Article', () => {
  const text = id => QUESTIONS.find(q => q.id === id).text
  assert.match(text('q_prohibited_2'), /significant harm/)
  assert.doesNotMatch(text('q_prohibited_5'), /policing/)
  assert.match(text('q_prohibited_4'), /philosophical.*sex life/)
  assert.match(text('q_gpai_1'), /develop/)
  assert.match(text('q_uk_platform'), /search/)
  assert.doesNotMatch(QUESTIONS.find(q => q.id === 'q_gpai_open').definition, /Open-weight \(open-source\)/)
})
test('the open-source exemption names its systemic-risk limit', () =>
  assert.match(RESULT_CARDS.gpai.openBody, /systemic risk/))

import { progress } from '../src/lib/assess.js'
test('progress never moves its target further away', () => {
  const steps = [{}, { q_role: 'provider' }, { q_role: 'provider', q_jurisdiction: ['eu'] }, { q_role: 'provider', q_jurisdiction: ['eu'], q_is_ai: 'no' }]
  const totals = steps.map(a => progress(a).total)
  assert.equal(totals[0], QUESTIONS.length)
  totals.slice(1).forEach((total, i) => assert.ok(total <= totals[i], totals.join()))
  assert.ok(totals[3] < totals[2])
  assert.equal(progress(steps[3]).answered, 3)
  assert.equal(progress({ q_jurisdiction: [] }).total, QUESTIONS.length)
})
