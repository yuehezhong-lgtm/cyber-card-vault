import type { AttributeValues, CardDefinition, CardSurface, Tier } from '../../types/card'
import { silverAccount, storeListing, yuanTier } from '../plans'
import {
  DoubanCardArt,
  PodcastCardArt,
  QishuiCardArt,
  KaraokeCardArt,
  MiyousheCardArt,
  RailwayCardArt,
  UmetripCardArt,
  SamsClubCardArt,
  HemaCardArt,
  ICloudCardArt,
  XingtuCardArt,
  MeituCardArt,
} from '../../cards/expansion/MediaTravelArt'

function doubanSurface(_tier: Tier, values: AttributeValues): Partial<CardSurface> {
  const movies = Number(values.movies)
  const books = Number(values.books)
  if (movies > 1000)
    return {
      material: 'crystal',
      plating: undefined,
      opticalTint: '#d9b96d',
      artVariant: 'palm',
      frame: { label: '金棕榈典藏' },
    }
  if (books >= 300)
    return {
      material: 'prismatic',
      plating: undefined,
      opticalTint: '#9fc29a',
      artVariant: 'library',
      frame: { label: '三百册典藏' },
    }
  if (movies >= 500 || books >= 100)
    return { material: 'holo', plating: undefined, artVariant: 'film' }
  return {}
}

const shrineMaterials = ['silver', 'holo', 'prismatic', 'crystal'] as const
function shrineSurface(tier: Tier, values: AttributeValues): Partial<CardSurface> {
  const days = Number(values.days)
  const rank = Math.max(
    shrineMaterials.indexOf(tier.material),
    days >= 365 ? 3 : days >= 90 ? 2 : days >= 30 ? 1 : 0,
  )
  if (rank === 0) return {}
  return {
    material: shrineMaterials[rank],
    plating: undefined,
    opticalTint: '#efbf64',
    ...(rank === 3 ? { frame: { label: '抽卡金光水晶' }, artVariant: 'wish' } : {}),
  }
}

const railReference = {
  label: '铁路畅行 · 会员服务',
  url: 'https://cx.12306.cn/tlcx/memberApp.html',
}
const gameReference = { label: '米游社 · 游戏社区', url: 'https://www.miyoushe.com/' }
const flightReference = {
  label: '航旅纵横 Pro · 开发者定价与功能说明',
  url: 'https://apps.apple.com/cn/app/id768160271',
}
const samReference = {
  label: '山姆会员章程 · 会员年费',
  url: 'https://creditcardapp.bankcomm.com/applynew/assets/pc/dialog/SAMsmhyzc.html',
}
const hemaReference = {
  label: '盒马会员规则 · X 会员以开通页标价为准',
  url: 'https://terms.alicdn.com/legal-agreement/terms/suit_bu1_alibaba_hema/suit_bu1_alibaba_hema202108302158_99955.html',
}
const appleReference = {
  label: 'Apple 中国大陆 · iCloud+ 定价',
  url: 'https://www.apple.com.cn/icloud/',
}
const zeroBook = {
  key: 'books',
  label: '读过的书',
  kind: 'number',
  min: 0,
  initial: 0,
  unit: '本',
} as const

