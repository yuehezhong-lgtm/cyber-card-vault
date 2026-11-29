import { useId, useState } from 'react'
import { linkedPlan, type CardAttribute, type CardDefinition, type Tier } from '../types/card'
import { useLocale } from '../i18n/locale'
import type { VaultStore } from '../hooks/useVault'

interface FieldProps {
  field: CardAttribute
  value: number | string
  change: (value: number | string) => void
}

function AttributeInput({ field, value, change }: FieldProps) {
  const { t } = useLocale()
  const id = useId()
  const [draft, setDraft] = useState<string | null>(null)
  if (field.kind === 'choice')
    return (
      <div className="attribute-line">
        <span id={id}>{t(field.label)}</span>
        <div className="attribute-choices" role="group" aria-labelledby={id}>
          {field.options.map((option) => (
            <button
              type="button"
              key={option.value}
              aria-pressed={value === option.value}
              onClick={() => change(option.value)}
            >
              {t(option.label)}
            </button>
          ))}
        </div>
      </div>
    )
  if (field.kind === 'text')
    return (
      <div className="attribute-line">
        <label htmlFor={id}>{t(field.label)}</label>
        <input
          id={id}
          type="text"
          maxLength={field.maxLength}
          value={draft ?? (value === field.initial ? t(String(value)) : value)}
          onChange={(event) => {
            setDraft(event.target.value)
            if (event.target.value.trim()) change(event.target.value)
          }}
          onBlur={() => {
            if (draft !== null) change(draft)
            setDraft(null)
          }}
          onKeyDown={(event) => {
            if (event.key === 'Enter' && !event.nativeEvent.isComposing) event.currentTarget.blur()
          }}
        />
      </div>
    )
  return (
    <div className="attribute-line">
      <label htmlFor={id}>{t(field.label)}</label>
      <div className="attribute-number">
        {field.kind === 'range' && (
          <input
            type="range"
            aria-label={t('{field}滑块', { field: t(field.label) })}
            min={field.min}
            max={field.max ?? field.sliderMax}
            value={value}
            onChange={(event) => {
              setDraft(null)
              change(event.currentTarget.valueAsNumber)
            }}
          />
        )}
        <input
          type="number"
          id={id}
          min={field.min}
          max={field.max}
          step="1"
          value={draft ?? value}
          onChange={(event) => {
            setDraft(event.target.value)
            if (event.target.value && event.currentTarget.validity.valid)
              change(event.currentTarget.valueAsNumber)
          }}
          onBlur={(event) => {
            if (event.currentTarget.value && Number.isFinite(event.currentTarget.valueAsNumber))
              change(event.currentTarget.valueAsNumber)
            setDraft(null)
          }}
          onKeyDown={(event) => {
            if (event.key === 'Enter') event.currentTarget.blur()
          }}
        />
        {field.unit && <small>{t(field.unit)}</small>}
      </div>
    </div>
  )
}

export function AttributeControls({
  card,
  tier,
  store,
}: {
  card: CardDefinition
  tier: Tier
  store: VaultStore
}) {
  const { t } = useLocale()
  const subscription = linkedPlan(card, tier)
  if (!card.attributes?.length && !subscription) return null
  const selected = store.vault.selections[card.id]
  return (
    <div className="attribute-controls" role="group" aria-label={t('卡面属性')}>
      {card.attributes?.map((field) => (
        <AttributeInput
          key={card.id + field.key}
          field={field}
          value={selected.attributes?.[field.key] ?? field.initial}
          change={(value) => store.setAttribute(card, field.key, value)}
        />
      ))}
      {subscription && (
        <label className="reader-subscription">
          <input
            type="checkbox"
            checked={selected.subscribed === true}
            onChange={(event) => store.update(card.id, { subscribed: event.target.checked })}
          />
          {t('同时订阅{plan}', { plan: t(subscription.billingName ?? subscription.name) })}
        </label>
      )}
    </div>
  )
}
