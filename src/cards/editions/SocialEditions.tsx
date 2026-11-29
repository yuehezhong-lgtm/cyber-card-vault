import { useLocale } from '../../i18n/locale'
import type { CardArtProps } from '../../types/card'
import { ArchivePrint } from '../ArchivePrint'
import { useEngravingInks } from '../EngravingInks'
import { RimTab, useDieId } from './RimTab'

const rankNames: Record<string, string> = { star: '星星', moon: '月亮', sun: '太阳', crown: '皇冠' }

function RankMark({ rank }: { rank: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      stroke="#87652e"
      strokeWidth="1.2"
      strokeLinejoin="round"
    >
      {rank === 'moon' ? (
        <path
          d="M17.9 2.8A9.9 9.9 0 1 0 21 17.1a9 9 0 0 1-9.5-13.6c2-1.2 4-1.3 6.4-.7Z"
          fill="#e9b94e"
        />
      ) : rank === 'sun' ? (
        <g fill="#fac751">
          {Array.from({ length: 8 }, (_, i) => (
            <path key={i} d="m12 1-1.2 3.5h2.4Z" transform={'rotate(' + i * 45 + ' 12 12)'} />
          ))}
          <circle cx="12" cy="12" r="6.1" />
        </g>
      ) : rank === 'crown' ? (
        <path d="m2 6 5.3 3.7L12 3l4.7 6.7L22 6l-2.4 12H4.4Zm2.9 14h14.2" fill="#f3c04b" />
      ) : (
        <path
          d="m12 1.7 3.1 6.5 7.1 1-5.1 5.1 1.3 7.2L12 18l-6.4 3.5 1.2-7.2-5.1-5.1 7.1-1Z"
          fill="#f3c04b"
        />
      )}
    </svg>
  )
}

const diamondColors = ['#ec5862', '#e8b249', '#4eb985', '#669ee5']

