import { type CardDefinition } from '../../types/card'
import {
  MiguSportsCardArt,
  TencentSportsCardArt,
  KeepCardArt,
  XingzheCardArt,
  HupuCardArt,
  DongqiudiCardArt,
  THSCardArt,
  XueqiuCardArt,
  FutuCardArt,
} from '../../cards/expansion/SportsFinanceArt'
import { silverAccount, storeListing, yuanTier } from '../plans'

const diamondOffer = 'https://shop.10086.cn/goods/471_482_1043999_1043679.html'
const futuQuotes = 'https://support.futunn.com/topic638'

export const sportsFinanceCards: readonly CardDefinition[] = [
  {
    id: 'migu-sports',
    name: '咪咕视频',
    issuer: 'Migu Sports',
    serial: '032',
    collection: '体育运动',
    category: '体育直播',
    aliases: ['咪咕体育', '足球通', '体育通'],
    theme: '#83c095',
    opticalTint: '#399f76',
    Art: MiguSportsCardArt,
    defaultTier: 'free',
    billing: { label: '中国移动 · 钻石会员渠道价', url: diamondOffer },
    uv: ({ tier }) => (tier.id === 'pass' ? "90'+4 读秒绝杀" : '詹俊老师解说加持'),
    tiers: [
      silverAccount('银版中央微雕一座草皮球场，四座灯架围合看台。', '免费'),
      {
        ...yuanTier(
          'diamond',
          '钻石会员',
          15,
          'holo',
          '深翠镭射照亮中圈。钻石会员参考中国移动渠道包月价，赛事权益依渠道而定。',
        ),
        ground: 'obsidian',
      },
      {
        ...yuanTier(
          'pass',
          '足球通·体育通',
          null,
          'prismatic',
          '赛事包参考预算 ¥30–50/月，足球通与体育通的权益及活动价各异。选你购买的产品，填写实际月费。',
        ),
        ground: 'obsidian',
        billing: {
          label: '咪咕国区内购 · 赛事包与首月活动',
          url: 'https://apps.apple.com/cn/app/id787130974',
        },
      },
    ],
  },
  {
    id: 'tencent-sports',
    name: '腾讯体育',
    issuer: 'Tencent Sports',
    serial: '033',
    collection: '体育运动',
    category: '赛事转播',
    aliases: ['NBA', '腾讯NBA'],
    theme: '#dcac67',
    opticalTint: '#dea245',
    Art: TencentSportsCardArt,
    defaultTier: 'free',
    billing: storeListing('570608623'),
    uv: '暂停回来，留给主队最后一攻。',
    attributes: [
      { kind: 'text', key: 'team', label: '主队应援条', initial: '我的主队', maxLength: 12 },
    ],
    tiers: [
      silverAccount('木地板上的走位虚线定格最后一攻，主队名字可以写在上沿。', '免费'),
      yuanTier(
        'vip',
        '体育VIP',
        25,
        'holo',
        '体育会员参考连续包月 ¥25，白色战术线浮在硬木球场上。',
      ),
      {
        ...yuanTier(
          'super',
          '超级VIP',
          60,
          'prismatic',
          '琥珀金箔映照篮球。参考区间 ¥60–88/月，默认采用国区内购列出的连续包月 ¥60，可按订单调整。',
        ),
        ground: 'obsidian',
      },
    ],
  },
  {
    id: 'keep',
    name: 'Keep',
    issuer: 'Keep Training',
    serial: '034',
    collection: '体育运动',
    category: '健身训练',
    aliases: ['运动健身', '跑步'],
    theme: '#ac9cce',
    opticalTint: '#a38bd3',
    Art: KeepCardArt,
    defaultTier: 'free',
    billing: storeListing('952694580'),
    uv: '自律给我自由',
    attributes: [
      {
        kind: 'range',
        key: 'distance',
        label: '累计运动里程',
        min: 0,
        sliderMax: 1000,
        initial: 0,
        unit: 'km',
      },
      { kind: 'number', key: 'medals', label: '已获奖牌', min: 0, initial: 0, unit: '枚' },
    ],
    attributeSurface: (_tier, attrs) =>
      Number(attrs.distance ?? 0) > 500
        ? {
            material: 'prismatic',
            plating: undefined,
            opticalTint: '#c290d5',
            artVariant: 'purple-gold',
            ground: 'obsidian',
          }
        : {},
    discoveryHint: '里程突破 500 km 时，奖牌切换紫金炫彩箔。',
    tiers: [
      silverAccount('紫灰织带挂着压铸里程奖牌，填入你的里程和奖牌数。', '免费'),
      yuanTier(
        'member',
        'Keep会员',
        19,
        'holo',
        '训练会员参考连续包月 ¥19，个人里程影响奖牌表面的镀层。',
      ),
    ],
  },
  {
    id: 'xingzhe',
    name: '行者',
    issuer: 'Xingzhe Cycling',
    serial: '035',
    collection: '体育运动',
    category: '骑行记录',
    aliases: ['行者骑行', 'FTP'],
    theme: '#a2b3bb',
    opticalTint: '#89abb3',
    Art: XingzheCardArt,
    defaultTier: 'free',
    billing: {
      label: '行者 PRO 续费服务说明 · 官方连续包月 ¥18',
      url: 'https://www.imxingzhe.com/document/505',
    },
    uv: '再骑五公里，就到下一个五公里。',
    attributes: [
      { kind: 'number', key: 'ftp', label: 'FTP 功率', min: 0, initial: 0, unit: 'W' },
      { kind: 'number', key: 'rideKm', label: '累计骑行里程', min: 0, initial: 0, unit: 'km' },
    ],
    tiers: [
      {
        ...silverAccount('将你的阈值功率和累计里程刻入碳纤维自行车码表。', '免费'),
        plating: undefined,
        ground: 'graphite',
      },
      {
        ...yuanTier(
          'pro',
          '专业会员',
          15,
          'holo',
          '收藏柜按约 ¥15/月建卡，官方 PRO 连续包月公示 ¥18，可以按你的实际账单调整。',
        ),
        ground: 'graphite',
      },
    ],
  },
  {
    id: 'hupu',
    name: '虎扑',
    issuer: 'Hupu Locker',
    serial: '036',
    collection: '体育运动',
    category: '体育社区',
    aliases: ['步行街', '老JR'],
    theme: '#d58077',
    opticalTint: '#ca6a63',
    Art: HupuCardArt,
    defaultTier: 'free',
    uv: '家人们给打几分',
    tierLabel: '社区身份',
    attributes: [
      {
        kind: 'range',
        key: 'years',
        label: '老 JR 年限',
        min: 0,
        sliderMax: 25,
        initial: 0,
        unit: '年',
      },
      {
        kind: 'range',
        key: 'reputation',
        label: '社区声望',
        min: 0,
        sliderMax: 8000,
        initial: 0,
        unit: '点',
      },
    ],
    attributeSurface: (_tier, attrs) => {
      const years = Number(attrs.years ?? 0)
      const reputation = Number(attrs.reputation ?? 0)
      if (years >= 15 && reputation >= 5000) return { material: 'crystal', plating: undefined }
      if (years >= 10 && reputation >= 2000)
        return { material: 'prismatic', plating: undefined, ground: 'obsidian' }
      if (years >= 5 || reputation >= 500)
        return { material: 'holo', plating: undefined, ground: 'obsidian' }
      return {}
    },
    discoveryHint:
      '在收藏柜里，满 5 年或 500 声望升冷光。同时满 10 年和 2,000 声望升炫彩，同时满 15 年和 5,000 声望升水晶。',
    tiers: [
      {
        ...silverAccount('老 JR 身份月费为零。填写年限与声望，球鞋纪念章会更换材质。', '免费'),
        kind: 'growth',
      },
    ],
  },
  {
    id: 'dongqiudi',
    name: '懂球帝',
    issuer: 'All Football',
    serial: '037',
    collection: '体育运动',
    category: '足球社区',
    aliases: ['DPlus', 'D站'],
    theme: '#7dba98',
    opticalTint: '#75b28d',
    Art: DongqiudiCardArt,
    defaultTier: 'free',
    billing: {
      label: '懂球帝球迷优选国区内购 · DPlus 连续包月',
      url: 'https://apps.apple.com/cn/app/id6740233629',
    },
    uv: '看完首发，把阵型再排一遍。',
    tiers: [
      silverAccount('铆钉固定的绿白球迷围巾，围住一面机械翻页记分牌。', '免费'),
      yuanTier(
        'dplus',
        'DPlus会员',
        10,
        'holo',
        'DPlus 连续包月参考 ¥10，翡翠冷光从记分牌的铰链上划过。',
      ),
    ],
  },
  {
    id: 'ths',
    name: '同花顺',
    issuer: 'Hithink Market',
    serial: '038',
    collection: '金融理财',
    category: '证券行情',
    aliases: ['Level-2', '炒股'],
    theme: '#d0947c',
    opticalTint: '#d96558',
    Art: THSCardArt,
    defaultTier: 'free',
    billing: {
      label: '同花顺国区开发者内购 · 各端行情产品分别报价',
      url: 'https://apps.apple.com/cn/app/id303191318',
    },
    uv: ({ attributes }) =>
      attributes.market === 'bear' ? '格局打开，我在做价值投资' : '这块涨停板，我在场',
    attributes: [
      {
        kind: 'choice',
        key: 'market',
        label: '今日行情（本地情景）',
        initial: 'bull',
        options: [
          { value: 'bull', label: '涨停全红' },
          { value: 'bear', label: '关灯吃面' },
        ],
      },
    ],
    attributeSurface: (_tier, attrs) =>
      attrs.market === 'bear'
        ? { opticalTint: '#37cea3', wash: 'emerald' }
        : { opticalTint: '#f06a41', wash: 'amber-red' },
    discoveryHint: '切换本地行情情景，翻面看涨停赤金或翡翠冷绿的反射。',
    tiers: [
      silverAccount('本地情景控制 K 线暗纹与两面的反射颜色。', '免费'),
      yuanTier(
        'level2',
        'Level-2 极速行情',
        28,
        'holo',
        '收藏柜示例 ¥28/月。实际价格依终端、行情产品和购买渠道调整。',
      ),
      yuanTier('strategy', '决策先锋', 98, 'prismatic', '策略档示例 ¥98/月，账单可单独调整。'),
      yuanTier(
        'private',
        '顶级大户尊享',
        null,
        'crystal',
        '高阶水晶纪念版按 ¥300 起/月作为预算示例，金额待填，请以你购买的产品为准。',
      ),
    ],
  },
  {
    id: 'xueqiu',
    name: '雪球',
    issuer: 'Snowball Journal',
    serial: '039',
    collection: '金融理财',
    category: '投资社区',
    aliases: ['雪球股票', '专栏', '实盘'],
    theme: '#9db6dc',
    opticalTint: '#84aade',
    Art: XueqiuCardArt,
    defaultTier: 'free',
    tierLabel: '使用身份与订阅',
    billing: {
      label: '雪球国区开发者页 · 专栏按自己的订单填写',
      url: 'https://apps.apple.com/cn/app/id492180369',
    },
    uv: '长文写完，雪球又滚了一圈。',
    attributes: [
      {
        kind: 'choice',
        key: 'badge',
        label: '刊首烫金标签',
        initial: 'none',
        options: [
          { value: 'none', label: '不佩戴' },
          { value: 'veteran', label: '十年老股民' },
          { value: 'creator', label: '实盘大V' },
        ],
      },
    ],
    tiers: [
      silverAccount('蓝白投资杂志的封面可佩戴个人纪念标签。', '免费'),
      {
        ...yuanTier(
          'live',
          '实盘',
          0,
          'holo',
          '实盘记录身份，月费为零。如另订专栏，可同时计入该笔月费。',
        ),
        ground: 'frost',
        kind: 'role',
        parallelSubscription: 'column',
      },
      {
        ...yuanTier(
          'column',
          'VIP专栏订阅',
          null,
          'prismatic',
          '按所订专栏的实际月费填写。若为年付，可填写年费除以十二。',
        ),
        billingName: 'VIP 专栏',
        ground: 'frost',
      },
    ],
  },
  {
    id: 'futu',
    name: '富途牛牛',
    issuer: 'Futu Markets',
    serial: '040',
    collection: '金融理财',
    category: '港美股行情',
    aliases: ['Futu', '港股', '美股', 'NASDAQ'],
    theme: '#efa165',
    opticalTint: '#f39b63',
    Art: FutuCardArt,
    defaultTier: 'free',
    billing: { label: '富途官方帮助 · 不同市场的报价权限', url: futuQuotes },
    uv: '盘口亮灯，先看看是哪一个市场。',
    tiers: [
      silverAccount('几何公牛由橘色和电蓝色切面拼成，顶部行情灯为离线装饰。', '免费'),
      {
        ...yuanTier(
          'hk-lv2',
          '港股 LV2 行情',
          null,
          'holo',
          '人民币示例预算 ¥25–150/月。香港区内购另列港股 LV2 月卡 HK$418，按你所购产品的账单折成人民币填写。',
        ),
        billing: {
          label: '富途香港区内购 · 实际 SKU 以原币结算',
          url: 'https://apps.apple.com/hk/app/id592031984',
        },
      },
      yuanTier(
        'us-lv2',
        '美股 LV2 行情',
        null,
        'prismatic',
        '人民币示例预算 ¥25–150/月。不同美股行情卡覆盖的交易所与深度各异，请按所购行情订单折成人民币填写。',
      ),
    ],
  },
]
