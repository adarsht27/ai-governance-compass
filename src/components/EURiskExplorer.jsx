import { useState } from 'react'
import { EU_RISK_TIERS, EU_ROLES } from '../data/governance.js'
import Checked from './Checked.jsx'
import { EU_FACTS } from '../data/all.js'
import styles from './EURiskExplorer.module.css'

export default function EURiskExplorer() {
  const [activeTier, setActiveTier] = useState('high')
  const [view, setView] = useState('overview') // overview | provider | deployer | annex

  return (
    <div className={`${styles.wrap} fade-in`}>
      <div className={styles.pageHeader}>
          <p className="section-label">Regulation (EU) 2024/1689</p>
          <h1 className={styles.heading}>EU AI Act risk categories</h1>
          <p className={styles.subheadSub}>Risk Classification System</p>
          <p className={styles.subhead}>
          The EU AI Act classifies all AI systems into four tiers. Your tier determines your obligations.
          Select a tier to explore in detail.
          </p>
        <Checked entries={EU_FACTS} />
      </div>

      {/* Tier selector */}
      <div className={styles.tierRow}>
        {EU_RISK_TIERS.map(t => (
          <button
            key={t.id}
            className={`${styles.tierBtn} ${activeTier === t.id ? styles.tierActive : ''}`}
            onClick={() => { setActiveTier(t.id); setView('overview') }}
            style={activeTier === t.id ? { borderColor: t.color, background: t.bg } : {}}
          >
            <span className={styles.tierIcon} style={{ color: t.color }}>{t.icon}</span>
            <span className={styles.tierLabel}>{t.shortLabel}</span>
            <span className={styles.tierArticle} style={{ color: t.color }}>{t.article}</span>
          </button>
        ))}
      </div>

      {/* Tier detail. All tiers are rendered so search engines can read them; inactive ones are hidden. */}
      {EU_RISK_TIERS.map(tier => (
      <div key={tier.id} hidden={tier.id !== activeTier} className={styles.detail} style={{ borderColor: tier.border, background: tier.bg }}>
        <div className={styles.detailHeader}>
          <div>
            <div className={styles.detailTitle} style={{ color: tier.color }}>
              {tier.icon} {tier.label}
            </div>
            <div className={styles.detailStatus}>{tier.status}</div>
          </div>
          <div className={styles.penaltyBadge} style={{ background: tier.color, color: '#fff' }}>
            {tier.penalties}
          </div>
        </div>
        <p className={styles.detailDesc}>{tier.description}</p>

        {/* View tabs for high-risk */}
        {tier.id === 'high' && (
          <div className={styles.viewTabs}>
            {[['overview','Examples'], ['annex', 'Annex III Uses'], ['annexI', 'Annex I Products'], ['provider','Provider obligations'], ['deployer','Deployer obligations']].map(([v,l]) => (
              <button key={v} className={`${styles.viewTab} ${view===v?styles.viewTabActive:''}`}
                onClick={() => setView(v)}>{l}</button>
            ))}
          </div>
        )}

        {/* Content */}
        <div hidden={tier.id === 'high' && view !== 'overview'}>
            <p className="section-label" style={{ marginTop: '1.25rem' }}>
              {tier.id === 'unacceptable' ? 'Prohibited practices' : 'Examples'}
            </p>
            <ul className={styles.list}>
              {tier.examples.map((ex, i) => (
                <li key={i} className={styles.listItem}>
                  <span className={styles.bullet} style={{ color: tier.color }}>›</span>
                  {ex}
                </li>
              ))}
            </ul>
            {tier.id !== 'high' && tier.providerObligations.length > 0 && (
              <>
                <p className="section-label" style={{ marginTop: '1.25rem' }}>Provider obligations</p>
                <ul className={styles.list}>
                  {tier.providerObligations.map(ob => (
                    <li key={ob.id} className={styles.listItem}>
                      <span className={styles.bullet} style={{ color: tier.color }}>›</span>
                      <div>
                        <strong>{ob.label}</strong>
                        <div className={styles.obDetail}>{ob.detail}</div>
                      </div>
                    </li>
                  ))}
                </ul>
              </>
            )}
            {tier.id !== 'high' && tier.deployerObligations.length > 0 && (
              <>
                <p className="section-label" style={{ marginTop: '1.25rem' }}>Deployer obligations</p>
                <ul className={styles.list}>
                  {tier.deployerObligations.map(ob => (
                    <li key={ob} className={styles.listItem}>
                      <span className={styles.bullet} style={{ color: tier.color }}>›</span>
                      {ob}
                    </li>
                  ))}
                </ul>
              </>
            )}
        </div>

        {tier.id === 'high' && (
          <div hidden={view !== 'annex'} className={styles.annexGrid}>
            {tier.annexIII.map((sec, i) => (
              <div key={i} className={styles.annexCard}>
                <div className={styles.annexSector}>{sec.sector}</div>
                <ul className={styles.annexList}>
                  {sec.uses.map((u, j) => <li key={j}>{u}</li>)}
                </ul>
              </div>
            ))}
          </div>
        )}

        {tier.id === 'high' && (
          <div hidden={view !== 'annexI'}>
            <p className={styles.note}>{tier.annexIIntro}</p>
            {Object.entries(tier.annexISections).map(([section, note]) => (
              <div key={section}>
                <p className={styles.note}><strong>{note}</strong></p>
                <div className={styles.annexGrid}>
                  {tier.annexI.filter(sec => sec.section === section).map(sec => (
                    <div key={sec.sector} className={styles.annexCard}>
                      <div className={styles.annexSector}>{sec.sector}</div>
                      <div className={styles.law}>{sec.law}</div>
                      <ul className={styles.annexList}>
                        {sec.examples.map(u => <li key={u}>{u}</li>)}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            ))}
            <p className={styles.note}>{tier.annexIFootnote}</p>
          </div>
        )}

        {tier.id === 'high' && (
          <div hidden={view !== 'provider'}>
            <p style={{ fontSize: '13px', color: 'var(--ink3)', marginBottom: '1rem', marginTop: '0.5rem' }}>
              All must be completed before placing a high-risk AI system on the EU market or putting it into service.
            </p>
            <div className={styles.obligationGrid}>
              {tier.providerObligations.map((ob, i) => (
                <div key={i} className={styles.obligationCard}>
                  <div className={styles.obNum}>{String(i+1).padStart(2,'0')}</div>
                  <div>
                    <div className={styles.obLabel}>{ob.label}</div>
                    <div className={styles.obDetail}>{ob.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {tier.id === 'high' && (
          <div hidden={view !== 'deployer'}>
            <p style={{ fontSize: '13px', color: 'var(--ink3)', marginBottom: '1rem', marginTop: '0.5rem' }}>
              Obligations for organisations <em>using</em> a high-risk AI system — not the developer.
            </p>
            <ul className={styles.list}>
              {tier.deployerObligations.map((ob, i) => (
                <li key={i} className={styles.listItem}>
                  <span className={styles.bullet} style={{ color: tier.color }}>›</span>
                  {ob}
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
      ))}

      {/* Roles section */}
      <div className={styles.rolesSection}>
        <h2 className={styles.sectionHeading}>Who does the AI Act apply to?</h2>
        <div className={styles.rolesGrid}>
          {EU_ROLES.map(role => (
            <div key={role.role} className={`card ${styles.roleCard}`}>
              <div className={styles.roleTitle}>{role.role}</div>
              <p className={styles.roleDesc}>{role.description}</p>
              <div className={styles.roleWho}><strong>Who qualifies:</strong> {role.whoQualifies}</div>
              <div className="divider" />
              <p className="section-label">Key duties</p>
              <ul className={styles.roleDuties}>
                {role.keyDuties.map((d, i) => <li key={i}>{d}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
