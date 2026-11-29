import type { CardArtProps } from '../types/card'
import { ArchivePrint } from './ArchivePrint'
import { LatentInk, useEngravingInks } from './EngravingInks'

export function QuarkDriveCardArt(props: CardArtProps) {
  const ink = useEngravingInks()
  return (
    <ArchivePrint {...props} series="CELESTIAL MECHANICS · ORBIT" etchedBackdrop={false}>
      {ink.defs}
      <g stroke="currentColor" fill="none" opacity=".43" strokeWidth=".65">
        <circle cx="100" cy="90" r="73" strokeDasharray="1 4.1" />
        <path d="M20 90h11m139 0h11M100 10v10m0 142v9m-53-34 5-5m102-94 7-7" />
        <path d="m24 49 12-9 9 2m116 88 8-6 6 2" />
        {[
          [24, 49],
          [36, 40],
          [45, 42],
          [161, 130],
          [169, 124],
          [175, 126],
        ].map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="1.3" fill="currentColor" />
        ))}
      </g>
      <g transform="rotate(-29 99 92)" strokeLinejoin="round">
        <ellipse cx="99" cy="92" rx="80" ry="23" stroke={ink.edge} strokeWidth="4" fill="none" />
        <path
          d="M62 59c19-23 51-24 72-4 19 18 21 45 5 66l19 23-16 6-19-22c-22 10-43 5-57-11-16-18-18-39-4-58Z"
          fill={ink.enamel}
          stroke={ink.edge}
          strokeWidth="2.3"
        />
        <circle cx="98" cy="82" r="42" fill={ink.lens} stroke={ink.alloy} strokeWidth="4" />
        <circle cx="98" cy="82" r="35" stroke={ink.edge} strokeWidth="1" fill="none" />
        <circle
          cx="98"
          cy="82"
          r="30"
          fill={ink.enamel}
          stroke="var(--enamel-glint)"
          strokeWidth=".8"
        />
        <g stroke="var(--enamel-glint)" fill="none">
          <ellipse cx="98" cy="82" rx="11" ry="28" strokeWidth=".8" />
          <ellipse cx="98" cy="82" rx="24" ry="28" strokeWidth=".65" />
          <ellipse cx="98" cy="82" rx="29" ry="10" strokeWidth="1" />
          <path d="M72 71q26 9 51 0m-51 22q26-9 51 0" strokeWidth=".65" />
        </g>
        <path
          d="M19 92c2 17 39 25 83 24s76-10 77-24c-7 11-38 17-79 18s-72-6-81-18Z"
          fill={ink.alloy}
          stroke={ink.edge}
          strokeWidth="1.3"
        />
        <circle
          cx="41"
          cy="107"
          r="3.2"
          fill="var(--relief-light)"
          stroke="var(--enamel-dark)"
          strokeWidth="1"
        />
      </g>
      <LatentInk>
        <g
          transform="translate(148 45) rotate(-28)"
          stroke="currentColor"
          fill="none"
          strokeLinecap="round"
        >
          <path d="M-2 0Q7 -3 21 -1M-1 2l16 2" strokeWidth="1.35" />
          <path
            d="m-5-4 1.3 3.2 3.5 1-3.5 1.2L-5 5l-1.2-3.6-3.5-1.2 3.5-1.1Z"
            fill="currentColor"
            strokeWidth=".4"
          />
        </g>
      </LatentInk>
    </ArchivePrint>
  )
}
