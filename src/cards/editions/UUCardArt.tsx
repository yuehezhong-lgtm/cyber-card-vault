import { useLocale } from '../../i18n/locale'
import type { CardArtProps } from '../../types/card'
import { ArchivePrint } from '../ArchivePrint'
import { useEngravingInks } from '../EngravingInks'
import './tech-art.css'

const lanes = [
  'M36 47v48q0 30 27 38 25 3 38-18l12-24V52',
  'M86 47v46q0 26 23 37 25 9 43-12 9-11 9-27V48',
]

export function UUCardArt(props: CardArtProps) {
  const { t: tr } = useLocale()
  const ink = useEngravingInks()
  return (
    <ArchivePrint
      {...props}
      series="NETWORK RELAY · DUAL LANE"
      etchedBackdrop={false}
      ornament={
        <div className="relay-latency" aria-label={tr('卡面延迟徽记，12毫秒')}>
          <i />
          {tr('延迟 12ms')}
        </div>
      }
    >
      {ink.defs}
      <g fill="none" stroke="currentColor" strokeWidth=".67" opacity=".45">
        <path
          d="M10 99c22-34 103-81 168-62m-161 83c38-44 108-75 172-67M16 142c39-42 99-68 166-77"
          strokeDasharray="2 4.4"
        />
        <ellipse
          cx="103"
          cy="98"
          rx="85"
          ry="37"
          transform="rotate(-29 103 98)"
          strokeDasharray="51 84 1 9"
        />
        <path d="M18 64v-9h10m147 75v9h-10" />
      </g>
      <g
        transform="skewY(-9) translate(2 15)"
        fill="none"
        strokeLinejoin="round"
        strokeLinecap="butt"
      >
        {lanes.map((d, i) => (
          <g key={d}>
            <path d={d} transform="translate(1.8 4)" stroke="#143c59" strokeWidth="15.4" />
            <path d={d} stroke={ink.edge} strokeWidth="16" />
            <path d={d} stroke={ink.alloy} strokeWidth="12.8" />
            <path d={d} stroke="#287aa3" strokeWidth="5.8" />
            <path d={d} stroke={i === 0 ? '#84e8f8' : '#63bdf5'} strokeWidth="2.2" />
            <path
              d={d}
              stroke="#ecffff"
              strokeWidth="2.1"
              strokeDasharray={i === 0 ? '11 90 5 45' : '6 120 8 35'}
              className="relay-packets"
            />
          </g>
        ))}
      </g>
      <g fill="none" stroke="#85dcf1" strokeWidth="1.15" strokeLinecap="round" opacity=".91">
        <path d="M12 132q27-22 54-31m42-22q42-15 77-18" strokeDasharray="2 5 15 4 60" />
        <path d="M15 137q36-26 68-38" strokeWidth=".65" />
      </g>
      <g fill="#e2f8ff" stroke="#4c9ebf" strokeWidth=".8">
        <path d="m163 43 1.6 4.5 4 1.6-4 1.4-1.6 4.5-1.4-4.5-4.3-1.4 4.3-1.6Z" />
        <circle cx="29" cy="121" r="1.6" />
        <circle cx="183" cy="61" r="1.9" />
      </g>
    </ArchivePrint>
  )
}
