import { CHANGELOG } from '../data/changelog.js'
import news from '../data/news.json'
import { formatDate } from '../lib/dates.js'
import styles from './Updates.module.css'

const day = date => { const t = Date.parse(date); return t ? formatDate(new Date(t).toISOString().slice(0, 10)) : '' }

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
        <p className={styles.subhead}>Changes to the legal content of this site, and the latest news from official sources.</p>
      </div>

      <h2 className={styles.sectionHeading}>Changes to this site</h2>
      <p className={styles.note}>Written by the author after checking the source.</p>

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

      {(news.EU.length > 0 || news.UK.length > 0) && (
        <>
          <h2 className={styles.sectionHeading}>Latest news from official sources</h2>
          <p className={styles.note}>Collected automatically each week. Headlines only: not checked or summarised by the author.</p>
          <div className={styles.feedGrid}>
            {[['EU', 'European Commission'], ['UK', 'UK government']].map(([region, label]) => news[region].length > 0 && (
              <div key={region} className={styles.feedCard}>
                <div className={styles.feedHeader}>
                  <span className={styles.feedLabel}>{label}</span>
                  {news.fetchedAt?.[region] && <span className={styles.feedDate}>as of {formatDate(news.fetchedAt[region].slice(0, 10))}</span>}
                </div>
                <ul className={styles.feedList}>
                  {news[region].map(item => (
                    <li key={item.id} className={styles.feedItem}>
                      <a href={item.url} target="_blank" rel="noopener" className={styles.feedTitle}>{item.title}</a>
                      {day(item.date) && <span className={styles.feedDate}>{day(item.date)}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </>
      )}

      <div className={styles.officialLinks}>
        <p className="section-label" style={{ marginBottom: '0.5rem' }}>Official sources</p>
        <div className={styles.linkRow}>
          {SOURCES.map(([label, url]) => <a key={url} href={url} target="_blank" rel="noopener">{label} ↗</a>)}
        </div>
      </div>
    </div>
  )
}
