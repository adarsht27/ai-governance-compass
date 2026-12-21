import { useState, useEffect } from 'react'
import { QUESTIONS, LINKS } from '../data/questions.js'
import { RESULT_CARDS, UK_STEPS_SHORT, RESOURCES } from '../data/results.js'
import { DATES } from '../data/dates.js'
import { assess, isDisabled, progress } from '../lib/assess.js'
import { formatDate, todayISO } from '../lib/dates.js'
import Checked from './Checked.jsx'
import { RESULT_FACTS } from '../data/all.js'
import styles from './Assessment.module.css'

// ─── TOOLTIP ─────────────────────────────────────────────────────────────────
function InfoTip({ text, link, linkLabel }) {
  const [open, setOpen] = useState(false)
  return (
    <span className={styles.tipWrap}>
      <button
        type="button"
        className={styles.tipBtn}
        onClick={() => setOpen(o => !o)}
        aria-label="Show definition"
      >?</button>
      {open && (
        <div className={styles.tipBox}>
          <p className={styles.tipText}>{text}</p>
          {link && (
            <a href={link} target="_blank" rel="noopener" className={styles.tipLink}>
              {linkLabel} ↗
            </a>
          )}
          <button type="button" className={styles.tipClose} onClick={() => setOpen(false)}>✕</button>
        </div>
      )}
    </span>
  )
}

// ─── RESULTS ─────────────────────────────────────────────────────────────────
const questionText = id => QUESTIONS.find(q => q.id === id).text

function List({ title, items }) {
  return (
    <div className={styles.dutyBlock}>
      <strong>{title}</strong>
      <ul>{items.map(item => <li key={item}>{item}</li>)}</ul>
    </div>
  )
}

function Card({ id, finding, duties, answers }) {
  const card = RESULT_CARDS[id]
  const date = card.dateKey && DATES[card.dateKey]
  const open = finding?.open && card.openBody
  const toSettle = finding?.status === 'maybe' ? finding.questions.filter(q => answers[q] === 'unsure') : []

  return (
    <div className={`${styles.oblCard} ${styles[card.tone]}`}>
      <div className={styles.oblLabel}>
        {finding?.status === 'maybe' && 'May apply: '}{card.title}
        {date && <span className={styles.artLink}>{date <= todayISO() ? 'In force since' : 'Applies from'} {formatDate(date)}</span>}
        {open && <span className={styles.openBadge}>Open-source: reduced obligations</span>}
      </div>
      <div className={styles.oblDetail}>
        {toSettle.length > 0 && <List title="You answered “Unsure”. Settle this first:" items={toSettle.map(questionText)} />}
        {open ? card.openBody : card.body}
        {card.byQuestion && finding.questions.filter(q => card.byQuestion[q]).map(q => <p key={q}>{card.byQuestion[q]}</p>)}
        {card.provider && duties.provider && <List title="As provider" items={card.provider} />}
        {card.deployer && duties.deployer && <List title="As deployer" items={card.deployer} />}
        {card.penalty && <p><strong>Penalties:</strong> {card.penalty}</p>}
      </div>
      <div className={styles.oblLinks}>
        {card.links.map(l => <a key={l.url} href={l.url} target="_blank" rel="noopener">{l.label} ↗</a>)}
      </div>
      <p className={styles.checked}>
        <a href={card.source} target="_blank" rel="noopener">Source</a> · {card.verified === false ? 'Unverified' : `Checked ${formatDate(card.lastChecked)}`}
      </p>
    </div>
  )
}

function Results({ answers, onReset }) {
  const result = assess(answers)
  const eu = result.findings.filter(f => !f.id.startsWith('uk_'))
  const uk = result.findings.filter(f => f.id.startsWith('uk_'))
  const card = f => <Card key={f.id} id={f.id} finding={f} duties={result.duties} answers={answers} />

  useEffect(() => window.scrollTo(0, 0), [])

  return (
    <div className={`${styles.results} fade-in`}>
      <div className={styles.resultsHeader}>
        <h3 className={styles.resultsTitle}>Your compliance profile</h3>
        <div className={`${styles.resultActions} no-print`}>
          <button type="button" className={styles.resetBtn} onClick={() => window.print()}>Save as PDF</button>
          <button type="button" className={styles.resetBtn} onClick={onReset}>← Start over</button>
        </div>
      </div>

      <div className={styles.jurisdictions}>
        {result.eu && <span className="badge badge-eu">EU selected</span>}
        {result.uk && <span className="badge badge-uk">UK selected</span>}
        {result.outOfScope && <span className="badge badge-ok">Not an AI system: outside the AI Act’s system rules</span>}
      </div>

      {result.eu && (
        <div className={styles.section}>
          <p className="section-label">EU AI Act — your obligations</p>
          {eu.map(card)}
          {result.minimal && <Card id="minimal" />}
          {answers.q_is_ai === 'unsure' && eu.length === 0 && <Card id="unsure_definition" />}
        </div>
      )}

      {result.uk && (
        <div className={styles.section}>
          <p className="section-label">UK Framework — your compliance steps</p>
          {uk.map(card)}
          <ul className={styles.ukList}>
            {UK_STEPS_SHORT.map((s, i) => (
              <li key={s} className={styles.ukStep}><span className={styles.stepNum}>{i + 1}</span>{s}</li>
            ))}
          </ul>
        </div>
      )}

      <div className={`${styles.resourcesBox} no-print`}>
        <p className="section-label">Official support resources</p>
        <div className={styles.resourcesGrid}>
          {RESOURCES.map(r => (
            <a key={r.url} href={r.url} target="_blank" rel="noopener" className={styles.resourceCard}>
              <div className={styles.resourceLabel}>{r.label}</div>
              <div className={styles.resourceDesc}>{r.desc}</div>
            </a>
          ))}
        </div>
      </div>

      <div className={styles.disclaimer}>
        This self-assessment is for educational purposes only and does not constitute legal advice.
        Classification under the EU AI Act requires detailed legal and technical analysis.
        For your situation, use the <a href={LINKS.complianceChecker} target="_blank" rel="noopener">AI Act Service Desk</a> and
        consult qualified legal counsel.
      </div>
    </div>
  )
}

