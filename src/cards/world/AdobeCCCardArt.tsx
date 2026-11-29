import type { CardArtProps } from '../../types/card'
import { ArchivePrint } from '../ArchivePrint'
import { useEngravingInks } from '../EngravingInks'
import { useDieId } from '../editions/RimTab'
import './StreamingStudio.css'

const matrices = [
  { text: 'Ps', x: 56, y: 65, colour: '#a2cddd', base: '#395663' },
  { text: 'Ae', x: 90, y: 65, colour: '#c6b2d3', base: '#51455d' },
  { text: 'Pr', x: 124, y: 65, colour: '#c7afda', base: '#53435c' },
  { text: 'Lr', x: 56, y: 98, colour: '#9dc6cf', base: '#3e5960' },
  { text: 'Ai', x: 90, y: 98, colour: '#e0b48f', base: '#695044' },
  { text: 'Id', x: 124, y: 98, colour: '#dca7b5', base: '#694652' },
]
export function AdobeCCCardArt(props: CardArtProps) {
  const id = useDieId(),
    ink = useEngravingInks()
  const active = (t: string) =>
    props.tier.id === 'all' ||
    (props.tier.id === 'single' && t === 'Ps') ||
    (props.tier.id === 'photo' && (t === 'Ps' || t === 'Lr'))
  return (
    <ArchivePrint {...props} series="CREATIVE CLOUD · PROCESS PLATE" etchedBackdrop={false}>
      {ink.defs}
      <defs>
        <linearGradient id={id + '-red'} x1="0" y1=".03" x2=".9" y2="1">
          <stop stopColor="#986563" />
          <stop offset=".24" stopColor="#704146" />
          <stop offset=".61" stopColor="#492e39" />
          <stop offset="1" stopColor="#7e4e52" />
        </linearGradient>
        <pattern
          id={id + '-codes'}
          width="27"
          height="8"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-20)"
        >
          <text
            x="0"
            y="5.8"
            fontFamily="monospace"
            fontSize="4"
            letterSpacing=".45"
            fill="#dbaea0"
            opacity=".43"
          >
            Ps Ae Pr
          </text>
        </pattern>
      </defs>
      <g stroke="currentColor" fill="none" opacity=".52" strokeWidth=".65">
        <path d="M24 60V38h31m90 0h31v23M24 134v19h33m90 0h29v-21" />
        <path d="M40 154h120" strokeDasharray="1.5 3" />
      </g>
      <g transform="rotate(-6 101 95)" strokeLinejoin="round">
        <path
          d="m45 46 117 1 5 7v84l-5 6-118-1-5-6V52Z"
          fill="#4f3c42"
          stroke={ink.edge}
          strokeWidth="1.65"
        />
        <path
          d="M45 47h116v92H45Z"
          fill={'url(#' + id + '-red)'}
          stroke="#bc9389"
          strokeWidth="1.15"
        />
        <path d="M46 48h114v90H46Z" fill={'url(#' + id + '-codes)'} />
        <path d="M51 60h103m-103 69h103" stroke="#c18f81" strokeWidth=".8" />
        <g fontFamily="monospace" fill="#efd3b9">
          <text x="52" y="56.2" fontSize="5.6" letterSpacing="1">
            CREATIVE MATRIX
          </text>
          <text x="154" y="55.8" fontSize="4.9" textAnchor="end">
            RGB / 076
          </text>
        </g>
        <g className="world-adobe-bus" fill="none" stroke="#ce9380" strokeWidth=".7">
          <path d="M48 80h12m21 3h7l4-4h11m10 8h8l6-5h27m-105 27h20l4 6h15l4-7h24l2 3h36" />
        </g>
        {matrices.map(({ text, x, y, colour, base }) => (
          <g key={text} transform={'translate(' + x + ' ' + y + ')'}>
            <rect
              x=".8"
              y="2"
              width="25"
              height="25"
              rx="3"
              fill="#422b35"
              stroke="#503840"
              strokeWidth=".8"
            />
            <rect
              width="25"
              height="25"
              rx="3"
              fill={active(text) ? base : '#554348'}
              stroke={active(text) ? colour : '#a48680'}
              strokeWidth={active(text) ? 1.4 : 1}
            />
            <path
              d="M3 7V3h4m15 16v3h-4"
              fill="none"
              stroke={colour}
              opacity={active(text) ? 0.73 : 0.45}
              strokeWidth=".65"
            />
            <text
              x="12.5"
              y="17.8"
              textAnchor="middle"
              fontSize="13.8"
              fontWeight="600"
              fontFamily="Arial,sans-serif"
              fill={active(text) ? colour : '#cbb2ab'}
            >
              {text}
            </text>
          </g>
        ))}
        <g className="world-adobe-proof" fill="#d6a69b">
          <path d="M53 132h16v1.4H53zm19 0h9v1.4h-9zm12 0h4v1.4h-4Z" />
          <circle cx="145" cy="132.9" r="1.3" />
          <circle cx="151" cy="132.9" r="1.3" />
        </g>
      </g>
    </ArchivePrint>
  )
}
