import { formatDate, latestChecked } from '../lib/dates.js'

export default function Checked({ entries }) {
  const verified = entries.filter(e => e.verified !== false)
  return (
    <p className="checked-line">
      Facts last verified {formatDate(latestChecked(entries))}
      {verified.length < entries.length && ' · entries marked “Unverified” have not been re-checked'}
    </p>
  )
}
