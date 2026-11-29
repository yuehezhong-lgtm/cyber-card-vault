import type { CardArtProps } from '../types/card'
import { ArchivePrint } from './ArchivePrint'
import { LatentInk, useEngravingInks } from './EngravingInks'

export function TencentVideoCardArt(props: CardArtProps) {
  const ink = useEngravingInks()
  return (
    <ArchivePrint {...props} series="OPTICAL STUDIES · RGB" etchedBackdrop={false}>
      {ink.defs}
      <g stroke="currentColor" fill="none" opacity=".44" strokeWidth=".7">
        <path d="M18 141 85 24l97 99M38 148h130" strokeDasharray="2 3" />
        <path d="m28 51 7-11h17m97 110h22l8-13M18 93h12m141 0h13" />
        <circle cx="91" cy="94" r="60" strokeDasharray=".8 3.9" />
      </g>
      <g strokeLinejoin="round">
        <path
          d="M55 32q-13-8-14 7v114q1 12 13 6l102-55q10-6 0-13Z"
          fill="var(--enamel-dark)"
          stroke={ink.edge}
          strokeWidth="2.6"
        />
        <path
          d="M57 26q-13-7-13 7v113q0 12 12 6l104-56q10-6 0-12Z"
          fill={ink.alloy}
          stroke={ink.edge}
          strokeWidth="2.4"
        />
        <path d="M55 31 152 86 124 90 59 52Z" fill="#d5a46b" />
        <path d="M55 31 59 52 59 129 47 144 47 38Z" fill="#75b4b6" />
        <path d="m47 144 12-15 65-39 28-4Z" fill="#83a893" />
        <path d="M62 51 129 89 62 131Z" fill={ink.enamel} stroke={ink.edge} strokeWidth="2" />
        <path d="M67 59 120 89 67 121Z" fill="none" stroke="var(--enamel-glint)" strokeWidth=".8" />
        <g transform="translate(83 90)">
          <circle r="19" fill={ink.lens} stroke={ink.edge} strokeWidth="2.1" />
          {[0, 60, 120, 180, 240, 300].map((a) => (
            <path
              key={a}
              d="M0-16 9-12 7-3 1-7Z"
              transform={'rotate(' + a + ')'}
              fill="var(--enamel-dark)"
              stroke="var(--relief-light)"
              strokeWidth=".45"
            />
          ))}
          <circle r="5.8" fill={ink.lens} />
        </g>
      </g>
      <g transform="translate(149 135)" stroke="currentColor" opacity=".8">
        <path d="M-13 10h25" strokeWidth=".6" />
        <LatentInk>
          <g fill="currentColor" stroke="none">
            <path d="M-5-1q-1-9 5-9t5 9q5 4 4 7l-3-2q-1 7-6 7t-6-7l-3 2q-1-3 4-7Z" />
            <ellipse cx="0" cy="3" rx="3.5" ry="5.5" fill="var(--relief-light)" />
            <path d="m1-5 5 2-5 1Z" fill="#e9b363" />
          </g>
        </LatentInk>
      </g>
    </ArchivePrint>
  )
}
