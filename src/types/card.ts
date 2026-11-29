import type { ComponentType } from 'react'

export type Material = 'silver' | 'holo' | 'prismatic' | 'crystal'
export type Currency = 'USD' | 'CNY'
export type BillingCurrency = Currency | 'JPY'
export type AttributeValues = Readonly<Record<string, number | string>>
type AttributeBase = { key: string; label: string }
export type CardAttribute =
  | (AttributeBase & {
      kind: 'choice'
      options: readonly { value: string; label: string }[]
      initial: string
    })
  | (AttributeBase & {
      kind: 'range' | 'number'
      min: number
      max?: number
      sliderMax?: number
      initial: number
      unit?: string
    })
  | (AttributeBase & { kind: 'text'; initial: string; maxLength: number })

export interface CardSurface {
  material: Material
  plating?: 'silver' | 'gold'
  frame?: { label: string; aura?: boolean; style?: 'level' }
  ground?: 'obsidian' | 'frost' | 'nacre' | 'graphite' | 'paper'
  edgeGlow?: 'jade'
  opticalTint?: string
  wash?: 'amber-red' | 'emerald'
  artVariant?: string
}
export interface BillingReference {
  label: string
  url?: string
}
export interface Tier extends CardSurface {
  id: string
  name: string
  monthlyUSD: number | null
  billingName?: string
  benefit?: string
  kind?: 'growth' | 'role' | 'honor' | 'inactive'
  // A second plan can be active and billed alongside this edition.
  parallelSubscription?: string
  billing?: BillingReference
  billingCurrency?: BillingCurrency
}
export interface AccountLevels {
  options: readonly number[]
  surface: (tier: Tier, level: number) => Partial<CardSurface>
}
export interface EditionContext {
  tier: Tier
  level?: number
  attributes: AttributeValues
}
export interface CardDefinition {
  id: string
  name: string
  issuer: string
  serial: string
  category?: string
  collection?: string
  alsoIn?: readonly { collection: string; category: string }[]
  aliases?: readonly string[]
  tierLabel?: string
  attributes?: readonly CardAttribute[]
  attributeSurface?: (tier: Tier, attributes: AttributeValues) => Partial<CardSurface>
  uv?: string | ((edition: EditionContext) => string)
  backInscription?: string
  theme: string
  opticalTint?: string
  discoveryHint?: string
  billing?: BillingReference
  defaultTier: string
  addons?: readonly Tier[]
  tiers: readonly Tier[]
  levels?: AccountLevels
  Art: ComponentType<CardArtProps>
}
export interface CardArtProps {
  card: CardDefinition
  tier: Tier
  price: string
  level?: number
  attributes?: AttributeValues
}
export const materials: Record<Material, { name: string; en: string; detail: string }> = {
  silver: {
    name: '拉丝钛银',
    en: 'Brushed Silver',
    detail: '冷白反光带沿细密拉丝移动，缓缓倾斜可见金属纹理。',
  },
  holo: {
    name: '冷光镭射',
    en: 'Holographic',
    detail: '深色金属刻纹交叠，转动时，带有软件主题色的冷光沿纹路扫过。',
  },
  prismatic: {
    name: '炫彩镭射',
    en: 'Prismatic Foil',
    detail: '倾角改变光谱的折射方向，细碎星尘浮在全息箔层上。',
  },
  crystal: {
    name: '水晶玻璃',
    en: 'Crystal Glass',
    detail: '光穿过厚切玻璃，在上沿分解成蓝绿、紫罗兰与琥珀色。倾斜时，内层雕纹与折光错位移动。',
  },
}
export function surfaceName(surface: CardSurface) {
  if (surface.ground === 'paper') return { name: '电子墨水纸', en: 'E-Ink Paper' }
  if (surface.ground === 'graphite' && surface.material === 'silver')
    return { name: '石墨拉丝', en: 'Brushed Graphite' }
  if (surface.plating === 'gold') return { name: '拉丝镀金', en: 'Gold Plated' }
  if (surface.plating === 'silver') return { name: '拉丝镀银', en: 'Silver Plated' }
  return materials[surface.material]
}

export const USD_TO_CNY = 6.6
export const USD_TO_JPY = 150
export const exchangeRates: Record<BillingCurrency, number> = {
  USD: 1,
  CNY: USD_TO_CNY,
  JPY: USD_TO_JPY,
}

export function linkedPlan(card: CardDefinition, tier: Tier) {
  if (!tier.parallelSubscription) return undefined
  return (
    card.tiers.find((plan) => plan.id === tier.parallelSubscription) ??
    card.addons?.find((plan) => plan.id === tier.parallelSubscription)
  )
}
// Register the original yuan price and defer rounding until an amount is displayed.
export function monthlyCNY(yuan: number) {
  return { monthlyUSD: yuan / USD_TO_CNY, billingCurrency: 'CNY' as const }
}
export function amountIn(usd: number, currency: BillingCurrency) {
  return usd * exchangeRates[currency]
}
export function money(usd: number | null, currency: BillingCurrency, fixed = false) {
  if (usd === null) return '待填写'
  const symbol = currency === 'USD' ? '$' : currency === 'JPY' ? 'JP¥' : '¥'
  return (
    symbol +
    amountIn(usd, currency).toLocaleString('en-US', {
      minimumFractionDigits: fixed && currency !== 'JPY' ? 2 : 0,
      maximumFractionDigits: currency === 'JPY' ? 0 : 2,
    })
  )
}
export function monthlyBill(tier: Tier, usd = tier.monthlyUSD, displayCurrency: Currency = 'USD') {
  const currency = tier.billingCurrency ?? 'USD'
  const convertedCurrency: Currency =
    currency === 'JPY' ? displayCurrency : currency === 'USD' ? 'CNY' : 'USD'
  return {
    currency,
    convertedCurrency,
    amount: money(usd, currency, true),
    converted: usd === null ? '—' : money(usd, convertedCurrency, true),
  }
}
