# 赛博会员卡片收藏柜 · Cyber Card Vault

**[立即试玩](https://yuehezhong-lgtm.github.io/cyber-card-vault/)** · [English](README.en.md) · 简体中文

一座能装进口袋、也能摆在电脑上的离线会员卡展柜。106 张应用卡按用途陈列。你可以把常用应用摆进六个展位，转动卡片看侧光雕纹，翻到背面核对订阅月费。

![六张不同用途的会员卡在桌面展柜中陈列](docs/showcase-desktop.png)

## 选择你的版本

[下载 v1.9.0 安装包与离线版](https://github.com/yuehezhong-lgtm/cyber-card-vault/releases/tag/v1.9.0)

| 设备 | 打开方式 |
| --- | --- |
| Windows 10 / 11 x64 | 双击 Windows 免安装版 EXE。卡面与音效都随程序提供，窗口使用 Microsoft Edge WebView2 Runtime。 |
| Android 9 及以上 | 将签名 APK 发到手机并安装，打开「赛博卡片收藏柜」。建议使用更新的 Android System WebView。首次启动也可离线。 |
| iPhone / iPad | 点「立即试玩」即可打开收藏柜。想把它放到桌面，用 Safari 打开，点「分享 → 添加到主屏幕」。首次联网加载后可离线赏卡。 |

两台设备各自保存收藏。在原设备的展柜页脚点 **迁移收藏 → 导出 → 复制收藏码**，在新设备粘贴，点 **预览导入 → 确认替换并导入**。会一起迁移展位、档位、卡面属性、币种及实付记录。语言和音量由每台设备单独记忆。

手机竖屏为两列六展位。按住卡面并拖动可以改变反射，轻点卡面即可查看背面的会员额度。赏卡右上角可开启陀螺仪，在支持的设备上以当前握姿为基准倾斜。横屏将赏卡与控制区并排。

[平台构建与 iPhone 部署说明](docs/platforms.md)

## 打开与开发

下载发布页中的 **Cyber-Card-Vault.zip** 并解压，可以双击 **打开收藏柜.cmd** 或直接打开 **dist/index.html**。从 Git 克隆项目时，先运行下方的开发命令，或用 `npm run build` 生成离线版。构建产物内嵌脚本、样式和矢量美术，可离线使用。预装 Node.js **22.12 或更高版本**后，可在项目目录运行：

```sh
npm install
npm run dev
```

打开终端打印的本地地址。`npm run build` 执行 TypeScript 类型检查并生成 `dist/`。`npm run preview` 用 HTTP 预览生产版本。静态托管时上传整个 `dist/`，支持部署在子目录。

## 展柜、点亮与换档

1. **我的卡片展柜**有六个自选展位。新建收藏时展位全空。右侧进入 **你已点亮的卡片**，这里可以搜索自己的应用，也可以把已点亮的卡放入展位。点击展位中的卡片，它会翻飞放大并直接进入赏卡，返回键会带你回到展柜。点亮列表里的卡片以透明背景陈列，点击后会从原位放大，进入带有应用主题灯光的会员介绍页。
2. 在二级页右侧打开 **卡片总览**，搜索全部 106 张卡。灰白卡面表示尚未点亮。点击卡面或「点亮卡片」，在介绍页按 **确认点亮**。卡片旋转，灰白版在光屑中切到彩色的初始档，并显示「已点亮 …」。点亮与陈列分开记录。从指定展位的选卡器前往点亮时，会直接放入那个展位。
3. 在介绍或赏卡页选择新档位，核对材质和金额后按 **确认换档**。旋转和爆发的光色、碎片、光环随档位改变。取消、浏览、翻面、调节卡面属性和刷新均不会播放仪式。可以跳过动画，或在系统中开启减少动态效果。无免费服务的应用从「未订阅」收藏版开始，月费为零。
4. 在赏卡页点击卡面即可翻看原币月费与折算金额。卡背带有对应材质的移动光泽。返回会回到原来的展区与搜索结果。移出展位仅改变陈列，介绍页的「停止使用」经确认后会将卡片移出点亮列表和展位，停止本柜计费，保留个性化设置。

[查看 Gemini 从灰白基础卡到 AI Ultra 的实机动画](docs/lighting-preview.webp)

## 找卡、界面语言与声音

卡片总览按用途筛选。例如 Microsoft 365 与 WPS 同属办公学习，Claude 与通义同属人工智能，Costco 与山姆同属电商生活。跨用途的卡片可以从多个分类找到，点亮和计费各只算一次。中英文名称、别名和会员档位都可用于搜索。

页头和赏卡页均可选择 **中文 / English**。切换语言时会保留当前卡片、背面、待确认的档位、搜索词、展位及账单。已有收藏首次升级沿用中文，新建收藏跟随浏览器语言。界面、卡册说明、权益、侧光暗字和换档提示随设置翻译，个人输入的昵称保留原文。

**音效**旁的滑块可调音量，扬声器可一键静音。第一次点击或按键后，移动鼠标划过交互卡面即可听到拉丝金属、冷光镭射、炫彩箔、水晶和电子墨水纸的不同声音；移动越快，擦声越明显。翻面有短促掠声，点亮时在闪光处响三音，升级的和音逐级升高，降级则逐级回落。光标停住，擦声会消退。确认档位才会播放仪式，跳过会同时收声。所有音色由 Web Audio 在本机合成。 [看展柜取卡、翻面和换档的有声实录](docs/card-sound-preview.mp4)

## v1.7 收录的 23 张卡

微软四片磨砂亚克力、1Password 的机械号码盘、Kindle 的哑光墨纸、Suno 的随动频谱与 Vercel 的白色三角采用各自的画版。Twitch 可记录频道订阅月数，也能叠加 Turbo。可在[本版卡片与定价手册](docs/memberships-1.7.md)查到 084–106 的完整清单、档位与价格依据。

上一批的 Claude、Netflix、GitHub、Figma、主机与语言学习卡亦可在相应分类找到。GitHub 可记录贡献次数，Netflix 的 Premium 4K 带有 Dolby Vision 票签。[此前的 20 款应用与彩蛋](docs/world.md)

## 运动、理财与 AI 创作

在 Keep 卡把累计里程从 500 调到 501 公里，奖牌会镀上紫金炫彩，月费保持原值。在同花顺赏卡页切换「今日行情」，两个面会在赤红金与翡翠冷绿之间切换。豆瓣的电影数、小宇宙的收听时长和铁路畅行星级也能改变卡面。

v1.5 的 13 张 AI 卡与 ChatGPT、DeepSeek、Kimi、豆包同柜展出。元宝可切换双引擎徽记，海螺使用随角度变色的母贝，TRAE 在侧光下显出代码，Manus 保留黑白排版。全部新增卡、价格依据与触发条件见[扩展收藏手册](docs/expansion.md)。

## 数字人生系列

从「卡片总览」打开一张 QQ 卡，切到 SVIP，改成你当年的昵称，选一枚太阳或皇冠。红名和四色钻会同时出现在卡面上。在淘宝卡上拖动淘气值、给美团卡录入第 301 单，也会改变卡面的雕纹或徽章。不同身份、参考月费和触发条件见[数字人生档位与彩蛋手册](docs/digital-life.md)。较早的六款国内应用仍可查阅[会员定价与卡面说明](docs/memberships.md)。

- **侧光暗字**藏在每张卡正面上方。静看时字迹透明，在介绍或赏卡页把鼠标移向卡面右上角并稍作停留，荧光字才会显影。键盘用户可用 Tab 聚焦卡面，按住 L 模拟同一角度，松开即收光。
- **展柜勋章**随六个展位即时点亮。比如同时陈列百度网盘与夸克网盘，柜顶就会亮起「数字仓鼠囤积大师」。消费组合另看淘宝、京东的具体档位。四种组合都列在手册中。
- **账单金额**可在提供「填写实付月费」的档位介绍页修改，保存后卡面、背面和仪表盘同步更新。公开资料无法确认月价的档显示「待填写」，已知小计与待填卡数分开显示。选中已填写的档位可恢复参考价。
- **身份与订阅**各自记录。支付宝成长等级和 Steam、DeepSeek 的使用身份均为零月费。起点的打赏头衔可与读书会员并存，保留订阅时只计一份阅读月费。
- **品牌反光**由注册表的 `opticalTint` 控制。冷光镭射、炫彩箔和水晶折光在正反面均带有应用色，镀银和镀金保留固定金属色。

## 会员卡

**哔哩哔哩**的会员档位与账号等级独立保存。在介绍页或赏卡页可选择 Lv.1–6，卡框顶部会显示当前等级。旧收藏首次升级时从 Lv.1 开始。

| 档位 | 人民币月费 | Lv.1–3 | Lv.4 | Lv.5 | Lv.6 |
| --- | ---: | --- | --- | --- | --- |
| Free | ¥0 | 镀银 | 镀金 | 镀金 | 镀金，双侧玫瑰雕花 |
| 大会员 | ¥15 | 冷光镭射 | 冷光镭射 | 炫彩镭射 | 炫彩镭射 |

**网易云音乐**使用唱片卡面。Free 是镀银（¥0/月），VIP 是冷光镭射（¥15/月），SVIP 是炫彩镭射（¥30/月）。

以上定价按本收藏柜的配置。人民币卡背先显示人民币月费，再按固定汇率折算美元。切换 B 站账号等级只改变卡面。付费介绍使用「你是尊贵的哔哩哔哩大会员」「你是尊贵的网易云音乐 SVIP 会员」等称谓。

## ChatGPT 范例卡与金额

| 档位 | 美元 / 月 | 材质 | 特殊效果 |
| --- | ---: | --- | --- |
| Free | 0 | silver | 拉丝钛银与柔和反光带 |
| go | 8 | holo | 蚀刻几何与冷光扫射 |
| plus | 20 | prismatic | 全息光谱与星尘箔 |
| Pro | 100 | crystal | 水晶玻璃、顶部分光切面与悬浮雕纹 |
| Pro200 | 200 | crystal | 双层边框与顶部 Pro200 标识 |
| Pro500 | 500 | crystal | 专属边框、Pro500 标识与彩虹水晶光晕 |

定价均为原型配置。仪表盘只汇总已确认点亮的卡片及其当前订阅。展位计数只统计正在陈列的卡片。调整陈列位置会保留原有月费与会员设置。采用固定的收藏换算 **US$1 = 人民币 ¥6.60 = 日元 JP¥150**。Pixiv 保留日元原价，按仪表盘选定的美元或人民币显示折合额。汇率常量在 `src/types/card.ts`。钢印是用户自行切换的收藏标记。

## 新增一张软件卡的三步接入指南

1. **编写卡面。** 在 `src/cards/NotesCardArt.tsx` 新建组件，接收 `CardArtProps`。以下用一张笔记软件示例卡演示接入。

   ```tsx
   import type { CardArtProps } from '../types/card'

   export function NotesCardArt({ card, tier, price }: CardArtProps) {
     return <>
       <div className="card-engraved-border" />
       <div className="card-top depth-text"><b>NOTES</b><span>NO. {card.serial}</span></div>
       <div className="coin-layer depth-symbol">
         <svg viewBox="0 0 100 100" width="80%" fill="none" stroke="currentColor" strokeWidth="2">
           <path d="m24 20 44-5 12 10v52l-48 7-8-8zM32 29l48-4M32 29v55" />
           <path d="m41 42 28-4m-28 13 28-4m-28 13 18-2" />
         </svg>
       </div>
       <div className="card-lettering depth-text">
         <small>NOTEBOOK SERIES</small><strong>{card.name}</strong>
         <div><span>{tier.name}</span><span>{price} / MO</span></div>
       </div>
     </>
   }
   ```

2. **填写配置。** 在 `src/data/cards.ts` 导入卡面，写好独立配置，放在 `cards` 数组之前。卡片 ID 在注册表内唯一，每张卡至少包含一个档位，`defaultTier` 对应已有的档位 ID。美元原价填 `monthlyUSD`，人民币原价可使用 `...monthlyCNY(15)` 并从 `src/types/card.ts` 导入 `monthlyCNY`。`collection` 决定展区。`alsoIn` 可为同一张卡增加另一个分类入口。纯收费产品可以用 `unsubscribed()` 提供月费为零的初始收藏状态。`category` 写入 AI 的任一已注册方向即可进入相应子分类。`aliases` 支持旧名或简称搜索。`uv` 是侧光暗字，支持按档位、等级或属性返回文字。`attributes` 声明数字、滑块、文字或可选标识，`attributeSurface` 可根据属性改变镀层或材质。可选的 `opticalTint` 设置镭射与水晶的品牌光色，`discoveryHint` 给出卡面微雕的线索。`billing` 和 `benefit` 分别记录价格来源和档位权益。注册表也可选配 `levels`，通过账号等级覆盖材质、镀层、边框和卡面花纹，例子见哔哩哔哩配置。

   ```ts
   import { NotesCardArt } from '../cards/NotesCardArt'

   const notes: CardDefinition = {
     id: 'notes', name: 'Notes', issuer: 'Notes', category: '笔记',
     serial: '107', collection: '办公学习', uv: '这一页藏着灵感。',
     theme: '#a9ba9d', defaultTier: 'free', Art: NotesCardArt,
     tiers: [{ id: 'free', name: 'Free', monthlyUSD: 0, material: 'silver' }],
   }
   ```

3. **注册并陈列。** 把 `notes` 加入 `cards` 数组，将新增的中文文案与英文译文放入 `src/i18n/` 已导入的词表；卡面内的文字可通过 `useLocale().t()` 呈现。开发模式会更新总览，桌面离线版需重新执行 `npm run build`。在「卡片总览」确认点亮，再从点亮列表选择展位陈列。介绍页、月费背面、档位切换、汇率与倾角交互会自动使用这份配置。

## 分层结构

```text
src/
  types/card.ts                    卡片契约、材质与货币换算
  data/cards.ts                    卡片注册表、既有软件和系列入口
  data/life/                       社交生活、阅读影音与科技各卡配置
  data/expansion/                  体育理财、影音出行与 AI 三组扩展卡
  data/world/                      v1.6 收录的软件、美元参考价与主题分类
  cards/world/                     v1.6 系列的独立画版与光学细节
  data/additions/                  v1.7 的 23 张卡、独立加项与日元原价
  cards/additions/                 本版画版与动态雕纹
  i18n/                            中英语言设置与文案
  audio/cardSound.ts               材质摩擦、翻面与确认仪式的本地合成音效
  data/catalog.ts                  软件、别名、档位搜索与分类
  cards/expansion/                 扩展系列的独立画版与动态雕纹
  data/attributes.ts               属性默认值、边界与存档恢复
  data/honors.ts                   六展位组合勋章规则
  cards/editions/                  各应用独立的矢量画版与材质分层
  cards/ChatGPTCardArt.tsx         ChatGPT 专属排版与环形雕纹
  cards/BilibiliCardArt.tsx        电视铭章与玫瑰版雕花
  cards/MusicCardArt.tsx           网易云唱片与唱臂雕纹
  cards/EngravingInks.tsx          实物雕纹渐变和可显影的矢量图层
  cards/IqiyiCardArt.tsx 等        六款国内应用各自的矢量画版
  cards/engraving.ts               五瓣结的参数化矢量母版与导出函数
  cards/artwork/                   预先渲染的透明雕纹，供首次切卡快速显示
  components/HoloCardEngine.tsx    弹簧倾角、统一光源、厚度与双面旋转
  components/CrystalOptics.tsx     水晶玻璃切面、色散与焦散光场
  components/EditionReveal.tsx     点亮、换档时的一次性旋转与分光爆发
  components/CardBack.tsx          当前档位的双币月费背面
  components/Cabinet.tsx           六展位、总览与选卡操作
  components/CardExperience.tsx    会员介绍与赏卡
  components/AttributeControls.tsx 账号属性与独立订阅叠加
  components/CabinetHonors.tsx     展柜组合勋章
  components/materials.css         四种材质的视觉实现
  hooks/useGyroscope.ts            传感器授权、校准与横竖屏坐标
  hooks/useVault.ts                收藏状态、恢复与订阅总额
  App.tsx                          页面与导航
```

调整五瓣结的几何参数后，可在开发页面的浏览器控制台运行 `await (await import('/src/cards/engraving.ts')).saveEngraving('glass')`，将导出的同名图像放回 `src/cards/artwork/`。银色版本使用 `metal` 参数。卡面排版、环形线刻和随倾角移动的折光继续实时绘制。

## 设备与本地收藏

电脑可用鼠标或键盘赏卡，手机支持触摸与运动传感器。两端均遵循系统减少动态效果设置。

- 点亮状态、展位顺序、币种、每张卡的档位、账号等级、昵称、信用分等卡面属性、起点阅读订阅、钢印和按档位填写的实付月费保存在当前来源的 `localStorage`，键名为 `cyber-card-vault:v2`。第一次升级时会读取同一入口的 `cyber-card-vault:v1` 记录，恢复旧档位、币种和钢印，并保留旧键。升级 v1.5 时，原展位、主动改过的档位、属性、钢印或实付记录会恢复为已点亮。仅在旧总览中存在的默认记录仍待点亮。浏览器、端口、直接打开文件与 HTTP 地址各自有独立的存储行为。建议日常使用固定入口。存储不可用时仍可使用当前页面，页脚显示「当前浏览器无法保存」。清除站点数据后将恢复初始收藏。
- 语言与音量也记录在当前浏览器，分别使用 `cyber-card-vault:language` 和 `cyber-card-vault:sound`。
- 所有美术在本地生成，无需账号、API 密钥、交易记录或外部图片服务。

## 许可

项目采用 MIT 许可，见 [LICENSE](LICENSE)。第三方依赖的许可随交付版保存在 [THIRD-PARTY-LICENSES.txt](public/THIRD-PARTY-LICENSES.txt)。本项目为独立收藏原型，品牌名称与商标属于相应权利人。
