import { pathFor } from './route.js'

// A real link for search engines and new tabs; a plain click switches page without reloading.
export const linkProps = (id, onNavigate) => ({
  href: pathFor(id, import.meta.env.BASE_URL),
  onClick: e => {
    if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    onNavigate(id)
  },
})
