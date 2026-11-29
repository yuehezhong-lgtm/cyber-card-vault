import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type CSSProperties,
} from 'react'
import { useCatalogFilter } from './hooks/useCatalogFilter'
import { cardsById } from './data/cards'
import { useVault } from './hooks/useVault'
import { useVaultNavigation, type Origin } from './hooks/useVaultNavigation'
import { Cabinet, Catalog, PlacementPicker } from './components/Cabinet'
import type { Picker } from './components/Cabinet'
import { CardIntro, Inspector } from './components/CardExperience'
import { Footer, Header, MaterialGuide } from './components/VaultChrome'
import { EditionReveal, type RevealEvent } from './components/EditionReveal'
import type { CardDefinition } from './types/card'
import { CardFlight, captureCardFlight, type CardFlightRequest } from './components/CardFlight'
import { CreatorWatermark } from './components/CreatorWatermark'
import './components/collection-flow.css'
import './components/card-journey.css'
import { armAudio, endCue, playReveal, silence } from './audio/cardSound'

export default function App() {
  const store = useVault()
  const { route, go, replace, back } = useVaultNavigation()
  const [picker, setPicker] = useState<Picker | null>(null)
  const [guide, setGuide] = useState(false)
  const [filter, changeFilter] = useCatalogFilter('catalog')
  const [libraryFilter, changeLibraryFilter] = useCatalogFilter('library')
  const [reveal, setReveal] = useState<RevealEvent | null>(null)
  const [slotIntent, setSlotIntent] = useState<number>()
  const listPage = useRef<HTMLDivElement>(null)
  const detailPage = useRef<HTMLDivElement>(null)
  const returnPoint = useRef<{ origin: Origin; id: string; y: number; entryTop?: number } | null>(
    null,
  )
  const previousId = useRef(route.cardId)
  const [flight, setFlight] = useState<CardFlightRequest | null>(null)
  const finishFlight = useCallback(() => setFlight(null), [])
  const card = cardsById.get(route.cardId ?? '')
  const isReading = Boolean(card && store.vault.selections[card.id].lit && route.inspect)
  const showingFlight =
    flight &&
    flight.id === card?.id &&
    flight.origin === route.origin &&
    (flight.origin === 'cabinet' ? isReading : !route.inspect)
      ? flight
      : null
  useEffect(() => {
    if (flight && !showingFlight) finishFlight()
  }, [flight, showingFlight, finishFlight])
  useEffect(() => {
    const onHide = () => {
      if (document.hidden) silence()
    }
    window.addEventListener('pointerdown', armAudio, true)
    window.addEventListener('keydown', armAudio, true)
    window.addEventListener('pagehide', silence)
    document.addEventListener('visibilitychange', onHide)
    return () => {
      window.removeEventListener('pointerdown', armAudio, true)
      window.removeEventListener('keydown', armAudio, true)
      window.removeEventListener('pagehide', silence)
      document.removeEventListener('visibilitychange', onHide)
      silence()
    }
  }, [])
  useEffect(() => {
    if (
      card &&
      !store.vault.selections[card.id].lit &&
      (route.inspect || route.origin !== 'catalog')
    )
      replace({ origin: 'catalog', cardId: card.id })
  }, [route.inspect, route.origin, card, store.vault.selections, replace])
  useEffect(() => {
    setPicker(null)
    setGuide(false)
    setReveal(null)
    endCue()
    if (route.origin !== 'catalog') setSlotIntent(undefined)
  }, [route.origin, route.cardId, route.inspect])
  useLayoutEffect(() => {
    const returning =
      !route.cardId && previousId.current && returnPoint.current?.origin === route.origin
        ? returnPoint.current
        : null
    previousId.current = route.cardId
    const activePage = route.cardId ? detailPage.current : listPage.current
    const entry = returning
      ? activePage?.querySelector<HTMLElement>(
          '[data-card-entry="' + CSS.escape(returning.id) + '"]',
        )
      : null
    const nextY =
      entry && returning?.entryTop !== undefined
        ? window.scrollY + entry.getBoundingClientRect().top - returning.entryTop
        : (returning?.y ?? 0)
    window.scrollTo(0, nextY)
    const focusTarget = entry ?? activePage?.querySelector<HTMLElement>('main')
    focusTarget?.focus({ preventScroll: true })
  }, [route.origin, route.cardId, route.inspect])
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (
        e.key === 'Escape' &&
        !document.querySelector('dialog[open]') &&
        (card || route.origin !== 'cabinet')
      ) {
        e.preventDefault()
        back()
      }
    }
    function nativeBack(e: Event) {
      const dialog = document.querySelector<HTMLDialogElement>('dialog[open]')
      if (dialog) {
        e.preventDefault()
        dialog.dispatchEvent(new Event('cancel', { cancelable: true }))
      } else if (card || route.origin !== 'cabinet') {
        e.preventDefault()
        back()
      }
    }
    window.addEventListener('vault:native-back', nativeBack)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('vault:native-back', nativeBack)
      window.removeEventListener('keydown', onKey)
    }
  }, [back, card, route.origin])
  function openCatalog(slot?: number) {
    setSlotIntent(slot)
    setPicker(null)
    go({ origin: 'catalog' })
  }
  function confirmEdition(chosen: CardDefinition, nextId?: string) {
    const before = store.tierOf(chosen)
    const beforePrice = store.feeOf(chosen, before)
    const lit = store.vault.selections[chosen.id].lit
    if (!lit && (route.origin !== 'catalog' || nextId)) return
    const after = store.tierOf(chosen, nextId ?? chosen.defaultTier)
    if (reveal || (lit && (!nextId || before.id === after.id))) return
    if (lit) store.update(chosen.id, { tier: after.id })
    else {
      store.activate(chosen, slotIntent)
      setSlotIntent(undefined)
    }
    setReveal({ card: chosen, kind: lit ? 'tier' : 'activation', before, after, beforePrice })
    const rank = (id: string) => chosen.tiers.findIndex((option) => option.id === id)
    playReveal(
      after,
      !lit ? 'activate' : rank(after.id) > rank(before.id) ? 'upgrade' : 'downgrade',
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
    )
  }
  function openCard(id: string, entry?: HTMLElement) {
    returnPoint.current = {
      origin: route.origin,
      id,
      y: window.scrollY,
      entryTop: entry?.getBoundingClientRect().top,
    }
    if (route.origin !== 'catalog' && store.vault.selections[id].lit) {
      setFlight(captureCardFlight(id, route.origin, entry, listPage.current))
    }
    go({ origin: route.origin, cardId: id, inspect: route.origin === 'cabinet' })
  }
  const shared = { store, openCard, pick: setPicker, departingId: showingFlight?.id }
  const header = (
    <Header store={store} home={() => go({ origin: 'cabinet' })} showGuide={() => setGuide(true)} />
  )
  return (
    <>
      <CreatorWatermark />
      {(!card || showingFlight) && (
        <div
          className={showingFlight ? 'departing-viewport' : undefined}
          inert={Boolean(showingFlight)}
          aria-hidden={showingFlight ? true : undefined}
          style={
            showingFlight
              ? ({
                  '--departure-top': showingFlight.pageTop + 'px',
                  '--departure-width': showingFlight.pageWidth + 'px',
                } as CSSProperties)
              : undefined
          }
        >
          <div className="collection-content" ref={listPage}>
            {header}
            {route.origin !== 'cabinet' ? (
              <Catalog
                {...shared}
                back={back}
                ownedOnly={route.origin === 'library'}
                browseAll={() => openCatalog()}
                filter={route.origin === 'library' ? libraryFilter : filter}
                changeFilter={route.origin === 'library' ? changeLibraryFilter : changeFilter}
              />
            ) : (
              <Cabinet {...shared} catalog={() => go({ origin: 'library' })} />
            )}
            <Footer store={store} />
          </div>
        </div>
      )}
      {card && (
        <div ref={detailPage} className={'detail-route' + (showingFlight ? ' is-arriving' : '')}>
          {!isReading && header}
          {isReading ? (
            <Inspector
              key={card.id}
              card={card}
              store={store}
              back={back}
              fromCabinet={route.origin === 'cabinet'}
              changeTier={(id) => confirmEdition(card, id)}
            />
          ) : (
            <CardIntro
              key={card.id}
              card={card}
              store={store}
              origin={route.origin}
              back={back}
              inspect={() => go({ ...route, inspect: true })}
              activate={() => confirmEdition(card)}
              changeTier={(id) => confirmEdition(card, id)}
              deactivate={() => {
                store.deactivate(card)
                go({ origin: 'library' })
              }}
            />
          )}
          {!isReading && <Footer store={store} />}
        </div>
      )}
      {showingFlight && card && (
        <CardFlight
          flight={showingFlight}
          card={card}
          store={store}
          destination={detailPage}
          finish={finishFlight}
        />
      )}
      {picker && (
        <PlacementPicker
          value={picker}
          store={store}
          close={() => setPicker(null)}
          browseAll={openCatalog}
        />
      )}
      {reveal && (
        <EditionReveal
          event={reveal}
          store={store}
          close={() => {
            endCue()
            setReveal(null)
          }}
        />
      )}
      {guide && <MaterialGuide close={() => setGuide(false)} />}
    </>
  )
}
