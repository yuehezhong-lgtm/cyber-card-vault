import { useLocale } from '../../i18n/locale'
import type { CardArtProps } from '../../types/card'
import { ArchivePrint } from '../ArchivePrint'
import { useEngravingInks } from '../EngravingInks'
import { PlateCaption, RimBand, useDieId } from './SportsPrint'

export function HupuCardArt(props: CardArtProps) {
  const { t: tr } = useLocale()
  const id = useDieId()
  const ink = useEngravingInks()
  const years = Number(props.attributes?.years ?? 0)
  const rep = Number(props.attributes?.reputation ?? 0)
  return (
    <ArchivePrint
      {...props}
      series="HUPU · LOCKER ROOM ARCHIVE"
      etchedBackdrop={false}
      ornament={
        <RimBand variant="locker">
          <svg viewBox="0 0 14 14" aria-hidden="true">
            <path
              d="M7.7 1.1c1 3.3-1.1 4.3-1.1 5.4 1.3-.3 2.3-1.2 2.6-2.2 2.5 2.3 3.1 5.2 1.1 7a5.5 5.5 0 0 1-7.6-.2C.6 8.5 2.4 6.3 4.1 5.1c.1 1.2.4 1.8.9 2.1C4.8 5 7 3.9 7.7 1.1Z"
              fill="currentColor"
            />
          </svg>
          {tr('亮了 999+')}
        </RimBand>
      }
    >
      {ink.defs}
      <defs>
        <linearGradient id={id + '-leather'} x1="8%" y1="10%" x2="80%" y2="96%">
          <stop stopColor="#ecb0a0" />
          <stop offset=".26" stopColor="#aa594f" />
          <stop offset=".56" stopColor="#bd6557" />
          <stop offset="1" stopColor="#6a3634" />
        </linearGradient>
        <linearGradient id={id + '-cream'} x1="0%" y1="0%" x2="70%" y2="95%">
          <stop stopColor="#f4e8ce" />
          <stop offset=".48" stopColor="#ddcfb9" />
          <stop offset="1" stopColor="#978c83" />
        </linearGradient>
        <pattern id={id + '-grain'} width="3.3" height="3.3" patternUnits="userSpaceOnUse">
          <path
            d="m.3 1 1-.6m-.2 2 .5-.3m1 .3.5-.4"
            stroke="#5b3f36"
            strokeWidth=".42"
            opacity=".7"
          />
        </pattern>
      </defs>
      <g opacity=".45" stroke="currentColor" fill="none" strokeWidth=".65">
        <path d="M24 116V43l14-10h115m20 12v81l-14 13H42" strokeDasharray="1.5 3" />
        <path d="M23 53V41h13m128 96h10v-13" />
      </g>
      <g
        data-feature="vintage-high-top"
        transform="rotate(-9 100 101)"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <ellipse cx="101" cy="129" rx="68" ry="4" fill="#382e2b" opacity=".2" />
        <path
          d="M36 103c1-10 5-18 4-30l-2-19q1-6 8-7l24 2 11-8q5-3 8 1l8 32c8 6 16 14 30 20 10 4 13 4 25 5q13 1 16 10l1 8q-19 10-47 10l-68-1q-18 0-23-7Z"
          fill={'url(#' + id + '-cream)'}
          stroke="#51413c"
          strokeWidth="2"
        />
        <path
          d="M41 62q0-3 4-5l26 2 12-8 4 9-14 14-29 2Z"
          fill="#403b3b"
          stroke="#6f5b54"
          strokeWidth="1.1"
        />
        <path
          d="M42 53q1-5 6-5l21 3 12-8 5 8-13 13-29 1Z"
          fill={'url(#' + id + '-leather)'}
          stroke="#614743"
          strokeWidth="1.2"
        />
        <path
          d="m38 79 19-4 19 2 10 22-32 6-19 3Z"
          fill={'url(#' + id + '-leather)'}
          stroke="#674942"
          strokeWidth="1.1"
        />
        <path d="M50 86q12-2 21-1l6 12-25 4Z" fill="#e0c9b5" stroke="#86786b" />
        <path
          d="m78 65 11-13 12 25 17 14-10 8-20-20Z"
          fill="#464243"
          stroke="#6b5b53"
          strokeWidth="1.2"
        />
        <path
          d="M75 76q11 5 17 14l15 14 29 2-9 8-51-4-20-7 14-6Z"
          fill="#514444"
          stroke="#55453e"
          strokeWidth="1.2"
        />
        <path
          d="m55 103 17-4 7-12 28 18 23 2-6 3-22-2-24-10-3 7-16 1Z"
          fill={'url(#' + id + '-leather)'}
        />
        <path
          d="M117 96q8 6 18 7l19 1q8 2 10 6l-34 7-26-7Z"
          fill={'url(#' + id + '-cream)'}
          stroke="#897a70"
          strokeWidth="1.05"
        />
        <path
          d="M32 109q21-2 44 2c29 5 50 8 77 1l14-4 1 7c-12 8-32 12-53 11l-64-2c-13 0-19-4-19-7Z"
          fill={'url(#' + id + '-cream)'}
          stroke="#66534a"
          strokeWidth="1.2"
        />
        <path
          d="M31 119q13 5 29 5l55 2c22 1 43-3 54-11l-1 5q-15 9-52 10l-65-3q-13 0-19-4Z"
          fill="#86554b"
          stroke="#634b42"
          strokeWidth=".9"
        />
        <path
          d="M36 114q42 2 76 7 32 2 53-6m-119-62 25 4 9-7m-40 29 16-3 17 3 11 19-28 5"
          fill="none"
          stroke="#faf0d8"
          strokeWidth=".78"
          strokeDasharray="1.8 2"
        />
        <path
          d="M40 79 55 75l21 2 10 22-33 6-17 2Zm4-28 25 1 12-9 5 8-13 13-28 1Z"
          fill={'url(#' + id + '-grain)'}
        />
        {[0, 1, 2, 3].map((i) => (
          <g key={i} transform={'translate(' + i * 5.6 + ' ' + i * 5.2 + ')'}>
            <circle cx="84" cy="70" r="2" fill="#514b48" />
            <path d="m84 70 10-4m-8 6 8-4" stroke="#f2dec7" strokeWidth="1.6" />
          </g>
        ))}
        {[0, 1, 2, 3, 4].map((i) => (
          <g key={i} fill="#8c7467" transform={'translate(' + i * 3.2 + ' ' + i * 0.43 + ')'}>
            <circle cx="129" cy="105" r=".65" />
            <circle cx="128" cy="107.7" r=".62" />
          </g>
        ))}
        <g stroke="#645244" strokeWidth=".75">
          {Array.from({ length: 17 }, (_, i) => (
            <path key={i} d={'m' + (42 + i * 4.3) + ' ' + (124 + i * 0.19) + ' .7 2'} />
          ))}
        </g>
      </g>
      <PlateCaption>
        {'JR ' + String(years).padStart(2, '0') + ' YRS · REP ' + rep.toLocaleString('en-US')}
      </PlateCaption>
    </ArchivePrint>
  )
}

