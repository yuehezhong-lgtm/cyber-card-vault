import { useId } from 'react'
import type { CardArtProps } from '../../types/card'
import { ArchivePrint } from '../ArchivePrint'
import './developer-prints.css'

export function FigmaCardArt(props: CardArtProps) {
  const id = 'paths-' + useId().replace(/[^\w-]/g, '')
  return (
    <ArchivePrint {...props} series="VECTOR MASTER / CURVE STUDY" etchedBackdrop={false}>
      <defs>
        <pattern id={id + '-paper'} width="7.5" height="7.5" patternUnits="userSpaceOnUse">
          <path d="M7.5 0H0v7.5" fill="none" stroke="#779097" strokeWidth=".4" opacity=".65" />
        </pattern>
        <linearGradient id={id + '-sheet'} x2=".8" y2="1">
          <stop stopColor="#eeeedf" />
          <stop offset=".7" stopColor="#d1dacd" />
          <stop offset="1" stopColor="#aabac0" />
        </linearGradient>
      </defs>
      <g transform="rotate(-8 98 93)">
        <path d="M32 35h118l14 16v98H32Z" fill="#485367" opacity=".45" transform="translate(3 4)" />
        <path
          d="M32 35h118l14 16v98H32Z"
          fill={'url(#' + id + '-sheet)'}
          stroke="#586c71"
          strokeWidth=".8"
        />
        <path d="M32 35h118l14 16v98H32Z" fill={'url(#' + id + '-paper)'} />
        <path d="M150 35v16h14" stroke="#647e80" strokeWidth=".7" />
        <g transform="translate(71 51)">
          <path d="M20 0H10a10 10 0 0 0 0 20h10Z" fill="#f56848" />
          <path d="M20 0h10a10 10 0 0 1 0 20H20Z" fill="#ff9b89" />
          <path d="M20 20H10a10 10 0 1 0 0 20h10Z" fill="#9b71e2" />
          <circle cx="30" cy="30" r="10" fill="#2cb6df" />
          <path d="M20 40H10a10 10 0 1 0 10 10Z" fill="#33b98c" />
        </g>
        <g fill="none" stroke="#2b6de5" strokeWidth="1.1">
          <rect x="66" y="46" width="50" height="70" />
          <path d="M42 125C62 95 100 147 144 97" strokeWidth="1.9" />
          <path d="m42 125 14-21m88-7-18 20" strokeWidth=".8" />
        </g>
        {[
          [66, 46],
          [116, 46],
          [66, 116],
          [116, 116],
          [42, 125],
          [144, 97],
        ].map(([x, y]) => (
          <rect
            key={x + '-' + y}
            x={x - 2}
            y={y - 2}
            width="4"
            height="4"
            fill="#f6f8eb"
            stroke="#2565d5"
            strokeWidth="1.1"
          />
        ))}
        <g fill="#2972df">
          <circle cx="56" cy="104" r="1.7" />
          <circle cx="126" cy="117" r="1.7" />
        </g>
        <g className="vector-cursor">
          <path
            d="m126 76 4.1 13.6 2.5-5 5.1-2.1Z"
            fill="#287bdc"
            stroke="#eff9ef"
            strokeWidth="1.15"
          />
        </g>
      </g>
      <path
        d="M16 49h10m-5-5v10m143 83h10m-5-5v10"
        stroke="currentColor"
        opacity=".55"
        strokeWidth=".8"
      />
    </ArchivePrint>
  )
}
