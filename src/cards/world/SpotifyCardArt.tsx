import type { CardArtProps } from '../../types/card'
import { ArchivePrint } from '../ArchivePrint'
import { useEngravingInks } from '../EngravingInks'
import { useDieId } from '../editions/RimTab'
import './StreamingStudio.css'

const chartLines = Array.from(
  { length: 15 },
  (_, i) =>
    'M' +
    (22 + i * 3.4) +
    ' 140C' +
    (56 + i * 3.7) +
    ' ' +
    (112 - i * 0.8) +
    ' ' +
    (65 + i * 0.6) +
    ' ' +
    (62 + i * 2) +
    ' ' +
    (103 + i * 1.7) +
    ' ' +
    (64 + i * 0.4) +
    'S' +
    (157 + i * 0.7) +
    ' ' +
    (56 - i * 1.7) +
    ' ' +
    (183 + i * 0.7) +
    ' ' +
    (30 - i),
)
const energyCurve = 'M31 112c21-6 31-36 49-36 19 0 13 31 39 29 18-1 25-21 51-25'
export function SpotifyCardArt(props: CardArtProps) {
  const id = useDieId(),
    ink = useEngravingInks()
  return (
    <ArchivePrint {...props} series="WRAPPED · STEREO PRINT" etchedBackdrop={false}>
      {ink.defs}
      <defs>
        <clipPath id={id + '-sleeve'}>
          <rect x="38" y="36" width="121" height="121" rx="2.2" />
        </clipPath>
        <linearGradient id={id + '-wax'} x2="1" y2="1">
          <stop stopColor="#a8c29b" />
          <stop offset=".22" stopColor="#568f75" />
          <stop offset=".6" stopColor="#314548" />
          <stop offset=".82" stopColor="#83927e" />
          <stop offset="1" stopColor="#3a5e52" />
        </linearGradient>
      </defs>
      <g transform="rotate(-7 99 98)">
        <path d="M36 36h127v124H36Z" fill="#4c5751" stroke={ink.edge} strokeWidth="1.6" />
        <rect
          x="38"
          y="36"
          width="121"
          height="121"
          rx="2.2"
          fill="#223a31"
          stroke="#829683"
          strokeWidth="1"
        />
        <g clipPath={'url(#' + id + '-sleeve)'}>
          <circle
            cx="124"
            cy="74"
            r="44"
            fill={'url(#' + id + '-wax)'}
            stroke="#a5b59c"
            strokeWidth="1"
          />
          {[40, 37.5, 35, 32.5, 30, 24, 21].map((r) => (
            <circle
              key={r}
              cx="124"
              cy="74"
              r={r}
              stroke="#b0b69c"
              strokeWidth=".55"
              opacity=".48"
              fill="none"
            />
          ))}
          <circle cx="124" cy="74" r="13" stroke="#b0bd97" strokeWidth="1" fill="#709780" />
          <circle cx="124" cy="74" r="2.4" fill="#344e42" />
          <g className="world-wrapped-lines" fill="none" strokeWidth="1.75">
            {chartLines.map((d, i) => (
              <path
                key={i}
                d={d}
                stroke={i % 5 === 0 ? '#d4d38b' : i % 3 === 0 ? '#7db4a3' : '#8cbe86'}
              />
            ))}
          </g>
          <g className="world-wrapped-echo">
            <path
              d={energyCurve}
              transform="translate(0 14)"
              stroke="#d1a1a0"
              fill="none"
              strokeWidth="2.4"
            />
            <path
              d={energyCurve}
              transform="translate(0 18)"
              stroke="#a98188"
              fill="none"
              strokeWidth=".85"
            />
          </g>
          <path d="M37 35h120v21H37Z" fill="#2b4739" opacity=".88" />
          <text
            x="43"
            y="50"
            fontSize="12.6"
            fontFamily="Arial,sans-serif"
            fontWeight="800"
            letterSpacing="1.1"
            fill="#d1ddb1"
          >
            WRAPPED
          </text>
          <text
            x="44"
            y="149"
            fontSize="5.6"
            fontFamily="monospace"
            letterSpacing="1"
            fill="#d3ddbd"
          >
            SIDE A / REPEAT
          </text>
          <g
            transform="translate(146 141)"
            fill="none"
            stroke="#c8d7b3"
            strokeWidth="1.3"
            strokeLinecap="round"
          >
            <path d="M-5-2q5-3 10 .3M-4 .6q4-2 8 .2M-3 3q3-.9 6 .2" />
          </g>
        </g>
      </g>
    </ArchivePrint>
  )
}
