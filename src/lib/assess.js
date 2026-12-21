import { QUESTIONS } from '../data/questions.js'

export function isDisabled(q, answers) {
  if (!q.depends) return false
  const dep = answers[q.depends.id]
  if (!dep) return true
  return ![dep].flat().some(v => q.depends.values.includes(v))
}

// Questions come after the ones they depend on, so one pass also drops answers locked transitively.
export function liveAnswers(answers) {
  const live = {}
  for (const q of QUESTIONS) {
    if (answers[q.id] !== undefined && !isDisabled(q, live)) live[q.id] = answers[q.id]
  }
  return live
}

const ids = (prefix, n) => Array.from({ length: n }, (_, i) => `${prefix}${i + 1}`)

const FINDINGS = [
  { id: 'prohibited', area: 'eu', questions: ids('q_prohibited_', 10), parent: 'q_is_ai' },
  { id: 'high_annex3', area: 'eu', questions: ids('q_high_', 6), parent: 'q_is_ai' },
  { id: 'high_annex1a', area: 'eu', questions: ['q_annex1a'], parent: 'q_is_ai' },
  { id: 'high_annex1b', area: 'eu', questions: ['q_annex1b'], parent: 'q_is_ai' },
  { id: 'transparency', area: 'eu', questions: ids('q_limited_', 4), parent: 'q_is_ai' },
  { id: 'gpai', area: 'eu', questions: ['q_gpai_1'] },
  { id: 'gpai_systemic', area: 'eu', questions: ['q_gpai_2'], parent: 'q_gpai_1' },
  { id: 'uk_workplace', area: 'uk', questions: ['q_uk_workplace'] },
  { id: 'uk_platform', area: 'uk', questions: ['q_uk_platform'] },
]

export function assess(answers) {
  const live = liveAnswers(answers)
  const where = live.q_jurisdiction ?? []
  const selected = {
    eu: where.includes('eu') || where.includes('both_j'),
    uk: where.includes('uk') || where.includes('both_j'),
  }

  let findings = []
  for (const f of FINDINGS) {
    if (!selected[f.area]) continue
    const hits = f.questions.filter(q => live[q] === 'yes' || live[q] === 'unsure')
    if (!hits.length) continue
    const parentUnsure = live[f.parent] === 'unsure'
    findings.push({
      id: f.id,
      status: !parentUnsure && hits.some(q => live[q] === 'yes') ? 'applies' : 'maybe',
      questions: parentUnsure ? [f.parent, ...hits] : hits,
    })
  }
  // Systemic-risk duties include the standard ones.
  if (findings.some(f => f.id === 'gpai_systemic' && f.status === 'applies')) findings = findings.filter(f => f.id !== 'gpai')
  findings = findings.map(f => f.id === 'gpai' ? { ...f, open: live.q_gpai_open === 'yes' } : f)

  const role = live.q_role
  return {
    ...selected,
    duties: { provider: role !== 'deployer', deployer: role !== 'provider' },
    findings,
    unsure: Object.keys(live).filter(id => live[id] === 'unsure'),
    outOfScope: live.q_is_ai === 'no',
    minimal: selected.eu && live.q_is_ai === 'yes' && !findings.some(f => !f.id.startsWith('uk_')),
  }
}