export const mediaTravelCards: readonly CardDefinition[] = [
  {
    id: 'douban',
    name: '豆瓣',
    issuer: 'Douban',
    serial: '041',
    collection: '影音娱乐',
    category: '书影音记录',
    aliases: ['豆瓣电影', '豆瓣读书'],
    theme: '#3ea260',
    defaultTier: 'free',
    tierLabel: '收藏身份',
    billing: {
      label: '豆瓣 · 读书、电影个人标记',
      url: 'https://www.douban.com/about/rec_setting',
    },
    attributes: [
      { key: 'movies', label: '看过的电影', kind: 'number', min: 0, initial: 0, unit: '部' },
      zeroBook,
    ],
    attributeSurface: doubanSurface,
    tiers: [
      {
        ...silverAccount(
          '看过 500 部影片或读过 100 本书，解锁胶片镭射。读满 300 本升级书页炫彩，看过超过 1,000 部电影解锁金棕榈水晶。',
          '书影音友邻',
        ),
        kind: 'role',
      },
    ],
    discoveryHint: '在齿孔旁转动胶片，沿着布光的方向找一找评分。',
    uv: '豆瓣评分 9.2',
    Art: DoubanCardArt,
  },
  {
    id: 'xiaoyuzhou',
    name: '小宇宙',
    issuer: 'Xiaoyuzhou',
    serial: '042',
    collection: '影音娱乐',
    category: '播客',
    aliases: ['播客', 'Podcast'],
    theme: '#6776cc',
    opticalTint: '#8f87ee',
    defaultTier: 'free',
    tierLabel: '收听身份',
    billing: {
      label: '开发者 · 收听统计与付费播客',
      url: 'https://apps.apple.com/cn/app/id1488894313',
    },
    attributes: [
      { key: 'hours', label: '累计收听时长', kind: 'number', min: 0, initial: 0, unit: '小时' },
    ],
    attributeSurface: (_tier, values) =>
      Number(values.hours) >= 300
        ? {
            material: 'prismatic',
            plating: undefined,
            ground: 'obsidian',
            artVariant: 'nebula',
            frame: { label: '星云听众 · 300H' },
          }
        : {},
    tiers: [
      {
        ...silverAccount(
          '订阅喜欢的节目，记录收听时长。累计 300 小时，星环会凝成一片炫彩星云。',
          '播客听众',
        ),
        kind: 'role',
      },
      {
        ...yuanTier(
          'supporter',
          '付费单集支持者',
          0,
          'holo',
          '支持过付费播客的收藏身份。单集或专题按实际购买支付，无固定月费。',
        ),
        kind: 'role',
        ground: 'obsidian',
      },
    ],
    discoveryHint: '看看行星环上刻下的音轨。',
    uv: '耳朵里的精神角落',
    Art: PodcastCardArt,
  },
  {
    id: 'qishui',
    name: '汽水音乐',
    issuer: 'Soda Music',
    serial: '043',
    collection: '影音娱乐',
    category: '音乐流媒体',
    aliases: ['soda', '汽水'],
    theme: '#51c9bf',
    opticalTint: '#66e5d0',
    defaultTier: 'free',
    billing: storeListing('1605585211'),
    tiers: [
      silverAccount('听今日推荐，让气泡和正在播放的节拍一起上浮。'),
      {
        ...yuanTier(
          'vip',
          'VIP',
          8,
          'prismatic',
          '连续包月参考 ¥8。会员音乐权益随开通渠道和曲库授权而定。',
        ),
        ground: 'obsidian',
      },
    ],
    discoveryHint: '左右倾斜，瓶中的气泡和瓶外的凝露会往不同方向移动。',
    uv: '请趁冰镇时播放',
    Art: QishuiCardArt,
  },
  {
    id: 'qm-karaoke',
    name: '全民K歌',
    issuer: 'WeSing',
    serial: '044',
    collection: '影音娱乐',
    category: '在线K歌',
    aliases: ['全民k歌', '全民凯歌', 'KTV'],
    theme: '#db646f',
    opticalTint: '#de969a',
    defaultTier: 'free',
    billing: { ...storeListing('910513149'), label: '开发者 · 国区 iOS 连续包月参考 ¥19' },
    tiers: [
      silverAccount('唱下喜欢的歌，留下自己的录音作品。卡顶的 SSS 是收藏舞台勋章。'),
      {
        ...yuanTier(
          'vip',
          'VIP',
          15,
          'prismatic',
          '本柜按指定参考价 ¥15/月。国区 iOS 公示连续包月 ¥19，实际金额可按自己的账单调整。',
        ),
        ground: 'obsidian',
      },
    ],
    uv: '今晚的返场留给你',
    discoveryHint: '抬高卡片，让聚光灯扫过 SSS 舞台章。',
    Art: KaraokeCardArt,
  },
  {
    id: 'miyoushe',
    name: '米游社',
    issuer: 'Miyoushe',
    serial: '045',
    collection: '游戏科技',
    category: '游戏社区',
    aliases: ['米哈游', '原神', 'HoYoLAB'],
    theme: '#d6a257',
    opticalTint: '#e1b86c',
    defaultTier: 'free',
    tierLabel: '游戏收藏身份',
    billing: gameReference,
    attributes: [
      { key: 'days', label: '累计签到', kind: 'number', min: 0, initial: 0, unit: '天' },
    ],
    attributeSurface: shrineSurface,
    tiers: [
      {
        ...silverAccount(
          '免费参与社区。签到 30 / 90 / 365 天依次解锁冷光、炫彩和金光水晶。',
          '社区旅行者',
        ),
        kind: 'role',
      },
      {
        ...yuanTier(
          'monthly',
          '月卡党',
          30,
          'holo',
          '每月 ¥30 是本柜记录的个人游戏月卡预算，米游社社区本身免费。',
        ),
        kind: 'role',
        billingName: '游戏月卡',
      },
      {
        ...yuanTier(
          'season',
          '大月卡',
          0,
          'prismatic',
          '本赛季游戏预算 ¥98，按次购买。月费栏为 ¥0，避免重复计入每月额度。',
        ),
        kind: 'role',
        parallelSubscription: 'monthly',
      },
      {
        ...yuanTier(
          'whale',
          '满命收藏家',
          0,
          'crystal',
          '纪念满命角色的荣耀卡面，解锁抽卡金光水晶。角色养成和充值没有固定月费。',
        ),
        kind: 'honor',
        parallelSubscription: 'monthly',
      },
    ],
    uv: '小保底绝不歪',
    discoveryHint: '让倾斜的星轨对准圣遗物的金色核心。',
    Art: MiyousheCardArt,
  },
  {
    id: 'railway-12306',
    name: '铁路12306',
    issuer: 'Railway 12306',
    serial: '046',
    collection: '出行生活',
    category: '铁路出行',
    aliases: ['12306', '复兴号', '铁路畅行'],
    theme: '#c8535a',
    opticalTint: '#bea694',
    defaultTier: 'two',
    tierLabel: '铁路畅行星级',
    billing: railReference,
    tiers: [
      {
        ...yuanTier(
          'two',
          '二星会员',
          0,
          'silver',
          '手动记录自己的铁路畅行星级。全系列按星级收藏，免费陈列。',
        ),
        kind: 'growth',
        plating: 'silver',
      },
      {
        ...yuanTier('three', '三星会员', 0, 'holo', '银红车身与里程刻度通过冷光蚀刻呈现。'),
        kind: 'growth',
      },
      {
        ...yuanTier(
          'four',
          '四星会员',
          0,
          'prismatic',
          '车窗随倾角分出光谱，前舱保留复兴号红色腰线。',
        ),
        kind: 'growth',
      },
      {
        ...yuanTier('five', '五星会员', 0, 'prismatic', '最高收藏版本换上复兴号钛金炫彩涂装。'),
        kind: 'growth',
        ground: 'obsidian',
        opticalTint: '#dab36f',
        frame: { label: '五星 · 复兴号钛金炫彩' },
      },
    ],
    uv: '候补成功',
    discoveryHint: '沿着车窗找一张候补订单的回执。',
    Art: RailwayCardArt,
  },
  {
    id: 'umetrip',
    name: '航旅纵横',
    issuer: 'Umetrip',
    serial: '047',
    collection: '出行生活',
    category: '航空里程',
    aliases: ['航旅', '登机牌', '航旅纵横Pro'],
    theme: '#6aabd2',
    opticalTint: '#8bc6d8',
    defaultTier: 'free',
    tierLabel: '航旅版本',
    billing: flightReference,
    attributes: [
      { key: 'km', label: '年度飞行里程', kind: 'number', min: 0, initial: 0, unit: '公里' },
    ],
    tiers: [
      silverAccount(
        '记录年度飞行里程。卡面百分位是收藏模拟铭文，实际飞行数据可自行填写。',
        '普通旅客',
      ),
      {
        ...yuanTier(
          'pro',
          'Pro 买断版',
          0,
          'holo',
          '国区 iOS 的 Pro 应用标价 ¥1，一次购买，不计入月费。航旅会员权益另行开通。',
        ),
        kind: 'role',
      },
      {
        ...yuanTier(
          'plus',
          '航旅会员',
          20,
          'prismatic',
          '按指定 ¥15–25 区间取 ¥20/月作为收藏预算。可依订单调整；点开的 ¥1 Pro 应用与该服务分别计价。',
        ),
        billing: {
          label: '国航知音商城 · 航旅纵横会员产品',
          url: 'https://ffp.airchina.com.cn/app/store/shopall?storeClassId=15657&storeId=585',
        },
      },
    ],
    uv: '靠窗座位已安排',
    discoveryHint: '倾斜登机牌，试着让弧形航线对准舷窗。',
    Art: UmetripCardArt,
  },
  {
    id: 'sams-club',
    name: '山姆会员商店',
    issuer: "Sam's Club",
    serial: '048',
    collection: '电商生活',
    category: '会员商店',
    aliases: ['山姆', 'Sam', '瑞士卷'],
    theme: '#4a83ba',
    opticalTint: '#719ccb',
    defaultTier: 'free',
    billing: samReference,
    tiers: [
      silverAccount('记录自己的会员状态，开卡后可切换到对应年费。', '未开卡'),
      {
        ...yuanTier('member', '个人会员', 260 / 12, 'holo', '个人会籍 ¥260/年，按 12 个月折算。'),
        ground: 'obsidian',
      },
      {
        ...yuanTier(
          'executive',
          '卓越会员',
          680 / 12,
          'prismatic',
          '卓越会籍 ¥680/年，按 12 个月折算。黑金购物车沿金色货架刻线反光。',
        ),
        ground: 'obsidian',
        opticalTint: '#dfbc79',
        frame: { label: '卓越会员 · EXECUTIVE' },
      },
    ],
    uv: '今日必买：瑞士卷 + 烤鸡',
    discoveryHint: '在推车中央寻找两件经典补货品。',
    Art: SamsClubCardArt,
  },
  {
    id: 'hema',
    name: '盒马',
    issuer: 'Freshippo',
    serial: '049',
    collection: '电商生活',
    category: '生鲜零售',
    aliases: ['盒马鲜生', '盒马X', '盒马X会员'],
    theme: '#4fb5ce',
    opticalTint: '#60cad4',
    defaultTier: 'free',
    billing: hemaReference,
    tiers: [
      silverAccount('免费注册盒马会员，保存自己的鲜生采购记录。', '普通会员'),
      {
        ...yuanTier(
          'gold',
          'X 黄金会员',
          258 / 12,
          'holo',
          '黄金年卡参考 ¥258/年，折合 ¥21.50/月。连续包年可能另有折扣，以本人订单为准。',
        ),
        billing: {
          label: '每日经济新闻 · 记者实查盒马开通页',
          url: 'https://www.nbd.com.cn/articles/2025-08-06/4002734.html',
        },
      },
      {
        ...yuanTier(
          'diamond',
          'X 钻石会员',
          658 / 12,
          'prismatic',
          '钻石年卡参考原价 ¥658/年，按 12 个月折算。会籍和实际成交价以本人盒马订单为准。',
        ),
        edgeGlow: 'jade',
        billing: {
          label: '新闻晨报 · 盒马回应钻石年卡定价',
          url: 'https://ep.shxwcb.com/2026/08/18/20260818-06-1_20260817234038.html',
        },
      },
    ],
    uv: '今晚这口鲜到了',
    discoveryHint: '让手写的鲜度检验章在冰面上亮起来。',
    Art: HemaCardArt,
  },
  {
    id: 'icloud',
    name: 'iCloud+',
    issuer: 'iCloud · GCBD',
    serial: '050',
    collection: '网盘存储',
    category: '云端备份',
    aliases: ['iCloud', '云上贵州', '苹果云'],
    theme: '#94b9d3',
    opticalTint: '#8dccf4',
    defaultTier: 'free',
    tierLabel: '云存储空间',
    billing: appleReference,
    tiers: [
      silverAccount('每个 iCloud 账户含 5 GB 免费存储空间。', '5 GB 免费'),
      {
        ...yuanTier('50gb', '50 GB', 6, 'holo', 'iCloud+ 中国大陆个人 50 GB 月度存储方案。'),
        ground: 'frost',
      },
      {
        ...yuanTier('200gb', '200 GB', 21, 'holo', '200 GB 云存储，支持与家人共享符合条件的服务。'),
        ground: 'frost',
      },
      {
        ...yuanTier(
          '2tb',
          '2 TB',
          68,
          'prismatic',
          '2 TB 云存储。照片、文件、备份按账户与设备设置保存。',
        ),
        ground: 'frost',
      },
      {
        ...yuanTier(
          '6tb',
          '6 TB',
          198,
          'crystal',
          '中国大陆官方月费 ¥198。六面冰晶与淡色云层悬在不同深度。',
        ),
        ground: 'frost',
        artVariant: 'glacier',
      },
      {
        ...yuanTier(
          '12tb',
          '12 TB',
          398,
          'crystal',
          '中国大陆官方月费 ¥398。十二面冰晶与淡色云层悬在不同深度。',
        ),
        ground: 'frost',
        artVariant: 'polar',
      },
    ],
    uv: '云端留一份晴天',
    discoveryHint: '转动高容量收藏卡，云后的冰晶会从薄雾中浮出。',
    Art: ICloudCardArt,
  },
  {
    id: 'xingtu',
    name: '醒图',
    issuer: 'Xingtu Studio',
    serial: '051',
    collection: '影像创作',
    category: '摄影后期',
    aliases: ['醒图相机', '修图'],
    theme: '#87b98e',
    opticalTint: '#a6d09b',
    defaultTier: 'free',
    billing: storeListing('1500526240'),
    tiers: [
      silverAccount('用构图、光影和色彩记录自己的作品。'),
      {
        ...yuanTier(
          'vip',
          'VIP',
          18,
          'prismatic',
          '国区连续包月参考 ¥18。具体会员素材和功能以应用内标注为准。',
        ),
        ground: 'obsidian',
      },
    ],
    uv: '原图也很能打',
    discoveryHint: '留意镜片内圈随角度改变的绿色镀膜。',
    Art: XingtuCardArt,
  },
  {
    id: 'meitu',
    name: '美图秀秀',
    issuer: 'Meitu',
    serial: '052',
    collection: '影像创作',
    category: '人像美化',
    aliases: ['美图', '美图秀秀VIP'],
    theme: '#d77d9d',
    opticalTint: '#cc97ba',
    defaultTier: 'free',
    billing: storeListing('416048305'),
    tiers: [
      silverAccount('制作自己的影像封面，保留一张底片。'),
      {
        ...yuanTier(
          'vip',
          '粉钻 VIP',
          15,
          'holo',
          '国区连续包月参考 ¥15，可使用粉钻 VIP 权益，实际内容以应用内为准。',
        ),
      },
      {
        ...yuanTier(
          'svip',
          'SVIP',
          30,
          'prismatic',
          '国区连续包月参考 ¥30，使用超级会员专属内容。',
        ),
        ground: 'obsidian',
      },
    ],
    uv: '今日封面人物是你',
    discoveryHint: '倾斜梳妆镜，找到杂志封面那道紫色偏光。',
    Art: MeituCardArt,
  },
]
