import { PAGES } from '../data/pages.js'

export function tabFromPath(pathname, base) {
  const rest = pathname.startsWith(base) ? pathname.slice(base.length) : ''
  const slug = rest.replace(/index\.html$/, '').replace(/\/$/, '')
  return PAGES.find(p => p.slug === slug)?.id ?? 'home'
}

export function pathFor(id, base) {
  const { slug } = PAGES.find(p => p.id === id)
  return slug ? `${base}${slug}/` : base
}
