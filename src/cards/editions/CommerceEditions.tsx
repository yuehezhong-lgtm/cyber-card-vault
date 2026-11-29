import { useLocale } from '../../i18n/locale'
import type { CardArtProps } from '../../types/card'
import { ArchivePrint } from '../ArchivePrint'
import { useEngravingInks } from '../EngravingInks'
import { RimTab, useDieId } from './RimTab'

const securityThreads = Array.from({ length: 13 }, (_, wire) => {
  const points = Array.from({ length: 59 }, (_, index) => {
    const t = index / 58
    const a = t * Math.PI * 2
    const x = 135 + t * 72 + Math.sin(a * 2 + wire * 0.16) * (12 + t * 10)
    const y = 79 - t * 81 + Math.sin(a * 3 - wire * 0.12) * 12 + wire * 0.9
    return x.toFixed(2) + ' ' + y.toFixed(2)
  })
  return 'M' + points.join(' L')
})

function GoldThreads({ id }: { id: string }) {
  return (
    <svg
      className="tao-security-thread"
      data-feature="tao-gold-thread"
      viewBox="0 0 200 280"
      preserveAspectRatio="none"
      aria-hidden="true"
      fill="none"
    >
      <defs>
        <linearGradient id={id} x1="0" y1="1" x2="1" y2="0">
          <stop stopColor="#a37f3f" />
          <stop offset=".26" stopColor="#c3a363" />
          <stop offset=".46" stopColor="#ffebaa" />
          <stop offset=".61" stopColor="#b99554" />
          <stop offset=".85" stopColor="#edcf89" />
          <stop offset="1" stopColor="#ac8947" />
        </linearGradient>
      </defs>
      <g stroke={'url(#' + id + ')'} opacity=".83" strokeWidth=".62">
        {securityThreads.map((path, index) => (
          <path key={index} d={path} />
        ))}
        <g transform="translate(200 280) rotate(180)">
          {securityThreads
            .filter((_, index) => index % 2 === 0)
            .map((path, index) => (
              <path key={index} d={path} />
            ))}
        </g>
      </g>
    </svg>
  )
}

const eight = 'M0 0C-24-18-15-32-1-33 18-35 22-14 1-1L-2 1C-23 14-24 35-4 36 18 38 23 15 0 0Z'

