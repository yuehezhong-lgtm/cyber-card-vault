import { useState, type FormEvent } from 'react'
import type { VaultStore } from '../hooks/useVault'
import { useLocale } from '../i18n/locale'
import { amountIn, type CardDefinition, type Tier } from '../types/card'

export function MonthlyPriceEditor({
  card,
  tier,
  store,
  showPlan = false,
}: {
  card: CardDefinition
  tier: Tier
  store: VaultStore
  showPlan?: boolean
}) {
  const { t } = useLocale()
  const reference = tier.billing ?? card.billing
  const currency = tier.billingCurrency ?? 'USD'
  const fieldId = showPlan ? 'actual-fee-' + tier.id : 'actual-fee'
  const planName = t(tier.billingName ?? tier.name)
  const actual = store.vault.selections[card.id].monthlyPrices?.[tier.id]
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState('')
  if (!reference) return null
  function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (!draft.trim()) return
    store.setMonthlyPrice(card, tier, Number(draft))
    setEditing(false)
  }
  function open() {
    const value = actual ?? (tier.monthlyUSD === null ? null : amountIn(tier.monthlyUSD, currency))
    setDraft(value === null ? '' : String(Number(value.toFixed(2))))
    setEditing(true)
  }
  return (
    <div
      className="billing-note"
      role={showPlan ? 'group' : undefined}
      aria-label={showPlan ? t('{plan}月费', { plan: planName }) : undefined}
    >
      <div className="billing-controls">
        {showPlan && <strong>{planName}</strong>}
        {reference.url ? (
          <a href={reference.url} target="_blank" rel="noreferrer">
            {t(reference.label)} ↗
          </a>
        ) : (
          <span>{t(reference.label)}</span>
        )}
        <button
          type="button"
          aria-expanded={editing}
          onClick={() => (editing ? setEditing(false) : open())}
        >
          {t(editing ? '收起' : actual === undefined ? '填写实付月费' : '修改实付月费')}
        </button>
      </div>
      {editing && (
        <form className="actual-form" onSubmit={save}>
          <label htmlFor={fieldId}>
            {t('实付月费（{unit}）', {
              unit: t(currency === 'JPY' ? '日元' : currency === 'CNY' ? '元' : '美元'),
            })}
          </label>
          <input
            id={fieldId}
            autoFocus
            required
            type="number"
            step={currency === 'JPY' ? '1' : '0.01'}
            min="0"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
          />
          <button type="submit">{t('保存')}</button>
          {actual !== undefined && (
            <button
              type="button"
              onClick={() => {
                store.setMonthlyPrice(card, tier)
                setEditing(false)
              }}
            >
              {t(tier.monthlyUSD === null ? '清除实付' : '恢复参考价')}
            </button>
          )}
        </form>
      )}
    </div>
  )
}
