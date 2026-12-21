export function tabFromHash(hash, ids) {
  return ids.find(id => hash === `#/${id}`) ?? 'home'
}
