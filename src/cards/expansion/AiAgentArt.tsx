import { ArchivePrint } from '../ArchivePrint'
import { LatentInk } from '../EngravingInks'
import type { CardArtProps } from '../../types/card'
import { Microtype, useStudioInk } from './AiOptics'

const branches = [
  { route: 'M92 85H73L52 61H33', x: 30, y: 61, w: 23, below: false },
  { route: 'M92 92H62L48 81H26', x: 23, y: 81, w: 19, below: false },
  { route: 'M91 99H67l-19 19H28', x: 25, y: 118, w: 22, below: true },
  { route: 'M109 84h15l17-27h27', x: 171, y: 57, w: 24, below: false },
  { route: 'M110 92h25l13-12h26', x: 177, y: 80, w: 23, below: false },
  { route: 'M110 102h18l17 19h19', x: 167, y: 121, w: 26, below: true },
]
export function MetasoCardArt(props: CardArtProps) {
  const ink = useStudioInk('#1c3e62', '#5d8aaf', '#bbdaea')
  return (
    <ArchivePrint {...props} etchedBackdrop={false} series="METASO / CITATION GRAPH">
      {ink.defs}
      <path
        d="M21 44v-6h18m120 0h18v6M21 140v6h18m120 0h18v-6"
        stroke="currentColor"
        opacity=".47"
        strokeWidth=".8"
      />
      <g opacity=".32" stroke="currentColor" strokeWidth=".5">
        <path d="M27 48h143m-143 90h143M100 41v97" strokeDasharray="1.5 3" />
        {[38, 62, 85, 116, 139, 163].map((x) => (
          <path key={x} d={'M' + x + ' 47v3m0 86v3'} />
        ))}
      </g>
      {branches.map(({ route, x, y, w, below }, i) => (
        <g key={route}>
          <path d={route} stroke="#314c65" strokeWidth="2.1" strokeLinejoin="round" />
          <path d={route} stroke={ink.metal} strokeWidth=".95" strokeLinejoin="round" />
          <circle cx={x} cy={y} r="3.6" fill={ink.glass} stroke="#395b78" strokeWidth="1" />
          <path
            d={'M' + (x > 100 ? x - w + 2 : x - 2) + ' ' + (y + (below ? 8 : -7)) + 'h' + w}
            stroke="currentColor"
            opacity=".6"
            strokeWidth=".8"
          />
          <Microtype
            x={x > 100 ? x + 2 : x - 2}
            y={y + (below ? 13 : -10)}
            anchor={x > 100 ? 'end' : 'start'}
            size={3.4}
          >
            REF {String(i + 1).padStart(2, '0')}
          </Microtype>
        </g>
      ))}
      <path
        d="M77 86 99 68l23 16v23l-22 13-23-13Z"
        fill={ink.ink}
        stroke="#4c5b6b"
        strokeWidth="1.2"
      />
      <path d="m77 86 23-14 22 12-22 14z" fill={ink.metal} stroke="#acd2e5" strokeWidth=".8" />
      <path d="M100 98v18l18-10V88Z" fill="#344e6b" />
      <path d="m100 44-16 38 16 9 16-9Z" fill={ink.glass} stroke="#33516c" strokeWidth="1.25" />
      <path d="M100 46v44l15-9Z" fill="#44688a" />
      <path d="M100 49 87 81l9-4Z" fill="#b4d8df" opacity=".75" />
      <Microtype x={100} y={157} anchor="middle">
        INDEX • SOURCE TREE
      </Microtype>
    </ArchivePrint>
  )
}

