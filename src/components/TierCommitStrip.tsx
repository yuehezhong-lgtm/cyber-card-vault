import type { CardDefinition } from '../types/card'
import { useLocale } from '../i18n/locale'
import { money, surfaceName } from '../types/card'
import type { VaultStore } from '../hooks/useVault'

export function TierCommitStrip({
  card,
  store,
  pending,
  cancel,
  confirm,
}: {
  card: CardDefinition
  store: VaultStore
  pending?: string
  cancel: () => void
  confirm: (id: string) => void
}) {
  const { t, lang } = useLocale()
  if (!pending || pending === store.vault.selections[card.id].tier) return null
  const tier = store.tierOf(card, pending)
  const plans = store.billedTiersOf(card, tier)
  const fee = store.feeOf(card, tier)
  const price = money(fee, plans[0].billingCurrency ?? 'USD')
  return (
    <div className="tier-commit" role="group" aria-label={t('待确认的档位')}>
      <div aria-live="polite">
        <strong>{t(tier.name)}</strong>
        <small>
          {lang === 'en' ? surfaceName(tier).en : surfaceName(tier).name} · {t(price)}
          {fee !== null ? ' ' + t('/ 月') : ''}
          {plans.map(
            (plan) =>
              plan.id !== tier.id && (
                <span key={plan.id}>
                  {t('（含{plan}）', { plan: t(plan.billingName ?? plan.name) })}
                </span>
              ),
          )}
        </small>
      </div>
      <button type="button" className="plain-button" onClick={cancel}>
        {t('取消')}
      </button>
      <button type="button" className="gold-button" onClick={() => confirm(tier.id)}>
        {t('确认换档')}
      </button>
    </div>
  )
}