export function TaobaoCardArt(props: CardArtProps) {
  const { t: tr } = useLocale()
  const ink = useEngravingInks()
  const id = useDieId()
  const score = Number(props.attributes?.taoqi ?? 600)
  const premium = props.tier.id === '88vip'
  return (
    <ArchivePrint
      {...props}
      series={premium ? '88VIP · BLACK LABEL' : 'TAOBAO · SHOPPER TAG'}
      etchedBackdrop={false}
      ornament={
        <>
          {score >= 1000 && <GoldThreads id={id + '-thread'} />}
          <RimTab kind="tao-score">
            {tr('淘气值')} <b>{score}</b>
          </RimTab>
          <div className="tao-imprint">{tr('88元买下整个阿里生态')}</div>
        </>
      }
    >
      {ink.defs}
      <defs>
        <linearGradient id={id + '-ribbon'} x1=".05" y1="0" x2=".92" y2="1">
          <stop stopColor="#9d793f" />
          <stop offset=".22" stopColor="#e7cb8a" />
          <stop offset=".37" stopColor="#fff0bc" />
          <stop offset=".54" stopColor="#b89962" />
          <stop offset=".75" stopColor="#e9cf94" />
          <stop offset="1" stopColor="#a57e42" />
        </linearGradient>
        <linearGradient id={id + '-leather'} x1="0" x2=".82" y1=".07" y2="1">
          <stop stopColor="#504940" />
          <stop offset=".24" stopColor="#252629" />
          <stop offset=".65" stopColor="#15191d" />
          <stop offset="1" stopColor="#3b3430" />
        </linearGradient>
      </defs>
      <g opacity=".38" stroke="currentColor" fill="none">
        <path d="M17 56V40h27m114 112h23v-16" strokeWidth=".9" />
        <path d="M26 142h22m106-101h18M24 146h12m123-109h11" strokeWidth=".55" />
      </g>
      {premium ? (
        <g transform="rotate(-7 100 95)" strokeLinejoin="round">
          <path
            d="m36 54 118-6 11 10-1 75-10 10-117 5-8-10 0-72Z"
            fill="#282925"
            stroke={ink.edge}
            strokeWidth="1.8"
          />
          <path
            d="m36 50 118-6 11 10-1 75-10 10-117 5-8-10 0-72Z"
            fill={'url(#' + id + '-leather)'}
            stroke={'url(#' + id + '-ribbon)'}
            strokeWidth="1.65"
          />
          <path
            d="m39 54 113-6 9 8-1 71-8 8-112 5-7-8V63Z"
            fill="none"
            stroke="#88784f"
            strokeWidth=".65"
          />
          <g transform="translate(79 87) skewX(-9)" fill="none" strokeLinecap="round">
            {[0, 37].map((x) => (
              <g key={x} transform={'translate(' + x + ')'}>
                <path d={eight} stroke="#090c10" strokeWidth="12" transform="translate(1 2)" />
                <path d={eight} stroke={'url(#' + id + '-ribbon)'} strokeWidth="9.2" />
                <path
                  d={eight}
                  stroke="#fce5ab"
                  opacity=".7"
                  strokeWidth="1.2"
                  transform="translate(-1 -1.5)"
                />
                <path d="M-8-6.1 10.2 6.7" stroke="#ab8549" strokeWidth="8.8" />
                <path d="M-9-7.2 9 5.4" stroke="#f4dfaa" strokeWidth="1.05" />
              </g>
            ))}
          </g>
          <g stroke="#d4ba7d" strokeWidth=".9" fill="none" strokeLinecap="round">
            <path d="M140 61q4 3 2 7m1-10q7 5 4 12" />
          </g>
          <path d="M40 126h18m67-4h25m-20 3h17" stroke="#af9763" strokeWidth=".75" />
        </g>
      ) : (
        <g transform="rotate(-9 100 94)" strokeLinejoin="round">
          <path
            d="m52 65 88-5 11 79-9 8-87 4-10-7Z"
            fill={ink.enamel}
            stroke={ink.edge}
            strokeWidth="2.3"
          />
          <path d="m50 64 87-5 6 78-91 5Z" fill={ink.alloy} stroke={ink.edge} strokeWidth="1.7" />
          <path
            d="M69 77q-5-42 23-43 25-1 27 37"
            fill="none"
            stroke={ink.edge}
            strokeWidth="7"
            strokeLinecap="round"
          />
          <path
            d="M69 75q-4-38 24-39 22 1 24 33"
            fill="none"
            stroke="#dfbc78"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path d="m60 87 73-4 4 46-73 5Z" fill={ink.enamel} stroke={ink.edge} />
          <text
            x="99"
            y="119"
            textAnchor="middle"
            fill="#efce99"
            fontFamily="'Microsoft YaHei', sans-serif"
            fontSize="33"
            fontWeight="750"
          >
            淘
          </text>
          <path d="m137 63 5 72 7 4" fill="none" stroke="#fcdfad" strokeWidth=".8" />
        </g>
      )}
    </ArchivePrint>
  )
}

