import { ALL_FACTS } from '../data/all.js'
import { FAQ } from '../data/faq.js'
import { formatDate, latestChecked } from '../lib/dates.js'
import { linkProps } from '../lib/link.js'
import styles from './Hero.module.css'

const CARDS = [
  { id: 'eu_risk', icon: '▲', color: 'eu', label: 'EU Risk Tiers', desc: 'Unacceptable, high, limited, and minimal risk — obligations, Annex III uses, and penalties' },
  { id: 'gpai', icon: '◈', color: 'eu', label: 'GPAI Models', desc: 'General-purpose AI obligations, systemic risk thresholds, and the Code of Practice' },
  { id: 'uk', icon: '⚖', color: 'uk', label: 'UK Framework', desc: 'Five cross-sectoral principles, sector regulators, and compliance steps' },
  { id: 'compare', icon: '⟷', color: 'both', label: 'EU vs UK', desc: 'Side-by-side comparison of 15 governance dimensions with divergence analysis' },
  { id: 'timeline', icon: '◷', color: 'eu', label: 'Timeline', desc: 'Key dates in the phased rollout, with what applies today' },
  { id: 'assess', icon: '⚡', color: 'assess', label: 'Self-Assessment', desc: 'Answer questions about your AI system to get a tailored compliance checklist' },
  { id: 'updates', icon: '📡', color: 'about', label: 'Updates', desc: 'What has changed on this site, and official sources to follow' },
  { id: 'about', icon: '◉', color: 'about', label: 'About', desc: 'The research and researcher behind this tool' },
]

const PAGE_NAMES = { assess: 'the compliance checker', timeline: 'the timeline', eu_risk: 'risk categories', compare: 'EU vs UK', uk: 'UK AI regulation', gpai: 'GPAI obligations' }

export default function Hero({ onNavigate }) {
  return (
    <div className={`${styles.hero} fade-in`}>
      <div className={styles.eyebrow}>
        <span className="badge badge-eu">Regulation (EU) 2024/1689</span>
        <span className="badge badge-uk">UK AI principles</span>
        <span className="badge badge-warn">Facts last verified {formatDate(latestChecked(ALL_FACTS))}</span>
      </div>

      <h1 className={styles.heading}>
        Navigate the EU AI Act<br />
        <em>and UK AI regulation</em>
      </h1>

      <p className={styles.lead}>
        An interactive reference tool for understanding the EU AI Act's compliance obligations and
        the UK's principles-based framework. Built for researchers, policy professionals, and
        organisations assessing their AI governance posture.
      </p>

      <div className={styles.grid}>
        {CARDS.map(card => (
          <a
            key={card.id}
            className={`${styles.card} ${styles[card.color]}`}
            {...linkProps(card.id, onNavigate)}
          >
            <span className={styles.cardIcon}>{card.icon}</span>
            <div className={styles.cardLabel}>{card.label}</div>
            <div className={styles.cardDesc}>{card.desc}</div>
          </a>
        ))}
      </div>

      <section className={styles.faq}>
        <h2 className={styles.faqHeading}>Common questions</h2>
        {FAQ.map(f => (
          <div key={f.q} className={styles.faqItem}>
            <h3>{f.q}</h3>
            <p>{f.a} <a {...linkProps(f.page, onNavigate)}>Read more on {PAGE_NAMES[f.page]}</a></p>
          </div>
        ))}
      </section>
    </div>
  )
}
