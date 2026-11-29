import type { CardArtProps } from '../types/card'
import { ArchivePrint } from './ArchivePrint'
import { LatentInk, useEngravingInks } from './EngravingInks'

export function QQMusicCardArt(props: CardArtProps) {
  const ink = useEngravingInks()
  return (
    <ArchivePrint {...props} series="CHAMBER MUSIC · GEM CUT" etchedBackdrop={false}>
      {ink.defs}
      <g fill="none" stroke="currentColor" opacity=".39" strokeWidth=".7">
        {Array.from({ length: 5 }, (_, i) => (
          <path
            key={i}
            d={
              'M18 ' +
              (72 + i * 7) +
              ' C64 ' +
              (90 + i * 7) +
              ' 127 ' +
              (41 + i * 7) +
              ' 182 ' +
              (58 + i * 7)
            }
          />
        ))}
        <path d="M25 127q29 44 78 34m31-12 8-6m-111-82 3-5" />
      </g>
      <g strokeLinejoin="round">
        <path
          d="m78 91 32-55 33-8 21 18-5 24-46 9-20 39c7 11 4 26-8 37-15 13-35 13-46 1-12-14-6-37 12-49 8-6 18-8 27-7Z"
          fill="var(--enamel-dark)"
          stroke={ink.edge}
          strokeWidth="2.7"
        />
        <path
          d="m77 98 31-65 34-8 19 17-7 23-45 11-20 43c5 10 2 21-7 30-14 13-34 14-45 1-10-13-4-32 12-44 8-6 19-9 28-8Z"
          fill={ink.enamel}
          stroke={ink.alloy}
          strokeWidth="2.2"
        />
        <g stroke={ink.edge} strokeWidth=".8">
          <path d="m108 33 34-8-10 17-19 17Z" fill={ink.alloy} />
          <path d="m142 25 19 17-29 0Z" fill="var(--enamel-glint)" />
          <path d="m161 42-7 23-22-23Z" fill="var(--enamel-mid)" />
          <path d="m132 42 22 23-45 11 4-17Z" fill={ink.enamel} />
          <path d="m108 33 5 26-29 51-7-12Z" fill={ink.alloy} />
          <path d="m113 59-4 17-20 43-5-9Z" fill="var(--enamel-mid)" />
          <path d="m49 106 28-8 7 12-25 7Z" fill="var(--enamel-glint)" />
          <path d="m49 106 10 11-22 33q-10-18 12-44Z" fill={ink.alloy} />
          <path d="m37 150 22-33 18 11 5 21q-25 20-45 1Z" fill={ink.enamel} />
          <path d="m59 117 25-7 5 9-12 9Z" fill={ink.lens} />
          <path d="m77 128 12-9q7 14-7 30Z" fill={ink.alloy} />
        </g>
        <path
          d="m109 33 16-4m11 16-18 13m-78 77 11-18"
          stroke="#fff7df"
          opacity=".9"
          strokeWidth="1.15"
          fill="none"
        />
      </g>
      <g
        transform="translate(116 124) rotate(-8)"
        stroke="currentColor"
        strokeWidth=".6"
        opacity=".72"
      >
        {[0, 3, 6, 9, 12].map((y) => (
          <path key={y} d={'M0 ' + y + 'h44'} />
        ))}
        <LatentInk>
          <g fill="currentColor" strokeWidth="1.3">
            <ellipse cx="10" cy="9" rx="2.9" ry="1.85" transform="rotate(-16 10 9)" />
            <ellipse cx="22" cy="6" rx="2.9" ry="1.85" />
            <ellipse cx="34" cy="3" rx="2.9" ry="1.85" />
            <path d="M12 9V-3l12-3v12M36 3v-12l4 3" fill="none" />
            <path d="m12-3 12-3v2L12-1Z" />
          </g>
        </LatentInk>
      </g>
    </ArchivePrint>
  )
}
