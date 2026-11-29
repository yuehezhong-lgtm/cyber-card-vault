import { CreatorWatermark } from './CreatorWatermark'
import { useEffect, useState, type CSSProperties } from 'react'
import { ArrowRight, X } from 'lucide-react'
import { useLocale } from '../i18n/locale'
import { revealMessage } from '../data/identity'
import type { VaultStore } from '../hooks/useVault'
import { surfaceName, type CardDefinition, type Tier } from '../types/card'
import { PhysicalCard } from './CardDisplay'
import { Modal } from './Modal'
import './reveal.css'

export interface RevealEvent {
  card: CardDefinition
  before: Tier
  after: Tier
  beforePrice: number | null
  kind: 'activation' | 'tier'
}

const optics = {
  silver: { depth: 0, hue: 37 },
  holo: { depth: 1, hue: 180 },
  prismatic: { depth: 2, hue: 265 },
  crystal: { depth: 3, hue: 185 },
} as const

function exposure({ card, after, kind }: RevealEvent) {
  const index = Math.max(
    0,
    card.tiers.findIndex((tier) => tier.id === after.id),
  )
  const { depth, hue } = optics[after.material]
  const activation = kind === 'activation'
  const framed = Boolean(after.frame && after.frame.style !== 'level')
  const spectrum = Boolean(after.frame?.aura)
  const rank = index / Math.max(1, card.tiers.length - 1)
  const strength = activation
    ? 0.3
    : 0.08 + depth * 0.11 + rank * 0.32 + (framed ? 0.12 : 0) + (spectrum ? 0.11 : 0)
  const family = activation
    ? 'light'
    : spectrum
      ? 'spectrum'
      : framed
        ? 'corona'
        : after.plating === 'gold'
          ? 'gold'
          : after.material
  const tint = framed && !spectrum ? 34 + ((index * 5) % 22) : (hue + index * 11) % 360
  const count = activation ? 16 : 10 + depth * 3 + index * 2 + (framed ? 3 : 0) + (spectrum ? 8 : 0)
  const style = {
    '--rv-brand': after.opticalTint ?? card.opticalTint ?? card.theme,
    '--rv-pigment': 'hsl(' + tint + ' 60% 77%)',
    '--rv-axis': index * 23 - 39 + 'deg',
    '--rv-opening': 20 + strength * 30 + 'deg',
    '--rv-halo': (1.56 + strength * 0.73).toFixed(2),
    '--rv-halo-height': (0.84 + (index % 3) * 0.12).toFixed(2),
    '--rv-warmth': Math.round(65 - strength * 28) + '%',
  } as CSSProperties
  return { family, index, strength, count, style }
}

function Debris({ count, index, strength }: { count: number; index: number; strength: number }) {
  return (
    <div className="rv-emission" aria-hidden="true">
      <div className="rv-rays" />
      {Array.from({ length: 5 + Math.round(strength * 9) }, (_, i) => (
        <div
          key={i}
          className="rv-jet"
          style={
            {
              '--ray-angle': i * 137.508 + index * 21 + 'deg',
              '--ray-length': (1.04 + (i % 5) * 0.14 + strength * 0.46).toFixed(2),
              '--ray-breadth': 7 + (i % 4) * 4 + strength * 8 + 'px',
              '--ray-wait': 682 + (i % 4) * 29 + 'ms',
            } as CSSProperties
          }
        >
          <i />
        </div>
      ))}
      <i className="rv-shock rv-shock-outer" />
      <i className="rv-shock rv-shock-inner" />
      <i className="rv-impact" />
      {Array.from({ length: count }, (_, i) => {
        const angle = i * 2.39996 + index * 0.27
        const reach = 0.6 + (Math.cos(i * 1.71) + 1) * 0.27 + strength * 0.23
        const style = {
          '--rv-x': (Math.cos(angle) * reach).toFixed(3),
          '--rv-y': (Math.sin(angle) * reach * 0.84).toFixed(3),
          '--rv-spin': Math.round((angle * 180) / Math.PI) + 'deg',
          '--rv-end-spin': Math.round((angle * 180) / Math.PI + 49 + (i % 83)) + 'deg',
          '--rv-lag': 665 + (i % 7) * 23 + 'ms',
          '--rv-size': (2.3 + (i % 5) * 0.65 + strength * 1.7).toFixed(1) + 'px',
        } as CSSProperties
        return <i key={i} className={'rv-shard rv-shard-' + ((i + index) % 4)} style={style} />
      })}
    </div>
  )
}

export function EditionReveal({
  event,
  store,
  close,
}: {
  event: RevealEvent
  store: VaultStore
  close: () => void
}) {
  const { lang, t } = useLocale()
  const { card, before, after } = event
  const activation = event.kind === 'activation'
  const { family, index, strength, count, style } = exposure(event)
  const [settled, setSettled] = useState(
    () => window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)')
    const finish = () => setSettled(true)
    const onPreference = (change: MediaQueryListEvent) => {
      if (change.matches) finish()
    }
    const timeout = window.setTimeout(finish, 2240)
    media.addEventListener('change', onPreference)
    return () => {
      window.clearTimeout(timeout)
      media.removeEventListener('change', onPreference)
    }
  }, [])

  return (
    <Modal
      className="edition-reveal"
      label={t(activation ? '卡片点亮' : '卡片换档')}
      onClose={close}
    >
      <div
        className="rv-room"
        data-optics={family}
        data-activation={activation}
        data-settled={settled}
        style={style}
      >
        <CreatorWatermark />
        <button
          type="button"
          className="rv-close"
          onClick={close}
          aria-label={t(settled ? '关闭' : '跳过动画')}
        >
          <X size={16} strokeWidth={1.6} />
          <span>{t(settled ? '关闭' : '跳过动画')}</span>
        </button>
        <div className="rv-stage" aria-hidden="true">
          <div className="rv-floor" />
          <div className="rv-camera">
            {!settled && <Debris count={count} index={index} strength={strength} />}
            <div className="rv-mount">
              {!settled && (
                <div className="rv-card rv-card-out">
                  <PhysicalCard
                    card={card}
                    store={store}
                    edition={before}
                    priceUSD={event.beforePrice}
                  />
                </div>
              )}
              <div className="rv-card rv-card-in">
                <PhysicalCard card={card} store={store} />
              </div>
            </div>
          </div>
        </div>
        <div className="rv-caption">
          <div className="rv-levels">
            {activation ? (
              <span>{lang === 'en' ? surfaceName(after).en : surfaceName(after).name}</span>
            ) : (
              <>
                <span>{t(before.name)}</span>
                <ArrowRight size={13} strokeWidth={1.4} />
                <strong>{t(after.name)}</strong>
              </>
            )}
          </div>
          <h2>{revealMessage(card, after, activation, lang)}</h2>
          <div className="rv-action">
            {settled && (
              <button type="button" className="rv-continue" onClick={close}>
                {t('继续')}
                <ArrowRight size={15} strokeWidth={1.6} />
              </button>
            )}
          </div>
        </div>
      </div>
    </Modal>
  )
}