// ─── MAIN COMPONENT ──────────────────────────────────────────────────────────
export default function Assessment() {
  const [answers, setAnswers] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const setAnswer = (qid, val) => setAnswers(prev => ({ ...prev, [qid]: val }))
  const toggleMulti = (qid, val) => setAnswers(prev => {
    const cur = prev[qid] || []
    return { ...prev, [qid]: cur.includes(val) ? cur.filter(v => v !== val) : [...cur, val] }
  })

  const sections = [...new Set(QUESTIONS.map(q => q.section))]

  const { answered, total } = progress(answers)
  const allAnswered = answered === total

  if (submitted) return <Results answers={answers} onReset={() => { setAnswers({}); setSubmitted(false) }} />

  return (
    <div className={`${styles.wrap} fade-in`}>
      <div className={styles.pageHeader}>
        <p className="section-label">Interactive tool</p>
        <h2 className={styles.heading}>Self-Assessment Questionnaire</h2>
        <p className={styles.subhead}>
          Answer these questions about your AI system to generate a tailored compliance checklist.
          Questions greyed out depend on earlier answers — complete those first.
          Each question includes a <strong>?</strong> button with an official definition and source link.
        </p>
        <Checked entries={RESULT_FACTS} />
      </div>

      <div className={styles.progress}>
        <progress value={answered} max={total} aria-label="Questions answered" />
        <span>{answered} of {total} answered</span>
      </div>

      <form onSubmit={e => { e.preventDefault(); setSubmitted(true) }} noValidate>
        {sections.map(section => {
          const qs = QUESTIONS.filter(q => q.section === section)
          return (
            <div key={section} className={styles.sectionBlock}>
              <div className={styles.sectionTitle}>{section}</div>
              {qs.map(q => {
                const disabled = isDisabled(q, answers)
                return (
                  <div key={q.id} className={`${styles.questionBlock} ${disabled ? styles.questionDisabled : ''}`}>
                    <div className={styles.qHeader}>
                      <p className={styles.qText}>{q.text}</p>
                      {q.definition && (
                        <InfoTip text={q.definition} link={q.defLink} linkLabel={q.defLinkLabel} />
                      )}
                    </div>
                    {disabled && <p className={styles.disabledNote}>{answers[q.depends.id]?.length ? 'Not needed, based on your answers' : 'Answer the earlier question to unlock this one'}</p>}

                    {!disabled && q.type === 'single' && (
                      <div className={styles.optionList}>
                        {q.options.map(opt => (
                          <label key={opt.value} className={`${styles.option} ${answers[q.id] === opt.value ? styles.optionSelected : ''}`}>
                            <input type="radio" name={q.id} value={opt.value}
                              checked={answers[q.id] === opt.value}
                              onChange={() => setAnswer(q.id, opt.value)} />
                            {opt.label}
                          </label>
                        ))}
                      </div>
                    )}
                    {!disabled && q.type === 'multi' && (
                      <div className={styles.optionList}>
                        {q.options.map(opt => (
                          <label key={opt.value} className={`${styles.option} ${(answers[q.id] || []).includes(opt.value) ? styles.optionSelected : ''}`}>
                            <input type="checkbox" value={opt.value}
                              checked={(answers[q.id] || []).includes(opt.value)}
                              onChange={() => toggleMulti(q.id, opt.value)} />
                            {opt.label}
                          </label>
                        ))}
                      </div>
                    )}
                    {!disabled && q.type === 'yesno' && (
                      <div className={styles.yesnoRow}>
                        {['yes', 'no', 'unsure'].map(val => (
                          <label key={val} className={`${styles.yesno} ${answers[q.id] === val ? styles[`yn_${val}`] : ''}`}>
                            <input type="radio" name={q.id} value={val}
                              checked={answers[q.id] === val}
                              onChange={() => setAnswer(q.id, val)} />
                            {val === 'yes' ? 'Yes' : val === 'no' ? 'No' : 'Unsure'}
                          </label>
                        ))}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          )
        })}

        <button type="submit"
          className={`${styles.submitBtn} ${!allAnswered ? styles.submitDisabled : ''}`}
          disabled={!allAnswered}>
          Generate my compliance checklist →
        </button>
        {!allAnswered && <p className={styles.requiredNote}>Please answer all unlocked questions to continue.</p>}
      </form>
    </div>
  )
}
