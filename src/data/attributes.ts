import type { CardAttribute, CardDefinition } from '../types/card'

export function attributeValue(field: CardAttribute, input: unknown): number | string {
  if (field.kind === 'choice') {
    return field.options.some((option) => option.value === input)
      ? (input as string)
      : field.initial
  }
  if (field.kind === 'text') {
    return typeof input === 'string' && input.trim()
      ? Array.from(input).slice(0, field.maxLength).join('')
      : field.initial
  }
  if (typeof input !== 'number' || !Number.isFinite(input)) return field.initial
  return Math.min(field.max ?? Number.MAX_SAFE_INTEGER, Math.max(field.min, Math.round(input)))
}

export function restoreAttributes(card: CardDefinition, input?: Readonly<Record<string, unknown>>) {
  return Object.fromEntries(
    (card.attributes ?? []).map((field) => [field.key, attributeValue(field, input?.[field.key])]),
  )
}
