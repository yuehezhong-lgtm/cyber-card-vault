import { ArchivePrint } from '../ArchivePrint'
import { Flare, Microtype, useStudioInk } from '../expansion/AiOptics'
import type { CardArtProps } from '../../types/card'

const stars = [
  [54, 71],
  [63, 59],
  [72, 50],
  [80, 63],
  [87, 40],
  [93, 55],
  [111, 49],
  [119, 65],
  [132, 57],
  [142, 73],
  [125, 78],
  [58, 88],
]
const skyPigments = ['#b6b4c3', '#d2beb2', '#9eb7c1', '#dbd2c0']
const seaPigments = ['#a9c7bd', '#95adb7', '#849eae', '#c9bda7']

function brushMarks(rows: number, count: number, start: number, sea: boolean) {
  const palette = sea ? seaPigments : skyPigments
  return Array.from({ length: rows * count }, (_, i) => {
    const row = Math.floor(i / count),
      column = i % count
    const phase = column * 0.84 + row * 1.17
    const x = 22 + column * (155 / count) + (row % 2) * 3.1
    const y = start + row * (sea ? 4 : 4.8) + Math.sin(phase) * (sea ? 1.9 : 2.4)
    const length = 2.3 + (Math.sin(i * 1.94) + 1) * 2.2
    const dy = sea ? Math.sin(phase) * 1.1 : -1.8 + Math.sin(phase) * 1.1
    return (
      <path
        key={i}
        d={
          'M' +
          x.toFixed(1) +
          ' ' +
          y.toFixed(1) +
          'q' +
          (length * 0.5).toFixed(1) +
          ' ' +
          (dy - 0.55).toFixed(1) +
          ' ' +
          length.toFixed(1) +
          ' ' +
          dy.toFixed(1)
        }
        stroke={palette[(row + column) % 4]}
        strokeWidth={sea ? 0.82 : 0.68}
        opacity={sea ? 0.57 : 0.45}
        strokeLinecap="round"
      />
    )
  })
}
const skyTexture = brushMarks(11, 13, 42, false)
const seaTexture = brushMarks(12, 13, 103, true)

