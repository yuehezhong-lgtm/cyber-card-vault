import type { CardDefinition } from '../../types/card'
import {
  QQCardArt,
  AlipayCardArt,
  WeiboCardArt,
  TaobaoCardArt,
  JDCardArt,
  MeituanCardArt,
  ElemeCardArt,
} from '../../cards/editions/SocialCommerceArt'
import { collectionPrice, silverAccount, yuanTier } from '../plans'

const deliveryOrders = [
  { kind: 'number', key: 'orders', label: '年度外卖单数', min: 0, initial: 0, unit: '单' },
] as const
export const socialAndCommerceCards: readonly CardDefinition[] = [
  {
    id: 'qq',
    name: 'QQ',
    issuer: 'Tencent QQ',
    serial: '013',
    collection: '社交情怀',
    category: '即时通讯',
    theme: '#a0bcd3',
    opticalTint: '#59a4d6',
    defaultTier: 'free',
    Art: QQCardArt,
    billing: collectionPrice,
    uv: ({ tier }) =>
      tier.id === 'svip' || tier.id === 'big' ? '我的红名比消息先到。' : '滴滴滴，在吗？',
    attributes: [
      {
        kind: 'choice',
        key: 'rank',
        label: '等级图标',
        initial: 'star',
        options: [
          { value: 'star', label: '星星' },
          { value: 'moon', label: '月亮' },
          { value: 'sun', label: '太阳' },
          { value: 'crown', label: '皇冠' },
        ],
      },
      { kind: 'text', key: 'nickname', label: 'QQ 昵称', initial: '企鹅收藏家', maxLength: 12 },
    ],
    tiers: [
      silverAccount('经典企鹅和等级星标，昵称可以自己填写。', '免费'),
      yuanTier('vip', 'VIP', 10, 'holo', '选择等级图标，收藏一张属于自己的 QQ 身份卡。'),
      yuanTier('svip', 'SVIP', 20, 'prismatic', '红色昵称亮起，角落出现红、黄、绿、蓝四色钻。'),
      yuanTier('big', '大会员', 35, 'crystal', '水晶边光包住企鹅铭章和经典四色钻。'),
    ],
  },
  {
    id: 'alipay',
    name: '支付宝',
    issuer: 'Ant Alipay',
    serial: '014',
    collection: '社交情怀',
    category: '蚂蚁会员',
    theme: '#80b8dd',
    opticalTint: '#539edd',
    defaultTier: 'public',
    Art: AlipayCardArt,
    tierLabel: '成长等级',
    uv: '今天的能量，早起收了吗？',
    attributes: [
      {
        kind: 'range',
        key: 'sesame',
        label: '芝麻信用分',
        min: 350,
        max: 950,
        initial: 650,
        unit: '分',
      },
    ],
    attributeSurface: (_tier, attributes) =>
      Number(attributes.sesame) >= 750 ? { edgeGlow: 'jade' } : {},
    tiers: [
      {
        ...yuanTier('public', '大众', 0, 'silver', '成长会员按等级换卡，月费始终为零。'),
        plating: 'silver',
        kind: 'growth',
      },
      {
        ...yuanTier('gold', '黄金', 0, 'silver', '黄金成长卡使用拉丝镀金。'),
        plating: 'gold',
        kind: 'growth',
      },
      {
        ...yuanTier('platinum', '铂金', 0, 'holo', '铂金成长卡带支付宝蓝的定向冷光。'),
        kind: 'growth',
      },
      {
        ...yuanTier(
          'diamond',
          '钻石',
          0,
          'crystal',
          '钻石成长卡使用水晶玻璃。信用分达到 750 时浮现翡翠微光。',
        ),
        kind: 'growth',
      },
    ],
  },
  {
    id: 'weibo',
    name: '微博',
    issuer: 'Weibo',
    serial: '015',
    collection: '社交情怀',
    category: '社交媒体',
    theme: '#d9a085',
    opticalTint: '#dd6f55',
    defaultTier: 'free',
    Art: WeiboCardArt,
    billing: collectionPrice,
    uv: '这个热搜，我在场。',
    attributes: [
      {
        kind: 'choice',
        key: 'badge',
        label: '认证标识',
        initial: 'orange',
        options: [
          { value: 'orange', label: '橙 V' },
          { value: 'gold', label: '金 V' },
          { value: 'crown', label: '皇冠' },
        ],
      },
    ],
    tiers: [
      silverAccount('顶部认证标识可自选，卡内刻有热搜词条。', '免费'),
      yuanTier('vip', 'VIP', 10, 'holo', '暖红冷光掠过热搜榜。'),
      yuanTier('svip', 'SVIP', 25, 'prismatic', '炫彩箔下保留流动的热搜刻纹。'),
      yuanTier('vvip', 'VVIP', 50, 'crystal', '以红金水晶呈现热搜与认证徽记。'),
    ],
  },
  {
    id: 'taobao',
    name: '淘宝',
    issuer: 'Taobao',
    serial: '016',
    collection: '电商生活',
    category: '电商',
    theme: '#c9ad78',
    opticalTint: '#d4a448',
    defaultTier: 'free',
    Art: TaobaoCardArt,
    uv: ({ tier }) => (tier.id === '88vip' ? '这个月真的不剁手了' : '购物车先替我保管。'),
    attributes: [
      { kind: 'range', key: 'taoqi', label: '淘气值', min: 0, sliderMax: 5000, initial: 600 },
    ],
    attributeSurface: (_tier, attributes) =>
      Number(attributes.taoqi) > 2500
        ? { material: 'prismatic', plating: undefined, ground: 'obsidian' }
        : {},
    tiers: [
      silverAccount('淘气值达到 1000 解锁烫金暗纹，超过 2500 解锁黑金炫彩。', '普通'),
      {
        ...yuanTier(
          '88vip',
          '88VIP',
          88 / 12,
          'holo',
          '按年费 88 元除以 12 计入每月额度，黑金卡面随淘气值升级。',
        ),
        ground: 'obsidian',
        billing: { label: '年费 ¥88 ÷ 12 · 月均约 ¥7.33' },
      },
    ],
  },
  {
    id: 'jd',
    name: '京东',
    issuer: 'JD Logistics',
    serial: '017',
    collection: '电商生活',
    category: '电商',
    theme: '#d19784',
    opticalTint: '#cb7862',
    defaultTier: 'free',
    Art: JDCardArt,
    uv: '下单时还在昨天，快递已经到了。',
    attributes: [{ kind: 'number', key: 'jingxiang', label: '京享值', min: 0, initial: 500 }],
    tiers: [
      silverAccount('自填京享值，收藏物流钢印。', '普通'),
      {
        ...yuanTier(
          'plus',
          'PLUS 会员',
          8.3,
          'prismatic',
          '暗红底与香槟金闪电钢印，按约 8.3 元的月均值计入额度。',
        ),
        ground: 'obsidian',
        billing: { label: '年费折月约 ¥8.30 · 可按账单调整' },
      },
    ],
  },
  {
    id: 'meituan',
    name: '美团',
    issuer: 'Meituan',
    serial: '018',
    collection: '电商生活',
    category: '本地生活',
    theme: '#dfc477',
    opticalTint: '#e5b243',
    defaultTier: 'free',
    Art: MeituanCardArt,
    billing: collectionPrice,
    attributes: deliveryOrders,
    uv: ({ attributes }) =>
      Number(attributes.orders) > 300 ? '深夜的锅，骑手替我开。' : '这一单，请多给双筷子。',
    tiers: [
      silverAccount('累计单数超过 300，解锁深夜干饭王徽章。', '普通'),
      {
        ...yuanTier('member', '神会员', 15, 'holo', '黑黄车身与外卖箱暗纹，记录这一年的外卖单数。'),
        ground: 'obsidian',
      },
    ],
  },
  {
    id: 'eleme',
    name: '饿了么',
    issuer: 'Ele.me',
    serial: '019',
    collection: '电商生活',
    category: '本地生活',
    theme: '#86bedb',
    opticalTint: '#329edb',
    defaultTier: 'free',
    Art: ElemeCardArt,
    billing: collectionPrice,
    attributes: deliveryOrders,
    uv: '已送达，门口见。',
    tiers: [
      silverAccount('年度订单数单独保存在饿了么卡中。', '普通'),
      {
        ...yuanTier(
          'member',
          '吃货卡',
          15,
          'holo',
          '电光蓝小电驴送来夜宵，第 301 单点亮深夜干饭王。',
        ),
        ground: 'obsidian',
      },
    ],
  },
]
