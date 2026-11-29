import { useEffect, useState } from 'react'
import { cards, cardsById } from '../data/cards'
import {
  exchangeRates,
  linkedPlan,
  type CardDefinition,
  type Currency,
  type Tier,
} from '../types/card'

import { attributeValue, restoreAttributes } from '../data/attributes'

export const SLOT_COUNT = 6
interface Selection {
  tier: string
  verified: boolean
  lit: boolean
  level?: number
  attributes?: Record<string, string | number>
  subscribed?: boolean
  // Each override is stored in the native currency of its tier.
  monthlyPrices?: Record<string, number>
}
interface Vault {
  currency: Currency
  selections: Record<string, Selection>
  slots: (string | null)[]
}
const KEY = 'cyber-card-vault:v2'
const OLD_KEY = 'cyber-card-vault:v1'

function carriesSubscription(card: CardDefinition, current: Selection, target: Tier) {
  if (!target.parallelSubscription) return undefined
  if (target.monthlyUSD === 0 && current.tier === target.parallelSubscription) return true
  const source = card.tiers.find((plan) => plan.id === current.tier)
  return current.subscribed === true && source?.parallelSubscription === target.parallelSubscription
}

function readSaved(key: string): Partial<Vault> | null {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(key) ?? 'null')
    return typeof value === 'object' && value !== null && !Array.isArray(value)
      ? (value as Partial<Vault>)
      : null
  } catch {
    return null
  }
}
function normalizeVault(saved: Partial<Vault> | null): Vault {
  const legacySlots = Array.isArray(saved?.slots)
    ? saved.slots
    : cards
        .filter((card) => saved?.selections?.[card.id])
        .slice(0, SLOT_COUNT)
        .map((card) => card.id)
  const selections = Object.fromEntries(
    cards.map((card) => {
      const existing = saved?.selections?.[card.id]
      const tier = card.tiers.find((option) => option.id === existing?.tier)?.id ?? card.defaultTier
      const choices = card.levels?.options
      const level = choices?.find((value) => value === existing?.level) ?? choices?.[0]
      const monthlyPrices: Record<string, number> = {}
      for (const option of [...card.tiers, ...(card.addons ?? [])]) {
        const price = existing?.monthlyPrices?.[option.id]
        if (
          (option.billing || card.billing) &&
          option.monthlyUSD !== 0 &&
          typeof price === 'number' &&
          Number.isFinite(price) &&
          price >= 0
        )
          monthlyPrices[option.id] = price
      }
      const edition = card.tiers.find((option) => option.id === tier)
      const subscribed = edition?.parallelSubscription ? existing?.subscribed === true : undefined
      const attributes = card.attributes ? restoreAttributes(card, existing?.attributes) : undefined
      // Older versions stored every registered card. Only deliberate choices imply ownership.
      const customized = card.attributes?.some((field) => attributes?.[field.key] !== field.initial)
      const lit =
        typeof existing?.lit === 'boolean'
          ? existing.lit
          : Boolean(
              legacySlots.includes(card.id) ||
                tier !== card.defaultTier ||
                existing?.verified === true ||
                (choices && level !== choices[0]) ||
                subscribed ||
                customized ||
                Object.keys(monthlyPrices).length,
            )
      return [
        card.id,
        {
          tier: lit ? tier : card.defaultTier,
          lit,
          verified: existing?.verified === true,
          level,
          monthlyPrices,
          subscribed,
          attributes,
        },
      ]
    }),
  )
  const used = new Set<string>()
  const slots = Array.from({ length: SLOT_COUNT }, (_, i) => {
    const id = legacySlots[i]
    if (typeof id !== 'string' || !selections[id]?.lit || used.has(id)) return null
    used.add(id)
    return id
  })
  return { currency: saved?.currency === 'CNY' ? 'CNY' : 'USD', selections, slots }
}

export function encodeCollection(vault: Vault): string {
  const defaults = normalizeVault(null).selections
  const selections = Object.fromEntries(
    Object.entries(vault.selections).filter(
      ([id, entry]) => JSON.stringify(entry) !== JSON.stringify(defaults[id]),
    ),
  )
  return JSON.stringify({
    format: 'cyber-card-vault',
    version: 1,
    vault: { currency: vault.currency, slots: vault.slots, selections },
  })
}

export function decodeCollection(input: string): Vault {
  if (input.length > 200_000) throw new Error('size')
  const envelope = JSON.parse(input)
  const saved = envelope?.vault
  if (
    envelope?.format !== 'cyber-card-vault' ||
    envelope.version !== 1 ||
    !saved ||
    !['CNY', 'USD'].includes(saved.currency) ||
    !Array.isArray(saved.slots) ||
    saved.slots.length !== SLOT_COUNT ||
    !saved.selections ||
    typeof saved.selections !== 'object' ||
    Array.isArray(saved.selections)
  )
    throw new Error('format')
  const entries = Object.entries(saved.selections)
  if (
    entries.some(
      ([, item]) =>
        !item ||
        typeof item !== 'object' ||
        Array.isArray(item) ||
        typeof (item as Selection).lit !== 'boolean',
    ) ||
    (entries.length && !entries.some(([id]) => cardsById.has(id)))
  )
    throw new Error('cards')
  return normalizeVault(saved)
}

