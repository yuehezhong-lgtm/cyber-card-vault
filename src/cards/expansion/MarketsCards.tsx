import { useLocale } from '../../i18n/locale'
import type { CardArtProps } from '../../types/card'
import { ArchivePrint } from '../ArchivePrint'
import { PlateCaption, RimBand, useDieId } from './SportsPrint'

// Stock prints are fixed local illustrations. The same market control drives their foil.
const candleSeries = [119, 111, 115, 103, 96, 100, 88, 92, 79, 72, 83, 68, 63, 70, 57, 49, 54, 40]
function CandleStrip({ bear, shadow = false }: { bear: boolean; shadow?: boolean }) {
  return (
    <g data-feature={shadow ? undefined : 'market-candles'}>
      {candleSeries.map((value, i) => {
        const close = bear ? 158 - value * 0.76 : value
        const openBase = i ? candleSeries[i - 1] : value + 5
        const open = bear ? 158 - openBase * 0.76 : openBase
        const x = 31 + i * 7.7
        const hi = Math.min(open, close)
        const lo = Math.max(open, close)
        const rise = close < open
        const line = shadow
          ? 'currentColor'
          : bear
            ? rise
              ? '#bdcfa6'
              : '#64d4a9'
            : rise
              ? '#e99467'
              : '#d6b69b'
        return (
          <g key={x} stroke={line} strokeWidth="1">
            <path d={'M' + x + ' ' + (hi - 2.5 - (i % 3) * 1.5) + 'V' + (lo + 3 + (i % 4))} />
            <rect
              x={x - 1.85}
              y={hi}
              width="3.7"
              height={Math.max(2, lo - hi)}
              fill={rise && !shadow ? line : shadow ? 'none' : '#243730'}
            />
          </g>
        )
      })}
    </g>
  )
}

