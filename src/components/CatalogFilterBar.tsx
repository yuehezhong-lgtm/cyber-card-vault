import { Search, X } from 'lucide-react'
import { collections, directionsFor, emptyFilter, type CatalogFilter } from '../data/catalog'

import { useLocale } from '../i18n/locale'

export interface FilterProps {
  filter: CatalogFilter
  changeFilter: (value: CatalogFilter) => void
}
export function CatalogSearch({
  filter,
  changeFilter,
  ownedOnly = false,
}: FilterProps & { ownedOnly?: boolean }) {
  const { t } = useLocale()
  return (
    <div className="catalog-search">
      <Search size={16} aria-hidden="true" />
      <input
        type="search"
        aria-label={t(ownedOnly ? '搜索已点亮的卡片' : '搜索软件卡')}
        placeholder={t(ownedOnly ? '搜索已点亮的卡片' : '搜索软件、别名或档位')}
        value={filter.query}
        onChange={(e) => changeFilter({ ...filter, query: e.target.value })}
      />
      {filter.query && (
        <button
          type="button"
          aria-label={t('清空搜索')}
          onClick={() => changeFilter({ ...filter, query: '' })}
        >
          <X size={15} />
        </button>
      )}
    </div>
  )
}
export function CollectionFilter({ filter, changeFilter }: FilterProps) {
  const { t } = useLocale()
  const directions = directionsFor(filter.collection)
  return (
    <>
      <div className="collection-filter" role="group" aria-label={t('软件卡分类')}>
        {collections.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={filter.collection === name}
            onClick={() => changeFilter({ ...emptyFilter, collection: name })}
          >
            {t(name)}
          </button>
        ))}
      </div>
      {directions.length > 0 && (
        <div className="catalog-subfilter" role="group" aria-label={t('AI 展区方向')}>
          {['', ...directions].map((name) => (
            <button
              type="button"
              key={name}
              aria-pressed={filter.category === name}
              onClick={() => changeFilter({ ...filter, category: name })}
            >
              {t(name || '全部方向')}
            </button>
          ))}
        </div>
      )}
    </>
  )
}
export function EmptyCatalog({ reset }: { reset: () => void }) {
  const { t } = useLocale()
  return (
    <div className="catalog-empty" role="status">
      {t('没有找到符合条件的卡片。')}
      <button type="button" onClick={reset}>
        {t('查看全部卡片')}
      </button>
    </div>
  )
}