function WorkflowBlock({
  x,
  y,
  size,
  top,
  front,
  side,
  icon,
}: {
  x: number
  y: number
  size: number
  top: string
  front: string
  side: string
  icon: 'trigger' | 'route' | 'final'
}) {
  return (
    <g transform={'translate(' + x + ' ' + y + ') scale(' + size + ')'} strokeLinejoin="round">
      <path
        d="m-21-1 21-12 21 11v17L0 27l-21-12Z"
        fill={front}
        stroke="#353a4b"
        strokeWidth="1.2"
      />
      <path d="m-21-1 21-12 21 11L0 10Z" fill={top} stroke="#f0dfd0" strokeWidth=".8" />
      <path d="M0 10 21-2v17L0 27Z" fill={side} />
      <path d="m-17 6 12 7m-12-3 8 5" stroke="#e7ded6" strokeWidth=".9" opacity=".63" />
      <circle cx="13" cy="10.8" r="2.3" fill="#303542" stroke="#e1dcd4" strokeWidth=".7" />
      <g stroke="#f7eee6" strokeWidth="1.45" strokeLinecap="round" strokeLinejoin="round">
        {icon === 'trigger' && <path d="m-6 0 4-5 7 1-5 2 3 2-9 4 4-3Z" fill="#f5e9d8" />}
        {icon === 'route' && <path d="m-8-2 5 3 9-5m-6 3 5 3m-2-7 3 1-1 2m-2 2 2 2 3-1" />}
        {icon === 'final' && <path d="m-7-2 4 4 10-6" />}
      </g>
    </g>
  )
}
export function CozeCardArt(props: CardArtProps) {
  const clay = useStudioInk('#634b5e', '#b9879d', '#e8c9c9')
  const blue = useStudioInk('#485677', '#829abf', '#cbd8df')
  const aqua = useStudioInk('#456864', '#8bae9a', '#c9e0c5')
  return (
    <ArchivePrint {...props} etchedBackdrop={false} series="COZE / WORKFLOW PATCH">
      {clay.defs}
      {blue.defs}
      {aqua.defs}
      <g stroke="currentColor" opacity=".21" strokeWidth=".55">
        {[-54, -32, -10, 12, 34, 56].map((n) => (
          <g key={n}>
            <path d={'M' + (45 + n * 0.35) + ' ' + (112 + n * 0.5) + 'l84 -47'} />
            <path d={'M' + (75 + n * 0.78) + ' ' + (83 + n * 0.1) + 'l71 41'} />
          </g>
        ))}
      </g>
      <g strokeLinecap="round">
        <path
          d="m50 96 31 17q5 3 10 0l26-15q5-3 10 0l18 10m-43-48 30 18q3 2 7 0l12-7"
          stroke="#475164"
          strokeWidth="3.1"
        />
        <path
          d="m50 95 31 17q5 3 10 0l26-15q5-3 10 0l18 10m-43-48 30 18q3 2 7 0l12-7"
          stroke="#dbc6b6"
          strokeWidth="1.3"
        />
        <path
          d="m48 77 28-17q4-2 8 0l10 6m65 42 13 8q4 2 0 4l-29 17"
          stroke="#688581"
          strokeWidth="1.25"
          strokeDasharray="2 3"
        />
      </g>
      <WorkflowBlock
        x={48}
        y={76}
        size={0.9}
        top={blue.metal}
        front="#717c9b"
        side="#555b78"
        icon="trigger"
      />
      <WorkflowBlock
        x={98}
        y={53}
        size={1.18}
        top={clay.metal}
        front="#a67e88"
        side="#74576f"
        icon="route"
      />
      <WorkflowBlock
        x={148}
        y={92}
        size={0.92}
        top={aqua.metal}
        front="#849a8a"
        side="#597775"
        icon="final"
      />
      <WorkflowBlock
        x={94}
        y={116}
        size={0.62}
        top={blue.metal}
        front="#747a94"
        side="#545c77"
        icon="route"
      />
      <Microtype x={32} y={111} size={3.2}>
        IN
      </Microtype>
      <Microtype x={171} y={92} size={3.2}>
        OUT
      </Microtype>
      <Microtype x={100} y={160} anchor="middle">
        TRIGGER → AGENT → OUTPUT
      </Microtype>
    </ArchivePrint>
  )
}

