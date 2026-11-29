import { useId } from 'react'
import type { CardArtProps } from '../../types/card'
import { ArchivePrint } from '../ArchivePrint'
import { useEngravingInks } from '../EngravingInks'

const fronds = [
  'M62 126q-9-12-6-27',
  'M68 118q-12-16-8-35',
  'M76 109q-11-19-7-38',
  'M84 98q-10-16-8-36',
  'M93 88q-9-16-6-35',
  'M103 77q-6-13-4-29',
  'M113 65q-2-11 0-23',
  'M66 123q16 0 27-8',
  'M75 113q22-2 34-13',
  'M83 105q20-3 34-16',
  'M91 94q23-4 35-20',
  'M101 82q19-4 31-18',
  'M113 68q16-5 23-15',
  'M124 54q9-4 13-10',
]

export function ScannerCardArt(props: CardArtProps) {
  const ink = useEngravingInks()
  const uid = 'feather' + useId().replace(/[^a-zA-Z0-9_-]/g, '')
  return (
    <ArchivePrint {...props} series="OPTICAL SCAN · FINE SCRIPT" etchedBackdrop={false}>
      {ink.defs}
      <defs>
        <linearGradient id={uid + 'jade'} x1="15%" y1="25%" x2="90%" y2="78%">
          <stop stopColor="#b7dbbc" />
          <stop offset=".29" stopColor="#88b79b" />
          <stop offset=".50" stopColor="#e3eed6" />
          <stop offset=".54" stopColor="#71998b" />
          <stop offset="1" stopColor="#366b64" />
        </linearGradient>
        <linearGradient id={uid + 'scan'}>
          <stop stopColor="#b4f6d7" stopOpacity="0" />
          <stop offset=".48" stopColor="#d5fff0" />
          <stop offset="1" stopColor="#8ac9b0" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g stroke={ink.edge} strokeWidth="2.4" strokeLinecap="square">
        <path d="M27 59V39h18m110 0h19v20M26 125v22h19m111 0h17v-21" />
      </g>
      <path
        d="M31 44h11m116 0h10m-138 99h12m115 0h12"
        stroke="currentColor"
        opacity=".55"
        strokeWidth=".7"
      />
      <g stroke="currentColor" opacity=".33" strokeWidth=".65">
        <path d="M31 156h49m10 0h76m-123-5h33" strokeDasharray="1 2" />
        <path d="M35 124c14-2 15 3 29 1s23-2 32-1m15 1h47" />
      </g>
      <path
        d="M52 134c-5-14-5-30-1-44l6 5-3-14q8-21 20-31l1 11 5-18q15-13 36-17l-3 6q15-7 35-8-1 17-7 31l-13 7 10-2q-6 14-17 25l-13 4 8 1q-10 12-26 23l-11 1 4 2q-12 10-31 18Z"
        fill={'url(#' + uid + 'jade)'}
        stroke="#416e62"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path d="M52 134c27-37 55-64 96-109-10 38-39 78-76 100Z" fill="#40766a" opacity=".42" />
      <g stroke="#355f55" fill="none" strokeWidth=".8" strokeLinecap="round">
        {fronds.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <g fill="none" stroke="#edf4dc" strokeWidth=".58" opacity=".9" transform="translate(.8 -.7)">
        {fronds.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <path
        d="M41 152Q84 91 144 29 98 82 47 151Z"
        fill={ink.alloy}
        stroke="#527260"
        strokeWidth=".75"
      />
      <path d="m37 157 3-7 3 2Z" fill="#35594f" />
      <g className="scanner-scanline">
        <path d="M36 97h128" stroke={'url(#' + uid + 'scan)'} strokeWidth="2.3" />
        <path d="M29 95h3v4h-3m138-4h3v4h-3" stroke="#99cbb1" strokeWidth=".8" />
      </g>
    </ArchivePrint>
  )
}
