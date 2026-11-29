interface CabinetHonor {
  id: string
  name: string
  recipe: string
  requires: readonly (readonly [cardId: string, tierId?: string])[]
}
export const cabinetHonors: readonly CabinetHonor[] = [
  {
    id: 'cinema',
    name: '赛博追剧皇帝',
    recipe: '同时陈列爱奇艺、腾讯视频和哔哩哔哩',
    requires: [['iqiyi'], ['tencent-video'], ['bilibili']],
  },
  {
    id: 'music',
    name: '全网版权终结者',
    recipe: '同时陈列网易云音乐、QQ音乐和酷狗音乐',
    requires: [['netease-music'], ['qq-music'], ['kugou']],
  },
  {
    id: 'archive',
    name: '数字仓鼠囤积大师',
    recipe: '同时陈列百度网盘和夸克网盘',
    requires: [['baidu-drive'], ['quark-drive']],
  },
  {
    id: 'shopping',
    name: '当代消费主力军',
    recipe: '同时陈列淘宝 88VIP、京东 PLUS 会员和美团',
    requires: [['taobao', '88vip'], ['jd', 'plus'], ['meituan']],
  },
]
