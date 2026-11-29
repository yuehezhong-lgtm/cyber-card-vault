import { useId } from 'react'
import type { CardArtProps } from '../../types/card'
import { ArchivePrint } from '../ArchivePrint'
import { useEngravingInks } from '../EngravingInks'
import './tech-art.css'

const crescent =
  'M134 36C98 17 53 35 37 72c-18 41 0 78 32 92 30 14 64 3 83-21-33 11-68-5-78-33-11-30 7-61 34-70 8-3 17-4 26-4Z'
const craters = [
  [53, 82, 6],
  [57, 67, 2.5],
  [44, 99, 3],
  [52, 117, 4.6],
  [67, 137, 6.5],
  [80, 151, 3.4],
  [93, 157, 2.5],
]

export function KimiCardArt(props: CardArtProps) {
  const ink = useEngravingInks()
  const id = 'lunar-' + useId().replace(/[^a-z\d_-]/gi, '')
  return (
    <ArchivePrint {...props} etchedBackdrop={false} series="MOONSHOT · LUNAR OBSERVATORY">
      {ink.defs}
      <defs>
        <linearGradient id={id} x1="8%" y1="19%" x2="88%" y2="90%">
          <stop stopColor="#f8efd2" />
          <stop offset=".31" stopColor="#c1c4d1" />
          <stop offset=".57" stopColor="#f1e8e0" />
          <stop offset="1" stopColor="#8d8fa9" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="currentColor" opacity=".43" strokeWidth=".7">
        <circle cx="104" cy="96" r="74" strokeDasharray="1.1 5.8" />
        <path d="m40 50 27-23 34-4m39 26 18-7 12 11m-1 74 7-16 9-5" />
        <circle cx="67" cy="27" r="1.3" />
        <circle cx="157" cy="42" r="1.5" />
      </g>
      <path
        d={crescent}
        transform="translate(0 2.3)"
        fill="#575b76"
        stroke={ink.edge}
        strokeWidth="1.6"
      />
      <path d={crescent} fill={'url(#' + id + ')'} stroke={ink.edge} strokeWidth="1.8" />
      <path
        d="M117 37C78 31 44 62 43 98c-2 26 15 52 40 62"
        fill="none"
        stroke="#f4efdf"
        strokeWidth="1.4"
      />
      <g>
        {craters.map(([x, y, r]) => (
          <g key={x}>
            <ellipse
              cx={x}
              cy={y}
              rx={r}
              ry={r * 0.62}
              transform={'rotate(-29 ' + x + ' ' + y + ')'}
              fill="#a2a0b6"
              stroke="#797b96"
              strokeWidth=".73"
            />
            <path
              d={
                'M' +
                (x - r * 0.77) +
                ' ' +
                (y + r * 0.34) +
                'q' +
                r +
                ' ' +
                r * 0.34 +
                ' ' +
                r * 1.59 +
                ' ' +
                -r * 0.48
              }
              fill="none"
              stroke="#f1ecd9"
              strokeWidth=".9"
            />
          </g>
        ))}
      </g>
      <g strokeLinejoin="round">
        <path
          d="m122 111-16 29m20-29 14 29m-17-28v24"
          stroke="#414e69"
          strokeWidth="4.2"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="m122 111-16 29m20-29 14 29m-17-28v24"
          stroke={ink.edge}
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
        <path d="M117 92q5 11 9 4l6-10" stroke="#525a7a" strokeWidth="5.8" fill="none" />
        <circle cx="124" cy="107" r="5.5" fill={ink.alloy} stroke="#485875" strokeWidth="1.3" />
        <g transform="rotate(-28 128 81)">
          <path d="M91 76h17v9H91Z" fill={ink.edge} stroke="#3d485f" strokeWidth="1.2" />
          <path d="M103 73l46-3v21l-46-3Z" fill="#555d82" stroke={ink.edge} strokeWidth="1.5" />
          <path d="m107 76 39-2v4l-39 1Z" fill="#c9c9df" />
          <path
            d="M146 68h10l3 3v18l-3 4h-10Z"
            fill={ink.alloy}
            stroke="#5b657e"
            strokeWidth="1.35"
          />
          <ellipse
            cx="156"
            cy="80.5"
            rx="3"
            ry="10"
            fill="#445c7b"
            stroke="#dad9ed"
            strokeWidth="1.1"
          />
          <path d="M110 74v13m28-16v19" stroke="#c1bccf" strokeWidth=".92" />
        </g>
      </g>
      <g className="kimi-star-glint" fill="#fff4cf" stroke="#8690b2" strokeWidth=".72">
        <path d="m161 45 2 5.8 5.6 1.8-5.6 2.1-2 5.6-1.8-5.6-5.5-2.1 5.5-1.8Z" />
        <circle cx="148" cy="31" r="1.7" />
        <circle cx="173" cy="73" r="1.3" />
      </g>
    </ArchivePrint>
  )
}
