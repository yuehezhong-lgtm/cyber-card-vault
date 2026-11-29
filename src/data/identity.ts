import type { CardDefinition, Tier } from '../types/card'
import { englishText, type Language } from '../i18n/messages'

export function englishMembership(card: CardDefinition, tier: Tier) {
  const app = englishText(card.name),
    plan = englishText(tier.name)
  if (tier.kind === 'inactive') return 'You do not have an active ' + app + ' subscription.'
  if (tier.kind === 'role' || tier.kind === 'honor' || tier.kind === 'growth')
    return app + ' · ' + plan
  if (tier.monthlyUSD === 0) return 'You use the free version of ' + app + '.'
  const title = plan.toLowerCase().startsWith(app.toLowerCase()) ? plan : app + ' ' + plan
  return 'Your current membership is ' + title + '.'
}

export function membershipName(card: CardDefinition, tier: Tier) {
  const brandTier = tier.name.toLowerCase().startsWith(card.name.toLowerCase())
    ? tier.name
    : card.name + (/^[A-Za-z0-9]/.test(tier.name) ? ' ' : '') + tier.name
  return tier.name.includes('会员')
    ? brandTier
    : brandTier + (/^[\x00-\x7f]/.test(tier.name) ? ' 会员' : '会员')
}

export function revealMessage(
  card: CardDefinition,
  tier: Tier,
  activation: boolean,
  lang: Language = 'zh',
) {
  if (lang === 'en') {
    const app = englishText(card.name),
      plan = englishText(tier.name)
    if (activation) return app + ' unlocked'
    if (tier.kind === 'inactive') return app + ' subscription set to inactive'
    if (tier.monthlyUSD === 0 && !tier.kind) return 'Switched to ' + app + ' Free'
    if (tier.kind) return app + ' · ' + plan + ' unlocked'
    const title = plan.toLowerCase().startsWith(app.toLowerCase()) ? plan : app + ' ' + plan
    return 'Your ' + title + ' membership is now active.'
  }
  if (activation) return '已点亮 ' + card.name
  if (tier.kind === 'inactive') return card.name + ' 已切换为未订阅'
  if (tier.kind === 'role' || tier.kind === 'honor')
    return '已获得 ' + card.name + ' · ' + tier.name
  if (tier.monthlyUSD === 0 && tier.kind !== 'growth') return '已切换至 ' + card.name + ' 免费档'
  return (
    '您已成为尊贵的' +
    (/^[A-Za-z0-9]/.test(card.name) ? ' ' : '') +
    membershipName(card, tier) +
    '用户'
  )
}
