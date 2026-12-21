import { useState, useEffect } from 'react'
import { EU_MILESTONES, UK_MILESTONES } from '../data/timeline.js'
import { formatDate, todayISO, withStatus } from '../lib/dates.js'
import Checked from './Checked.jsx'
import { TIMELINE_FACTS } from '../data/all.js'
import styles from './Timeline.module.css'

const STATUS_COLORS = { done: 'var(--green)', next: 'var(--amber)', future: 'var(--ink3)' }
const STATUS_LABELS = { done: 'In force', next: 'Next deadline', future: 'Future' }

export default function Timeline() {
  // Pages are built ahead of time: start from the build date, then use the visitor's.
  const [today, setToday] = useState(__BUILD_DATE__)
  useEffect(() => setToday(todayISO()), [])
  const eu = withStatus(EU_MILESTONES, today)
  const uk = withStatus(UK_MILESTONES, today)

  return (
    <div className={`${styles.wrap} fade-in`}>
      <div className={styles.pageHeader}>
        <p className="section-label">EU AI Act Implementation</p>
        <h1 className={styles.heading}>EU AI Act timeline and deadlines</h1>
        <p className={styles.subhead}>
          The Act uses a phased rollout — different obligations apply at different dates.
        </p>
        <Checked entries={TIMELINE_FACTS} />
      </div>

      <div className={styles.timeline}>
        {eu.map((item, i) => (
          <div key={item.label} className={styles.item}>
            <div className={styles.connector}>
              <div className={styles.dot} style={{ background: STATUS_COLORS[item.status] }} />
              {i < eu.length - 1 && <div className={styles.line} />}
            </div>
            <div className={styles.content}>
              <div className={styles.dateRow}>
                <span className={styles.date}>{formatDate(item.date)}</span>
                <span className={styles.statusBadge} style={{ color: STATUS_COLORS[item.status] }}>
                  {STATUS_LABELS[item.status]}
                </span>
              </div>
              <div className={styles.label}>{item.label}</div>
              <p className={styles.detail}>{item.detail}</p>
            </div>
          </div>
        ))}
      </div>

      <div className={styles.nowBox}>
        <p className="section-label">Where we are now — {formatDate(today)}</p>
        <div className={styles.nowGrid}>
          {eu.slice(1).map(item => (
            <div key={item.label} className={styles.nowItem}>
              <div className={styles.nowStatus} style={{ color: STATUS_COLORS[item.status] }}>
                {STATUS_LABELS[item.status]}
              </div>
              <div className={styles.nowLabel}>{item.label}</div>
              <div className={styles.nowSince}>{formatDate(item.date)}</div>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.ukTimeline}>
        <h2 className={styles.sectionHeading}>UK — Key milestones</h2>
        <div className={styles.ukGrid}>
          {uk.map(item => (
            <div key={item.label} className={`card ${styles.ukItem}`}>
              <div className={styles.ukDate}>{item.display ?? formatDate(item.date)}</div>
              <div className={styles.ukLabel}>{item.label}</div>
              <p className={styles.ukNote}>{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
