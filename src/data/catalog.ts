import type { CardDefinition } from '../types/card'
import { cards } from './cards'
import { englishText } from '../i18n/messages'

export interface CatalogFilter {
  collection: string
  category: string
  query: string
}
export const emptyFilter: CatalogFilter = { collection: '全部', category: '', query: '' }
const collectionOf = (card: CardDefinition) => card.collection ?? '其他'
const registered = new Set(
  cards.flatMap((card) => [
    collectionOf(card),
    ...(card.alsoIn ?? []).map((entry) => entry.collection),
  ]),
)
export const collections = [
  '全部',
  ...new Set(
    [
      '人工智能',
      '体育运动',
      '金融理财',
      '出行生活',
      '社交情怀',
      '电商生活',
      '影音娱乐',
      '影像创作',
      '办公学习',
      '阅读知识',
      '网盘存储',
      '游戏科技',
      '开发工具',
      ...registered,
    ].filter((name) => registered.has(name)),
  ),
]
export const aiCategories = [
  '对话与陪伴',
  '视频与绘图',
  '搜索与智能体',
  '编程工具',
  '音乐创作',
] as const
export function directionsFor(collection: string): readonly string[] {
  return collection === '人工智能' ? aiCategories : []
}

function inGallery(card: CardDefinition, { collection, category }: CatalogFilter) {
  if (collection === '全部') return true
  if (collectionOf(card) === collection && (!category || card.category === category)) return true
  return (
    card.alsoIn?.some(
      (entry) => entry.collection === collection && (!category || entry.category === category),
    ) ?? false
  )
}

const searchable = (text: string) =>
  text
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[^\p{L}\p{N}]+/gu, '')
const records = cards.map((card) => ({
  card,
  text: [
    card.name,
    card.id,
    card.issuer,
    ...(card.aliases ?? []),
    card.collection ?? '',
    card.category ?? '',
    ...(card.alsoIn ?? []).flatMap((entry) => [entry.collection, entry.category]),
    ...[...card.tiers, ...(card.addons ?? [])].map((tier) => tier.name),
  ]
    .flatMap((word) => [searchable(word), searchable(englishText(word))])
    .join(' '),
}))
export function cardsMatching(filter: CatalogFilter) {
  const terms = filter.query.trim().split(/\s+/u).map(searchable).filter(Boolean)
  return records
    .filter(
      ({ card, text }) => inGallery(card, filter) && terms.every((term) => text.includes(term)),
    )
    .map(({ card }) => card)
}
