import { ArchivePrint } from '../ArchivePrint'
import { LatentInk } from '../EngravingInks'
import { Microtype, useStudioInk } from '../expansion/AiOptics'
import type { CardArtProps } from '../../types/card'

const outer = 'M100 27 163 63v68l-63 35-63-35V63Z'
const solid = 'M100 43 149 71v52l-49 28-49-28V71Z'
const top = 'M100 43 149 71l-49 28-49-28Z'
const left = 'M51 71l49 28v52l-49-28Z'
const right = 'm100 99 49-28v52l-49 28Z'
const fractions = [0.18, 0.36, 0.54, 0.72, 0.9]

export function CursorCardArt(props: CardArtProps) {
  const graphite = useStudioInk('#171b20', '#575c64', '#cbcdcd')
  const cut = graphite.id + '-cube'
  return (
    <ArchivePrint {...props} etchedBackdrop={false} series="CURSOR / VOLUMETRIC EDITOR">
      {graphite.defs}
      <defs>
        <linearGradient id={graphite.id + '-top'} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#747b7c" />
          <stop offset=".53" stopColor="#393e45" />
          <stop offset="1" stopColor="#24262c" />
        </linearGradient>
        <clipPath id={cut}>
          <path d={solid} />
        </clipPath>
      </defs>
      <g fill="none" strokeLinejoin="round">
        <path d={outer} stroke="#1b2024" strokeWidth="2.4" />
        <path d={outer} stroke="#a5a9a9" strokeWidth=".95" />
        <g stroke="#929697" opacity=".82" strokeWidth=".65" strokeDasharray="1.6 2.8">
          <path d="m37 63 63 36 63-36m-63 36v67m0-139v70l-63 34m63-34 63 34" />
        </g>
        <path d={solid} stroke="#11161b" strokeWidth="2.3" fill="#282b32" />
        <path d={left} fill="#292e35" stroke="#8c959b" strokeWidth="1" />
        <path d={right} fill="#161a1e" stroke="#a3a8a9" strokeWidth="1" />
        <path d={top} fill={'url(#' + graphite.id + '-top)'} stroke="#d2d5cf" strokeWidth="1" />
        {fractions.map((t) => (
          <g key={t} strokeWidth=".65" stroke="#97a1a4" opacity=".48">
            <path
              d={
                'M' +
                (51 + 49 * t) +
                ' ' +
                (71 - 28 * t) +
                'l49 28M' +
                (100 + 49 * t) +
                ' ' +
                (43 + 28 * t) +
                'l-49 28'
              }
            />
            <path
              d={
                'M' +
                (51 + 49 * t) +
                ' ' +
                (71 + 28 * t) +
                'v52M51 ' +
                (71 + 52 * t) +
                'l49 28 49-28'
              }
            />
            <path d={'M' + (100 + 49 * t) + ' ' + (99 - 28 * t) + 'v52'} />
          </g>
        ))}
        <g clipPath={'url(#' + cut + ')'}>
          <g className="world-ai-light">
            <path
              d="m49 139 64-101m-42 120 63-108"
              stroke="#cbd9d7"
              strokeWidth="4.6"
              opacity=".12"
            />
            <path d="m59 141 61-99" stroke="#eef7ee" strokeWidth=".85" opacity=".52" />
          </g>
        </g>
        <path
          d="m82 84 48 1-13 10 11 16-7 5-12-17-9 15Z"
          fill="#272e32"
          stroke="#151b1e"
          strokeWidth="2.5"
        />
        <path
          d="m81 82 48 1-13 10 11 16-7 5-12-17-9 15Z"
          fill={graphite.metal}
          stroke="#dddcd2"
          strokeWidth="1.1"
        />
        <path d="m81 82 27 15 12 17m-39-32 35 11" stroke="#e7e8dc" strokeWidth=".8" />
      </g>
      <LatentInk>
        <path d="m150 56 9 5V50m-9 86 9-5v9" stroke="#d4f1e6" strokeWidth="1" />
        <Microtype x={144} y={151} size={3.7} fill="#d5f1e3">
          ACCEPT
        </Microtype>
      </LatentInk>
      <g stroke="currentColor" opacity=".64" strokeWidth=".7">
        <path d="m26 143 7-4m141-90-7 4M102 16v5" />
      </g>
    </ArchivePrint>
  )
}
