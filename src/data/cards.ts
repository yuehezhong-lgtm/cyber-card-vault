import { ChatGPTCardArt } from '../cards/ChatGPTCardArt'
import { monthlyCNY, type AccountLevels, type CardDefinition } from '../types/card'
import { BilibiliCardArt } from '../cards/BilibiliCardArt'
import { MusicCardArt } from '../cards/MusicCardArt'

import { IqiyiCardArt } from '../cards/IqiyiCardArt'
import { TencentVideoCardArt } from '../cards/TencentVideoCardArt'
import { BaiduDriveCardArt } from '../cards/BaiduDriveCardArt'
import { QuarkDriveCardArt } from '../cards/QuarkDriveCardArt'
import { KugouCardArt } from '../cards/KugouCardArt'
import { QQMusicCardArt } from '../cards/QQMusicCardArt'
import { storeListing, yuanTier, silverAccount } from './plans'
import { socialAndCommerceCards } from './life/social'
import { officeAndMediaCards } from './life/culture'
import { sportsFinanceCards } from './expansion/sportsFinance'
import { mediaTravelCards } from './expansion/mediaTravel'
import { aiExpansionCards } from './expansion/ai'
import { steamCard, technologyCards } from './life/tech'
import { developerCards } from './world/tools'
import { worldAiCards } from './world/ai'
import { worldMediaStudioCards } from './world/mediaStudio'
import { worldCommunityCards } from './world/community'
import { workLifeCards } from './additions/workLife'
import { deskCards } from './additions/desk'
import { hobbyDevCards } from './additions/hobbyDev'

