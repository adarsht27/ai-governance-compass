import { ALL_FACTS } from '../data/all.js'
import { formatDate, latestChecked } from '../lib/dates.js'
import { SITE } from '../data/pages.js'
import status from '../data/watch-status.json'
import styles from './Footer.module.css'

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.left}>
          <span className={styles.name}>AI Governance Compass</span>
          <span className={styles.sep}>·</span>
          <span className={styles.credit}>
            Built by{' '}
            <a href="https://www.linkedin.com/in/adarsht/" target="_blank" rel="noopener" className={styles.creditLink}>
              Adarsh Tripathi
            </a>
            {' '}— Public Policy / Data Science Candidate,{' '}
            <a href="https://www.hertie-school.org/en/" target="_blank" rel="noopener" className={styles.creditLink}>
              Hertie School
            </a>
            , Berlin
          </span>
        </div>
        <div className={styles.links}>
          <a href="https://digital-strategy.ec.europa.eu/en/policies/european-approach-artificial-intelligence" target="_blank" rel="noopener">EU AI policy (European Commission)</a>
          <a href="https://www.gov.uk/government/publications/ai-regulation-a-pro-innovation-approach" target="_blank" rel="noopener">UK AI White Paper</a>
          <a href="https://eur-lex.europa.eu/eli/reg/2024/1689/oj" target="_blank" rel="noopener">EU AI Act (official text)</a>
        </div>
      </div>
      <div className={styles.disclaimer}>
        For educational and research purposes only. This tool synthesises publicly available regulatory guidance and does not constitute legal advice.
        Always consult the source regulation and qualified legal counsel for compliance decisions. Latest fact checked by the author {formatDate(latestChecked(ALL_FACTS))}.
        {status.lastRun && ` Watched official sources were checked automatically on ${formatDate(status.lastRun.slice(0, 10))}${status.failing.length ? `, but some could not be read (${status.failing.join(', ')})` : ''}.`}
        {SITE.goatcounter && ' Visits are counted without cookies, using GoatCounter.'}
      </div>
    </footer>
  )
}