export function MidjourneyCardArt(props: CardArtProps) {
  const frame = useStudioInk('#4d4c4d', '#ab9b80', '#ead4a9')
  const sail = useStudioInk('#867d8d', '#c0b4b1', '#ebe1c6')
  const cut = frame.id + '-porthole'
  const active = props.tier.id !== 'none'
  return (
    <ArchivePrint {...props} etchedBackdrop={false} series="MIDJOURNEY / THE NIGHT PASSAGE">
      {frame.defs}
      {sail.defs}
      <defs>
        <clipPath id={cut}>
          <circle cx="100" cy="92" r="60" />
        </clipPath>
        <linearGradient id={frame.id + '-sky'} x1=".15" y1="0" x2=".8" y2="1">
          <stop stopColor="#2e3b58" />
          <stop offset=".4" stopColor="#617995" />
          <stop offset=".72" stopColor="#b7aeb5" />
          <stop offset="1" stopColor="#e0c4a1" />
        </linearGradient>
        <linearGradient id={frame.id + '-water'} x1="0" y1="0" x2=".24" y2="1">
          <stop stopColor="#647e85" />
          <stop offset=".3" stopColor="#72899a" />
          <stop offset=".64" stopColor="#4a6470" />
          <stop offset="1" stopColor="#314753" />
        </linearGradient>
      </defs>
      <circle cx="100" cy="94" r="64.5" fill="#4c535b" opacity=".87" />
      <circle cx="100" cy="92" r="64" fill={frame.metal} stroke="#706657" strokeWidth="1.15" />
      <circle cx="100" cy="92" r="61.7" fill="#4b5058" stroke="#f1d9b3" strokeWidth=".9" />
      <g clipPath={'url(#' + cut + ')'}>
        <rect x="38" y="31" width="126" height="124" fill={'url(#' + frame.id + '-sky)'} />
        <path
          d="M32 69q23-4 50-19c20-9 41-13 53-11M38 80q31-6 56-19t56-17"
          stroke="#a6a7bf"
          strokeWidth="3.9"
          opacity=".31"
        />
        {skyTexture}
        {stars.map(([x, y], i) => (
          <circle
            key={x}
            cx={x}
            cy={y}
            r={i % 3 === 0 ? 1.12 : 0.7}
            fill={i % 2 ? '#f1d7ac' : '#e3e8db'}
          />
        ))}
        <path
          d="m54 71 9-12 17 4m31-14 8 16 13-8"
          stroke="#d3d8ce"
          strokeWidth=".45"
          opacity=".52"
        />
        <Flare x={72} y={50} r={active ? 3.8 : 2.2} fill="#f2dfb7" />
        <Flare x={142} y={73} r={2.3} fill="#e6e7d5" />
        <path
          d="M36 102c21-7 32 1 49-5 19-8 32 0 49-5 10-3 18-4 32-1v72H36Z"
          fill={'url(#' + frame.id + '-water)'}
        />
        <path
          d="M34 104q13-5 26-4t28-2q17-4 42-4t37-6"
          stroke="#d5c8b2"
          strokeWidth="1.2"
          opacity=".75"
        />
        <g className="world-ai-sea-glaze">{seaTexture}</g>
        <g strokeLinecap="round" strokeLinejoin="round">
          <path d="m114 52-1 61m-29-42-.8 41m-23-3 79 4" stroke="#5d504c" strokeWidth="1.55" />
          <path
            d="m114 52-19 55m19-55 18 55m-47-35-13 37m13-38 8 34m21-53-30 19"
            stroke="#bdb2a3"
            strokeWidth=".65"
          />
          <path
            d="M112 58c-6 20-15 36-26 46 11-3 19-2 26 1Z"
            fill={sail.metal}
            stroke="#776e71"
            strokeWidth=".9"
          />
          <path
            d="M115 63c1 14 3 28-.8 43 7-3 15-3 23-3-11-11-17-27-22.2-40Z"
            fill="#d8cfc0"
            stroke="#7d7d81"
            strokeWidth=".9"
          />
          <path
            d="M83 75c-5 14-10 24-18 31 8-2 12-1 18 1Z"
            fill="#c1bac0"
            stroke="#807785"
            strokeWidth=".8"
          />
          <path
            d="M111 67c-7 17-11 24-18 32m18-25-9 25m16-27c2 13 6 22 11 28M80 85l-9 17"
            stroke="#ece2ce"
            strokeWidth=".82"
            opacity=".84"
          />
          <path
            d="m114 52 12 3-12 3m-31 12 7 .5-7 2"
            fill="#c88f71"
            stroke="#7d645c"
            strokeWidth=".55"
          />
          <path
            d="m62 109 12 2 22 1 16-2 28-2-12 10-15 5-31-1-12-5z"
            fill="#394953"
            stroke="#31434c"
            strokeWidth="1.25"
          />
          <path d="m65 110 18 4 25 .5 29-5" stroke="#e4cc9d" strokeWidth="1.55" />
          <path d="m79 118 29 2 17-3" stroke="#79979a" strokeWidth=".9" />
          <path
            d="M48 127q14-4 31-2t23 1q11-3 29-5t22-5M63 136q16-5 34-3t39-6"
            stroke="#c1c2b4"
            strokeWidth=".95"
            opacity=".78"
          />
        </g>
        <g className="world-ai-light" opacity=".62" strokeLinecap="round">
          <path
            d="m122 110 8-1m-18 7 12-1m-15 13 7-1m-2 6 6-1m-14 5 4-.8m-6 6 7-.5"
            stroke="#e3cfaf"
            strokeWidth=".9"
          />
        </g>
      </g>
      <g stroke={frame.metal} strokeWidth=".9" opacity=".85">
        <path d="M30 94h6m128 0h6m-70-71v5m0 128v4" />
      </g>
      <Microtype x={100} y={168} size={3.7} anchor="middle">
        OIL STUDY / NOCTURNE
      </Microtype>
    </ArchivePrint>
  )
}
