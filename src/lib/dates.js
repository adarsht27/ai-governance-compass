const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
const pad = n => String(n).padStart(2, '0')

export const todayISO = (now = new Date()) =>
  `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`

export function formatDate(iso) {
  const [y, m, d] = iso.split('-').map(Number)
  return `${d} ${MONTHS[m - 1]} ${y}`
}

// ISO dates compare correctly as strings.
export function withStatus(milestones, today) {
  const sorted = [...milestones].sort((a, b) => a.date.localeCompare(b.date))
  const next = sorted.find(m => m.date > today)?.date
  return sorted.map(m => ({ ...m, status: m.date <= today ? 'done' : m.date === next ? 'next' : 'future' }))
}

export const latestChecked = entries => entries.filter(e => e.verified !== false).map(e => e.lastChecked).sort().at(-1)
