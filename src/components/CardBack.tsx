import { VaultMark } from './VaultMark'
import { useLocale } from '../i18n/locale'
import type { CardDefinition, Currency, Tier } from '../types/card'
import { monthlyBill, USD_TO_CNY, USD_TO_JPY } from '../types/card'

export function CardBack({
  card,
  tier,
  billedTiers = [tier],
  usd,
  displayCurrency = 'USD',
}: {
  card: CardDefinition
  tier: Tier
  billedTiers?: readonly Tier[]
  displayCurrency?: Currency
  usd: number | null
}) {
  const billedTier = billedTiers[0]
  const statementPlans = billedTiers.some((plan) => plan.id === tier.id)
    ? billedTiers
    : [tier, ...billedTiers]
  const { t } = useLocale()
  const bill = monthlyBill(billedTier, usd, displayCurrency)
  return (
    <div className="statement">
      <div className="statement-head">
        <span>
          <VaultMark />
          {t(card.issuer).toUpperCase()}
        </span>
        <small>NO.{card.serial}</small>
      </div>
      <div className="statement-account">
        <small>MEMBERSHIP STATEMENT</small>
        <h3>{t(card.name)}</h3>
        <span>
          {statementPlans.length > 1
            ? statementPlans.map((plan) => t(plan.billingName ?? plan.name)).join(' + ')
            : t(tier.name)}{' '}
          ·{' '}
          {t(
            tier.kind === 'inactive'
              ? '尚未开通'
              : tier.kind === 'honor'
                ? '打赏荣誉'
                : tier.kind === 'growth'
                  ? '成长会员'
                  : tier.kind === 'role'
                    ? '身份收藏'
                    : tier.monthlyUSD === 0 && billedTier.id === tier.id
                      ? '免费账户'
                      : '会员账户',
          )}
        </span>
      </div>
      <div className="statement-value">
        <span>
          {billedTiers.length > 1
            ? t('本卡合计月费')
            : billedTier.id === tier.id && !billedTier.billingName
              ? t('当前档位月费')
              : t('{plan}月费', { plan: t(billedTier.billingName ?? billedTier.name) })}{' '}
          <i>{bill.currency}</i>
        </span>
        <strong>
          {t(bill.amount)}
          {usd !== null && <small>{t('/ 月')}</small>}
        </strong>
      </div>
      <div className="statement-value converted">
        <span>
          {t(bill.convertedCurrency === 'CNY' ? '折合人民币' : '折合美元')}{' '}
          <i>{bill.convertedCurrency}</i>
        </span>
        <strong>
          {t(bill.converted)}
          {usd !== null && <small>{t('/ 月')}</small>}
        </strong>
      </div>
      {card.backInscription && (
        <small className="back-inscription">{t(card.backInscription)}</small>
      )}
      <div className="statement-base">
        <span>{t('固定汇率')}</span>
        <b>
          {bill.currency === 'JPY'
            ? bill.convertedCurrency === 'CNY'
              ? USD_TO_JPY + ' JPY = ' + USD_TO_CNY.toFixed(2) + ' CNY'
              : '1 USD = ' + USD_TO_JPY + ' JPY'
            : '1 USD = ' + USD_TO_CNY.toFixed(2) + ' CNY'}
        </b>
      </div>
    </div>
  )
}
