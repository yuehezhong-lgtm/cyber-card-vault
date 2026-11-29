import type { CardDefinition } from '../../types/card'
import { dollarTier } from '../plans'
import { GitHubCardArt } from '../../cards/world/GitHubCardArt'
import { FigmaCardArt } from '../../cards/world/FigmaCardArt'

const copilot = {
  label: 'GitHub · Copilot 个人订阅',
  url: 'https://docs.github.com/en/copilot/get-started/plans',
}

export const developerCards: readonly CardDefinition[] = [
  {
    id: 'github',
    name: 'GitHub',
    issuer: 'GitHub',
    serial: '005',
    collection: '开发工具',
    category: '软件开发',

    aliases: ['Copilot', '代码托管', '贡献图', '贡献热力图'],
    theme: '#87bc91',
    opticalTint: '#4acb80',
    defaultTier: 'free',
    Art: GitHubCardArt,
    uv: '这个提交就叫最后一版。',
    discoveryHint: '侧光会扫过年度贡献方格。',
    attributes: [
      { kind: 'number', key: 'commits', label: '年度提交数', min: 0, initial: 0, unit: '次' },
    ],
    attributeSurface: (_, values) => ({
      frame: {
        label: Number(values.commits ?? 0).toLocaleString('en-US') + ' COMMITS',
        style: 'level',
      },
    }),
    billing: {
      label: 'GitHub · 个人 Pro 参考价',
      url: 'https://github.blog/changelog/2020-04-14-private-repositories-with-unlimited-collaborators-available-to-all-github-accounts-and-changes-to-github-paid-plans/',
    },
    tiers: [
      dollarTier(
        'free',
        'Free',
        0,
        'silver',
        '记录自己的年度提交数。卡面根据手填总数绘制贡献方格。',
      ),
      {
        ...dollarTier('pro', 'Pro', 4, 'holo', '个人账户 Pro 与 Copilot 可分别订阅。'),
        ground: 'obsidian',
        billingName: 'GitHub Pro',
      },
      {
        ...dollarTier(
          'copilot-pro',
          'Copilot Pro',
          10,
          'prismatic',
          '个人 AI 编程订阅。如另有 GitHub Pro，可以合并两份月费。',
        ),
        ground: 'obsidian',
        parallelSubscription: 'pro',
        billing: copilot,
      },
      {
        ...dollarTier(
          'copilot-plus',
          'Copilot Pro+',
          39,
          'crystal',
          '开发者水晶版。卡背按已勾选的编程订阅和账户订阅合计。',
        ),
        ground: 'obsidian',
        parallelSubscription: 'pro',
        billing: copilot,
      },
    ],
  },
  {
    id: 'figma',
    name: 'Figma',
    issuer: 'Figma',
    serial: '006',
    collection: '办公学习',
    category: '设计协作',
    alsoIn: [{ collection: '影像创作', category: '设计协作' }],

    aliases: ['FigJam', '设计师', '贝塞尔', '协作设计'],
    theme: '#ba9edc',
    opticalTint: '#ac85ed',
    Art: FigmaCardArt,
    defaultTier: 'free',
    uv: '最终版的副本 2。',
    discoveryHint: '移动光线，观察选中轮廓与贝塞尔控制点。',
    billing: {
      label: '收藏参考价 · 查看 Figma 官方席位价格',
      url: 'https://www.figma.com/pricing/',
    },
    tiers: [
      {
        ...dollarTier(
          'free',
          'Starter',
          0,
          'silver',
          '个人草稿与基础协作。蓝色节点标出了印版上的矢量路径。',
        ),
        ground: 'frost',
      },
      dollarTier(
        'professional',
        'Professional',
        15,
        'prismatic',
        '本柜采用每席每月 $15 的收藏参考价，实付取决于席位类型与账期。',
      ),
      {
        ...dollarTier(
          'organization',
          'Organization',
          45,
          'crystal',
          '本柜采用每席每月 $45 的收藏参考价。可填入自己的席位月均费用。',
        ),
        ground: 'frost',
      },
    ],
  },
]
