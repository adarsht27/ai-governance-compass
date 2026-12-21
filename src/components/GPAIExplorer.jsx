import { GPAI_TIERS, GPAI_NOTES, VALUE_CHAIN } from '../data/governance.js'
import { DATES } from '../data/dates.js'
import { formatDate } from '../lib/dates.js'
import Checked from './Checked.jsx'
import { GPAI_FACTS } from '../data/all.js'
import styles from './GPAIExplorer.module.css'

const note = id => GPAI_NOTES.find(n => n.id === id).text

export default function GPAIExplorer() {
  return (
    <div className={`${styles.wrap} fade-in`}>
      <div className={styles.pageHeader}>
        <p className="section-label">EU AI Act — Chapter V</p>
        <h1 className={styles.heading}>General-purpose AI (GPAI) obligations</h1>
        <p className={styles.subhead}>
          GPAI models sit outside the four-tier risk system and have their own dedicated obligations.
          Rules apply since {formatDate(DATES.gpai)}.
        </p>
        <Checked entries={GPAI_FACTS} />
      </div>

      <div className={styles.definition}>
        <p className="section-label">Definition</p>
        <p className={styles.defText}>{note('definition')}</p>
        <div className={styles.openSourceNote}>
          <strong>Open-source exception:</strong> {note('openSource')}
        </div>
      </div>

      <div className={styles.tiers}>
        {GPAI_TIERS.map((tier, i) => (
          <div key={tier.id} className={`${styles.tierCard} ${i === 1 ? styles.systemic : ''}`}>
            <div className={styles.tierHeader}>
              <div className={styles.tierLabel}>{tier.label}</div>
              <div className={styles.tierThreshold}>{tier.threshold}</div>
            </div>
            <ul className={styles.obList}>
              {tier.obligations.map((ob, j) => (
                <li key={j} className={`${styles.obItem} ${ob.startsWith('All must') || ob.includes('PLUS') ? styles.obNote : ''}`}>
                  <span className={styles.obBullet}>{ob.includes('PLUS') ? '★' : '›'}</span>
                  {ob}
                </li>
              ))}
            </ul>
            {tier.codeOfPractice && (
              <div className={styles.codePractice}>
                <strong>GPAI Code of Practice:</strong> {tier.codeOfPractice}
              </div>
            )}
            {tier.openSource && (
              <div className={styles.openSourceNote}><strong>Open-source:</strong> {tier.openSource}</div>
            )}
            {tier.penalty && (
              <div className={styles.penalty}>Penalty: {tier.penalty}</div>
            )}
          </div>
        ))}
      </div>

      <div className={styles.valueChain}>
        <h3 className={styles.sectionHeading}>GPAI in the AI value chain</h3>
        <div className={styles.chainGrid}>
          {VALUE_CHAIN.map((item, i) => (
            <div key={i} className={`card ${styles.chainCard}`}>
              <div className={styles.chainRole}>{item.role}</div>
              <div className={styles.chainEg}>{item.eg}</div>
              <div className="divider" />
              <p className={styles.chainDuty}>{item.duty}</p>
            </div>
          ))}
        </div>
      </div>

      <div className={styles.notificationBox}>
        <div className={styles.notifTitle}>Notification obligation</div>
        <p>{note('notification')}</p>
      </div>
    </div>
  )
}