export function useVault() {
  const [vault, setVault] = useState(() => normalizeVault(readSaved(KEY) ?? readSaved(OLD_KEY)))
  const [persistent, setPersistent] = useState(true)
  useEffect(() => {
    try {
      localStorage.setItem(KEY, JSON.stringify(vault))
      setPersistent(true)
    } catch {
      setPersistent(false)
    }
  }, [vault])
  function tierOf(card: CardDefinition, tierId = vault.selections[card.id].tier) {
    const selection = vault.selections[card.id]
    const tier = card.tiers.find((option) => option.id === tierId) ?? card.tiers[0]
    const leveled = card.levels
      ? { ...tier, ...card.levels.surface(tier, selection.level ?? card.levels.options[0]) }
      : tier
    return card.attributeSurface
      ? { ...leveled, ...card.attributeSurface(leveled, selection.attributes ?? {}) }
      : leveled
  }
  function billedTiersOf(card: CardDefinition, tier = tierOf(card)): readonly Tier[] {
    const extra = carriesSubscription(card, vault.selections[card.id], tier)
      ? linkedPlan(card, tier)
      : undefined
    if (!extra || extra.id === tier.id) return [tier]
    return tier.monthlyUSD === 0 ? [extra] : [tier, extra]
  }
  function feeOf(card: CardDefinition, edition = tierOf(card)): number | null {
    let total = 0
    for (const plan of billedTiersOf(card, edition)) {
      const actual = vault.selections[card.id].monthlyPrices?.[plan.id]
      const amount =
        actual === undefined
          ? plan.monthlyUSD
          : actual / exchangeRates[plan.billingCurrency ?? 'USD']
      if (amount === null) return null
      total += amount
    }
    return total
  }
  function setMonthlyPrice(card: CardDefinition, tier: Tier, actual?: number) {
    if (actual !== undefined && (!Number.isFinite(actual) || actual < 0)) return
    setVault((prev) => {
      const selection = prev.selections[card.id]
      if (!selection.lit) return prev
      const monthlyPrices = { ...selection.monthlyPrices }
      if (actual === undefined) delete monthlyPrices[tier.id]
      else monthlyPrices[tier.id] = actual
      return {
        ...prev,
        selections: { ...prev.selections, [card.id]: { ...selection, monthlyPrices } },
      }
    })
  }
  function update(
    id: string,
    patch: Partial<Pick<Selection, 'tier' | 'verified' | 'level' | 'subscribed'>>,
  ) {
    setVault((prev) => {
      const current = prev.selections[id]
      if (!current?.lit) return prev
      const next = { ...current, ...patch }
      if (patch.tier && patch.tier !== current.tier) {
        const card = cardsById.get(id)
        const option = card?.tiers.find((t) => t.id === patch.tier)
        if (!card || !option) return prev
        next.subscribed = carriesSubscription(card, current, option)
      }
      return { ...prev, selections: { ...prev.selections, [id]: next } }
    })
  }
  function activate(card: CardDefinition, slot?: number) {
    setVault((prev) => {
      const current = prev.selections[card.id]
      if (current.lit) return prev
      const slots = [...prev.slots]
      if (slot !== undefined && Number.isInteger(slot) && slot >= 0 && slot < SLOT_COUNT)
        slots[slot] = card.id
      return {
        ...prev,
        slots,
        selections: {
          ...prev.selections,
          [card.id]: { ...current, tier: card.defaultTier, lit: true, subscribed: undefined },
        },
      }
    })
  }
  function deactivate(card: CardDefinition) {
    setVault((prev) => ({
      ...prev,
      slots: prev.slots.map((id) => (id === card.id ? null : id)),
      selections: {
        ...prev.selections,
        [card.id]: {
          ...prev.selections[card.id],
          lit: false,
          tier: card.defaultTier,
          subscribed: undefined,
        },
      },
    }))
  }
  function setAttribute(card: CardDefinition, key: string, input: unknown) {
    const field = card.attributes?.find((option) => option.key === key)
    if (!field) return
    const value = attributeValue(field, input)
    setVault((prev) => {
      const current = prev.selections[card.id]
      if (!current.lit || current.attributes?.[key] === value) return prev
      return {
        ...prev,
        selections: {
          ...prev.selections,
          [card.id]: { ...current, attributes: { ...current.attributes, [key]: value } },
        },
      }
    })
  }
  function place(index: number, id: string | null) {
    if (
      !Number.isInteger(index) ||
      index < 0 ||
      index >= SLOT_COUNT ||
      (id !== null && !cardsById.has(id))
    )
      return
    setVault((prev) => {
      const slots = [...prev.slots]
      if (id !== null && !prev.selections[id].lit) return prev
      if (slots[index] === id) return prev
      const from = id === null ? -1 : slots.indexOf(id)
      if (from >= 0) slots[from] = slots[index]
      slots[index] = id
      return { ...prev, slots }
    })
  }
  const litCards = cards.filter((card) => vault.selections[card.id].lit)
  const fees = litCards.map((card) => feeOf(card))
  return {
    vault,
    restoreCollection: (next: Vault) => setVault(next),
    litCards,
    activate,
    deactivate,
    feeOf,
    billedTiersOf,
    setAttribute,
    setMonthlyPrice,
    pendingFees: fees.filter((fee) => fee === null).length,
    tierOf,
    update,
    place,
    persistent,
    setCurrency: (currency: Currency) => setVault((prev) => ({ ...prev, currency })),
    total: fees.reduce<number>((sum, fee) => sum + (fee ?? 0), 0),
  }
}
export type VaultStore = ReturnType<typeof useVault>
