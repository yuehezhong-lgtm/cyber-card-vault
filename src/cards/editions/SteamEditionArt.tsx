import type { CardArtProps } from '../../types/card'
import { ArchivePrint } from '../ArchivePrint'
import { useEngravingInks } from '../EngravingInks'
import { SteamCardArt } from '../SoftwareCardArt'

const pinPositions = [
  [42, 88],
  [101, 118],
  [149, 83],
  [98, 60],
]

function LibraryPress() {
  const ink = useEngravingInks()
  return (
    <>
      {ink.defs}
      <g fill="none" stroke="currentColor" opacity=".36" strokeWidth=".68">
        <path d="M11 100l86 45 88-47M22 111l75 40 74-41" strokeDasharray="2.4 3.2" />
        <path d="m30 56 66-35 69 38M27 54v7l6-3m126-.5 7 3v-7" />
      </g>
      <g strokeLinejoin="round">
        {[32, 19, 6].map((dy, i) => (
          <g key={dy} transform={'translate(0 ' + dy + ')'}>
            <path
              d="m22 78 75-40 79 39v8l-79 45-75-40Z"
              fill="var(--enamel-dark)"
              stroke={ink.edge}
              strokeWidth="1.6"
            />
            <path
              d="m22 78 74-41 80 40-79 44Z"
              fill={ink.alloy}
              stroke={ink.edge}
              strokeWidth="1.5"
            />
            <path d="m23 80 74 41 77-43v5l-77 43-74-40Z" fill={ink.enamel} />
            <path
              d="m29 86 51 28"
              fill="none"
              stroke={i === 2 ? '#85dcf5' : 'var(--relief-light)'}
              strokeWidth="1"
            />
            <path d="m113 115 45-25" stroke="var(--relief-mid)" strokeWidth="1" />
          </g>
        ))}
        <path d="m35 84 61-33 67 32-66 37Z" fill={ink.enamel} stroke={ink.edge} strokeWidth="1.2" />
        <path
          d="m42 84 54-29 58 28-57 32Z"
          fill="none"
          stroke="#a3dced"
          opacity=".57"
          strokeWidth=".75"
        />
        <g transform="matrix(.85 .38 -.86 .45 99 84)">
          <path
            d="m-39-10 22 9 21-25a14 14 0 1 1 19 19L-6 11c-4 9-14 11-23 6l-12-6Z"
            fill={ink.alloy}
            stroke="#263b4a"
            strokeWidth="1.6"
          />
          <circle
            cx="15"
            cy="-17"
            r="10"
            stroke="var(--enamel-dark)"
            fill={ink.edge}
            strokeWidth="2.3"
          />
          <circle cx="15" cy="-17" r="5" fill="var(--enamel-dark)" />
          <path
            d="m-32 0 14 6a6 6 0 1 1-5 11l-16-9Z"
            fill={ink.enamel}
            stroke="var(--relief-light)"
            strokeWidth="1.2"
          />
        </g>
        {pinPositions.map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="1.1" fill="var(--relief-light)" />
        ))}
        <g transform="matrix(.9 -.51 0 1 121 118)">
          <rect
            x="0"
            y="-1"
            width="28"
            height="13"
            rx="1.2"
            fill="#10252f"
            stroke={ink.edge}
            strokeWidth="1.2"
          />
          <text
            x="14"
            y="8.8"
            textAnchor="middle"
            fontFamily="monospace"
            fontWeight="700"
            fontSize="8.5"
            letterSpacing="1.1"
            fill="#c9f6ff"
          >
            100
          </text>
        </g>
      </g>
    </>
  )
}

function DeveloperConsole() {
  const ink = useEngravingInks()
  return (
    <>
      {ink.defs}
      <g fill="none" stroke="#77c8f1" opacity=".58" strokeWidth=".75">
        <path d="M14 75h12l12-12m-25 42h12l9-8m112-50 9-11h14m-34 106 11 11h16m-37-3 10 10h12" />
        <circle cx="163" cy="36" r="2" />
        <circle cx="165" cy="153" r="2" />
      </g>
      <g transform="rotate(-12 100 95)" strokeLinejoin="round">
        <path
          d="M42 46h114l13 10v80l-12 11H43l-13-11V57Z"
          fill="var(--enamel-dark)"
          stroke={ink.edge}
          strokeWidth="2.1"
        />
        <path
          d="M43 42h112l12 11v78l-12 10H42l-13-10V54Z"
          fill={ink.alloy}
          stroke="#b8f2ff"
          strokeWidth="1.8"
        />
        <path
          d="M42 47h111l8 8v72l-9 8H44l-9-8V56Z"
          fill="#14374a"
          stroke="#57b4d9"
          strokeWidth="1.1"
        />
        <path d="M55 57h89v57H55Z" fill="#112936" stroke={ink.edge} strokeWidth="2.5" />
        <g stroke="#498ba7" strokeWidth=".55" opacity=".65">
          {[63, 75, 87, 99, 111].map((y) => (
            <path key={y} d={'M58 ' + y + 'h83'} />
          ))}
          {[64, 76, 88, 100, 112, 124, 136].map((x) => (
            <path key={x} d={'M' + x + ' 60v51'} />
          ))}
        </g>
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path d="m78 80-9 8 9 6m40-14 10 7-9 7m-15-21-11 28" stroke="#1d6e96" strokeWidth="4.7" />
          <path d="m78 78-9 8 9 6m40-14 10 7-9 7m-15-21-11 28" stroke="#c8f7ff" strokeWidth="2.1" />
          <path d="m60 68 6-4h8m53 39h6l5-4" stroke="#8adef4" strokeWidth=".9" />
        </g>
        <circle cx="45" cy="86" r="4.2" stroke={ink.edge} fill={ink.lens} strokeWidth="1.3" />
        <circle cx="154" cy="87" r="3.5" fill="#8bdaee" stroke="#172d40" strokeWidth="1.2" />
        <path d="M59 125h60" stroke="#559abb" strokeWidth="1.2" />
        {[127, 131, 135, 139].map((x) => (
          <path key={x} d={'M' + x + ' 122v6'} stroke="#93e5fb" strokeWidth="1" />
        ))}
        {[
          [39, 56],
          [156, 56],
          [40, 127],
          [153, 127],
        ].map(([x, y]) => (
          <circle key={x + ',' + y} cx={x} cy={y} r="1.3" fill="#e8f9ff" />
        ))}
      </g>
    </>
  )
}

export function SteamEditionArt(props: CardArtProps) {
  if (props.tier.id === 'free') return <SteamCardArt {...props} />
  const developer = props.tier.id === 'developer'
  return (
    <ArchivePrint
      {...props}
      etchedBackdrop={false}
      series={developer ? 'STEAMWORKS · DEVELOPMENT KIT' : 'LIBRARY · CENTENNIAL EDITION'}
    >
      {developer ? <DeveloperConsole /> : <LibraryPress />}
    </ArchivePrint>
  )
}