export function JDCardArt(props: CardArtProps) {
  const { t: tr } = useLocale()
  const ink = useEngravingInks()
  const id = useDieId()
  const score = Number(props.attributes?.jingxiang ?? 500)
  const plus = props.tier.id === 'plus'
  return (
    <ArchivePrint
      {...props}
      series="JD LOGISTICS · EXPRESS"
      etchedBackdrop={false}
      ornament={
        <RimTab kind="jd-score">
          {tr('京享值')} <b>{score}</b>
        </RimTab>
      }
    >
      {ink.defs}
      <defs>
        <linearGradient id={id + '-red'} x1="0" x2=".8" y1="0" y2="1">
          <stop stopColor="#bc7567" />
          <stop offset=".22" stopColor="#a44c47" />
          <stop offset=".65" stopColor="#74343b" />
          <stop offset="1" stopColor="#492d35" />
        </linearGradient>
        <linearGradient id={id + '-gold'} x1="0" y1="0" x2="1" y2=".65">
          <stop stopColor="#a99470" />
          <stop offset=".31" stopColor="#efd7a3" />
          <stop offset=".48" stopColor="#fff0c1" />
          <stop offset=".7" stopColor="#aa9169" />
          <stop offset="1" stopColor="#d3b985" />
        </linearGradient>
        <clipPath id={id + '-seal'}>
          <rect x="117" y="132" width="64" height="16" rx="3" />
        </clipPath>
      </defs>
      <g fill="none" stroke="currentColor" opacity=".44">
        <path d="M14 89h20m-13 6h12m112-54h28m-21 4h21m-6 4h6M24 133l69 13" strokeWidth=".75" />
        <path d="M24 141l88 16m19-32 43-26" strokeWidth=".6" strokeDasharray="1.4 3.4" />
      </g>
      <g strokeLinejoin="round" strokeLinecap="round">
        <path d="m27 67 58-30 65 15-59 33Z" fill={ink.alloy} stroke={ink.edge} strokeWidth="1.6" />
        <path
          d="m27 67 64 18 1 45-66-19Z"
          fill={'url(#' + id + '-red)'}
          stroke={ink.edge}
          strokeWidth="1.9"
        />
        <path d="m91 85 59-33-1 39-57 39Z" fill={ink.enamel} stroke={ink.edge} strokeWidth="1.5" />
        <path d="m34 76 50 14v29l-50-13Z" stroke="#dba781" fill="none" strokeWidth=".75" />
        <text
          x="41"
          y="83"
          transform="matrix(1 .27 -.03 1 2 1)"
          fontSize="17"
          fontWeight="780"
          fontFamily="Arial,sans-serif"
          fill="#f0d6a7"
        >
          JD
        </text>
        <path d="m39 104 7 2m2 .5 16 4.5" stroke="#e2bd89" strokeWidth="1.25" />
        <path
          d="m99 86 44-25m-43 29 35-21"
          fill="none"
          stroke="var(--relief-light)"
          opacity=".55"
          strokeWidth=".72"
        />
        <path
          d="m32 111 61 17 56-37 20 8-59 44-81-22Z"
          fill="#303033"
          stroke={ink.edge}
          strokeWidth="1.4"
        />
        <path
          d="m98 101 28-17 25 6 19 17-1 14-37 23-34-10Z"
          fill={'url(#' + id + '-red)'}
          stroke={ink.edge}
          strokeWidth="1.7"
        />
        <path d="m101 101 27-15 20 5-27 17Z" fill={ink.alloy} stroke={ink.edge} strokeWidth="1.2" />
        <path d="m122 110 28-17 14 13-29 18Z" fill="#42535d" stroke={ink.edge} strokeWidth="1.2" />
        <path d="m128 109 10-6 11 8-12 8Z" fill="#c5d2d0" opacity=".69" />
        <path d="m103 105 15 4 11 14-26-7Z" fill="#52616a" stroke={ink.edge} strokeWidth="1.2" />
        <path d="m136 127 29-19m-26 22 24-16" stroke="#e3c99c" strokeWidth="1" />
        <path d="m101 121 9 2m24 11 7-4" stroke="#ffdeb0" strokeWidth="2.6" />
        {[
          [42, 116, 5.3, 7.8],
          [72, 124, 5.3, 8.2],
          [113, 135, 6.2, 9.1],
        ].map(([cx, cy, rx, ry]) => (
          <g key={cx} transform={'rotate(-16 ' + cx + ' ' + cy + ')'}>
            <ellipse
              cx={cx}
              cy={cy}
              rx={rx}
              ry={ry}
              fill="#262a30"
              stroke={ink.edge}
              strokeWidth="1.1"
            />
            <ellipse cx={cx} cy={cy} rx={rx * 0.48} ry={ry * 0.52} fill={ink.alloy} />
          </g>
        ))}
      </g>
      <g transform="rotate(-12 148 141)" data-feature="jd-express-seal" opacity={plus ? 1 : 0.84}>
        <rect
          x="116"
          y="131"
          width="67"
          height="18"
          rx="3.3"
          fill={'url(#' + id + '-gold)'}
          stroke="#69523b"
          strokeWidth="1.05"
        />
        <rect
          x="118.3"
          y="133.2"
          width="62.4"
          height="13.6"
          rx="2"
          fill="none"
          stroke="#846b45"
          strokeWidth=".7"
          strokeDasharray="1.3 1"
        />
        <g clipPath={'url(#' + id + '-seal)'}>
          <path
            className="jd-express-gleam"
            d="m156 130 7 0-14 20h-6Z"
            fill="#fff7d9"
            opacity=".45"
          />
        </g>
        <path d="m127.5 134-6.5 7h4.2l-1.7 5.2 7.5-8.3h-4.5Z" fill="#79603d" />
        <text x="132" y="142.2" fill="#674b32" fontSize="5.45" fontWeight="750">
          {tr('次日达 / 无限免邮')}
        </text>
      </g>
    </ArchivePrint>
  )
}