// Registering a card adds it to the catalog. Display slots are chosen separately.
const broadcastLevels: AccountLevels = {
  options: [1, 2, 3, 4, 5, 6],
  surface(tier, level) {
    const frame = { label: 'Lv.' + level, style: 'level' as const }
    if (tier.id === 'free') {
      return {
        frame,
        plating: level >= 4 ? 'gold' : 'silver',
        artVariant: level === 6 ? 'roses' : undefined,
      }
    }
    return { frame, material: level >= 5 ? 'prismatic' : 'holo' }
  },
}
export const cards: readonly CardDefinition[] = [
  {
    id: 'chatgpt',

    collection: '人工智能',
    uv: '这个对话有点长了。',
    name: 'ChatGPT',
    issuer: 'OpenAI',
    category: '对话与陪伴',
    serial: '001',
    theme: '#b4c6b6',
    opticalTint: '#58bf9e',
    discoveryHint: '结纹下藏着第一行对话。',
    defaultTier: 'free',
    Art: ChatGPTCardArt,
    tiers: [
      { id: 'free', name: 'Free', monthlyUSD: 0, material: 'silver' },
      { id: 'go', name: 'go', monthlyUSD: 8, material: 'holo' },
      { id: 'plus', name: 'plus', monthlyUSD: 20, material: 'prismatic' },
      { id: 'pro', name: 'Pro', monthlyUSD: 100, material: 'crystal' },
      {
        id: 'pro200',
        name: 'Pro200',
        monthlyUSD: 200,
        material: 'crystal',
        frame: { label: 'Pro200' },
      },
      {
        id: 'pro500',
        name: 'Pro500',
        monthlyUSD: 500,
        material: 'crystal',
        frame: { label: 'Pro500', aura: true },
      },
    ],
  },
  {
    id: 'bilibili',
    collection: '影音娱乐',
    uv: ({ level }) => (level === 6 ? '下次一定' : '投币了，真的投币了。'),
    name: '哔哩哔哩',
    issuer: 'bilibili',
    category: '视频社区',
    serial: '002',
    theme: '#d895af',
    opticalTint: '#e37aa6',
    discoveryHint: '电视机旁藏着一对投币。',
    defaultTier: 'free',
    tiers: [
      { id: 'free', name: 'Free', ...monthlyCNY(0), material: 'silver', plating: 'silver' },
      { id: 'big', name: '大会员', ...monthlyCNY(15), material: 'holo' },
    ],
    levels: broadcastLevels,
    Art: BilibiliCardArt,
  },
  {
    id: 'netease-music',
    collection: '影音娱乐',
    uv: '耳机一戴，评论区见。',
    name: '网易云音乐',
    issuer: 'NetEase',
    category: '音乐收藏',
    serial: '003',
    theme: '#e2967e',
    opticalTint: '#df6358',
    discoveryHint: '唱针附近藏着一颗红心。',
    defaultTier: 'free',
    tiers: [
      { id: 'free', name: 'Free', ...monthlyCNY(0), material: 'silver', plating: 'silver' },
      { id: 'vip', name: 'VIP', ...monthlyCNY(15), material: 'holo' },
      { id: 'svip', name: 'SVIP', ...monthlyCNY(30), material: 'prismatic' },
    ],
    Art: MusicCardArt,
  },
  steamCard,
  ...developerCards,
  {
    id: 'iqiyi',
    collection: '影音娱乐',
    uv: ({ tier }) =>
      tier.id === 'free' ? '片头曲也是正片。' : '尊贵的会员，请欣赏 15 秒专属推荐',
    name: '爱奇艺',
    issuer: 'iQIYI',
    category: '影视',
    serial: '007',
    theme: '#a2c486',
    opticalTint: '#81c948',
    defaultTier: 'free',
    Art: IqiyiCardArt,
    discoveryHint: '看看胶片上最后一格。',
    billing: storeListing('393765873'),
    tiers: [
      silverAccount('观看免费片库和公开节目。'),
      {
        ...yuanTier(
          'basic',
          '基础VIP',
          15,
          'holo',
          '含广告的会员片库。此价取自极速版基础会员说明。',
        ),
        billing: storeListing('1540397127'),
      },
      {
        ...yuanTier(
          'gold',
          '黄金VIP',
          25,
          'silver',
          '会员片库、高清观影与广告特权，适合个人观看。',
        ),
        plating: 'gold',
      },
      yuanTier('platinum', '白金VIP', 35, 'prismatic', '扩展到电视大屏，支持两台设备同时播放。'),
      yuanTier('diamond', '星钻VIP', 45, 'crystal', '支持三台设备同时播放，适合多屏家庭。'),
    ],
  },
  {
    id: 'tencent-video',
    collection: '影音娱乐',
    uv: ({ tier }) =>
      tier.id === 'free' ? '看完预告，也算追更。' : '尊贵的会员，请欣赏 15 秒专属推荐',
    name: '腾讯视频',
    issuer: 'Tencent Video',
    category: '影视',
    serial: '008',
    theme: '#80bdcf',
    opticalTint: '#35afc6',
    defaultTier: 'free',
    Art: TencentVideoCardArt,
    discoveryHint: '留意放映镜头旁的那只小企鹅。',
    billing: storeListing('458318329'),
    tiers: [
      silverAccount('观看免费影视和节目片段。'),
      yuanTier('vip', 'VIP', 25, 'holo', '在电脑、手机和平板观看会员影视。'),
      yuanTier(
        'svip',
        '超级影视VIP',
        35,
        'prismatic',
        '在视频 VIP 的基础上，增加电视大屏观影权益。',
      ),
    ],
  },
  {
    id: 'baidu-drive',
    collection: '网盘存储',
    uv: ({ tier }) =>
      tier.id === 'free'
        ? '当前下载速度 68 KB/s'
        : tier.id === 'svip'
          ? '全速起飞 50 MB/s'
          : '先转存，明天一定整理。',
    name: '百度网盘',
    issuer: 'Baidu',
    category: '云存储',
    serial: '009',
    theme: '#849fce',
    opticalTint: '#547fe2',
    defaultTier: 'free',
    Art: BaiduDriveCardArt,
    discoveryHint: '档案匣的封签上留着一枚爪印。',
    billing: {
      label: '百度网盘 · 个人会员价格说明',
      url: 'https://eyun.baidu.com/knowledge/百度网盘加速下载要收费吗.html',
    },
    tiers: [
      silverAccount('使用基础云存储、同步和文件分享。'),
      yuanTier('vip', '普通会员', 10, 'holo', '增加个人存储空间。参考价取普通会员单月价。'),
      yuanTier(
        'svip',
        '超级会员',
        25,
        'prismatic',
        '大容量存储、下载提速与云解压，按连续包月参考价记录。',
      ),
    ],
  },
  {
    id: 'quark-drive',
    collection: '网盘存储',
    uv: '已转存，文件夹叫新建文件夹。',
    name: '夸克网盘',
    issuer: 'Quark',
    category: '云存储',
    serial: '010',
    theme: '#a09bd5',
    opticalTint: '#8975e3',
    defaultTier: 'free',
    Art: QuarkDriveCardArt,
    discoveryHint: '轨道的缺口有一颗带尾迹的彗星。',
    billing: storeListing('6755949705'),
    tiers: [
      silverAccount('使用基础云盘，保存、备份和分享文件。'),
      {
        ...yuanTier('vip', 'VIP', null, 'holo', '3 TB 普通会员。可填写账单上的实际月费。'),
        billing: {
          label: '夸克会员协议 · 普通 VIP 月价待填写',
          url: 'https://terms.alicdn.com/legal-agreement/terms/suit_bu1_uc/suit_bu1_uc202108031857_30728.html',
        },
      },
      yuanTier(
        'svip',
        'SVIP',
        20,
        'prismatic',
        '6 TB 云空间。公开连续包月有多个价格，这里采用 20 元。',
      ),
      yuanTier('svip-plus', 'SVIP+', 29.9, 'crystal', '10 TB 云空间，对应超级会员 Plus。'),
    ],
  },
  {
    id: 'kugou',
    collection: '影音娱乐',
    uv: 'Hello，酷狗！',
    name: '酷狗音乐',
    issuer: 'KuGou',
    category: '音乐',
    serial: '011',
    theme: '#82bbd5',
    opticalTint: '#469bdd',
    defaultTier: 'free',
    Art: KugouCardArt,
    discoveryHint: '调音表的刻度尽头有一对狗耳。',
    billing: storeListing('472208016'),
    tiers: [
      silverAccount('收听免费曲目，建立个人歌单。'),
      yuanTier('music-pack', '音乐包', 8, 'holo', '解锁音乐包收录曲目的播放和下载。'),
      yuanTier(
        'deluxe',
        '豪华VIP',
        15,
        'prismatic',
        '在音乐包之上增加高速下载、会员皮肤等播放器特权。',
      ),
      yuanTier('super', '超级VIP', 30, 'crystal', '可使用黑钻蝰蛇音效等高阶听歌权益。'),
    ],
  },
  {
    id: 'qq-music',
    collection: '影音娱乐',
    uv: '这首歌，单曲循环到天亮。',
    name: 'QQ音乐',
    issuer: 'QQ Music',
    category: '音乐',
    serial: '012',
    theme: '#89c6a1',
    opticalTint: '#47bb81',
    defaultTier: 'free',
    Art: QQMusicCardArt,
    discoveryHint: '音符旁的空谱里藏着一小节旋律。',
    billing: storeListing('414603431'),
    tiers: [
      silverAccount('收听免费曲库，收藏歌单。'),
      yuanTier('music-pack', '付费音乐包', 8, 'holo', '以付费曲库的播放和下载为主的音乐包。'),
      yuanTier(
        'diamond',
        '豪华绿钻',
        15,
        'prismatic',
        '涵盖会员曲库和 SQ 无损音质，参考月费为 15 元。',
      ),
      yuanTier(
        'super',
        '超级会员',
        30,
        'crystal',
        '可听臻品音质和 DTS 音效。公开续费有多档，这里采用 30 元。',
      ),
    ],
  },
  ...socialAndCommerceCards,
  ...officeAndMediaCards,
  ...technologyCards,
  ...sportsFinanceCards,
  ...mediaTravelCards,
  ...aiExpansionCards,
  ...worldAiCards,
  ...worldMediaStudioCards,
  ...worldCommunityCards,
  ...workLifeCards,
  ...deskCards,
  ...hobbyDevCards,
]

export const cardsById = new Map(cards.map((card) => [card.id, card]))
