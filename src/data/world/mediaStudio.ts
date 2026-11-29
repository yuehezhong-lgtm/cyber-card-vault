import type { BillingReference, CardDefinition, Tier } from '../../types/card'
import { dollarTier, unsubscribed } from '../plans'
import { YouTubePremiumCardArt } from '../../cards/world/YouTubePremiumCardArt'
import { NetflixCardArt } from '../../cards/world/NetflixCardArt'
import { SpotifyCardArt } from '../../cards/world/SpotifyCardArt'
import { DisneyPlusCardArt } from '../../cards/world/DisneyPlusCardArt'
import { NotionCardArt } from '../../cards/world/NotionCardArt'
import { ObsidianCardArt } from '../../cards/world/ObsidianCardArt'
import { AdobeCCCardArt } from '../../cards/world/AdobeCCCardArt'

const youtube: BillingReference = {
  label: 'YouTube Premium · 美区订阅页',
  url: 'https://www.youtube.com/premium?gl=US&hl=en',
}
const netflix: BillingReference = {
  label: 'Netflix · 美国方案及价格',
  url: 'https://help.netflix.com/en/node/24926',
}
const spotify: BillingReference = {
  label: 'Spotify USA · Individual 与 Family',
  url: 'https://www.spotify.com/us/premium/',
}
const disney: BillingReference = {
  label: 'Disney+ 美国帮助中心 · 单独订阅',
  url: 'https://help.disneyplus.com/article/disneyplus-price',
}
const notion: BillingReference = {
  label: 'Notion · 美元席位价与结算周期',
  url: 'https://www.notion.com/en-us/pricing',
}
const obsidian: BillingReference = {
  label: 'Obsidian · Sync 与 Catalyst 官方定价',
  url: 'https://obsidian.md/pricing',
}
const adobe: BillingReference = {
  label: 'Adobe US · Creative Cloud 方案',
  url: 'https://www.adobe.com/creativecloud/plans.html',
}
const stream = {
  collection: '影音娱乐',
} as const

function freeEdition(benefit: string): Tier {
  return { ...dollarTier('free', 'Free', 0, 'silver', benefit), plating: 'silver' }
}

