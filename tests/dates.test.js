import { test } from 'node:test'
import assert from 'node:assert/strict'
import { todayISO, formatDate, withStatus, latestChecked } from '../src/lib/dates.js'

const list = [{ date: '2028-08-02' }, { date: '2025-02-02' }, { date: '2027-12-02' }, { date: '2027-12-02' }]

test('sorts and marks done, next and future', () => {
  assert.deepEqual(withStatus(list, '2026-12-21').map(m => m.status), ['done', 'next', 'next', 'future'])
})
test('a deadline dated today is in force', () => {
  assert.equal(withStatus(list, '2027-12-02')[1].status, 'done')
})
test('newest check date', () => assert.equal(latestChecked([{ lastChecked: '2026-12-21' }, { lastChecked: '2027-01-04' }]), '2027-01-04'))
test('formats a date', () => assert.equal(formatDate('2027-12-02'), '2 Dec 2027'))
test('uses the local calendar day', () => assert.equal(todayISO(new Date(2027, 0, 1, 0, 30)), '2027-01-01'))
test('unverified entries do not count as checked', () =>
  assert.equal(latestChecked([{ lastChecked: '2026-12-21' }, { lastChecked: '2027-01-04', verified: false }]), '2026-12-21'))
