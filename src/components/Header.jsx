import { useState } from 'react'
import { PAGES } from '../data/pages.js'
import { linkProps } from '../lib/link.js'
import styles from './Header.module.css'

export default function Header({ activeTab, onNavigate }) {
  const [open, setOpen] = useState(false)
  const navigate = id => { setOpen(false); onNavigate(id) }
  const current = PAGES.find(p => p.id === activeTab)

  return (
    <header className={styles.header} onKeyDown={e => e.key === 'Escape' && setOpen(false)}>
      <div className={styles.inner}>
        <a {...linkProps('home', navigate)} className={styles.brand}>
          <div className={styles.title}>AI Governance Compass</div>
          <div className={styles.subtitle}>EU AI Act &amp; UK Framework Explorer</div>
        </a>
        <button type="button" className={styles.menuBtn} aria-expanded={open} aria-controls="main-nav" onClick={() => setOpen(o => !o)}>
          <span aria-hidden="true">{open ? '✕' : '☰'}</span> {current.label}
        </button>
        <nav id="main-nav" className={`${styles.nav} ${open ? styles.navOpen : ''}`} aria-label="Main navigation">
          {PAGES.map(page => (
            <a
              key={page.id}
              {...linkProps(page.id, navigate)}
              className={`${styles.tab} ${activeTab === page.id ? styles.active : ''}`}
              aria-current={activeTab === page.id ? 'page' : undefined}
            >
              {page.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}