function FlipDigit({ x, value }: { x: number; value: string }) {
  return (
    <g transform={'translate(' + x + ' 65)'} strokeLinejoin="round">
      <rect width="24" height="34" rx="2.6" fill="#132e2e" stroke="#78948a" strokeWidth=".9" />
      <rect x="1.8" y="1.7" width="20.4" height="14.8" rx="1" fill="#29443f" />
      <rect x="1.8" y="17.8" width="20.4" height="14.6" rx="1" fill="#1c3834" />
      <text
        x="12"
        y="27.4"
        textAnchor="middle"
        fill="#e4e7cf"
        fontFamily="Consolas,monospace"
        fontSize="27"
        fontWeight="bold"
      >
        {value}
      </text>
      <path d="M1 17h22" stroke="#0d2828" strokeWidth="1.65" />
      <path d="M1 18h22" stroke="#85958a" strokeWidth=".45" opacity=".6" />
      <g fill="#8f9682">
        <rect x="-.8" y="15.3" width="2.1" height="4" rx=".6" />
        <rect x="22.7" y="15.3" width="2.1" height="4" rx=".6" />
      </g>
    </g>
  )
}
export function DongqiudiCardArt(props: CardArtProps) {
  const id = useDieId()
  const ink = useEngravingInks()
  return (
    <ArchivePrint {...props} series="DONGQIUDI · TERRACE EDITION" etchedBackdrop={false}>
      {ink.defs}
      <defs>
        <linearGradient id={id + '-frame'} x1="0%" y1="8%" x2="93%" y2="91%">
          <stop stopColor="#c2c3aa" />
          <stop offset=".15" stopColor="#789482" />
          <stop offset=".38" stopColor="#b6b5a2" />
          <stop offset=".62" stopColor="#64796e" />
          <stop offset="1" stopColor="#9ba893" />
        </linearGradient>
        <linearGradient id={id + '-scarf'} x1="12%" y1="0%" x2="80%" y2="92%">
          <stop stopColor="#acd0a4" />
          <stop offset=".28" stopColor="#3e8e70" />
          <stop offset=".76" stopColor="#27604e" />
          <stop offset="1" stopColor="#91bc93" />
        </linearGradient>
        <pattern id={id + '-knit'} width="3.2" height="3.1" patternUnits="userSpaceOnUse">
          <path d="m0 0 1.5 2.6L3 0" fill="none" stroke="#e3ecd6" strokeWidth=".55" opacity=".46" />
        </pattern>
      </defs>
      <g stroke="currentColor" opacity=".34" fill="none" strokeWidth=".7">
        <path
          d="M16 91V47l27-18h114l26 18v44m-161-25 22-21h112l20 21m-151-6 18-17h116l16 16"
          strokeDasharray="1.5 2.5"
        />
        <path d="M35 131h130m-117 4h104M94 29v-5m12 5v-5" />
      </g>
      <g data-feature="terrace-scoreboard" strokeLinejoin="round">
        <path d="M40 58h119v49l-4 7H45l-5-4Z" fill="#3b4c42" stroke="#687367" strokeWidth="1.25" />
        <rect
          x="39"
          y="53"
          width="121"
          height="57"
          rx="3"
          fill={'url(#' + id + '-frame)'}
          stroke="#475b51"
          strokeWidth="1.65"
        />
        <rect
          x="44"
          y="57"
          width="111"
          height="48"
          rx="2.2"
          fill="#344a40"
          stroke="#d6d3b2"
          strokeWidth=".75"
        />
        <g fill="#e0dfbc" fontFamily="Consolas,monospace" fontSize="4.15" letterSpacing=".6">
          <text x="59" y="63">
            HOME
          </text>
          <text x="127" y="63">
            AWAY
          </text>
        </g>
        <FlipDigit x={52} value="2" />
        <FlipDigit x={125} value="1" />
        <g transform="translate(100 80)" stroke="#c6cfb4">
          <circle r="10" fill="#d7dfc9" stroke="#4f6857" strokeWidth=".9" />
          <path
            d="m-3-3 5-1.5 3.2 3.8L3 4h-4.7l-3-4Zm-5-2 3.5-3.4 1.6-.4-1.8 3.3Zm15.8 1L6-7.5l1.8 1 2.1 3.7ZM-5.7 6l2.9.4 1.6 3.1-3.2-.8Zm8.9.2 2.7-1.4 2.2.8-1.4 2.1-2.6 1.1Z"
            fill="#485c4d"
            stroke="none"
          />
        </g>
        <text
          x="100"
          y="98"
          textAnchor="middle"
          fill="#c1c6af"
          fontFamily="Consolas,monospace"
          fontSize="4.3"
          letterSpacing=".5"
        >
          {props.tier.id === 'dplus' ? 'D+ TERRACE' : 'FULL TIME'}
        </text>
        {[
          [43, 56],
          [156, 56],
          [43, 107],
          [156, 107],
        ].map(([x, y]) => (
          <g key={x + '-' + y}>
            <circle cx={x} cy={y} r="1" fill="#435449" />
            <path
              d={'m' + (x - 0.6) + ' ' + (y + 0.3) + ' 1.2-.6'}
              stroke="#d9dfc3"
              strokeWidth=".45"
            />
          </g>
        ))}
        <path
          d="m34 100 18 4-9 33-17-5Zm113 5 18-4 12 31-17 5Z"
          fill={'url(#' + id + '-scarf)'}
          stroke="#476c58"
          strokeWidth="1.1"
        />
        <path
          d="m28 124 17 5m-15-9 17 5m112 0 15-5m-14 9 17-5"
          stroke="#efe8d0"
          strokeWidth="2.4"
        />
        <path d="M28 131q4-3 8-1l7 4m118 0 9-5 5 1" fill="none" stroke="#c0c3a6" strokeWidth=".8" />
        {Array.from({ length: 8 }, (_, i) => (
          <g key={i} stroke={i % 2 ? '#bac3a8' : '#527963'} strokeWidth="1.3">
            <path d={'m' + (26 + i * 2.4) + ' ' + (131 + i * 0.64) + ' -1.5 5.1'} />
            <path d={'m' + (160 + i * 2.3) + ' ' + (136 - i * 0.62) + ' 1.5 5.1'} />
          </g>
        ))}
        <path
          d="M24 108q38-7 76 .4 42 6.2 76-4.1l1 12.6q-35 12.8-79 5.5-38-6.7-72-.5Z"
          fill={'url(#' + id + '-scarf)'}
          stroke="#396750"
          strokeWidth="1.1"
        />
        <path
          d="M24 108q38-7 76 .4 42 6.2 76-4.1l1 12.6q-35 12.8-79 5.5-38-6.7-72-.5Z"
          fill={'url(#' + id + '-knit)'}
        />
        <g stroke="#eadfbd" fill="none">
          <path d="m43 105.4 2 14.5m3-14.7 2 14.7m101-11 .6 13.3m4-14.2.8 12.7" strokeWidth="2.3" />
        </g>
        <text
          x="100"
          y="118.5"
          fill="#f5edcf"
          textAnchor="middle"
          transform="rotate(4 100 118.5)"
          fontSize="4.4"
          fontFamily="Consolas,monospace"
          letterSpacing=".85"
        >
          FOOTBALL FOREVER
        </text>
      </g>
      <PlateCaption>90:00 · FROM THE TERRACES</PlateCaption>
    </ArchivePrint>
  )
}
