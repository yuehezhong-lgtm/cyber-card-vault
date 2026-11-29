import type { CardDefinition } from '../../types/card'
import { dollarTier, unsubscribed } from '../plans'
import {
  ClaudeCardArt,
  CursorCardArt,
  GeminiCardArt,
  MidjourneyCardArt,
} from '../../cards/world/WorldAIArt'

const section = { collection: '人工智能' } as const

export const worldAiCards: readonly CardDefinition[] = [
  {
    ...section,
    id: 'claude',
    serial: '066',
    name: 'Claude',
    issuer: 'Anthropic',
    category: '对话与陪伴',
    aliases: ['Anthropic Claude', '克劳德', 'Claude Max', 'Claude Ultra'],
    theme: '#ceb296',
    opticalTint: '#c08665',
    Art: ClaudeCardArt,
    defaultTier: 'free',
    uv: '对话已达上限，请 3 小时后再来',
    discoveryHint: '侧光擦过陶土星芒，会留下对话暂停时的那行提示。',
    billing: {
      label: 'Anthropic · 个人美元月付，Max 20x 保留旧版名',
      url: 'https://claude.com/pricing',
    },
    tiers: [
      {
        ...dollarTier(
          'free',
          'Free',
          0,
          'silver',
          '拉丝银面托着奶油色羊皮纸，陶土红星芒留下第一枚压印。',
        ),
        plating: 'silver',
      },
      dollarTier('pro', 'Pro', 20, 'holo', '个人月付 $20。暖陶土色反光沿星芒的刻痕移动。'),
      dollarTier(
        'max5',
        'Max 5x',
        100,
        'prismatic',
        '这张卡保留 Max 5x 的称呼，对应现行 Max 每月 $100。',
      ),
      {
        ...dollarTier(
          'max20',
          'Max 20x',
          200,
          'crystal',
          '这张卡保留 Max 20x 的称呼。该档已更名为 Ultra，原用户自动迁移，月费仍为 $200。',
        ),
        frame: { label: 'MAX 20×' },
      },
    ],
  },
  {
    ...section,
    id: 'cursor',
    serial: '067',
    name: 'Cursor',
    issuer: 'Cursor',
    category: '编程工具',
    alsoIn: [{ collection: '开发工具', category: '开发环境' }],
    aliases: ['Anysphere', 'Cursor IDE', 'Cursor Pro', 'Cursor Ultra'],
    theme: '#a6aca9',
    opticalTint: '#a4bbb4',
    Art: CursorCardArt,
    defaultTier: 'hobby',
    uv: 'Tab Tab Tab 写完整个项目',
    discoveryHint: '在石墨线框的右侧打光，可以看到藏在坐标轴上的 ACCEPT。',
    billing: {
      label: 'Cursor · 保留旧版个人订阅的美元月费',
      url: 'https://cursor.com/docs/account/pricing/legacy-cursor-plans',
    },
    tiers: [
      {
        ...dollarTier(
          'hobby',
          'Hobby',
          0,
          'silver',
          '经典免费档。石墨拉丝面上，三面坐标网格包住一枚立体光标。',
        ),
        ground: 'graphite',
      },
      {
        ...dollarTier(
          'pro',
          'Pro',
          20,
          'holo',
          '旧版 Pro 的月费为 $20，冷光沿黑色立方体的线框穿过。',
        ),
        ground: 'obsidian',
      },
      {
        ...dollarTier(
          'pro-plus',
          'Pro+',
          60,
          'prismatic',
          '旧版 Pro+ 的月费为 $60，细密光谱落在立方体的三面网格上。',
        ),
        ground: 'obsidian',
      },
      {
        ...dollarTier(
          'ultra',
          'Ultra',
          200,
          'crystal',
          '旧版 Ultra 的月费为 $200，黑色线框悬在水晶光标后方。',
        ),
        ground: 'graphite',
        frame: { label: 'ULTRA' },
      },
    ],
  },
  {
    ...section,
    id: 'gemini',
    serial: '068',
    name: 'Gemini',
    issuer: 'Google',
    category: '对话与陪伴',
    aliases: ['Google Gemini', 'Google One', '谷歌双子星', 'Google AI Pro', 'Google AI Ultra'],
    theme: '#aeabc9',
    opticalTint: '#93a5d1',
    Art: GeminiCardArt,
    defaultTier: 'free',
    uv: '双星在同一束光里相遇。',
    billing: {
      label: 'Google 美国 · 本卡保存首发版价格与权益',
      url: 'https://one.google.com/intl/en_us/about/google-ai-plans/',
    },
    tiers: [
      {
        ...dollarTier('free', 'Free', 0, 'silver', '银面上一大一小两颗四芒星，共用一条轨道。'),
        plating: 'silver',
      },
      dollarTier(
        'pro',
        'AI Pro',
        19.99,
        'prismatic',
        '美国月费 $19.99。这张卡纪念最初的 2 TB 方案，现行美国 AI Pro 包含 5 TB 云存储。',
      ),
      {
        ...dollarTier(
          'ultra',
          'AI Ultra',
          249.99,
          'crystal',
          '本卡采用美国首发价 $249.99。Google 在 2026 年宣布将最高档 Ultra 的月费调至约 $200。',
        ),
        frame: { label: 'AI ULTRA' },
      },
    ],
  },
  {
    ...section,
    id: 'midjourney',
    serial: '069',
    name: 'Midjourney',
    issuer: 'Midjourney',
    category: '视频与绘图',
    aliases: ['Midjourney AI', 'Mid Journey', 'MJ', '米德乔尼'],
    theme: '#98aab7',
    opticalTint: '#97abb9',
    Art: MidjourneyCardArt,
    defaultTier: 'none',
    uv: '下一片星海，由提示词起航。',
    billing: {
      label: 'Midjourney · 官网个人套餐按月支付',
      url: 'https://docs.midjourney.com/hc/en-us/articles/27870484040333-Comparing-Midjourney-Plans',
    },
    tiers: [
      unsubscribed(
        '尚未开通订阅，月费为 $0。星海画版可供收藏；官网及 Discord 的生成服务需要另外开通。',
      ),
      dollarTier('basic', 'Basic', 10, 'holo', '月付 $10，夜航帆船在冷光海面留下第一道倒影。'),
      dollarTier(
        'standard',
        'Standard',
        30,
        'prismatic',
        '月付 $30，可使用图像生成的 Relax 模式。海浪的细碎笔触映出星光。',
      ),
      dollarTier(
        'pro',
        'Pro',
        60,
        'crystal',
        '月付 $60，包含 Stealth Mode。水晶玻璃将星图和船帆收在一起。',
      ),
      {
        ...dollarTier(
          'mega',
          'Mega',
          120,
          'crystal',
          '月付 $120，每月 60 小时 Fast GPU 时间。金边水晶舷窗装裱整片星海。',
        ),
        frame: { label: 'MEGA', aura: true },
      },
    ],
  },
]
