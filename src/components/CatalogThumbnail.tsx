import { useEffect, useRef, useState } from 'react'
import { PhysicalCard } from './CardDisplay'
import type { VaultStore } from '../hooks/useVault'
import type { CardDefinition } from '../types/card'

// Keep each searchable entry and its exact geometry in the document. Only the detailed
// SVG print is deferred on touch devices. One observer serves the whole catalog.
const waiting = new WeakMap<Element, () => void>()
let observer: IntersectionObserver | undefined
function watch(node: Element, show: () => void) {
  observer ??= new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        waiting.get(entry.target)?.()
        observer?.unobserve(entry.target)
        waiting.delete(entry.target)
      }
    },
    { rootMargin: '320px' },
  )
  waiting.set(node, show)
  observer.observe(node)
  return () => {
    observer?.unobserve(node)
    waiting.delete(node)
  }
}
export function CatalogThumbnail({
  card,
  store,
  eager,
}: {
  card: CardDefinition
  store: VaultStore
  eager: boolean
}) {
  const mount = useRef<HTMLDivElement>(null)
  const [ready, setReady] = useState(
    () =>
      eager ||
      !window.matchMedia('(pointer: coarse)').matches ||
      !('IntersectionObserver' in window),
  )
  useEffect(() => {
    if (!ready && !eager && mount.current) return watch(mount.current, () => setReady(true))
  }, [eager, ready])
  return (
    <div className="mobile-art-mount" ref={mount}>
      {(ready || eager) && <PhysicalCard card={card} store={store} />}
    </div>
  )
}
