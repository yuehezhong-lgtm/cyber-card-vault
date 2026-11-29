import type { CardArtProps } from '../../types/card'
import { ArchivePrint } from '../ArchivePrint'
import { useEngravingInks } from '../EngravingInks'
import { useDieId } from '../editions/RimTab'
import './StreamingStudio.css'

const nightStars = [
  [46, 62, 1],
  [53, 47, 0.8],
  [64, 39, 1.3],
  [73, 53, 1],
  [86, 31, 1.1],
  [106, 34, 0.9],
  [118, 49, 1.3],
  [131, 36, 0.9],
  [145, 51, 1.1],
  [154, 63, 0.85],
  [161, 77, 1.4],
  [41, 93, 0.8],
  [150, 104, 1],
  [68, 80, 0.7],
  [133, 92, 0.7],
]
const bursts = Array.from({ length: 13 }, (_, i) => (i * 360) / 13)
function Firework({ x, y, scale, color }: { x: number; y: number; scale: number; color: string }) {
  return (
    <g
      transform={'translate(' + x + ' ' + y + ') scale(' + scale + ')'}
      fill="none"
      strokeLinecap="round"
    >
      {bursts.map((a, i) => (
        <g key={a} transform={'rotate(' + a + ')'}>
          <path
            d={'M0-3q' + (i % 2 ? '.6' : '-.8') + '-3 0-' + (6 + (i % 4))}
            stroke={color}
            strokeWidth="1.05"
          />
          <circle cx={i % 2 ? 1 : 0} cy={-13 - (i % 3)} r=".85" fill={color} stroke="none" />
        </g>
      ))}
      <circle r="1.45" fill="#f5dfae" stroke="none" />
    </g>
  )
}

export function DisneyPlusCardArt(props: CardArtProps) {
  const id = useDieId(),
    ink = useEngravingInks()
  return (
    <ArchivePrint {...props} series="MIDNIGHT · WISHES IN THE SKY" etchedBackdrop={false}>
      {ink.defs}
      <defs>
        <radialGradient id={id + '-blue'} cx=".47" cy=".7" r=".8">
          <stop stopColor="#4e637e" />
          <stop offset=".5" stopColor="#344665" />
          <stop offset="1" stopColor="#1c2849" />
        </radialGradient>
        <linearGradient id={id + '-stone'} x1=".1" y1=".15" x2=".9" y2=".95">
          <stop stopColor="#dfd9ce" />
          <stop offset=".47" stopColor="#b8bdc9" />
          <stop offset="1" stopColor="#71869a" />
        </linearGradient>
        <linearGradient id={id + '-roof'} x2="1" y2="1">
          <stop stopColor="#a5adc9" />
          <stop offset=".5" stopColor="#7687ac" />
          <stop offset="1" stopColor="#4f648a" />
        </linearGradient>
        <clipPath id={id + '-arch'}>
          <path d="M35 143V89a65 65 0 0 1 130 0v54Z" />
        </clipPath>
      </defs>
      <path
        d="M32 146V89a68 68 0 0 1 136 0v57Z"
        stroke={ink.edge}
        strokeWidth="1.7"
        fill="#616b7d"
      />
      <path
        d="M35 143V89a65 65 0 0 1 130 0v54Z"
        stroke="#a8adc1"
        strokeWidth=".7"
        fill={'url(#' + id + '-blue)'}
      />
      <g clipPath={'url(#' + id + '-arch)'}>
        <g fill="#d8d5ca">
          {nightStars.map(([x, y, r]) => (
            <circle key={x} cx={x} cy={y} r={r} />
          ))}
        </g>
        <g className="world-disney-bursts">
          <Firework x={68} y={58} scale={0.83} color="#f2cab1" />
          <Firework x={129} y={55} scale={0.62} color="#c4d6f0" />
          <Firework x={148} y={84} scale={0.54} color="#b5b9de" />
        </g>
        <g className="world-disney-trail">
          <path
            d="M45 100q20-59 82-60"
            fill="none"
            stroke="#d3d7e5"
            strokeWidth="1"
            strokeDasharray="3 1.8"
          />
          <path d="m128 37 .9 2.5 3.1.8-3.1 1-.9 2.7-.9-2.7-3.1-1 3.1-.8Z" fill="#f6e2b0" />
        </g>
        <path d="M29 129q21-18 39-7t32-2 32-1 41-1v28H29Z" fill="#465d70" />
        <g
          fill={'url(#' + id + '-stone)'}
          stroke="#68798c"
          strokeWidth=".85"
          strokeLinejoin="round"
        >
          <path d="M55 139v-23h12v20l6-3V94h14v20h9V85h17v31h9V99h13v34l11 3v-20h9v23Z" />
          <path d="M88 136v-22l12-15 16 15v22Z" />
          <path d="M96 93V77h12v17Z" />
          <path d="M77 98V88h7v11m40 4v-9h7v10" />
        </g>
        <g fill={'url(#' + id + '-roof)'} stroke="#adb5c8" strokeWidth=".75" strokeLinejoin="round">
          <path d="m93 78 9-23 9 23Z" />
          <path d="m70 93 10-18 10 18Z" />
          <path d="m119 99 9-17 9 17Z" />
          <path d="m52 116 9-14 9 14Z" />
          <path d="m140 116 8-12 9 12Z" />
          <path d="m87 114 14-18 16 18-3-1-13-13-11 14Z" />
        </g>
        <g fill="#475a70" stroke="#aab0b8" strokeWidth=".6">
          <path d="M96 139v-10q4-10 10 0v10Z" />
          <path d="M100 90v-7q2-4 4 0v7Zm-22 15v-5q2-4 4 0v5Zm48 6v-6q2-4 4 0v6Z" />
        </g>
        <g fill="none" stroke="#d6c7a6" strokeWidth=".8">
          <path d="M102 58V47l7 2-7 2m-21 26v-8l5 1.5-5 1.2m47 11v-7l5 1.5-4.7 1.2" />
        </g>
        <path d="M34 141q64-7 132 0" fill="none" stroke="#9caab1" strokeWidth="1.3" />
      </g>
      <text
        x="100"
        y="163"
        textAnchor="middle"
        fontFamily="monospace"
        fontSize="6.3"
        letterSpacing="1.35"
        fill="currentColor"
      >
        WISH UPON A STAR
      </text>
    </ArchivePrint>
  )
}
