import type { CardArtProps } from '../types/card'
import { ArchivePrint } from './ArchivePrint'
import { LatentInk, useEngravingInks } from './EngravingInks'

export function KugouCardArt(props: CardArtProps) {
  const ink = useEngravingInks()
  return (
    <ArchivePrint {...props} series="ANALOG AUDIO · VU METER" etchedBackdrop={false}>
      {ink.defs}
      <g fill="none" stroke="currentColor" opacity=".42">
        <path
          d="M18 47h15l4-11h5l3 14 5-20 6 13h18m54 109h14l4-7 4 13 4-19 5 10h22"
          strokeWidth=".8"
        />
        <path d="M24 39v-9h11m128 131h12v-9" strokeWidth=".8" />
      </g>
      <g transform="rotate(-6 100 100)" strokeLinejoin="round">
        <rect
          x="26"
          y="43"
          width="153"
          height="105"
          rx="10"
          fill="var(--enamel-dark)"
          stroke={ink.edge}
          strokeWidth="2"
        />
        <rect
          x="22"
          y="39"
          width="153"
          height="104"
          rx="10"
          fill={ink.alloy}
          stroke={ink.edge}
          strokeWidth="2.2"
        />
        <path
          d="M31 50q67-8 134 0v52q-65-4-134 0Z"
          fill={ink.enamel}
          stroke={ink.edge}
          strokeWidth="2.2"
        />
        <g fill="none" stroke="var(--relief-light)">
          <path d="M43 82Q94 36 153 76" strokeWidth=".85" />
          {Array.from({ length: 23 }, (_, i) => (
            <path
              key={i}
              d={i % 4 === 0 ? 'M98 49v6' : 'M98 50v3'}
              transform={'rotate(' + (-46 + i * 4.1) + ' 98 125)'}
              strokeWidth={i % 4 === 0 ? '1.1' : '.65'}
            />
          ))}
          <path d="M120 59q16 2 28 11" stroke="#d68b69" strokeWidth="2.5" />
        </g>
        <g fontFamily="monospace" fill="var(--relief-light)" fontSize="4.4" letterSpacing=".4">
          <text x="43" y="89">
            −20
          </text>
          <text x="90" y="66">
            0
          </text>
          <text x="145" y="80">
            +3
          </text>
        </g>
        <path d="m95 96 30-35-26 37Z" fill="#efe0ba" stroke="#9b805e" strokeWidth=".6" />
        <circle cx="97" cy="97" r="4.2" fill={ink.alloy} stroke="#414844" strokeWidth="1.1" />
        <text
          x="71"
          y="91"
          fontFamily="monospace"
          fill="var(--relief-light)"
          fontSize="7.5"
          fontWeight="bold"
        >
          VU
        </text>
        <LatentInk>
          <path
            d="M127 85l3-6 4 6q3-2 6 0l4-6 2 8-5 6h-8Z"
            fill="none"
            stroke="#ffeaca"
            strokeWidth="1.35"
          />
          <path d="m135 88 3 0-1.4 2Z" fill="#ffeaca" />
        </LatentInk>
        <g stroke="var(--relief-shadow)" strokeWidth="1.55">
          {Array.from({ length: 8 }, (_, i) => (
            <path key={i} d={'M38 ' + (111 + i * 2.9) + 'h52'} />
          ))}
        </g>
        <path
          d="m103 121 10-8v6l7-6m-11 9 9 7"
          fill="none"
          stroke="var(--enamel-mid)"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <circle
          cx="148"
          cy="121"
          r="12.5"
          fill={ink.edge}
          stroke="var(--relief-shadow)"
          strokeWidth="1.5"
        />
        <circle cx="148" cy="121" r="9.5" fill={ink.alloy} />
        <path
          d="m148 121 4.5-6"
          stroke="var(--enamel-dark)"
          strokeWidth="1.9"
          strokeLinecap="round"
        />
        {[
          [28, 44],
          [169, 44],
          [28, 137],
          [169, 137],
        ].map(([x, y]) => (
          <g key={x + ',' + y}>
            <circle cx={x} cy={y} r="1.5" fill="var(--relief-shadow)" />
            <path
              d={'m' + (x - 1) + ' ' + (y + 0.6) + ' 2-1.2'}
              stroke="var(--relief-light)"
              strokeWidth=".65"
            />
          </g>
        ))}
      </g>
    </ArchivePrint>
  )
}