export function QQCardArt(props: CardArtProps) {
  const { t: tr } = useLocale()
  const ink = useEngravingInks()
  const id = useDieId()
  const rank = String(props.attributes?.rank ?? 'star')
  const savedName = String(props.attributes?.nickname || '企鹅收藏家')
  const nickname = savedName === '企鹅收藏家' ? tr(savedName) : savedName
  const noble = props.tier.id === 'svip' || props.tier.id === 'big'
  const nameWidth = Math.min(11, 117 / Math.max(1, Array.from(nickname).length))
  return (
    <ArchivePrint
      {...props}
      series="PENGUIN · CONTACT PLATE"
      etchedBackdrop={false}
      ornament={
        <RimTab
          kind="qq-rank"
          description={tr('QQ 等级图标 {rank}', { rank: tr(rankNames[rank] ?? '星星') })}
        >
          <RankMark rank={rank} />
        </RimTab>
      }
    >
      {ink.defs}
      <defs>
        <linearGradient id={id + '-coat'} x1=".12" x2=".9" y1=".1" y2="1">
          <stop stopColor="#7896a3" />
          <stop offset=".22" stopColor="#283a48" />
          <stop offset=".68" stopColor="#14212b" />
          <stop offset="1" stopColor="#4c606d" />
        </linearGradient>
        <linearGradient id={id + '-scarf'} x1="0" x2="1" y1="0" y2=".8">
          <stop stopColor="#ad333b" />
          <stop offset=".35" stopColor="#f47869" />
          <stop offset=".56" stopColor="#c64246" />
          <stop offset="1" stopColor="#8d252e" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="currentColor" opacity=".36">
        <ellipse cx="99" cy="85" rx="67" ry="55" strokeWidth=".65" />
        <ellipse cx="99" cy="85" rx="70" ry="58" strokeWidth=".75" strokeDasharray=".8 3.8" />
        <path d="M20 49V34h17m129 94h15v-15M22 85h15m129 0h12" strokeWidth="1" />
      </g>
      <g strokeLinejoin="round" strokeLinecap="round">
        <path
          d="M68 116c-2 9-11 8-12 15 1 4 24 6 34-2l1-9m24-2c3 8 14 5 18 12 1 5-20 8-35 1l-1-11"
          fill="#deb464"
          stroke="#805a35"
          strokeWidth="1.5"
        />
        <path
          d="M66 77c-7 2-18 20-20 32-.6 6 7 8 13 1l10-12m62-20c10 2 17 15 21 27 1.3 6-3.4 9-8.2 4.2l-13-13"
          fill={'url(#' + id + '-coat)'}
          stroke="#24323e"
          strokeWidth="1.5"
        />
        <path
          d="M65 76c-1-28 14-47 35-47 23 0 37 21 35 49 8 17 5 37-4 46-10 10-49 14-66 1-12-10-12-29 0-49Z"
          fill={'url(#' + id + '-coat)'}
          stroke={ink.edge}
          strokeWidth="2.5"
        />
        <path
          d="M77 81q23-16 45 1c9 8 13 23 10 34-4 12-25 15-38 14-14-1-27-5-29-16-2-12 3-24 12-33Z"
          fill="#dee7e5"
          stroke={ink.edge}
          strokeWidth="1.4"
        />
        <ellipse cx="89" cy="58" rx="6.2" ry="9.5" transform="rotate(9 89 58)" fill="#f2efe4" />
        <ellipse cx="108" cy="58" rx="6" ry="9.2" transform="rotate(-6 108 58)" fill="#f2efe4" />
        <ellipse cx="91" cy="60" rx="2.5" ry="4.3" fill="#202a31" />
        <ellipse cx="106" cy="60" rx="2.6" ry="4.2" fill="#202a31" />
        <path
          d="M82 73q15-13 33-2c-7 7-20 9-33 2Z"
          fill="#dca454"
          stroke="#86693f"
          strokeWidth=".95"
        />
        <path
          d="M66 79q29 9 66-4l3 9q-37 15-68 4Z"
          fill={'url(#' + id + '-scarf)'}
          stroke="#82323b"
          strokeWidth="1.6"
        />
        <path
          d="m78 89 12 2-8 19-14-3Z"
          fill={'url(#' + id + '-scarf)'}
          stroke="#82323b"
          strokeWidth="1.3"
        />
        <path
          d="m71 104 11 3m-3-3-6-2m-6-20c18 4 34 5 56-1"
          fill="none"
          stroke="#f5afa0"
          strokeWidth="1.1"
        />
      </g>
      {noble && (
        <g className="qq-prism-set" aria-label={tr('红钻、黄钻、绿钻、蓝钻')}>
          {diamondColors.map((color, i) => (
            <g
              key={color}
              transform={
                'translate(' + (145 + (i % 2) * 13) + ' ' + (35 + Math.floor(i / 2) * 11) + ')'
              }
            >
              <path
                d="m0 0 2.3-3.3h5.6L10.4 0l-5.2 5.6Z"
                fill={color}
                stroke="#f5f0df"
                strokeWidth=".65"
              />
              <path
                d="m0 0 10.4 0M2.3-3.3l2.9 8.9 2.7-8.9"
                stroke="#fff8df"
                fill="none"
                strokeWidth=".55"
              />
            </g>
          ))}
        </g>
      )}
      <g transform="translate(99 149)">
        <path d="m-64 0 5-8H59l5 8-5 8H-59Z" fill={ink.alloy} stroke={ink.edge} strokeWidth="1.2" />
        <path d="M-58-5H58" stroke="var(--relief-light)" strokeWidth=".55" />
        <text
          data-feature="qq-nickname"
          textAnchor="middle"
          y="3.9"
          fill={noble ? '#e52240' : '#29373d'}
          fontSize={nameWidth}
          fontWeight="740"
        >
          {nickname}
        </text>
      </g>
    </ArchivePrint>
  )
}

