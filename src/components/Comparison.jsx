import { useState } from 'react'
import { COMPARISON, COMPARISON_NOTES } from '../data/governance.js'
import styles from './Comparison.module.css'

export default function Comparison() {
  const [filter, setFilter] = useState('all')
  const filtered = filter === 'all' ? COMPARISON : COMPARISON.filter(c => c.divergence === filter)

  return (
    <div className={`${styles.wrap} fade-in`}>
      <div className={styles.pageHeader}>
        <p className="section-label">Comparative Analysis</p>
        <h1 className={styles.heading}>EU AI Act vs UK AI regulation</h1>
        <p className={styles.subhead}>
          Fifteen governance dimensions compared. The EU takes a rules-based, coercive approach
          while the UK relies on principles-based, mimetic and normative isomorphism pressures.
        </p>
      </div>

      <div className={styles.legend}>
        <button className={`${styles.filterBtn} ${filter==='all'?styles.filterActive:''}`} onClick={() => setFilter('all')}>All ({COMPARISON.length})</button>
        <button className={`${styles.filterBtn} ${filter==='high'?styles.filterActive:''}`} onClick={() => setFilter('high')}>
          <span className={`${styles.dot} ${styles.high}`}></span> High divergence
        </button>
        <button className={`${styles.filterBtn} ${filter==='medium'?styles.filterActive:''}`} onClick={() => setFilter('medium')}>
          <span className={`${styles.dot} ${styles.medium}`}></span> Medium divergence
        </button>
        <button className={`${styles.filterBtn} ${filter==='low'?styles.filterActive:''}`} onClick={() => setFilter('low')}>
          <span className={`${styles.dot} ${styles.low}`}></span> Low divergence
        </button>
      </div>

      <div className={styles.tableWrap}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th className={styles.thDim}>Dimension</th>
              <th className={styles.thEU}>
                <span className="badge badge-eu">EU AI Act</span>
              </th>
              <th className={styles.thUK}>
                <span className="badge badge-uk">UK Framework</span>
              </th>
              <th className={styles.thDiv}>Divergence</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((row, i) => (
              <tr key={i} className={styles.row}>
                <td className={styles.dimCell}>{row.dimension}</td>
                <td className={styles.euCell}>{row.eu}</td>
                <td className={styles.ukCell}>{row.uk}</td>
                <td className={styles.divCell}>
                  <span className={`${styles.divBadge} ${styles[row.divergence]}`}>
                    {row.divergence}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="checked-line">Unverified: the UK column, divergence ratings and synthesis are the author’s analysis and have not been re-checked.</p>

      <div className={styles.synthBox}>
        <h2 className={styles.synthTitle}>Analytical synthesis</h2>
        <div className={styles.synthGrid}>
          {COMPARISON_NOTES.map(n => (
            <div key={n.id}>
              <p className="section-label">{n.title}</p>
              <p className={styles.synthText}>{n.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