export const worldMediaStudioCards: readonly CardDefinition[] = [
  {
    ...stream,
    id: 'youtube-premium',
    name: 'YouTube Premium',
    issuer: 'YouTube',
    serial: '070',
    category: '视频社区',
    aliases: ['YouTube', '油管', '油管会员', 'YouTube Music'],
    theme: '#c95456',
    opticalTint: '#e05a62',
    defaultTier: 'free',
    billing: youtube,
    attributes: [
      {
        key: 'region',
        label: '收藏地区徽章',
        kind: 'choice',
        initial: 'us',
        options: [
          { value: 'us', label: '美区' },
          { value: 'hk', label: '港区' },
          { value: 'tr', label: '土区' },
          { value: 'ng', label: '尼区' },
          { value: 'in', label: '印区' },
        ],
      },
    ],
    tiers: [
      {
        ...freeEdition(
          '公开视频含广告。美区、港区、土区、尼区、印区五枚徽章可自由收藏，徽章不会改变账单。',
        ),
        plating: undefined,
        ground: 'graphite',
      },
      {
        ...dollarTier(
          'individual',
          'Individual',
          13.99,
          'holo',
          '单人账户支持免广告播放、后台播放和离线下载等权益。本柜保留 $13.99 参考，美区当前标准月付 $15.99。',
        ),
        ground: 'obsidian',
      },
      {
        ...dollarTier(
          'family',
          'Family',
          26.99,
          'prismatic',
          '美区家庭方案整户 $26.99/月，可与最多 5 位同住家庭成员分享。可按自己实际承担的金额记账，区域徽章仅作收藏。',
        ),
        ground: 'obsidian',
        billing: {
          label: 'YouTube · 家庭组及同住条件',
          url: 'https://support.google.com/youtube/answer/7507349?hl=en',
        },
      },
    ],
    uv: ({ tier }) => (tier.id === 'free' ? '5 秒后跳过广告' : '没有广告，直接开播'),
    discoveryHint: '收藏徽章和实付金额可分别设置。斜光会在黑曜石播放器边缘拉出一道红线。',
    Art: YouTubePremiumCardArt,
  },
  {
    ...stream,
    id: 'netflix',
    name: 'Netflix',
    issuer: 'Netflix',
    serial: '071',
    category: '长视频',
    aliases: ['奈飞', '网飞', 'Netflix 4K'],
    theme: '#ab464d',
    opticalTint: '#cf5964',
    defaultTier: 'none',
    billing: netflix,
    tiers: [
      unsubscribed('尚未订阅 Netflix，影院票券保留在柜中，月费为零。'),
      {
        ...dollarTier(
          'ads',
          'Standard with Ads',
          7.99,
          'holo',
          '含广告，最高 Full HD；本柜参考 $7.99/月，美国官方现列 $8.99/月。',
        ),
        ground: 'obsidian',
      },
      {
        ...dollarTier(
          'standard',
          'Standard',
          17.99,
          'prismatic',
          '无广告，最高 Full HD；本柜参考 $17.99/月，美国官方现列 $19.99/月。',
        ),
        ground: 'obsidian',
      },
      {
        ...dollarTier(
          'premium',
          'Premium 4K',
          24.99,
          'crystal',
          '美国官方现列 $26.99/月，本柜保留 $24.99。支持最高 4K HDR，Dolby Vision 的显示取决于设备与片源。',
        ),
        ground: 'obsidian',
      },
    ],
    uv: 'TUDUM!',
    discoveryHint: 'Premium 4K 的绒布幕上会多一枚 4K Dolby Vision 激光票签。',
    Art: NetflixCardArt,
  },
  {
    ...stream,
    id: 'spotify',
    name: 'Spotify',
    issuer: 'Spotify',
    serial: '072',
    category: '音乐流媒体',
    aliases: ['声破天', 'Spotify Wrapped'],
    theme: '#61aa77',
    opticalTint: '#72d294',
    defaultTier: 'free',
    billing: spotify,
    tiers: [
      freeEdition('免费音乐服务含广告。封面的曲线借用了年终听歌报告的唱片印刷语言。'),
      {
        ...dollarTier(
          'individual',
          'Individual',
          11.99,
          'holo',
          '个人 Premium 可无广告听音乐。本柜保留 $11.99/月，美国官方目前为 $12.99/月。',
        ),
        ground: 'obsidian',
      },
      {
        ...dollarTier(
          'family',
          'Family',
          21.99,
          'prismatic',
          '美区家庭方案 $21.99/月，最多 6 个同址家庭成员账户。默认登记整户订阅，也可填写自己的分摊。',
        ),
        ground: 'obsidian',
      },
    ],
    uv: '这一年，单曲循环',
    discoveryHint: '横向倾斜，唱片纹中的亮纹会追着波形移动。',
    Art: SpotifyCardArt,
  },
  {
    ...stream,
    id: 'disney-plus',
    name: 'Disney+',
    issuer: 'Disney+',
    serial: '073',
    category: '长视频',
    aliases: ['迪士尼', 'Disney Plus'],
    theme: '#697fbc',
    opticalTint: '#9ca9e0',
    defaultTier: 'none',
    billing: disney,
    tiers: [
      unsubscribed('尚未订阅 Disney+，这张城堡入场券记为零月费。'),
      {
        ...dollarTier(
          'basic',
          'Basic',
          9.99,
          'holo',
          '本柜保留含广告版参考 $9.99/月。美国官网当前独立含广告方案 $12.49/月，组合包另计。',
        ),
        ground: 'obsidian',
      },
      {
        ...dollarTier(
          'premium',
          'Premium',
          15.99,
          'prismatic',
          '本柜参考 $15.99/月。美国官网独立 Premium 当前 $21.49/月，可下载符合条件的内容。',
        ),
        ground: 'obsidian',
      },
    ],
    uv: '烟花在片头亮起',
    discoveryHint: '把侧光从小城堡的尖塔移向天空，观察烟花与近处星尘的不同视差。',
    Art: DisneyPlusCardArt,
  },
  {
    id: 'notion',
    name: 'Notion',
    issuer: 'Notion',
    serial: '074',
    collection: '办公学习',
    category: '笔记与知识库',
    aliases: ['Notion笔记', '知识库'],
    theme: '#a29a8b',
    opticalTint: '#cabca0',
    defaultTier: 'free',
    billing: notion,
    tiers: [
      {
        ...freeEdition('个人笔记、页面和基础协作。卡面是一枚黑白排版铅字与象牙色纸张。'),
        plating: undefined,
        ground: 'frost',
      },
      {
        ...dollarTier(
          'plus',
          'Plus',
          10,
          'holo',
          '美区年付时每席月均 $10。工作区按付费席位数结算，这张卡默认记录一席。',
        ),
        ground: 'frost',
      },
      {
        ...dollarTier(
          'business',
          'Business',
          18,
          'prismatic',
          '本柜按 $18/席/月的参考预算记录。美国官网年付价现为 $20/席/月，月付报价另计。',
        ),
        ground: 'frost',
      },
    ],
    uv: '新建一个空白页面',
    discoveryHint: '倾斜白陶瓷铅字，看斜影从笔记的纸边下滑过。',
    Art: NotionCardArt,
  },
  {
    id: 'obsidian',
    name: 'Obsidian',
    issuer: 'Obsidian',
    serial: '075',
    collection: '办公学习',
    category: '笔记与知识库',
    aliases: ['黑曜石', '双链笔记', 'Catalyst', 'Obsidian Sync'],
    theme: '#9876bd',
    opticalTint: '#a487dd',
    defaultTier: 'free',
    billing: obsidian,
    tierLabel: '同步方案',
    attributes: [
      {
        key: 'catalyst',
        label: 'Catalyst 一次性赞助',
        kind: 'choice',
        initial: 'off',
        options: [
          { value: 'off', label: '未赞助' },
          { value: 'on', label: '已赞助 Catalyst' },
        ],
      },
    ],
    attributeSurface: (_tier, attrs) =>
      attrs.catalyst === 'on'
        ? {
            material: 'crystal',
            plating: undefined,
            ground: 'obsidian',
            opticalTint: '#b391ee',
            artVariant: 'catalyst',
            frame: { label: 'Catalyst' },
          }
        : {},
    tiers: [
      {
        ...freeEdition(
          '本地 Markdown 笔记免费。Catalyst 是 $25 起的一次性支持，可独立解锁水晶铭牌，固定月费仍按所选同步方案计算。',
        ),
        ground: 'graphite',
        plating: undefined,
      },
      {
        ...dollarTier(
          'sync',
          'Sync Standard · 年付',
          4,
          'holo',
          '年付 $48，月均 $4，含 1 个同步库、1 GB 存储。可同时保有 Catalyst 赞助身份。',
        ),
        ground: 'obsidian',
      },
      {
        ...dollarTier(
          'sync-monthly',
          'Sync Standard · 月付',
          5,
          'holo',
          '按月支付 $5，含 1 个同步库、1 GB 存储。',
        ),
        ground: 'obsidian',
      },
      {
        ...dollarTier(
          'sync-plus',
          'Sync Plus · 年付',
          8,
          'prismatic',
          '年付 $96，月均 $8，可同步 10 个库，基础存储 10 GB。',
        ),
        ground: 'obsidian',
      },
      {
        ...dollarTier(
          'sync-plus-monthly',
          'Sync Plus · 月付',
          10,
          'prismatic',
          '按月支付 $10，可同步 10 个库，基础存储 10 GB。Catalyst 单独记录。',
        ),
        ground: 'obsidian',
      },
    ],
    uv: ({ attributes }) =>
      attributes.catalyst === 'on' ? 'Catalyst · 自愿支持者' : '[[双向链接]]',
    discoveryHint: '打开 Catalyst 赞助标记，任意同步方案都会出现紫晶锥和专属铭牌。',
    Art: ObsidianCardArt,
  },
  {
    id: 'adobe-cc',
    name: 'Adobe Creative Cloud',
    issuer: 'Adobe CC',
    serial: '076',
    collection: '影像创作',
    category: '创作工具',
    aliases: ['Adobe', 'Adobe CC', '摄影计划', 'Photoshop', 'Premiere', 'After Effects', '全家桶'],
    theme: '#af5858',
    opticalTint: '#ce7a70',
    defaultTier: 'none',
    billing: adobe,
    tiers: [
      unsubscribed('尚未订阅 Creative Cloud。未订阅状态的月费为零。'),
      {
        ...dollarTier(
          'photo',
          '摄影计划',
          19.99,
          'holo',
          '美国摄影计划（1 TB）以年约按月付计，参考 $19.99/月，包含 Photoshop 与 Lightroom 系列。',
        ),
        ground: 'obsidian',
      },
      {
        ...dollarTier(
          'single',
          '单应用',
          22.99,
          'prismatic',
          '本柜以美国单应用年约按月付 $22.99 为参考；具体价格随选购软件而异。',
        ),
        ground: 'obsidian',
      },
      {
        ...dollarTier(
          'all',
          'All Apps',
          59.99,
          'crystal',
          '本柜保留全家桶 $59.99 的参考预算。美国现行个人 Creative Cloud Pro 常规年约按月付 $69.99；Standard 为 $54.99。',
        ),
        ground: 'obsidian',
      },
    ],
    uv: '提前取消订阅需支付违约金',
    discoveryHint:
      '卡面暗字对应有相应条款的年约按月付。美国相关年约在最初 14 天后提前解约，通常会收取剩余承诺金额的 50%，以合同为准。',
    Art: AdobeCCCardArt,
  },
]
