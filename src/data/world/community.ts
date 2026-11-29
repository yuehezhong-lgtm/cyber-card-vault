import type { CardDefinition, Tier } from '../../types/card'
import { dollarTier, unsubscribed } from '../plans'
import {
  TelegramCardArt,
  XCardArt,
  DiscordCardArt,
  PlayStationPlusCardArt,
  XboxGamePassCardArt,
  SwitchOnlineCardArt,
  DuolingoCardArt,
} from '../../cards/world/SocialGameArt'

function freeAccount(benefit: string): Tier {
  return { ...dollarTier('free', 'Free', 0, 'silver', benefit), plating: 'silver' }
}

const unitedStates = 'https://www.nintendo.com/us/online/compare-memberships/'
const coreGame = {
  collection: '游戏科技',
  category: '游戏收藏',

  defaultTier: 'none',
} as const

export const worldCommunityCards: readonly CardDefinition[] = [
  {
    id: 'telegram',
    name: 'Telegram',
    issuer: 'Telegram',
    serial: '077',
    collection: '社交情怀',
    category: '即时通讯',

    aliases: ['TG', '电报', '纸飞机'],
    defaultTier: 'free',
    Art: TelegramCardArt,
    theme: '#72bedd',
    opticalTint: '#62abdd',
    billing: {
      label: 'Telegram 美区 App Store · Premium 内购',
      url: 'https://apps.apple.com/us/app/telegram-messenger/id686449807',
    },
    uv: '这架纸飞机，已经飞过三个时区。',
    tiers: [
      freeAccount('银色纸飞机沿天空蓝的航线飞行，倾斜可看到折痕上的回光。'),
      {
        ...dollarTier(
          'premium',
          'Premium',
          4.99,
          'prismatic',
          '美区内购参考 $4.99/月。机翼边多了一颗粉紫五角星，航线在转动时依次亮起。',
        ),
        ground: 'frost',
      },
    ],
  },
  {
    id: 'x',
    name: 'X',
    issuer: 'X / Grok',
    serial: '078',
    collection: '社交情怀',
    category: '社交媒体',

    alsoIn: [{ collection: '人工智能', category: '对话与陪伴' }],
    aliases: ['Twitter', '推特', 'Grok', 'xAI'],
    defaultTier: 'free',
    Art: XCardArt,
    theme: '#aab5c2',
    opticalTint: '#a0b8cf',
    billing: {
      label: '收藏柜参考档位 · X 网页订阅另有官方定价',
      url: 'https://help.x.com/en/using-x/x-premium',
    },
    uv: '推文发出，还会再刷一次时间线。',
    attributes: [
      {
        kind: 'choice',
        key: 'badge',
        label: '收藏勾章',
        initial: 'none',
        options: [
          { value: 'none', label: '无勾章' },
          { value: 'blue', label: '蓝勾' },
          { value: 'gold', label: '金勾' },
        ],
      },
    ],
    discoveryHint: '蓝勾与金勾是在本地卡面上装配的收藏徽记。',
    tiers: [
      {
        ...freeAccount('交叉的钛金属笔画和 Grok 轨迹共享一张藏品，可自行选择收藏勾章。'),
        plating: undefined,
        ground: 'graphite',
      },
      {
        ...dollarTier(
          'plus',
          'Plus',
          10,
          'holo',
          '收藏参考 $10/月。X 网页版的 Basic、Premium、Premium+ 另有定价，可按你的订阅填写实付。',
        ),
        ground: 'graphite',
      },
      {
        ...dollarTier(
          'premium',
          'Premium',
          30,
          'holo',
          '收藏参考 $30/月。X 与独立 Grok 订阅分别定价，可以用自己的实际扣款替换。',
        ),
        ground: 'obsidian',
      },
      {
        ...dollarTier(
          'super',
          'Super',
          40,
          'prismatic',
          '收藏参考 $40/月。钛片交叉处浮出分光带，仍可独立装配任意勾章。',
        ),
        ground: 'obsidian',
      },
      {
        ...dollarTier(
          'ultra',
          'Ultra',
          250,
          'crystal',
          '收藏柜高阶参考 $250/月。独立 Grok 可在其开发者商店页核对实际产品与价格。',
        ),
        billing: {
          label: '收藏参考 $250 · 独立 Grok 美区内购清单',
          url: 'https://apps.apple.com/us/app/grok/id6670324846',
        },
      },
    ],
  },
  {
    id: 'discord',
    name: 'Discord',
    issuer: 'Discord',
    serial: '079',
    collection: '社交情怀',
    category: '即时通讯',

    aliases: ['DC', 'Nitro', '语音频道', 'Boost'],
    defaultTier: 'free',
    Art: DiscordCardArt,
    theme: '#ab9fdf',
    opticalTint: '#9c86d9',
    billing: {
      label: 'Discord 官方 · 美国个人月付',
      url: 'https://discord.com/blog/beginners-guide-to-nitro',
    },
    uv: '明明闭麦了，队友怎么还在笑。',
    tiers: [
      freeAccount('Blurple 语音台上的声道随倾角移位。'),
      dollarTier(
        'basic',
        'Nitro Basic',
        2.99,
        'holo',
        '美国个人月付 $2.99，冷紫光描出语音台的边缘。',
      ),
      {
        ...dollarTier(
          'nitro',
          'Nitro',
          9.99,
          'crystal',
          '美国个人月付 $9.99，一颗粉紫 Boost 水晶悬在语音台上。',
        ),
        opticalTint: '#c18de9',
      },
    ],
  },
  {
    ...coreGame,
    id: 'ps-plus',
    name: 'PlayStation Plus',
    issuer: 'PlayStation',
    serial: '080',
    aliases: ['PS', 'PSN', '索尼', 'PS Plus'],
    Art: PlayStationPlusCardArt,
    theme: '#bfad7c',
    opticalTint: '#d5ae64',
    billing: {
      label: 'PlayStation 美国官网 · 标准单月方案',
      url: 'https://www.playstation.com/en-us/ps-plus/',
    },
    uv: '三角、圆、叉、方，手指比脑袋先认出来。',
    tiers: [
      unsubscribed('尚未订阅 PlayStation Plus。四枚按键符号刻在银色藏品上。'),
      {
        ...dollarTier(
          'essential',
          'Essential',
          10.99,
          'silver',
          '美国单月 $10.99。镀银版记录每月游戏和在线多人游玩档。',
        ),
        plating: 'silver',
      },
      {
        ...dollarTier(
          'extra',
          'Extra',
          16.99,
          'silver',
          '美国单月 $16.99。加入游戏目录的一档使用镀金印模。',
        ),
        plating: 'gold',
      },
      {
        ...dollarTier(
          'premium',
          'Premium',
          19.99,
          'holo',
          '美国单月 $19.99。经典游戏目录与试玩对应黑金镭射版。',
        ),
        ground: 'obsidian',
      },
    ],
  },
  {
    ...coreGame,
    id: 'xbox-game-pass',
    name: 'Xbox Game Pass',
    issuer: 'Xbox',
    serial: '081',
    aliases: ['XGP', 'GamePass', '西瓜皮', '微软'],
    Art: XboxGamePassCardArt,
    theme: '#89be8b',
    opticalTint: '#78bb73',
    billing: {
      label: 'Xbox 美国官网 · 个人 Game Pass 方案',
      url: 'https://www.xbox.com/en-US/xbox-game-pass',
    },
    uv: '西瓜皮真香',
    tiers: [
      unsubscribed('绿色装甲机库处于待机状态。'),
      dollarTier('essential', 'Essential', 9.99, 'holo', '美国月付 $9.99，绿光点亮装甲机库。'),
      {
        ...dollarTier(
          'pc',
          'PC Game Pass',
          13.99,
          'holo',
          '美国月付 $13.99。PC 专属游戏库对应青绿色散热片。',
        ),
        opticalTint: '#6bb598',
      },
      {
        ...dollarTier(
          'premium',
          'Premium',
          14.99,
          'prismatic',
          '美国月付 $14.99。扩展游戏库对应绿色炫彩装甲。',
        ),
        ground: 'obsidian',
      },
      {
        ...dollarTier(
          'ultimate',
          'Ultimate',
          22.99,
          'crystal',
          '美国月付 $22.99。首发游戏与主机、PC、云游戏使用同一份个人订阅。',
        ),
        opticalTint: '#87cf80',
      },
    ],
  },
  {
    ...coreGame,
    id: 'nintendo-switch-online',
    name: 'Nintendo Switch Online',
    issuer: 'Nintendo',
    serial: '082',
    aliases: ['Nintendo', 'NSO', 'Switch', '任天堂', '扩展包', '家庭会员'],
    Art: SwitchOnlineCardArt,
    theme: '#da8b80',
    opticalTint: '#c97b73',
    billing: { label: '任天堂美国官网 · 个人及家庭年费', url: unitedStates },
    uv: '叮！又捡到一枚像素金币。',
    tiers: [
      unsubscribed('红色卡匣上留着一枚尚未点亮的金币。'),
      dollarTier(
        'individual',
        '个人会员',
        19.99 / 12,
        'holo',
        '美国普通个人年费 $19.99，按 12 个月分摊。普通个人也可选择单月 $3.99，使用月付时可调整实付。',
      ),
      dollarTier(
        'expansion',
        '个人会员＋扩展包',
        49.99 / 12,
        'prismatic',
        '美国个人扩展包年费 $49.99，按 12 个月分摊。扩展包以年为购买周期。',
      ),
      {
        ...dollarTier(
          'family',
          '家庭会员',
          34.99 / 12,
          'holo',
          '美国普通家庭年费 $34.99，按 12 个月分摊整组费用，最多支持 8 个任天堂账户。个人分担者可填写自己承担的月均金额。',
        ),
        opticalTint: '#d48170',
      },
      {
        ...dollarTier(
          'family-expansion',
          '家庭会员＋扩展包',
          79.99 / 12,
          'prismatic',
          '美国家庭扩展包年费 $79.99，按 12 个月分摊整组费用，最多 8 个账户。',
        ),
        ground: 'obsidian',
      },
    ],
  },
  {
    id: 'duolingo',
    name: '多邻国',
    issuer: 'Duolingo',
    serial: '083',
    collection: '办公学习',
    category: '语言学习',

    aliases: ['Duolingo', '多儿', '连胜', '多邻国英语'],
    defaultTier: 'free',
    Art: DuolingoCardArt,
    theme: '#a1c66c',
    opticalTint: '#9ecb68',
    billing: {
      label: '收藏柜参考月费 · 美区开发者内购按周期和渠道变化',
      url: 'https://apps.apple.com/us/app/duolingo-learn-languages/id570060128',
    },
    uv: '你今天还没打卡，多儿已经在门外',
    attributes: [
      { kind: 'number', key: 'streak', label: '连续打卡天数', initial: 0, min: 0, unit: '天' },
    ],
    tiers: [
      freeAccount('填入你的连胜天数。第一天会点亮火焰，连胜记录和会员档位分别保存。'),
      {
        ...dollarTier(
          'super',
          'Super',
          6.99,
          'prismatic',
          '收藏参考 $6.99/月。美区商店同时列出多种 Super 内购，年付可用整笔费用除以十二填写。',
        ),
        opticalTint: '#8fbfa6',
      },
      {
        ...dollarTier(
          'max',
          'Max',
          29.99,
          'crystal',
          '收藏参考 $29.99/月。按所在地区、渠道和实际购买周期填写自己的月费。',
        ),
        opticalTint: '#b897ce',
      },
    ],
  },
]
