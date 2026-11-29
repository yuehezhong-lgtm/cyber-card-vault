import { monthlyCNY, USD_TO_JPY, type Material, type Tier } from '../types/card'
export function yenTier(
  id: string,
  name: string,
  yen: number | null,
  material: Material,
  benefit: string,
): Tier {
  return {
    id,
    name,
    monthlyUSD: yen === null ? null : yen / USD_TO_JPY,
    billingCurrency: 'JPY',
    material,
    benefit,
  }
}
export const collectionPrice = { label: '收藏柜参考月费 · 可按账单调整' }
export function storeListing(id: string) {
  return { label: '开发者公示 · 国区连续包月参考', url: 'https://apps.apple.com/cn/app/id' + id }
}

export function yuanTier(
  id: string,
  name: string,
  yuan: number | null,
  material: Material,
  benefit: string,
): Tier {
  const price =
    yuan === null ? { monthlyUSD: null, billingCurrency: 'CNY' as const } : monthlyCNY(yuan)
  return { id, name, ...price, material, benefit }
}
export function silverAccount(benefit: string, name = 'Free'): Tier {
  return { ...yuanTier('free', name, 0, 'silver', benefit), plating: 'silver' }
}
export function dollarTier(
  id: string,
  name: string,
  amount: number | null,
  material: Material,
  benefit: string,
): Tier {
  return { id, name, monthlyUSD: amount, billingCurrency: 'USD', material, benefit }
}
export function unsubscribed(description = '选择已经订阅的档位，即可在卡背查看月费。'): Tier {
  return { ...dollarTier('none', '未订阅', 0, 'silver', description), kind: 'inactive' }
}