export function THSCardArt(props: CardArtProps) {
  const { t: tr } = useLocale()
  const id = useDieId()
  const bear = props.attributes?.market === 'bear'
  const accent = bear ? '#82d9b0' : '#e59a67'
  const light = bear ? '#c1f2cf' : '#f9d39b'
  return (
    <ArchivePrint {...props} series="HITHINK · MARKET TAPESTRY" etchedBackdrop={false}>
      <defs>
        <linearGradient id={id + '-glass'} x1="0%" y1="0%" x2="94%" y2="98%">
          <stop stopColor={bear ? '#324e45' : '#4c403a'} />
          <stop offset=".42" stopColor={bear ? '#142d2f' : '#2d282b'} />
          <stop offset=".83" stopColor={bear ? '#214039' : '#44332f'} />
          <stop offset="1" stopColor={bear ? '#648b71' : '#99725a'} />
        </linearGradient>
        <linearGradient id={id + '-rail'} x1="0%" y1="5%" x2="96%" y2="89%">
          <stop stopColor={accent} />
          <stop offset=".45" stopColor="#c1c1b3" />
          <stop offset=".55" stopColor={bear ? '#365e50' : '#80604d'} />
          <stop offset="1" stopColor={light} />
        </linearGradient>
        <linearGradient id={id + '-ink'} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop stopColor={accent} stopOpacity=".27" />
          <stop offset="1" stopColor={accent} stopOpacity=".015" />
        </linearGradient>
        <clipPath id={id + '-window'}>
          <rect x="27" y="42" width="144" height="87" rx="2" />
        </clipPath>
      </defs>
      <g
        data-feature="scenario-terminal"
        data-scenario={bear ? 'bear' : 'bull'}
        strokeLinejoin="round"
      >
        <g opacity=".33" transform="rotate(-6 100 85)" fill="none" stroke="currentColor">
          <path d="M14 68h174m-170 27h166m-159 24h157" strokeWidth=".55" strokeDasharray="1.5 3" />
          <g transform="translate(-3 -19)">
            <CandleStrip bear={bear} shadow />
          </g>
        </g>
        <path
          d="m20 41 9-10h134l15 9v87l-8 10H30l-10-7Z"
          fill={'url(#' + id + '-rail)'}
          stroke={bear ? '#537267' : '#826759'}
          strokeWidth="1.1"
        />
        <path
          d="m24 42 9-7h129l12 7v84l-7 7H33l-9-6Z"
          fill={'url(#' + id + '-glass)'}
          stroke={light}
          strokeWidth=".75"
        />
        <g fill="none" stroke={accent} opacity=".37" strokeWidth=".55">
          <path
            d="M28 59h142m-142 16h142m-142 16h142m-142 16h142m-142 16h142M46 45v82m22-82v82m23-82v82m23-82v82m23-82v82m23-82v82"
            strokeDasharray="1 2"
          />
        </g>
        <g clipPath={'url(#' + id + '-window)'} className="sf-candle-motion">
          <path
            d={
              bear
                ? 'M26 65 38 71 53 68 68 79 83 83 98 76 112 89 127 93 141 102 156 108 173 118v13H26Z'
                : 'M26 124 38 116 53 113 68 104 83 97 98 89 113 81 128 73 143 68 157 59 173 50v81H26Z'
            }
            fill={'url(#' + id + '-ink)'}
          />
          <CandleStrip bear={bear} />
          <path
            d={
              bear
                ? 'M29 70q15-2 27 3t20 7 23 3 24 9 27 10 22 13'
                : 'M29 120q15-2 25-9t22-10 23-12 24-11 27-13 22-14'
            }
            fill="none"
            stroke={light}
            strokeWidth=".8"
            strokeDasharray="2.9 1.8"
          />
        </g>
        <g fill={light} fontFamily="Consolas,monospace" fontSize="3.75" letterSpacing=".65">
          <text x="31" y="41.6">
            {bear ? 'SCENE 02 / DOWNTREND' : 'SCENE 01 / LIMIT UP'}
          </text>
          <text x="166" y="129" textAnchor="end">
            DEMO K-LINE
          </text>
        </g>
        {[
          [24, 44],
          [174, 45],
          [24, 125],
          [172, 127],
        ].map(([x, y]) => (
          <circle key={x + '-' + y} cx={x} cy={y} r="1" fill={light} />
        ))}
        <path
          d="M54 139h92m-65 3h38"
          fill="none"
          stroke="currentColor"
          opacity=".52"
          strokeWidth=".8"
        />
      </g>
      <PlateCaption y={155}>
        {tr(bear ? '关灯吃面' : '涨停全红')} · {tr('本地行情情景')}
      </PlateCaption>
    </ArchivePrint>
  )
}