export function TraeCardArt(props: CardArtProps) {
  const housing = useStudioInk('#3d343a', '#977578', '#ccb0a4')
  const phosphor = useStudioInk('#243f36', '#739576', '#d4e1b2')
  return (
    <ArchivePrint
      {...props}
      etchedBackdrop={false}
      series="TRAE / PHOSPHOR TERMINAL"
      ornament={
        <svg className="terminal-code-field" viewBox="0 0 200 130" aria-hidden="true">
          {[
            '01  load()',
            '02  await input',
            '03  render(frame)',
            '04  onTab()',
            '05  write()',
            '06  sync()',
          ].map((line, i) => (
            <g key={line}>
              <text x="2" y={13 + i * 20}>
                {line}
              </text>
              <text x="198" textAnchor="end" y={21 + i * 20}>
                {i % 2 ? '0100 1101' : '0011 1010'}
              </text>
            </g>
          ))}
        </svg>
      }
    >
      {housing.defs}
      {phosphor.defs}
      <g transform="translate(0 1) rotate(-5 100 90)" strokeLinejoin="round">
        <path
          d="M39 39 153 46l11 8-4 77-14 8-113-12 2-81Z"
          fill="#53424b"
          stroke="#473f43"
          strokeWidth="1.7"
        />
        <path
          d="m37 40 116 7-4 79-116-9Z"
          fill={housing.metal}
          stroke="#766169"
          strokeWidth="1.7"
        />
        <path d="m45 49 99 7-3 59-99-8Z" fill="#172c27" stroke="#4c5750" strokeWidth="2" />
        <path d="m48 52 93 6-2 12-92-7Z" fill="#364438" />
        {[53, 58, 63].map((x, i) => (
          <circle key={x} cx={x} cy={58 + i * 0.3} r="1.2" fill={i === 0 ? '#d39983' : '#a0aa88'} />
        ))}
        <path d="m54 74 6 5-6 3m11 0 12 .8" stroke="#d1e7ac" strokeWidth="1.9" />
        <path
          d="m54 91 27 2m-27 3 14 .8m5 .4 22 1.6m-8-11 18 1.5m4 .3 15 1.2"
          stroke="#79977c"
          strokeWidth="1.1"
        />
        <LatentInk>
          <text
            x="78"
            y="78"
            fill="#cbfac1"
            fontFamily="Consolas, monospace"
            fontSize="4"
            transform="rotate(4 78 78)"
          >
            await agent.run()
          </text>
          <path d="m78 82 39 2.8" stroke="#d0faaf" strokeWidth=".65" />
          <circle cx="131" cy="63" r="1.8" fill="#d9f6b6" />
        </LatentInk>
        <path
          d="m41 123 108 10 11 7-15 7-119-13Z"
          fill="#7c7075"
          stroke="#4a444a"
          strokeWidth="1.3"
        />
        <path
          d="m41 120 108 10 11 7-15 5-119-11Z"
          fill={housing.metal}
          stroke="#69585d"
          strokeWidth="1.1"
        />
        <g stroke="#594e54" strokeWidth="1.2" opacity=".85">
          {Array.from({ length: 14 }, (_, i) => (
            <path key={i} d={'m' + (41 + i * 7.3) + ' ' + (124 + i * 0.64) + '-5 3.3'} />
          ))}
          <path d="m39 126 105 10" />
        </g>
        <path d="m50 117 17 1.4" stroke="#b08b80" strokeWidth="1.6" />
      </g>
      <Microtype x={31} y={157}>
        STDIN
      </Microtype>
      <Microtype x={168} y={157} anchor="end">
        TAB / 09
      </Microtype>
      <path d="M57 155H137" stroke="currentColor" opacity=".35" strokeDasharray="1 3" />
    </ArchivePrint>
  )
}

export function ManusCardArt(props: CardArtProps) {
  const paper = useStudioInk('#655f59', '#aaa59a', '#eae6d9')
  return (
    <ArchivePrint {...props} etchedBackdrop={false} series="MANUS / ACTION STUDY">
      {paper.defs}
      <path d="M33 32h131v122H33Z" fill="#e6e2d8" stroke={paper.metal} strokeWidth="1.5" />
      <path d="M40 44h117M40 130h117" stroke="#282826" strokeWidth="1.1" />
      <path d="M55 45v82m74-82v82" stroke="#b8b4ab" strokeWidth=".4" strokeDasharray="1 2" />
      <Microtype x={40} y={40} size={3.5} fill="#1d1e1c">
        PL. 01
      </Microtype>
      <Microtype x={157} y={40} size={3.5} anchor="end" fill="#1d1e1c">
        FIG. M
      </Microtype>
      <g transform="translate(-1 -3)">
        <path
          d="M76 106 65 95q-3-4 0-7 3-3 7 0l10 9V72q0-4 4-4t4 4v16h3V61q0-4 4-4t4 4v26h3V65q0-4 4-4t4 4v22h3V74q0-4 4-4t4 4v26q0 9-8 16l-4 4H91l-7-7Z"
          fill="#252622"
          stroke="#141611"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        <path
          d="M85 77v18m11-30v26m11-22v22m11-13v14m-34 9 7 8h12"
          stroke="#e6e3d7"
          strokeWidth=".9"
          strokeLinecap="round"
        />
        <path d="m80 113 10 9h23l-4 5H91l-14-11Z" fill="#65655c" />
      </g>
      <text
        x="40"
        y="144"
        fontFamily="Arial, sans-serif"
        fontSize="11.5"
        fontWeight="750"
        letterSpacing="-1"
        fill="#252521"
      >
        manus.
      </text>
      <Microtype x={157} y={143} size={3.45} anchor="end" fill="#252521">
        HAND / ACTION
      </Microtype>
    </ArchivePrint>
  )
}