export function AlipayCardArt(props: CardArtProps) {
  const { t: tr } = useLocale()
  const ink = useEngravingInks()
  const id = useDieId()
  const score = Number(props.attributes?.sesame ?? 650)
  const jade = score >= 750
  return (
    <ArchivePrint
      {...props}
      series="SESAME · GROWTH INDEX"
      etchedBackdrop={false}
      ornament={
        <RimTab kind={jade ? 'sesame-score sesame-jade' : 'sesame-score'}>
          <i className="sesame-lamp" />
          {tr('芝麻信用分')} <b>{score}</b>
        </RimTab>
      }
    >
      {ink.defs}
      <defs>
        <radialGradient id={id + '-halo'}>
          <stop stopColor="#4fd5a3" stopOpacity=".62" />
          <stop offset=".63" stopColor="#51d6a9" stopOpacity=".24" />
          <stop offset="1" stopColor="#4ee7ab" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id + '-stone'} x1=".15" y1="0" x2=".8" y2="1">
          <stop stopColor={jade ? '#d4f9df' : '#d0e9ea'} />
          <stop offset=".32" stopColor={jade ? '#6bb99d' : '#6fafa9'} />
          <stop offset=".74" stopColor={jade ? '#267f67' : '#376e83'} />
          <stop offset="1" stopColor={jade ? '#8be3bc' : '#8cc4d8'} />
        </linearGradient>
      </defs>
      {jade && (
        <ellipse
          data-feature="sesame-glow"
          cx="101"
          cy="94"
          rx="83"
          ry="69"
          fill={'url(#' + id + '-halo)'}
        />
      )}
      <g stroke="currentColor" fill="none" opacity=".45">
        <path d="M33 96a65 65 0 0 1 126-23m-12 68a66 66 0 0 1-92 2" strokeWidth=".8" />
        <path d="M31 105a70 70 0 1 1 125 36" strokeWidth=".65" strokeDasharray="1 3.3" />
        {Array.from({ length: 28 }, (_, i) => (
          <path
            key={i}
            d={i % 3 === 0 ? 'M99 22v6' : 'M99 22v2.6'}
            transform={'rotate(' + (-114 + i * 8) + ' 99 92)'}
            strokeWidth={i % 3 === 0 ? '1.1' : '.6'}
          />
        ))}
      </g>
      <ellipse
        cx="100"
        cy="103"
        rx="74"
        ry="17"
        transform="rotate(-16 100 103)"
        fill="none"
        stroke={ink.edge}
        strokeWidth="2.2"
      />
      <g strokeLinejoin="round">
        <path
          d="M99 28c21 24 37 45 36 68-1 22-15 39-37 43-25-4-39-25-37-46 2-20 19-43 38-65Z"
          fill={'url(#' + id + '-stone)'}
          stroke={ink.edge}
          strokeWidth="2.6"
        />
        <path
          d="m99 30-9 39-26 20Zm0 0 18 39-5 28-22-28Zm-35 59 26-20-12 39Zm26-20 22 28-14 39-20-28Z"
          fill={ink.alloy}
          opacity=".76"
        />
        <path
          d="m99 30 22 57 12 7-16-25Zm-21 78 20 28-30-26Zm34-11 21-3-8 24-27 18Z"
          fill={'url(#' + id + '-stone)'}
        />
        <path
          d="m99 30-9 39-26 20 14 19 20 28 14-39 21-3-16-25Zm-9 39 22 28 5-28m-39 39 12-39"
          fill="none"
          stroke="#e2f5dc"
          opacity=".75"
          strokeWidth=".9"
        />
      </g>
      <path
        d="M31 121c13 18 98-2 135-30l2 2c-37 34-125 55-137 34Z"
        fill={ink.alloy}
        stroke={ink.edge}
        strokeWidth="1.2"
      />
      <path
        d="m153 99 13-9-4 7"
        fill="none"
        stroke={jade ? '#81f4c0' : '#b0e9f4'}
        strokeWidth="1.6"
      />
      <path d="M73 152h48m-39 3h28" stroke="currentColor" opacity=".35" strokeWidth=".75" />
    </ArchivePrint>
  )
}

const trends = ['周末去哪儿', '今晚吃什么', '猫又上班了']

