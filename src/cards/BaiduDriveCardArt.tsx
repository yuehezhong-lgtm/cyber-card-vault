import type { CardArtProps } from '../types/card'
import { ArchivePrint } from './ArchivePrint'
import { LatentInk, useEngravingInks } from './EngravingInks'

export function BaiduDriveCardArt(props: CardArtProps) {
  const ink = useEngravingInks()
  return (
    <ArchivePrint {...props} series="PERSONAL ARCHIVE · FILE ARRAY" etchedBackdrop={false}>
      {ink.defs}
      <g fill="none" stroke="currentColor" opacity=".32" strokeWidth=".6">
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d={'M' + (14 + i * 18) + ' ' + (129 + i * 5) + 'l76-50 86 22'} />
        ))}
        <path d="m16 125 97 29 72-48M27 47l29-18h45" />
      </g>
      <g strokeLinejoin="round">
        <path
          d="m31 72 56-41q3-2 6-1l75 21q4 1 4 5v64l-57 43-84-24Z"
          fill={ink.enamel}
          stroke="var(--relief-shadow)"
          strokeWidth="2.2"
        />
        <path d="m32 71 58-40 81 23-58 43Z" fill={ink.alloy} stroke={ink.edge} strokeWidth="1.7" />
        <path
          d="m39 70 52-35 69 20-49 36Z"
          fill="none"
          stroke="var(--relief-shadow)"
          strokeWidth=".8"
        />
        <path d="m31 72 82 25v64l-82-23Z" fill={ink.enamel} stroke={ink.edge} strokeWidth="1.4" />
        <path d="m114 97 58-43v65l-58 43Z" fill={ink.alloy} stroke={ink.edge} strokeWidth="1.3" />
        {[0, 1, 2].map((i) => (
          <g key={i} transform={'translate(0 ' + i * 18 + ')'}>
            <path
              d="m38 82 66 19v12l-66-19Z"
              fill="var(--enamel-dark)"
              stroke={ink.edge}
              strokeWidth=".95"
            />
            <path d="m43 87 42 12" stroke="var(--relief-mid)" strokeWidth="1.1" />
            <path d="m92 100 7 2" stroke="var(--enamel-glint)" strokeWidth="1.8" />
          </g>
        ))}
        {Array.from({ length: 8 }, (_, i) => (
          <path
            key={i}
            d={'m' + (123 + i * 5.4) + ' ' + (134 - i * 3.9) + 'v8'}
            stroke="var(--relief-shadow)"
            strokeWidth="1.5"
          />
        ))}
        <g transform="matrix(1 .27 -.66 .46 96 59)">
          <path
            d="M-23 4q-7-12 4-16 5-13 19-7 12-4 17 7 13 0 12 11-1 9-13 9h-31q-7 0-8-4Z"
            fill={ink.enamel}
            stroke="var(--relief-light)"
            strokeWidth="2"
          />
          <path
            d="m-12-1 2-3q3-5 9-1l5 3q5 3 8-2"
            stroke="var(--enamel-glint)"
            strokeWidth="2.5"
            fill="none"
          />
        </g>
        <g transform="matrix(1 -.70 0 1 143 96)">
          <rect
            x="-14"
            y="-9"
            width="29"
            height="19"
            rx="2"
            fill={ink.enamel}
            stroke={ink.edge}
            strokeWidth="1.3"
          />
          <LatentInk>
            <g fill="var(--relief-light)">
              <ellipse cx="-6" cy="-1" rx="1.5" ry="2" />
              <ellipse cx="-2.5" cy="-4" rx="1.6" ry="2" />
              <ellipse cx="2" cy="-4" rx="1.6" ry="2" />
              <ellipse cx="5.5" cy="-1" rx="1.5" ry="2" />
              <path d="M-4 2q4-6 8 0 4 6-2 4l-3 0q-6 2-3-4Z" />
            </g>
          </LatentInk>
        </g>
      </g>
    </ArchivePrint>
  )
}
