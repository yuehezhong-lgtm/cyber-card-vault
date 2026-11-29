import type { CardArtProps } from '../types/card'
import { ArchivePrint } from './ArchivePrint'
import { LatentInk, useEngravingInks } from './EngravingInks'

export function IqiyiCardArt(props: CardArtProps) {
  const ink = useEngravingInks()
  return (
    <ArchivePrint {...props} series="MOTION PICTURE · 35 MM" etchedBackdrop={false}>
      {ink.defs}
      <g fill="none" stroke="currentColor" opacity=".45" strokeWidth=".65">
        <path d="M20 53V29h24m110 0h25v24M20 136v23h25m111 0h23v-23" />
        <circle cx="89" cy="88" r="65" strokeDasharray="1 3.8" />
        <path d="M17 89h11m61-71v8" />
      </g>
      <path
        d="M58 116c12 31 40 42 71 34s44-4 52 2l-2-22c-14-7-24-6-44-1-23 7-37 6-48-19Z"
        fill={ink.enamel}
        stroke="var(--relief-shadow)"
        strokeWidth="1.8"
      />
      <g transform="rotate(-5 89 88)">
        <circle cx="91" cy="91" r="55.5" fill="var(--relief-shadow)" />
        <circle cx="89" cy="88" r="55.5" fill={ink.alloy} stroke={ink.edge} strokeWidth="2.3" />
        <circle
          cx="89"
          cy="88"
          r="51.5"
          fill="none"
          stroke="var(--relief-shadow)"
          strokeWidth=".9"
        />
        <circle
          cx="89"
          cy="88"
          r="49.2"
          fill="none"
          stroke="var(--relief-light)"
          strokeWidth="1.2"
        />
        {Array.from({ length: 5 }, (_, i) => (
          <g key={i} transform={'rotate(' + i * 72 + ' 89 88)'}>
            <path
              d="M78 52q11-10 24-1 4 4 1 10l-7 9q-6 6-13 0l-7-9q-3-5 2-9Z"
              fill={ink.enamel}
              stroke={ink.edge}
              strokeWidth="2"
            />
            <path
              d="M78 54q11-9 22-1"
              fill="none"
              stroke="var(--relief-light)"
              opacity=".8"
              strokeWidth="1.1"
            />
            <path d="m89 44 0-4" stroke="var(--relief-shadow)" strokeWidth="1.2" />
          </g>
        ))}
        <circle cx="89" cy="88" r="12" fill={ink.edge} stroke="var(--relief-shadow)" />
        <circle cx="89" cy="88" r="8" fill={ink.alloy} />
        <path d="m87 84 6 2 0 5-6 1-2-4Z" fill="var(--enamel-dark)" />
      </g>
      <g transform="rotate(-7 146 138)">
        <rect
          x="122"
          y="128"
          width="56"
          height="20"
          rx="1"
          fill={ink.enamel}
          stroke={ink.edge}
          strokeWidth="1"
        />
        {Array.from({ length: 11 }, (_, i) => (
          <g key={i} fill="var(--relief-light)">
            <rect x={124 + i * 4.8} y="129.2" width="2.5" height="1.5" />
            <rect x={124 + i * 4.8} y="145" width="2.5" height="1.5" />
          </g>
        ))}
        <path
          d="M127 133h13v9h-13zm16 0h13v9h-13zm16 0h14v9h-14z"
          fill="none"
          stroke="#e8e1ca"
          strokeWidth=".55"
          opacity=".8"
        />
        <LatentInk>
          <text
            x="166"
            y="141.4"
            textAnchor="middle"
            fill="#fff4c4"
            fontFamily="monospace"
            fontWeight="bold"
            fontSize="9"
          >
            24
          </text>
        </LatentInk>
      </g>
    </ArchivePrint>
  )
}
