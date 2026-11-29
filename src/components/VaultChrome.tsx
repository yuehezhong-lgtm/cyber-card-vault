import { useEffect, useRef, useState } from 'react'
import { BookOpen, Fingerprint, X } from 'lucide-react'
import { VaultMark } from './VaultMark'
import { Modal } from './Modal'
import type { Currency, Material } from '../types/card'
import { amountIn, materials } from '../types/card'
import type { VaultStore } from '../hooks/useVault'
import { CrystalOptics } from './CrystalOptics'
import { useLocale } from '../i18n/locale'
import { VaultSettings } from './VaultSettings'
import { CollectionTransfer } from './CollectionTransfer'

export const numberLabel = (n: number) => String(n).padStart(2, '0')
function AnimatedTotal({ value }: { value: number }) {
  const current = useRef(value)
  const [shown, setShown] = useState(value)
  useEffect(() => {
    const start = current.current,
      time = performance.now()
    let frame = 0
    function advance(now: number) {
      const t = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 1
        : Math.min(1, (now - time) / 360)
      current.current = start + (value - start) * (1 - (1 - t) ** 3)
      setShown(current.current)
      if (t < 1) frame = requestAnimationFrame(advance)
    }
    frame = requestAnimationFrame(advance)
    return () => cancelAnimationFrame(frame)
  }, [value])
  return (
    <>{shown.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</>
  )
}
export function CurrencyToggle({ store }: { store: VaultStore }) {
  const { t } = useLocale()
  return (
    <div className="currency-switch" role="group" aria-label={t('显示币种')}>
      {(['USD', 'CNY'] as Currency[]).map((currency) => (
        <button
          key={currency}
          onClick={() => store.setCurrency(currency)}
          aria-pressed={store.vault.currency === currency}
        >
          {currency}
        </button>
      ))}
    </div>
  )
}
export function Header({
  store,
  home,
  showGuide,
}: {
  store: VaultStore
  home: () => void
  showGuide: () => void
}) {
  const currency = store.vault.currency
  const { t } = useLocale()
  return (
    <header className="topbar">
      <div className="shell topbar-inner">
        <button className="brand" onClick={home} aria-label={t('Card Vault，返回卡片展柜')}>
          <VaultMark />
          <b>Card Vault</b>
        </button>
        <button className="guide-link" onClick={showGuide} aria-label={t('材质图鉴')}>
          <BookOpen size={16} />
          <span>{t('材质图鉴')}</span>
        </button>
        <VaultSettings />
        <aside className="dashboard" aria-label={t('已点亮卡片的每月订阅额度')}>
          <span className="lit-count">
            {t('已点亮 {count} 张', { count: store.litCards.length })}
          </span>
          <div className="dash-value">
            <small>
              {store.pendingFees
                ? t('已知月费 · {count} 张待填', { count: store.pendingFees })
                : t('每月订阅额度')}
            </small>
            <strong>
              <span>{currency === 'USD' ? '$' : '¥'}</span>
              <AnimatedTotal value={amountIn(store.total, currency)} />
            </strong>
          </div>
          <CurrencyToggle store={store} />
        </aside>
      </div>
    </header>
  )
}
export function Footer({ store }: { store: VaultStore }) {
  const { persistent } = store
  const [transfer, setTransfer] = useState(false)
  const { t, lang } = useLocale()
  return (
    <footer className="shell footer">
      <span className="mono">CYBER CARD VAULT</span>
      <button className="transfer-link" onClick={() => setTransfer(true)}>
        {lang === 'en' ? 'Transfer collection' : '迁移收藏'}
      </button>
      {transfer && <CollectionTransfer store={store} close={() => setTransfer(false)} />}
      <span className="save-status">
        <i className={persistent ? '' : 'unsaved'} />
        {t(persistent ? '已保存在本机' : '当前浏览器无法保存')}
      </span>
    </footer>
  )
}
export function MaterialGuide({ close }: { close: () => void }) {
  const { lang, t } = useLocale()
  return (
    <Modal className="sheet guide" label={t('材质图鉴')} onClose={close}>
      <div className="sheet-head">
        <div>
          <h2>{t('材质图鉴')}</h2>
        </div>
        <button className="icon-button" aria-label={t('关闭图鉴')} onClick={close}>
          <X size={18} />
        </button>
      </div>
      <div className="guide-grid">
        {(Object.keys(materials) as Material[]).map((m) => (
          <article key={m}>
            <div className={'swatch swatch-' + m}>
              {m === 'crystal' && <CrystalOptics />}
              <Fingerprint size={48} strokeWidth={0.85} />
            </div>
            <div className="guide-info">
              {lang === 'zh' && <small className="mono">{materials[m].en.toUpperCase()}</small>}
              <h3>{t(materials[m].name)}</h3>
              <p>{t(materials[m].detail)}</p>
            </div>
          </article>
        ))}
      </div>
    </Modal>
  )
}
