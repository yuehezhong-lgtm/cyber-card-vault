import type { CardArtProps } from '../../types/card'
import { ArchivePrint } from '../ArchivePrint'
import { useEngravingInks } from '../EngravingInks'
import { useDieId } from '../editions/RimTab'
import './StreamingStudio.css'

const graphNodes = [
  [35, 91],
  [52, 66],
  [65, 47],
  [86, 43],
  [111, 31],
  [145, 50],
  [161, 72],
  [164, 97],
  [145, 128],
  [127, 146],
  [97, 156],
  [70, 144],
  [45, 121],
  [61, 112],
  [146, 85],
]
const facets = [
  { d: 'M64 107l12-43 25-22-11 45Z', c: '#64718f' },
  { d: 'm76 64 25-22 19-11-12 27-18 29Z', c: '#a495bf' },
  { d: 'm120 31-12 27 25 13Z', c: '#8977a8' },
  { d: 'm90 87 18-29 25 13-14 25Z', c: '#7b6a9e' },
  { d: 'm64 107 26-20 29 9-17 40Z', c: '#584a71' },
  { d: 'm119 96 14-25 10 29-6 14Z', c: '#51506e' },
  { d: 'm102 136 17-40 18 18-12 19-21 13Z', c: '#796590' },
  { d: 'm64 107 38 29 2 10-21-11Z', c: '#423d57' },
]
export function ObsidianCardArt(props: CardArtProps) {
  const id = useDieId(),
    ink = useEngravingInks()
  const patron = props.attributes?.catalyst === 'on'
  return (
    <ArchivePrint {...props} series="KNOWLEDGE GRAPH · VOLCANIC GLASS" etchedBackdrop={false}>
      {ink.defs}
      <defs>
        <radialGradient id={id + '-glow'}>
          <stop stopColor="#ceb9ec" stopOpacity=".86" />
          <stop offset=".42" stopColor="#a487cd" stopOpacity=".55" />
          <stop offset="1" stopColor="#8066ab" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id + '-polish'} x1="0" y1="0" x2="1" y2=".75">
          <stop stopColor="#efe0fd" stopOpacity=".82" />
          <stop offset=".35" stopColor="#c8b2df" stopOpacity=".27" />
          <stop offset=".73" stopColor="#959fe0" stopOpacity=".51" />
          <stop offset="1" stopColor="#b6cbd3" stopOpacity=".12" />
        </linearGradient>
        <clipPath id={id + '-rock'}>
          <path d="m64 107 12-43 25-22 19-11 13 40 10 29-6 14-12 19-21 13-21-11Z" />
        </clipPath>
      </defs>
      <g
        className="world-obsidian-links"
        fill="none"
        stroke="#948bab"
        opacity=".72"
        strokeWidth=".72"
      >
        <path d="m35 91 17-25 13-19 21-4 25-12 34 19 16 22 3 25-19 31-18 18-30 10-27-12-25-23-10-30Zm0 0 26 21 9 32m-9-32 37-18 48-9 18 12m-19-47 1 35m-81-38 33 47 29 52m-41-103 12 51-53 27" />
        {graphNodes.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={i % 3 === 0 ? 2.25 : 1.6} fill="#b6b2c5" />
        ))}
      </g>
      {patron && (
        <g className="world-obsidian-halo">
          <ellipse cx="101" cy="96" rx="68" ry="65" fill={'url(#' + id + '-glow)'} />
          <ellipse
            cx="100"
            cy="102"
            rx="67"
            ry="29"
            transform="rotate(-39 100 102)"
            fill="none"
            stroke="#b8a8d4"
            strokeWidth=".8"
            strokeDasharray="1.4 2.5"
          />
        </g>
      )}
      <g strokeLinejoin="round" stroke="#5d536e" strokeWidth=".9">
        <path
          d="m64 107 12-43 25-22 19-11 13 40 10 29-6 14-12 19-21 13-21-11Z"
          fill="#584a71"
          stroke={ink.edge}
          strokeWidth="2.35"
        />
        {facets.map((f, i) => (
          <path key={i} d={f.d} fill={f.c} />
        ))}
        <g clipPath={'url(#' + id + '-rock)'}>
          <g className="world-obsidian-facet">
            <path d="m54 133 54-111 10 0-50 115Z" fill={'url(#' + id + '-polish)'} stroke="none" />
            <path d="m84 151 60-130 4 4-58 131Z" fill={'url(#' + id + '-polish)'} stroke="none" />
          </g>
        </g>
        <path
          d="m64 106 26-19 18-29 12-26m-30 55 29 9-17 39m18-39 13-24"
          fill="none"
          stroke={patron ? '#d8c9ee' : '#a396b9'}
          strokeWidth="1.1"
        />
        {patron && (
          <path
            d="m119 42-.4 16 9 11-11-7-8 8 6.5-12Z"
            fill="#dcc4ee"
            stroke="#f4e7f9"
            strokeWidth=".7"
          />
        )}
      </g>
      <g fill="currentColor" fontFamily="monospace" textAnchor="middle">
        <text x="100" y="169" fontSize="6.7" letterSpacing="1.15">
          {patron ? 'CATALYST / SUPPORTER' : 'LOCAL GRAPH / .MD'}
        </text>
      </g>
    </ArchivePrint>
  )
}
