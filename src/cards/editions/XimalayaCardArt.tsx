import { useId } from 'react'
import type { CardArtProps } from '../../types/card'
import { ArchivePrint } from '../ArchivePrint'
import { useEngravingInks } from '../EngravingInks'

const mountainWave =
  'M33 94h7l3-5 3 10 3-17 3 21 4-19 4 12 4-7 4 5 4-20 5 27 5-44 5 65 6-46 5 21 5-11 5 9 4-3h6'

export function XimalayaCardArt(props: CardArtProps) {
  const ink = useEngravingInks()
  const uid = 'groove' + useId().replace(/[^a-zA-Z0-9_-]/g, '')
  return (
    <ArchivePrint {...props} series="SOUND ARCHIVE · GOLD MASTER" etchedBackdrop={false}>
      {ink.defs}
      <defs>
        <linearGradient id={uid + 'vinyl'} x1="7%" y1="17%" x2="90%" y2="85%">
          <stop stopColor="#514739" />
          <stop offset=".2" stopColor="#191e22" />
          <stop offset=".39" stopColor="#5e5648" />
          <stop offset=".49" stopColor="#242b2d" />
          <stop offset=".74" stopColor="#141a20" />
          <stop offset="1" stopColor="#453e32" />
        </linearGradient>
        <clipPath id={uid + 'disc'}>
          <circle cx="88" cy="91" r="57" />
        </clipPath>
      </defs>
      <g stroke="currentColor" opacity=".38" strokeWidth=".7">
        <path d="M16 92h10m62-74v9m0 129v11m63-75h28M42 40l-7-7m102 5 6-7" />
        <circle cx="88" cy="91" r="65" strokeDasharray="1 3.4" />
      </g>
      <circle cx="90" cy="94" r="58.5" fill="#292f30" stroke={ink.edge} strokeWidth="1.4" />
      <circle
        cx="88"
        cy="91"
        r="58.1"
        fill={'url(#' + uid + 'vinyl)'}
        stroke="#beae88"
        strokeWidth="1.8"
      />
      <g fill="none">
        {Array.from({ length: 17 }, (_, i) => (
          <circle
            key={i}
            cx="88"
            cy="91"
            r={25 + i * 1.85}
            stroke={i % 4 === 0 ? '#d9bf89' : '#b3a187'}
            opacity={i % 4 === 0 ? '.63' : '.39'}
            strokeWidth={i % 4 === 0 ? '.85' : '.55'}
          />
        ))}
      </g>
      <g clipPath={'url(#' + uid + 'disc)'}>
        <g className="ximalaya-reflection">
          <path d="m88 91-47-36 16-21Zm0 0 52 29-9 17Z" fill="#f6deb0" opacity=".16" />
          <path d="m88 91-38-54 6-4Zm0 0 39 47-3 4Z" fill="#faf0c4" opacity=".17" />
        </g>
      </g>
      <circle cx="88" cy="91" r="22.5" fill="#bfa273" stroke="#e7d2a4" strokeWidth="1" />
      <circle cx="88" cy="91" r="19.4" fill="#2c3030" stroke="#77674f" strokeWidth=".7" />
      <circle
        cx="88"
        cy="91"
        r="15.7"
        fill="none"
        stroke="#b8a273"
        strokeDasharray="1 3"
        strokeWidth=".7"
      />
      <path
        d={mountainWave}
        stroke="#252c2c"
        strokeWidth="4.2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <path
        d={mountainWave}
        stroke="#e5c38d"
        strokeWidth="1.65"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M136 63q22 25 1 54m11-64q29 34 0 75m10-85q37 44-1 96"
          stroke={ink.edge}
          strokeWidth="4"
        />
        <path
          d="M136 62q22 25 1 54m11-64q29 34 0 75m10-85q37 44-1 96"
          stroke="#ddc092"
          strokeWidth="1.55"
        />
      </g>
    </ArchivePrint>
  )
}