export function WeiboCardArt(props: CardArtProps) {
  const { t: tr } = useLocale()
  const ink = useEngravingInks()
  const id = useDieId()
  const badge = String(props.attributes?.badge ?? 'orange')
  const badgeName = badge === 'crown' ? '皇冠' : badge === 'gold' ? '金 V' : '橙 V'
  return (
    <ArchivePrint
      {...props}
      series="PUBLIC SIGNAL · TREND INDEX"
      etchedBackdrop={false}
      ornament={
        <RimTab kind={'weibo-' + badge}>
          {badge === 'crown' ? (
            <RankMark rank="crown" />
          ) : (
            <svg viewBox="0 0 22 22" aria-hidden="true">
              <path
                d="m11 1 2 1.5 3-.1 1.4 2.4 2.6 1.3-.2 3 1.2 2-1.5 2 .1 3-2.5 1.6-1.3 2.5-2.7-.2-2.2 1.2-2-1.4-3 .1-1.5-2.5L2 15.9l.1-3L1 11l1.5-2-.1-3 2.5-1.5L6.3 2l2.7.2Z"
                fill={badge === 'gold' ? '#c4942c' : '#d16c31'}
              />
              <path
                d="m5.7 10.9 3.3 4.2 7.6-8.7"
                stroke="#fff4c8"
                fill="none"
                strokeWidth="2.35"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
          {tr(badgeName)}
        </RimTab>
      }
    >
      {ink.defs}
      <defs>
        <linearGradient id={id + '-lacquer'} x1=".15" y1="0" x2=".85" y2="1">
          <stop stopColor="#f7b88c" />
          <stop offset=".31" stopColor="#d7745a" />
          <stop offset=".66" stopColor="#a74642" />
          <stop offset="1" stopColor="#672e37" />
        </linearGradient>
        <clipPath id={id + '-feed'}>
          <rect x="25" y="35" width="149" height="112" rx="2" />
        </clipPath>
      </defs>
      <g clipPath={'url(#' + id + '-feed)'} data-feature="trending-feed">
        <g className="weibo-list-rail">
          <g
            className="weibo-list-motion"
            fill="currentColor"
            opacity=".47"
            fontFamily="'Microsoft YaHei', sans-serif"
            fontSize="4.6"
          >
            {Array.from({ length: 11 }, (_, i) => (
              <g key={i} transform={'translate(27 ' + (37 + i * 18) + ')'}>
                <text x="0" y="8">
                  {String((i % 3) + 1).padStart(2, '0')}
                </text>
                <text x="114" y="8">
                  {tr(trends[i % 3])}
                </text>
                <path
                  d="M0 12h145M7 7h17m2 0h10"
                  stroke="currentColor"
                  strokeWidth=".55"
                  fill="none"
                />
              </g>
            ))}
          </g>
        </g>
      </g>
      <g strokeLinejoin="round">
        <path
          d="M42 94c11-26 42-46 61-43 9 2 9 10 5 18 22-9 36-3 31 11 13 4 20 13 16 25-7 22-51 42-86 37-36-4-44-24-27-48Z"
          fill={'url(#' + id + '-lacquer)'}
          stroke={ink.edge}
          strokeWidth="2.6"
        />
        <path
          d="M43 97c10-22 34-39 55-41m16 18q16-6 20-1"
          fill="none"
          stroke="#ffd3b2"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <ellipse
          cx="93"
          cy="108"
          rx="42"
          ry="25"
          transform="rotate(-15 93 108)"
          fill={ink.alloy}
          stroke="#793e3c"
          strokeWidth="2"
        />
        <ellipse
          cx="93"
          cy="108"
          rx="33"
          ry="19.8"
          transform="rotate(-15 93 108)"
          fill="none"
          stroke="#b68168"
          strokeWidth=".8"
        />
        <ellipse
          cx="92"
          cy="108"
          rx="20"
          ry="15"
          transform="rotate(-23 92 108)"
          fill={ink.enamel}
          stroke={ink.edge}
          strokeWidth="1.75"
        />
        <ellipse cx="89" cy="110" rx="6" ry="4.5" transform="rotate(-23 89 110)" fill="#f3efdd" />
        <circle cx="100" cy="104" r="2.25" fill="#e8c8a3" />
        <g fill="none" strokeLinecap="round">
          <path
            d="M128 36a29 29 0 0 1 37 31m-36-20a18 18 0 0 1 25 19"
            stroke={ink.edge}
            strokeWidth="6.9"
          />
          <path
            d="M128 35a29 29 0 0 1 37 31m-36-20a18 18 0 0 1 25 19"
            stroke="#d39b68"
            strokeWidth="3.5"
          />
          <path d="M130 34q12-2 21 4m-21 7q7-1 12 2" stroke="#f1d1a7" strokeWidth=".95" />
        </g>
      </g>
    </ArchivePrint>
  )
}
