import {
  ArrowLeft,
  Check,
  Grid2X2,
  Layers3,
  LampDesk,
  Plus,
  Replace,
  SlidersHorizontal,
  X,
} from 'lucide-react'
import { useState, type CSSProperties } from 'react'
import { cardsMatching, emptyFilter, type CatalogFilter } from '../data/catalog'
import { CollectionFilter, CatalogSearch, EmptyCatalog, type FilterProps } from './CatalogFilterBar'
import { CabinetHonors } from './CabinetHonors'
import { cards, cardsById } from '../data/cards'
import { SLOT_COUNT } from '../hooks/useVault'
import type { VaultStore } from '../hooks/useVault'
import type { CardDefinition } from '../types/card'
import { PhysicalCard } from './CardDisplay'
import { CatalogThumbnail } from './CatalogThumbnail'
import { numberLabel } from './VaultChrome'
import { Modal } from './Modal'
import { useLocale } from '../i18n/locale'

export type Picker = { by: 'slot'; index: number } | { by: 'card'; id: string }
type ViewProps = {
  store: VaultStore
  openCard: (id: string, entry?: HTMLElement) => void
  departingId?: string
  pick: (picker: Picker) => void
}
const themeStyle = (theme: string) => ({ '--print-color': theme }) as CSSProperties
export function Cabinet({
  store,
  openCard,
  pick,
  catalog,
  departingId,
}: ViewProps & { catalog: () => void }) {
  const { t } = useLocale()
  const { slots } = store.vault
  return (
    <main className="shell collection-page" tabIndex={-1}>
      <div className="page-heading">
        <div>
          <h1>{t('我的卡片展柜')}</h1>
          <p>{t('选择空展位陈列软件卡，点击已陈列的卡片直接赏卡。')}</p>
        </div>
        <button className="gold-button catalog-link" onClick={catalog}>
          <Layers3 size={17} />
          {t('你已点亮的卡片')}
        </button>
      </div>
      <section className="cabinet" aria-label={t('六个卡片展位')}>
        <div className="cabinet-fascia">
          <span>
            <i className="lamp-indicator" />
            {t('已陈列')}{' '}
            <b className="mono">
              {numberLabel(slots.filter(Boolean).length)} <em>/ {numberLabel(SLOT_COUNT)}</em>
            </b>
          </span>
          <CabinetHonors store={store} />
          <span className="cabinet-engraving mono" aria-hidden="true">
            CYBER CARD VAULT
          </span>
        </div>
        <div className="cabinet-grid">
          {slots.map((id, index) => {
            const card = id ? cardsById.get(id) : undefined
            const slot = numberLabel(index + 1)
            return (
              <article
                className={'bay' + (card ? ' occupied' : ' vacant')}
                key={index}
                style={themeStyle(card?.theme ?? '#aa9d82')}
              >
                <button
                  className="bay-entry"
                  aria-label={
                    card
                      ? t('欣赏展位 {slot} 的 {card}', { slot, card: t(card.name) })
                      : t('为展位 {slot} 选择卡片', { slot })
                  }
                  data-card-entry={card?.id}
                  onClick={(event) =>
                    card ? openCard(card.id, event.currentTarget) : pick({ by: 'slot', index })
                  }
                >
                  <div className="bay-space">
                    <span className="slot-stamp mono">{slot}</span>
                    <div className="bay-lamp" aria-hidden="true" />
                    <div className="mount-foot" aria-hidden="true" />
                    {card ? (
                      <div
                        className="shelf-card"
                        data-card-thumbnail=""
                        data-departing={departingId === card.id || undefined}
                      >
                        <PhysicalCard card={card} store={store} />
                      </div>
                    ) : (
                      <div className="empty-outline">
                        <span>
                          <Plus size={20} strokeWidth={1.25} />
                        </span>
                      </div>
                    )}
                    <div className="shelf-edge" aria-hidden="true" />
                  </div>
                  <div className="bay-plaque">
                    <span>{t(card ? card.name : '选择卡片')}</span>
                    {card && <small>{t(store.tierOf(card).name)}</small>}
                  </div>
                </button>
                {card && (
                  <button
                    className="change-slot"
                    onClick={() => pick({ by: 'slot', index })}
                    aria-label={t('更换展位 {slot} 的卡片', { slot })}
                  >
                    <Replace size={13} />
                    <span>{t('换卡')}</span>
                  </button>
                )}
              </article>
            )
          })}
        </div>
      </section>
    </main>
  )
}
export function Catalog({
  store,
  openCard,
  pick,
  back,
  filter,
  changeFilter,
  ownedOnly = false,
  departingId,
  browseAll,
}: ViewProps & FilterProps & { back: () => void; ownedOnly?: boolean; browseAll: () => void }) {
  const { t } = useLocale()
  const matches = cardsMatching(filter).filter(
    (card) => !ownedOnly || store.vault.selections[card.id].lit,
  )
  const total = ownedOnly ? store.litCards.length : cards.length
  return (
    <main
      className={'shell collection-page catalog-page' + (ownedOnly ? ' owned-library' : '')}
      tabIndex={-1}
    >
      <button className="back-link" onClick={back}>
        <ArrowLeft size={15} />
        {t(ownedOnly ? '返回展柜' : '返回已点亮的卡片')}
      </button>
      <div className="page-heading">
        <div>
          <h1>{t(ownedOnly ? '你已点亮的卡片' : '卡片总览')}</h1>
          <p aria-live="polite">
            {matches.length === total
              ? ownedOnly
                ? t('已点亮 {count} 张', { count: total })
                : t('共 {count} 张软件卡', { count: total })
              : t('当前显示 {shown} / {total} 张卡', { shown: matches.length, total })}
            {t(ownedOnly ? '，最多可陈列六张。' : '。选择正在使用的应用，进入介绍页确认点亮。')}
          </p>
        </div>
        <div className="catalog-tools">
          <CatalogSearch filter={filter} changeFilter={changeFilter} ownedOnly={ownedOnly} />
          {ownedOnly && (
            <button className="gold-button" onClick={browseAll}>
              <Layers3 size={17} />
              {t('卡片总览')}
            </button>
          )}
        </div>
      </div>
      {!ownedOnly && <CollectionFilter filter={filter} changeFilter={changeFilter} />}
      {!matches.length &&
        (ownedOnly && total === 0 ? (
          <div className="empty-library">
            <LampDesk size={35} strokeWidth={1.25} />
            <h2>{t('你的第一张卡，会是哪一张？')}</h2>
            <p>{t('在卡片总览里找到正在使用的应用，点亮后就会出现在这里。')}</p>
          </div>
        ) : (
          <EmptyCatalog reset={() => changeFilter(emptyFilter)} />
        ))}
      <div className="catalog-grid">
        {matches.map((card, index) => {
          const lit = store.vault.selections[card.id].lit
          const slot = store.vault.slots.indexOf(card.id),
            tier = store.tierOf(card)
          return (
            <article
              className={'catalog-tile' + (!lit ? ' is-unlit' : '')}
              key={card.id}
              style={themeStyle(card.theme)}
            >
              <button
                className="catalog-entry"
                aria-label={t('查看 {card} 介绍', { card: t(card.name) })}
                data-card-entry={card.id}
                onClick={(event) => openCard(card.id, event.currentTarget)}
              >
                <div className="catalog-image">
                  {!ownedOnly && <div className="print-orbit" aria-hidden="true" />}
                  <div
                    className="catalog-card"
                    data-card-thumbnail=""
                    data-departing={departingId === card.id || undefined}
                  >
                    <CatalogThumbnail card={card} store={store} eager={ownedOnly || index < 6} />
                  </div>
                </div>
                <div className="catalog-name">
                  <h2>{t(card.name)}</h2>
                  <span>{t(tier.name)}</span>
                </div>
              </button>
              <div className="catalog-actions">
                <span>
                  {!lit
                    ? t('待点亮')
                    : slot < 0
                      ? t('已点亮 · 未陈列')
                      : t('展位 {slot}', { slot: numberLabel(slot + 1) })}
                </span>
                {lit ? (
                  <button
                    onClick={() => pick({ by: 'card', id: card.id })}
                    aria-label={t('为 {card} 选择展位', { card: t(card.name) })}
                  >
                    <Grid2X2 size={13} />
                    {t('选择展位')}
                  </button>
                ) : (
                  <button
                    onClick={() => openCard(card.id)}
                    aria-label={t('选择点亮 {card}', { card: t(card.name) })}
                  >
                    <Plus size={13} />
                    {t('点亮卡片')}
                  </button>
                )}
              </div>
            </article>
          )
        })}
      </div>
    </main>
  )
}
export function PlacementPicker({
  value,
  store,
  close,
  browseAll,
}: {
  value: Picker
  store: VaultStore
  close: () => void
  browseAll: (index: number) => void
}) {
  const { t } = useLocale()
  const { slots } = store.vault
  const [filter, changeFilter] = useState<CatalogFilter>(emptyFilter)
  const matches = cardsMatching(filter).filter((card) => store.vault.selections[card.id].lit)
  const dest = value.by === 'slot' ? value.index : -1
  const chosen = value.by === 'card' ? cardsById.get(value.id) : undefined
  const current = cardsById.get(slots[dest] ?? '')
  function commit(index: number, id: string | null) {
    store.place(index, id)
    close()
  }
  function option(card: CardDefinition, index: number) {
    const from = slots.indexOf(card.id)
    if (from === index) return t('当前展位')
    if (from >= 0 && slots[index]) return t('与展位 {slot} 对调', { slot: numberLabel(from + 1) })
    if (from >= 0) return t('从展位 {slot} 移入', { slot: numberLabel(from + 1) })
    return t(slots[index] ? '替换当前卡片' : '陈列到这里')
  }
  return (
    <Modal className="sheet placement" label={t(chosen ? '选择展位' : '选择卡片')} onClose={close}>
      <div className="sheet-head">
        <div>
          <h2>{t(chosen ? '选择展位' : '选择卡片')}</h2>
          <p>
            {chosen
              ? t('为 {card} 选择陈列位置。', { card: t(chosen.name) })
              : t('将软件卡放入展位 {slot}。', { slot: numberLabel(dest + 1) })}
          </p>
        </div>
        <button className="icon-button" aria-label={t('关闭选择')} onClick={close}>
          <X size={18} />
        </button>
      </div>
      {!chosen && (
        <>
          <div className="catalog-tools picker-tools">
            <CatalogSearch filter={filter} changeFilter={changeFilter} ownedOnly />
            <button className="subtle-button" onClick={() => browseAll(dest)}>
              {t('去卡片总览点亮')}
            </button>
          </div>
          {!!store.litCards.length && (
            <CollectionFilter filter={filter} changeFilter={changeFilter} />
          )}
          {!matches.length &&
            (store.litCards.length ? (
              <EmptyCatalog reset={() => changeFilter(emptyFilter)} />
            ) : (
              <p className="picker-empty">{t('点亮第一张卡后，就能把它放在这个展位。')}</p>
            ))}
        </>
      )}
      <div className="picker-grid">
        {chosen
          ? slots.map((id, index) => {
              const card = cardsById.get(id ?? '')
              return (
                <button
                  key={index}
                  className={'picker-row' + (id === chosen.id ? ' current' : '')}
                  onClick={() => commit(index, chosen.id)}
                >
                  <span className="pick-slot mono">{numberLabel(index + 1)}</span>
                  <span>
                    <b>{t(card?.name ?? '空展位')}</b>
                    <small>{option(chosen, index)}</small>
                  </span>
                  {id === chosen.id && <Check size={16} />}
                </button>
              )
            })
          : matches.map((card) => (
              <button
                key={card.id}
                className={'picker-row' + (current?.id === card.id ? ' current' : '')}
                onClick={() => commit(dest, card.id)}
              >
                <span className="picker-mini" aria-hidden="true">
                  <PhysicalCard card={card} store={store} />
                </span>
                <span>
                  <b>{t(card.name)}</b>
                  <small>{option(card, dest)}</small>
                </span>
                {current?.id === card.id && <Check size={16} />}
              </button>
            ))}
      </div>
      {current && (
        <button className="remove-display" onClick={() => commit(dest, null)}>
          <SlidersHorizontal size={15} />
          {t('留空此展位')}
        </button>
      )}
      {chosen && slots.includes(chosen.id) && (
        <button className="remove-display" onClick={() => commit(slots.indexOf(chosen.id), null)}>
          {t('从展柜取下 {card}', { card: t(chosen.name) })}
        </button>
      )}
    </Modal>
  )
}
