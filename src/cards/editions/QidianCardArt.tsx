import { useLocale } from '../../i18n/locale'
import type { CardArtProps } from '../../types/card'
import { ArchivePrint } from '../ArchivePrint'
import { useEngravingInks } from '../EngravingInks'

const cloud =
  'M0 12c6 0 8-8 14-8 4 0 7 3 6 7-2 5-10 5-9 0 0-3 5-3 5-1m6-5c1-9 12-11 16-4 2 4 1 8-2 10m-12 0c7 0 11-1 16-5 6-4 12 1 16-1'

export function QidianCardArt(props: CardArtProps) {
  const { t: tr } = useLocale()
  const ink = useEngravingInks()
  const crystal = props.tier.id === 'silver-leader'
  const hasSword = crystal || props.tier.id === 'leader'
  return (
    <ArchivePrint {...props} series={tr('SERIAL FICTION · 藏书印')} etchedBackdrop={false}>
      {ink.defs}
      <g opacity=".35" stroke="currentColor" fill="none" strokeWidth=".75">
        <path d="m18 139 22-12 10 4 24-17 16 10m41 11 18-13 16 2 17-14M20 149q25-8 42-6m70-2q24-6 46-3" />
        <circle cx="139" cy="65" r="31" strokeDasharray="1 3" />
      </g>
      {crystal && (
        <g className="qidian-clouds" fill="none" strokeLinecap="round">
          {[
            [15, 53, 0.85],
            [114, 45, 0.95],
            [17, 104, 0.65],
            [112, 122, 1.02],
            [62, 146, 0.65],
          ].map(([x, y, s]) => (
            <g key={x + ',' + y} transform={'translate(' + x + ' ' + y + ') scale(' + s + ')'}>
              <path d={cloud} stroke="#3c6474" strokeWidth="3.2" opacity=".74" />
              <path d={cloud} stroke="#bdebe7" strokeWidth="1.1" />
            </g>
          ))}
        </g>
      )}
      {hasSword ? (
        <g className="qidian-sword" transform="rotate(34 100 94)" strokeLinejoin="round">
          <path
            d="m101 14-8 21-2 70 10 6 9-6-3-70Z"
            fill={ink.alloy}
            stroke={crystal ? '#c6eced' : '#6c5938'}
            strokeWidth="1.7"
          />
          <path d="m101 17 1 88-9-1 2-69Z" fill={crystal ? '#acd9e2' : '#e9d19d'} />
          <path d="m101 18 5 18 2 68-6 3Z" fill={crystal ? '#7392b9' : '#aa9057'} />
          <path
            d="m101 26 1 68m-3-42-2 3v23l4 5 4-6-1-22-2-3"
            fill="none"
            stroke={crystal ? '#eef3ff' : '#f2e4b4'}
            strokeWidth=".85"
          />
          <path d="m101 81-3 4 3 5 3-4Zm0 11-4 5 4 4 4-5Z" fill={crystal ? '#e3ffff' : '#e7cb88'} />
          <path
            d="m75 99 9 3 9 1 8-4 8 4 10-1 8-4-4 10-12 6-10-4-9 4-12-6Z"
            fill={ink.alloy}
            stroke={crystal ? '#5e748a' : '#675432'}
            strokeWidth="1.8"
          />
          <path
            d="m81 104 10 4 10-5 10 5 10-5"
            stroke={crystal ? '#e8ffff' : '#eee2a9'}
            strokeWidth="1.4"
          />
          <path
            d="m96 110 11-1-1 29-9 1Z"
            fill={crystal ? '#516d83' : '#6b503f'}
            stroke={ink.edge}
            strokeWidth="1.2"
          />
          {[114, 119, 124, 129, 134].map((y) => (
            <path
              key={y}
              d={'m97 ' + y + ' 9-3'}
              stroke={crystal ? '#bedfe4' : '#cab478'}
              strokeWidth="1.5"
            />
          ))}
          <path
            d="m95 138 12-1 3 5-9 5-8-4Z"
            fill={ink.alloy}
            stroke={ink.edge}
            strokeWidth="1.2"
          />
          <path
            d="m101 146c0 6 7 4 8 11m-1-2 3 8m-3-8 1 9m-2-9-2 8"
            stroke={crystal ? '#a4dadc' : '#b8684d'}
            strokeWidth="1.35"
            strokeLinecap="round"
          />
        </g>
      ) : (
        <g strokeLinejoin="round" transform="rotate(-10 100 91)">
          <path
            d="M45 44 131 36l18 11 1 91-93 11-15-9Z"
            fill="#5f6865"
            stroke={ink.edge}
            strokeWidth="1.8"
          />
          <path
            d="m48 39 86-7 14 9-90 10-15-6Z"
            fill="#e0d9bc"
            stroke={ink.edge}
            strokeWidth="1.5"
          />
          <path
            d="m43 44 88-7 10 7-1 88-89 12-9-7Z"
            fill={ink.enamel}
            stroke={ink.edge}
            strokeWidth="1.5"
          />
          <path d="m54 46-2 93m6-94-2 92" stroke="#b7b79d" strokeWidth=".7" />
          {[56, 73, 91, 109, 126].map((y) => (
            <g key={y}>
              <circle cx="56" cy={y} r="1.4" fill="#283c3a" />
              <path d={'m43 ' + (y + 1) + ' 12-1-11-6'} stroke="#e3d4b0" strokeWidth="1.3" />
            </g>
          ))}
          <path d="m101 51 24-2v49l-24 2Z" fill="#e3dac2" stroke="#a29575" strokeWidth="1" />
          <text
            x="113"
            y="70"
            fill="#454d48"
            textAnchor="middle"
            fontFamily="serif"
            fontWeight="700"
            fontSize="13"
          >
            <tspan x="113">起</tspan>
            <tspan x="113" dy="16">
              点
            </tspan>
          </text>
          <path d="m74 130 13-2v20l-7-4-6 4Z" fill="#b76050" stroke="#704a3d" strokeWidth=".7" />
        </g>
      )}
    </ArchivePrint>
  )
}
