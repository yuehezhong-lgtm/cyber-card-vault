import type { CardArtProps } from '../../types/card'
import { ArchivePrint } from '../ArchivePrint'
import { useEngravingInks } from '../EngravingInks'
import { useDieId } from '../editions/RimTab'

export function DeepLCardArt(props: CardArtProps) {
  const id = useDieId(),
    ink = useEngravingInks()
  return (
    <ArchivePrint {...props} etchedBackdrop={false} series="FOLD STUDY · SOURCE / TARGET">
      {ink.defs}
      <defs>
        <linearGradient id={id + '-paper'} x2=".7" y2="1">
          <stop stopColor="#d2dedb" />
          <stop offset=".47" stopColor="#a3bbc1" />
          <stop offset="1" stopColor="#718895" />
        </linearGradient>
        <linearGradient id={id + '-navy'} x1=".05" y1=".03" x2=".87" y2=".95">
          <stop stopColor="#7c9baa" />
          <stop offset=".47" stopColor="#43687d" />
          <stop offset="1" stopColor="#2b455b" />
        </linearGradient>
      </defs>
      <g stroke="currentColor" fill="none" opacity=".42" strokeWidth=".7">
        <path d="M26 61V41h24m97 0h27v20M26 130v19h23m99 0h26v-19" />
        <path d="M35 152h129" strokeDasharray="1 2.9" />
      </g>
      <g className="wl-deepl-source" strokeLinejoin="round">
        <path
          d="m37 58 58-13 32 24 12 52-52 12-21 13-1-18-20-5Z"
          fill="#71848d"
          stroke={ink.edge}
          strokeWidth="1.5"
        />
        <path
          d="m36 55 58-13 31 24 11 52-51 12-21 12 .2-16-20-5Z"
          fill={'url(#' + id + '-paper)'}
          stroke="#7d939b"
          strokeWidth="1.2"
        />
        <path d="m94 42 5 28 26-4Z" fill="#e1e7db" stroke="#90a4a7" strokeWidth=".9" />
        <path d="m44 63 40-9m-37 13 29-7" stroke="#7b9297" strokeWidth=".75" />
        <g transform="rotate(-11 72 98)" fill="#486a75" fontFamily="Georgia,serif">
          <text x="54" y="104" fontSize="27">
            Aa
          </text>
          <text x="56" y="115" fontSize="4.8" letterSpacing=".8">
            SOURCE
          </text>
        </g>
      </g>
      <g className="wl-deepl-target" strokeLinejoin="round">
        <path
          d="m82 81 49-22 28 11 4 52-14 7-1 16-14-11-39 8Z"
          fill="#364b5d"
          stroke={ink.edge}
          strokeWidth="1.45"
        />
        <path
          d="m81 78 50-22 27 11 3 52-14 7-.5 15-13-11-38 9Z"
          fill={'url(#' + id + '-navy)'}
          stroke="#94acb1"
          strokeWidth="1.1"
        />
        <path d="m131 56 2 20 25-9Z" fill="#a7c0c4" stroke="#638290" strokeWidth=".85" />
        <g
          transform="rotate(-14 117 110)"
          stroke="#dbe4da"
          fill="none"
          strokeWidth="1.15"
          strokeLinecap="round"
        >
          <path d="m101 108 11-12 11 6 9-8" />
          <circle cx="101" cy="108" r="2.3" fill="#b5cdc6" />
          <circle cx="112" cy="96" r="2.3" fill="#b5cdc6" />
          <circle cx="123" cy="102" r="2.3" fill="#b5cdc6" />
          <circle cx="132" cy="94" r="2.3" fill="#b5cdc6" />
        </g>
        <path d="m101 121 31-9m-30 13 22-6" stroke="#b8cdca" strokeWidth=".7" />
      </g>
    </ArchivePrint>
  )
}
