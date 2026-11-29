import { useLocale } from '../../i18n/locale'
import type { CardArtProps } from '../../types/card'
import { ArchivePrint } from '../ArchivePrint'
import { useEngravingInks } from '../EngravingInks'

export function WPSCardArt(props: CardArtProps) {
  const { t: tr } = useLocale()
  const ink = useEngravingInks()
  return (
    <ArchivePrint {...props} series="FOLDED STATIONERY · WORKBOOK" etchedBackdrop={false}>
      {ink.defs}
      <g stroke="currentColor" strokeWidth=".65" opacity=".36">
        <path d="M18 59V33h30m112 4 12-12m-20 8 8-8M22 155h22m111-6h28" />
        <path d="m18 139 27-4m24-98 55-9" strokeDasharray="1 3" />
      </g>
      <g strokeLinejoin="round">
        <path
          d="m36 57 78-20 28 16 14 81-101 24-11-9Z"
          fill="#872e36"
          stroke={ink.edge}
          strokeWidth="2"
        />
        <path
          d="m33 51 80-20 27 17 14 82-102 24Z"
          fill="#f3ede2"
          stroke={ink.edge}
          strokeWidth="1.8"
        />
        <path d="m33 51 9 13 15 78-6 10Z" fill="#bfbdb1" />
        <path d="m33 51 80-20 5 24-76 19Z" fill="#c94b49" />
        <path d="m113 31 27 17-22 7Z" fill="#8b3238" stroke="#ffd6bd" strokeWidth=".9" />
        <path d="m47 56 37-9m-36 13 28-7" stroke="#fff1df" strokeWidth="1.2" />
        <g stroke="#92958a" strokeWidth=".8" opacity=".75">
          <path d="m57 89 64-15m-63 22 49-12m-47 20 56-13m-54 21 25-6" />
        </g>
        <path d="m60 77 30-7 2 9-30 7Z" fill="#b74644" />
        <path d="m53 145 96-23m-95 27 96-23" stroke="#8b837b" strokeWidth=".85" />
      </g>
      <g transform="rotate(33 134 91)" strokeLinejoin="round">
        <path
          d="M127 38q7-8 13 0l1 65-7 26-9-25Z"
          fill="#24333a"
          stroke={ink.edge}
          strokeWidth="2"
        />
        <path d="M129 39q4-4 7-1v59h-7Z" fill="#ba4b45" />
        <path d="M129 42v48" stroke="#f9c7ae" strokeWidth="1.2" />
        <path d="m126 99 14 1-2 5-11-1Z" fill={ink.alloy} stroke="#645b50" strokeWidth=".7" />
        <path d="m127 104 11 1 2 9-6 18-9-17Z" fill="#e6cd99" stroke="#64564c" strokeWidth="1.1" />
        <path d="m133 112 1 17m-7-19 3 3m6 2 2-3" stroke="#7e6048" strokeWidth="1" />
        <circle cx="133" cy="112" r="1.7" fill="#685348" />
      </g>
      {props.tier.id === 'all' && (
        <g
          className="wps-grand-slam"
          aria-label={tr('套娃大满贯（稻壳+AI全解锁）')}
          transform="rotate(-7 93 132)"
        >
          <rect
            x="58"
            y="116"
            width="76"
            height="29"
            rx="3"
            fill="#f3ded0"
            stroke="#9e3933"
            strokeWidth="1.7"
          />
          <rect
            x="60.8"
            y="118.7"
            width="70.4"
            height="23.6"
            rx="1.2"
            stroke="#af4d40"
            strokeWidth=".55"
          />
          <text
            x="96"
            y="130"
            textAnchor="middle"
            fill="#8e312f"
            fontFamily="system-ui,sans-serif"
            fontWeight="800"
          >
            <tspan x="96" fontSize="10">
              {tr('套娃大满贯')}
            </tspan>
            <tspan x="96" dy="9.3" fontSize="6.6">
              {tr('（稻壳+AI全解锁）')}
            </tspan>
          </text>
        </g>
      )}
    </ArchivePrint>
  )
}
