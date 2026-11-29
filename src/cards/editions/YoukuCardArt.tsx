import type { CardArtProps } from '../../types/card'
import { ArchivePrint } from '../ArchivePrint'
import { LatentInk, useEngravingInks } from '../EngravingInks'
import { useDieId } from './RimTab'

const filmHoles = Array.from({ length: 12 }, (_, i) => 35 + i * 11)

function HomeCinema(props: CardArtProps) {
  const id = useDieId()
  const ink = useEngravingInks()
  return (
    <ArchivePrint {...props} series="HOME CINEMA · BIG SCREEN" etchedBackdrop={false}>
      {ink.defs}
      <defs>
        <linearGradient id={id + '-screen'} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#394f60" />
          <stop offset=".5" stopColor="#172a39" />
          <stop offset="1" stopColor="#392e45" />
        </linearGradient>
        <linearGradient id={id + '-ruby'} x1=".1" y1="1" x2=".9" y2=".1">
          <stop stopColor="#bb5766" stopOpacity=".16" />
          <stop offset=".52" stopColor="#cc717f" stopOpacity=".88" />
          <stop offset="1" stopColor="#e39a9f" stopOpacity=".4" />
        </linearGradient>
        <linearGradient id={id + '-cyan'} x1="0" y1=".1" x2="1" y2=".8">
          <stop stopColor="#7dc3d0" stopOpacity=".36" />
          <stop offset=".5" stopColor="#91d9db" stopOpacity=".88" />
          <stop offset="1" stopColor="#74c5d0" stopOpacity=".16" />
        </linearGradient>
        <clipPath id={id + '-mask'}>
          <rect x="32" y="55" width="135" height="75" rx="2.5" />
        </clipPath>
      </defs>
      <g stroke="currentColor" strokeWidth=".75" fill="none" opacity=".47">
        <path d="M19 66V39h31m102 0h29v27M20 131v20h27m104 0h29v-22" />
        <ellipse cx="100" cy="149" rx="56" ry="6.5" strokeDasharray="2 3" />
      </g>
      <path
        d="m85 132-2 11-15 4h63l-15-4-2-11Z"
        fill={ink.alloy}
        stroke={ink.edge}
        strokeWidth="1.4"
      />
      <rect
        x="27"
        y="46"
        width="146"
        height="88"
        rx="5"
        fill="#374953"
        stroke={ink.edge}
        strokeWidth="2.2"
      />
      <rect
        x="30"
        y="49"
        width="140"
        height="82"
        rx="3"
        fill={'url(#' + id + '-screen)'}
        stroke="#7c8d97"
        strokeWidth="1"
      />
      <g fill="#a5b5af">
        {filmHoles.map((x) => (
          <g key={x}>
            <rect x={x} y="51" rx=".6" width="5.7" height="2.3" />
            <rect x={x} y="126" rx=".6" width="5.7" height="2.3" />
          </g>
        ))}
      </g>
      <g clipPath={'url(#' + id + '-mask)'}>
        <g className="mv-far">
          <path d="m15 65 21-11 94 39 62 16-4 15-75-18Z" fill={'url(#' + id + '-cyan)'} />
          <path d="M17 64q55 19 90 38t80 15" fill="none" stroke="#bfe8e0" strokeWidth=".85" />
        </g>
        <g className="mv-near">
          <path d="m14 117 53-8 71-45 42-15v15l-39 14-67 39-57 9Z" fill={'url(#' + id + '-ruby)'} />
          <path d="M13 123q52-4 78-23t88-45" fill="none" stroke="#e8b8b5" strokeWidth=".75" />
        </g>
        <LatentInk>
          <g fill="#bbdbe2" stroke="#c9e4df" strokeWidth=".8">
            <path d="M133 85v-8l6 4q4-2 9 0l6-4v8q3 6-1 9-4 4-11 4-11-1-12-6-1-3 3-7Z" />
            <g stroke="#3b5664" fill="none">
              <path d="m137 88 2.5.7m5-.7 2.5-.7m-6.5 3 1.3 1.4 1.6-1.4M131 91l-5-1m6 3-5 1m25-3 6-1m-6 3 5 1" />
            </g>
          </g>
        </LatentInk>
        <path
          d="M88 77q0-3 3-2l22 13q4 2 0 5l-22 13q-3 2-3-1Z"
          fill="#e9a4ac"
          stroke="#f2c4bf"
          strokeWidth="1.05"
        />
        <path
          d="M84 75q0-3 3-1l22 12q4 2 0 5l-22 13q-3 2-3-1Z"
          fill="#80c9d1"
          stroke="#d0eae4"
          strokeWidth="1.1"
        />
        <path d="m87 78 17 10-17 10Z" fill="#477c8e" stroke="#91c3c8" strokeWidth=".75" />
      </g>
      <text
        x="100"
        y="164"
        textAnchor="middle"
        fill="currentColor"
        fontSize="6.8"
        fontFamily="monospace"
        letterSpacing="1.3"
      >
        HOME THEATRE / TV
      </text>
    </ArchivePrint>
  )
}

