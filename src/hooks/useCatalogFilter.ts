import { useState } from 'react'
import { collections, directionsFor, emptyFilter, type CatalogFilter } from '../data/catalog'

export function useCatalogFilter(scope: 'library' | 'catalog') {
  const key = 'cyber-card-vault:search:' + scope
  const [filter, setFilter] = useState<CatalogFilter>(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(key) ?? 'null')
      if (!saved || typeof saved.query !== 'string') return emptyFilter
      const collection =
        scope === 'catalog' && collections.includes(saved.collection) ? saved.collection : '全部'
      const category = directionsFor(collection).includes(saved.category) ? saved.category : ''
      return { collection, category, query: saved.query }
    } catch {
      return emptyFilter
    }
  })
  function change(next: CatalogFilter) {
    setFilter(next)
    try {
      sessionStorage.setItem(key, JSON.stringify(next))
    } catch {
      /* The filter still works for this view. */
    }
  }
  return [filter, change] as const
}