export function XueqiuCardArt(props: CardArtProps) {
  const { t: tr } = useLocale()
  const id = useDieId()
  const badge = String(props.attributes?.badge ?? 'none')
  const award = badge === 'veteran' ? '十年老股民' : badge === 'creator' ? '实盘大V' : ''
  return (
    <ArchivePrint
      {...props}
      series="XUEQIU · THE INVESTOR JOURNAL"
      etchedBackdrop={false}
      ornament={
        award ? (
          <RimBand variant="column">
            <span>✦</span>
            {tr(award)}
            <span>✦</span>
          </RimBand>
        ) : undefined
      }
    >
      <defs>
        <linearGradient id={id + '-paper'} x1="0%" y1="15%" x2="93%" y2="96%">
          <stop stopColor="#c2cede" />
          <stop offset=".18" stopColor="#f1f1e6" />
          <stop offset=".63" stopColor="#e5e8e2" />
          <stop offset="1" stopColor="#bcc4cc" />
        </linearGradient>
        <linearGradient id={id + '-blue'} x1="8%" y1="2%" x2="89%" y2="96%">
          <stop stopColor="#91aec8" />
          <stop offset=".38" stopColor="#446286" />
          <stop offset=".82" stopColor="#233c5b" />
          <stop offset="1" stopColor="#6e91b0" />
        </linearGradient>
        <pattern id={id + '-stipple'} width="2.5" height="2.5" patternUnits="userSpaceOnUse">
          <circle cx=".8" cy=".6" r=".36" fill="#dce5e8" opacity=".77" />
        </pattern>
        <clipPath id={id + '-orb'}>
          <circle cx="77" cy="101" r="22" />
        </clipPath>
      </defs>
      <g data-feature="investor-journal" transform="rotate(-6 100 83)" strokeLinejoin="round">
        <path
          d="m49 25 106 4v108q-6 6-11 7l-98-4Z"
          fill="#657c93"
          stroke="#4c6275"
          strokeWidth="1.4"
        />
        <path d="m49 25 101 3v109l-5 4-99-4Z" fill="#c0c9cc" stroke="#8799a5" strokeWidth="1" />
        <path
          d="m47 25 101 1v110H47Z"
          fill={'url(#' + id + '-paper)'}
          stroke="#8a9aa2"
          strokeWidth="1.25"
        />
        <path d="M47 27h3v108h-3z" fill="#a6b6be" />
        <path d="M151 32v100m-3-9v12l-3 3" stroke="#f1efdf" strokeWidth=".72" />
        <g fill="#284564">
          <text x="56" y="38" fontFamily="Consolas,monospace" fontSize="3.65" letterSpacing=".65">
            THE SNOWBALL JOURNAL
          </text>
          <text
            x="56"
            y="61"
            fontFamily="SimSun,'Microsoft Yahei',serif"
            fontWeight="bold"
            fontSize="20"
          >
            {tr('雪球')}
          </text>
          <text x="103" y="57.6" fontFamily="Georgia,serif" fontSize="12" fontStyle="italic">
            Journal
          </text>
        </g>
        <path d="M55 41h86m-86 24h86m-85 2h84" stroke="#59738c" strokeWidth=".65" />
        <text
          x="56"
          y="72.8"
          fill="#4a637a"
          fontFamily="Consolas,monospace"
          fontSize="3.3"
          letterSpacing=".7"
        >
          INDIVIDUAL INVESTOR · VOL.039
        </text>
        <circle
          cx="77"
          cy="101"
          r="22.6"
          fill={'url(#' + id + '-blue)'}
          stroke="#768ca2"
          strokeWidth=".9"
        />
        <g clipPath={'url(#' + id + '-orb)'}>
          <path d="m53 110 14-16 5 4 12-13 18 20v17H53Z" fill="#dde2df" />
          <path
            d="m65 99 2-5 5 4 12-13-3 11 5-3 5 6 1-5 11 14-12-5-8-3-11 8 2-7-12 10Z"
            fill="#92a6b9"
          />
          <path
            d="M52 120q12-16 27-15 14 1 24-10m-50 29q13-14 33-15 11-1 16-10"
            stroke="#6b88a4"
            strokeWidth=".8"
            fill="none"
          />
          <circle cx="77" cy="101" r="22" fill={'url(#' + id + '-stipple)'} />
        </g>
        <g fill="#526c81" fontFamily="Consolas,monospace" fontSize="3.4">
          <text x="106" y="82">
            CONTENTS
          </text>
          <text x="106" y="96">
            02 ／ FIELD
          </text>
          <text x="106" y="109">
            03 ／ NOTES
          </text>
        </g>
        <g stroke="#688198" strokeWidth=".65">
          <path d="M106 85h33m-33 3h27m-27 10h32m-32 3h22m-22 10h33m-33 3h23" />
        </g>
        <path d="M55 125h85m-85 3h40" stroke="#58758b" strokeWidth=".75" />
        <text
          x="140"
          y="131"
          textAnchor="end"
          fill="#425b72"
          fontFamily="Georgia,serif"
          fontSize="4.2"
          fontStyle="italic"
        >
          {props.tier.id === 'live'
            ? 'Portfolio'
            : props.tier.id === 'column'
              ? 'Subscriber’s Issue'
              : 'Community Issue'}
        </text>
      </g>
      <PlateCaption>INVESTOR’S JOURNAL · VOL. 039</PlateCaption>
    </ArchivePrint>
  )
}