export function YoukuCardArt(props: CardArtProps) {
  const ink = useEngravingInks()
  if (props.tier.id === 'svip') return <HomeCinema {...props} />
  return (
    <ArchivePrint {...props} series="CINEMA SLATE · FIRST TAKE" etchedBackdrop={false}>
      {ink.defs}
      <g fill="none" stroke="currentColor" strokeWidth=".65" opacity=".38">
        <path d="M22 57V34h23m107 0h26v22M21 133v22h25m110 0h22v-23" />
        <path d="M35 145h126M35 149h104" strokeDasharray="1 3" />
      </g>
      <g transform="rotate(-7 99 96)" strokeLinejoin="round">
        <path
          d="m38 78 126-2 2 57-5 7-119 1-6-5Z"
          fill="#4c5763"
          stroke={ink.edge}
          strokeWidth="1.8"
        />
        <path d="M36 74h125v57l-4 5H40l-4-5Z" fill="#293642" stroke={ink.alloy} strokeWidth="2" />
        <path d="M42 84h113v44H42Z" fill={ink.enamel} stroke="#9daeb7" strokeWidth=".8" />
        <path d="m36 74 125-1-1-12-124 1Z" fill="#344754" stroke={ink.edge} strokeWidth="1.35" />
        {Array.from({ length: 7 }, (_, i) => (
          <path
            key={i}
            d={'M' + (45 + i * 16) + ' 63h9l-7 9h-9Z'}
            fill={i % 2 === 0 ? '#afd5d8' : '#d4d9d5'}
          />
        ))}
        <g transform="rotate(-12 39 70)">
          <path d="m36 60 121-1 6 12-124 1Z" fill="#445260" stroke={ink.edge} strokeWidth="1.65" />
          {Array.from({ length: 7 }, (_, i) => (
            <path
              key={i}
              d={'M' + (42 + i * 16) + ' 61h9l7 9h-9Z'}
              fill={i % 2 === 0 ? '#e4a5ab' : '#d5dbd7'}
            />
          ))}
        </g>
        <path d="M35 62h10l7 12-16 6Z" fill={ink.alloy} stroke="#57606a" strokeWidth="1" />
        <circle cx="41" cy="68" r="2.5" fill="#63737b" stroke="#e3ece4" strokeWidth=".8" />
        <g fill="none" stroke="#bed0cd" opacity=".65" strokeWidth=".6">
          <path d="M49 90h34m-34 3h24m-25 19h31m40-18h27m-27 3h19m-70 21h75" />
          <path d="M51 121h5m4 0h5m4 0h6" strokeWidth="1.15" />
        </g>
        <path
          d="M86 90q0-4 4-2l22 12q4 3 0 6l-22 13q-4 2-4-2Z"
          fill="#e7b2b7"
          stroke={ink.edge}
          strokeWidth="1.25"
        />
        <path
          d="M81 86q0-4 4-2l23 13q4 3 0 5l-23 13q-4 2-4-2Z"
          fill="#95d1d8"
          stroke={ink.edge}
          strokeWidth="1.4"
        />
        <path d="m85 89 17 10-17 10Z" fill="#468998" stroke="#d7eae3" strokeWidth=".85" />
      </g>
    </ArchivePrint>
  )
}
