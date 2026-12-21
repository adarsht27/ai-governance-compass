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
test('real-time remote biometric identification is prohibited', () =>
  assert.deepEqual(got({ q_prohibited_10: 'yes' }), ['prohibited:applies']))
test('EU results need the EU', () => assert.deepEqual(got({ q_jurisdiction: ['uk'], q_prohibited_1: 'yes' }), []))
test('role picks the duties', () => {
  assert.deepEqual(assess({ ...base, q_role: 'deployer' }).duties, { provider: false, deployer: true })
  assert.deepEqual(assess({ ...base, q_role: 'researcher' }).duties, { provider: true, deployer: true })
})
test('all clear is minimal; nothing answered is not', () => {
  assert.equal(assess(base).minimal, true)
  assert.equal(assess({}).minimal, false)
})
