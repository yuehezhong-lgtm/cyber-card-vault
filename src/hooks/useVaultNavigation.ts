import { useEffect, useState } from 'react'
import { cardsById } from '../data/cards'

export type Origin = 'cabinet' | 'library' | 'catalog'
export const returnLabel: Record<Origin, string> = {
  cabinet: '返回展柜',
  library: '返回已点亮的卡片',
  catalog: '返回卡片总览',
}
interface Route {
  origin: Origin
  cardId?: string
  inspect?: boolean
}
function readRoute(): Route {
  const [base, id, view] = location.hash.slice(1).split('/')
  const origin: Origin = base === 'catalog' || base === 'library' ? base : 'cabinet'
  return id && cardsById.has(id)
    ? { origin, cardId: id, inspect: origin === 'cabinet' || view === 'inspect' }
    : { origin }
}
const routeKey = ({ origin, cardId, inspect }: Route) =>
  [origin, cardId, inspect ? 'inspect' : ''].filter(Boolean).join('/')

export function useVaultNavigation() {
  const [route, setRoute] = useState(readRoute)
  useEffect(() => {
    const previousScrollMode = history.scrollRestoration
    history.scrollRestoration = 'manual'
    const sync = () => setRoute(readRoute())
    window.addEventListener('popstate', sync)
    window.addEventListener('hashchange', sync)
    return () => {
      history.scrollRestoration = previousScrollMode
      window.removeEventListener('popstate', sync)
      window.removeEventListener('hashchange', sync)
    }
  }, [])
  function go(next: Route) {
    const from = routeKey(readRoute()),
      to = routeKey(next)
    if (from === to) return
    // Updating the fragment also works when the production build is opened as a file.
    history.pushState({ vaultFrom: from }, '', '#' + to)
    setRoute(next)
  }
  function replace(next: Route) {
    history.replaceState(null, '', '#' + routeKey(next))
    setRoute(next)
  }
  function back() {
    const parent: Route =
      route.inspect && route.origin !== 'cabinet'
        ? { origin: route.origin, cardId: route.cardId }
        : route.cardId
          ? { origin: route.origin }
          : { origin: route.origin === 'catalog' ? 'library' : 'cabinet' }
    if (history.state?.vaultFrom === routeKey(parent)) history.back()
    else replace(parent)
  }
  return { route, go, replace, back }
}
