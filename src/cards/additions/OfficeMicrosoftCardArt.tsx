import type { CardArtProps } from '../../types/card'
import { ArchivePrint } from '../ArchivePrint'
import { useEngravingInks } from '../EngravingInks'
import { useDieId } from '../editions/RimTab'

const panels = [
  { x: 55, y: 49, fill: ['#f3ae9a', '#d57464', '#a45353'] },
  { x: 101, y: 49, fill: ['#c4daa1', '#8daf76', '#64846a'] },
  { x: 55, y: 96, fill: ['#9fceeb', '#6ba0c2', '#577c9c'] },
  { x: 101, y: 96, fill: ['#f5da9d', '#d9b06d', '#a88e66'] },
]
export function Microsoft365CardArt(props: CardArtProps) {
  const id = useDieId(),
    ink = useEngravingInks()
  return (
    <ArchivePrint {...props} etchedBackdrop={false} series="FLUENT · CAST ACRYLIC">
      {ink.defs}
      <defs>
        {panels.map(({ fill }, i) => (
          <linearGradient key={i} id={id + '-' + i} x1=".06" y1=".08" x2=".88" y2=".9">
            <stop stopColor={fill[0]} />
            <stop offset=".47" stopColor={fill[1]} />
            <stop offset="1" stopColor={fill[2]} />
          </linearGradient>
        ))}
        <linearGradient id={id + '-acrylic'} x2=".75" y2="1">
          <stop stopColor="#eff5e9" stopOpacity=".96" />
          <stop offset=".4" stopColor="#b7ced0" stopOpacity=".57" />
          <stop offset=".71" stopColor="#e6e8d8" stopOpacity=".83" />
          <stop offset="1" stopColor="#9db6bc" stopOpacity=".73" />
        </linearGradient>
      </defs>
      <g transform="rotate(-9 101 95) skewX(-5)" strokeLinejoin="round">
        <g transform="translate(6 0)">
          <path d="M43 44h118v102l-6 8H40V52Z" fill="#aebbbc" stroke={ink.edge} strokeWidth="1.5" />
          <path
            d="m41 45 2-4h117v103H41Z"
            fill={'url(#' + id + '-acrylic)'}
            stroke="#c5d6d4"
            strokeWidth="1.65"
          />
          <g stroke="#99aeb0" strokeWidth=".55" opacity=".7">
            <path d="M46 47h104m-104 88h104m-101-80 8-8m73 90 22-22" />
            <path d="M47 103h103m-57-56v88" strokeDasharray="1.5 2.4" />
          </g>
        </g>
        {panels.map(({ x, y, fill }, i) => (
          <g key={i} transform={'translate(' + x + ' ' + y + ')'}>
            <g className={'wl-ms-pane wl-ms-pane-' + i}>
              <path d="m0 2 4-2h38v38l-4 5H0Z" fill={fill[2]} stroke={fill[2]} strokeWidth="1.05" />
              <path
                d="M2 0h39v37H2Z"
                fill={'url(#' + id + '-' + i + ')'}
                stroke={fill[0]}
                strokeWidth="1.2"
              />
              <path
                d="M4 3h33m-32 1v26"
                fill="none"
                stroke="#f6f4e8"
                opacity=".72"
                strokeWidth=".8"
              />
              <path d="m4 33 31-30h3l-32 30Z" fill="#fff" opacity=".12" />
              <path d="m2 39 36-.2 2-1m-8 3-26 .1" fill="none" stroke={fill[0]} strokeWidth=".65" />
            </g>
          </g>
        ))}
      </g>
      <g fill="none" stroke="currentColor" opacity=".5" strokeWidth=".65">
        <path d="M31 54V36h22m90-1h23v18M30 136v16h22m93 0h23v-17" />
        <path d="M69 156h63" strokeDasharray="1.1 2.5" />
      </g>
    </ArchivePrint>
  )
}
