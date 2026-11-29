import { useLocale } from '../../i18n/locale'
import { useId } from 'react'
import type { CardArtProps } from '../../types/card'
import { ArchivePrint } from '../ArchivePrint'
import { useEngravingInks } from '../EngravingInks'

export function MangoCardArt(props: CardArtProps) {
  const { t: tr } = useLocale()
  const ink = useEngravingInks()
  const uid = 'mangostage' + useId().replace(/[^a-zA-Z0-9_-]/g, '')
  return (
    <ArchivePrint {...props} series="VARIETY THEATRE · LIVE STAGE" etchedBackdrop={false}>
      {ink.defs}
      <defs>
        <linearGradient id={uid + 'ribbon'} x1="0%" y1="10%" x2="100%" y2="88%">
          <stop stopColor="#ffdb97" />
          <stop offset=".21" stopColor="#f3a15f" />
          <stop offset=".47" stopColor="#d56532" />
          <stop offset=".65" stopColor="#f7ad65" />
          <stop offset="1" stopColor="#ae4f2c" />
        </linearGradient>
        <linearGradient id={uid + 'beam'} x1="50%" y1="0%" x2="60%" y2="100%">
          <stop stopColor="#fff0b0" stopOpacity=".75" />
          <stop offset="1" stopColor="#f7b26c" stopOpacity=".03" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="currentColor" opacity=".38" strokeWidth=".65">
        <path d="M18 66V46l20-9m124 2 18 8v17m-157 68 8 11 27 6m81 1 30-6 8-11" />
        <path d="M40 32q58-17 119 0" strokeDasharray="1 3" />
      </g>
      <g strokeLinejoin="round">
        <path
          d="M33 59q61-36 128-7l3 74q-65 33-131 7Z"
          fill="#302d2d"
          stroke={ink.edge}
          strokeWidth="2.2"
        />
        <path
          d="M39 62q58-30 116-7v66q-56 27-115 10Z"
          fill="#22272c"
          stroke="#a47e5c"
          strokeWidth=".85"
        />
        <path d="m41 63 12-6 41 71-48-17Z" fill={'url(#' + uid + 'beam)'} />
        <path d="m144 53 11 4-26 70-34-1Z" fill={'url(#' + uid + 'beam)'} />
        <path
          d="M36 53q61-32 120-7l7 7q-61-23-130 11Z"
          fill={ink.alloy}
          stroke={ink.edge}
          strokeWidth=".9"
        />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => {
          const x = 44 + i * 11.6
          const y = 54 - 12.5 * Math.sin((Math.PI * i) / 9) - (3 * i) / 9
          return (
            <circle
              key={i}
              cx={x}
              cy={y}
              r="1.6"
              fill="#ffdaa0"
              stroke="#695138"
              strokeWidth=".55"
            />
          )
        })}
        <path
          d="M27 128q66 14 136-9l12 6v6q-66 29-148 8Z"
          fill={ink.enamel}
          stroke={ink.edge}
          strokeWidth="1.5"
        />
        <path
          d="M27 128q66 14 136-9l12 6q-68 27-148 8Z"
          fill="#c9955e"
          stroke="#f3ca86"
          strokeWidth="1.25"
        />
        <path
          d="M41 138q52 10 113-9"
          fill="none"
          stroke="#eed197"
          strokeDasharray="2 2.5"
          strokeWidth=".85"
        />
        <path
          d="M59 115q4-32 15-52l16-6 12 15 16-18 14 2q4 21 2 47l-16 7q3-19 2-34l-16 18-16-15-12 31Z"
          fill="#743f2c"
          stroke="#5d4134"
          strokeWidth="2"
        />
        <path
          d="M57 109q5-28 15-50l15-6 13 15 16-18 13 3q5 21 2 46l-15 7q3-18 2-33l-16 17-16-15-13 30Z"
          fill={'url(#' + uid + 'ribbon)'}
          stroke={ink.edge}
          strokeWidth="1.6"
        />
        <path d="m72 59 15-6 13 15-5 10-10-12-12 39-16 4Z" fill="#e8894e" />
        <path d="m101 89 16-27 12-9-13-3-16 18-5 10Z" fill="#f8c183" />
        <path
          d="m59 106 14-44 12-6m17 28 15-23 9-6"
          fill="none"
          stroke="#ffdaa0"
          strokeWidth="1.05"
        />
      </g>
      <g
        className="mango-comment-track"
        fontFamily="system-ui,sans-serif"
        fontSize="5.8"
        fontWeight="650"
      >
        <path d="M21 76h39l4 5-4 5H21Z" fill="#483a33" stroke="#c89a67" strokeWidth=".65" />
        <text x="28" y="83.2" fill="#f1cea3">
          {tr('前方高能')}
        </text>
      </g>
      <g
        className="mango-comment-return"
        fontFamily="system-ui,sans-serif"
        fontSize="5.5"
        fontWeight="650"
      >
        <path d="M139 100h38v10h-38l-5-5Z" fill="#4c3832" stroke="#d19165" strokeWidth=".65" />
        <text x="141" y="107.2" fill="#f4cda2">
          {tr('名场面来了')}
        </text>
      </g>
    </ArchivePrint>
  )
}
