import { CHANGELOG } from '../data/changelog.js'
import { formatDate } from '../lib/dates.js'
import styles from './Updates.module.css'

const SOURCES = [
  ['European Commission AI Act page', 'https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai'],
  ['AI Act Service Desk', 'https://ai-act-service-desk.ec.europa.eu/en'],
  ['GOV.UK AI news', 'https://www.gov.uk/search/news-and-communications?keywords=artificial+intelligence'],
  ['Information Commission (ICO)', 'https://ico.org.uk/about-the-ico/media-centre/'],
]

export default function Updates() {
  return (
    <div className={`${styles.wrap} fade-in`}>
      <div className={styles.pageHeader}>
        <p className="section-label">News & updates</p>
        <h1 className={styles.heading}>What changed</h1>
        <p className={styles.subhead}>Changes to the legal content of this site, newest first.</p>
      </div>

      <div className={styles.curatedList}>
        {CHANGELOG.map(u => (
          <div key={u.title} className={styles.updateCard}>
            <div className={styles.updateMeta}>
              <span className={styles.updateDate}>{formatDate(u.date)}</span>
            </div>
            <a href={u.source} target="_blank" rel="noopener" className={styles.updateTitle}>{u.title} ↗</a>
            <p>{u.summary}</p>
          </div>
        ))}
      </div>

      <div className={styles.officialLinks}>
        <p className="section-label" style={{ marginBottom: '0.5rem' }}>Official sources</p>
        <div className={styles.linkRow}>
          {SOURCES.map(([label, url]) => <a key={url} href={url} target="_blank" rel="noopener">{label} ↗</a>)}
        </div>
      </div>
    </div>
  )
}
