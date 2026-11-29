import { useLocale } from '../i18n/locale'
import { useRef } from 'react'
import type { ReactNode, RefObject } from 'react'
import type { CardDefinition, Tier } from '../types/card'
import { surfaceName, money } from '../types/card'
import type { VaultStore } from '../hooks/useVault'
import type { Tilt } from '../hooks/useGyroscope'
import { HoloCardEngine } from './HoloCardEngine'
import { CardBack } from './CardBack'
import { DisplayStage, StageLines } from './DisplayStage'

export function MaterialTag({ tier }: { tier: Tier }) {
  const { lang } = useLocale()
  return (
    <span className={'material-tag tag-' + (tier.plating ?? tier.material)}>
      <i />
      {lang === 'en' ? surfaceName(tier).en : surfaceName(tier).name}
    </span>
  )
}
export function PhysicalCard({
  card,
  store,
  interactive = false,
  sensor,
  twoSided = false,
  flipped = false,
  edition,
  priceUSD,
}: {
  card: CardDefinition
  store: VaultStore
  interactive?: boolean
  sensor?: RefObject<Tilt>
  twoSided?: boolean
  flipped?: boolean
  edition?: Tier
  priceUSD?: number | null
}) {
  const { t } = useLocale()
  const tier = edition ?? store.tierOf(card)
  const fee = priceUSD === undefined ? store.feeOf(card, tier) : priceUSD
  const selection = store.vault.selections[card.id]
  const attributes = selection.attributes ?? {}
  const uv =
    typeof card.uv === 'function'
      ? card.uv({ tier, level: selection.level, attributes })
      : (card.uv ?? t('{card}，已被偷偷收藏。', { card: t(card.name) }))
  return (
    <HoloCardEngine
      material={tier.material}
      theme={tier.opticalTint ?? card.opticalTint ?? card.theme}
      frame={tier.frame}
      plating={tier.plating}
      ground={tier.ground}
      edgeGlow={tier.edgeGlow}
      wash={tier.wash}
      verified={store.vault.selections[card.id].verified}
      sensor={sensor}
      interactive={interactive}
      flipped={flipped}
      back={
        twoSided ? (
          <CardBack
            card={card}
            tier={tier}
            billedTiers={store.billedTiersOf(card, tier)}
            usd={fee}
            displayCurrency={store.vault.currency}
          />
        ) : undefined
      }
    >
      {tier.id === card.defaultTier && <i className="base-enamel" aria-hidden="true" />}
      <card.Art
        card={{ ...card, name: t(card.name), issuer: t(card.issuer) }}
        tier={{ ...tier, name: t(tier.name) }}
        level={selection.level}
        attributes={attributes}
        price={t(money(fee, store.vault.currency))}
      />
      <span className="uv-inscription" aria-hidden="true">
        {t(uv)}
      </span>
    </HoloCardEngine>
  )
}
function CardAction({
  children,
  label,
  action,
}: {
  children: ReactNode
  label: string
  action: () => void
}) {
  const start = useRef<{ x: number; y: number } | null>(null)
  const dragged = useRef(false)
  return (
    <button
      className="mounted-card"
      aria-label={label}
      onPointerDownCapture={(e) => {
        if (e.isPrimary) {
          start.current = { x: e.clientX, y: e.clientY }
          dragged.current = false
        }
      }}
      onPointerMoveCapture={(e) => {
        if (
          start.current &&
          Math.hypot(e.clientX - start.current.x, e.clientY - start.current.y) > 6
        )
          dragged.current = true
      }}
      onPointerUpCapture={() => {
        start.current = null
      }}
      onPointerCancelCapture={() => {
        start.current = null
        dragged.current = true
      }}
      onClick={(e) => {
        if (e.detail === 0 || !dragged.current) action()
      }}
    >
      {children}
    </button>
  )
}
export function CardStage({
  card,
  store,
  action,
  label,
  inspect = false,
  flipped = false,
  sensor,
}: {
  card: CardDefinition
  store: VaultStore
  action: () => void
  label: string
  inspect?: boolean
  flipped?: boolean
  sensor?: RefObject<Tilt>
}) {
  const lit = store.vault.selections[card.id].lit
  return (
    <div
      className={
        'exhibit-stage ' +
        (inspect ? 'reading-stage' : 'profile-stage') +
        ' stage-' +
        store.tierOf(card).material +
        (lit ? ' is-owned' : ' is-unlit')
      }
    >
      {lit && !inspect ? (
        <div className="owned-spotlight" aria-hidden="true" />
      ) : (
        <>
          <StageLines />
          <div className="stage-lamp" aria-hidden="true" />
          <DisplayStage />
        </>
      )}
      <CardAction label={label} action={action}>
        <PhysicalCard
          card={card}
          store={store}
          interactive
          twoSided={inspect}
          flipped={flipped}
          sensor={sensor}
        />
      </CardAction>
      <span className="stage-index mono" aria-hidden="true">
        NO.{card.serial}
      </span>
    </div>
  )
}
