import { useLocale } from '../i18n/locale'
import type { ReactNode } from 'react'
import { Crown, Headphones, Archive, ShoppingBag } from 'lucide-react'
import type { VaultStore } from '../hooks/useVault'
import { cabinetHonors } from '../data/honors'
const insignia: Record<string, ReactNode> = {
  cinema: <Crown />,
  music: <Headphones />,
  archive: <Archive />,
  shopping: <ShoppingBag />,
}
export function CabinetHonors({ store }: { store: VaultStore }) {
  const { t } = useLocale()
  const { slots, selections } = store.vault
  const active = cabinetHonors.filter((honor) =>
    honor.requires.every(
      ([id, tier]) => slots.includes(id) && (!tier || selections[id]?.tier === tier),
    ),
  )
  return (
    <div className="cabinet-honors" aria-live="polite" aria-label={t('点亮的卡组勋章')}>
      {active.map((honor) => (
        <span key={honor.id} className={'honor-medal honor-' + honor.id} title={t(honor.recipe)}>
          <i aria-hidden="true">{insignia[honor.id]}</i>
          {t(honor.name)}
        </span>
      ))}
    </div>
  )
}
