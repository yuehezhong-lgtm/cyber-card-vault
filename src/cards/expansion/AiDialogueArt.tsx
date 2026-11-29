import { ArchivePrint } from '../ArchivePrint'
import { useEngravingInks } from '../EngravingInks'
import type { CardArtProps } from '../../types/card'
import { Flare, Microtype, useStudioInk } from './AiOptics'

export function YuanbaoCardArt(props: CardArtProps) {
  const r1 = props.attributes?.engine === 'r1'
  const ink = useStudioInk('#12483f', r1 ? '#24a9a5' : '#36a888', '#bdffdc')
  const silver = useEngravingInks()
  const orbit =
    'M42 108 C17 79 50 49 92 50 C139 50 171 79 156 106 C142 132 93 139 60 121 C52 117 47 113 42 108Z'
  return (
    <ArchivePrint {...props} etchedBackdrop={false} series="LIQUID ALLOY / DUAL ENGINE">
      {ink.defs}
      {silver.defs}
      <g fill="none" stroke="currentColor" opacity=".36">
        <ellipse cx="100" cy="98" rx="83" ry="54" strokeDasharray="1 4" />
        <path d="M13 98h15m144 0h15M24 87v22m152-22v22" strokeWidth=".65" />
      </g>
      <g transform="rotate(-24 100 94)">
        <path d={orbit} transform="translate(0 3)" stroke="#193c35" strokeWidth="13" />
        <path d={orbit} stroke={ink.metal} strokeWidth="12" />
        <path
          d="M35 96C28 72 56 48 94 49c18 0 35 5 48 13"
          stroke="#d5ffdf"
          strokeWidth="1.65"
          strokeLinecap="round"
        />
        <path
          d="M43 107c21 26 65 32 96 13"
          stroke="#1a544d"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </g>
      <g transform="rotate(45 100 92)">
        <ellipse cx="100" cy="92" rx="51" ry="30" stroke="#264440" strokeWidth="11" />
        <ellipse cx="100" cy="90" rx="51" ry="30" stroke={silver.edge} strokeWidth="10" />
        <path
          d="M50 88c1-16 22-29 49-29 17 0 31 4 39 10"
          stroke="#f0fff9"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </g>
      <path d="M69 126c16-2 36-9 52-22" stroke={ink.metal} strokeWidth="12" strokeLinecap="round" />
      <path d="M69 122c16-2 32-9 47-20" stroke="#b8ffe1" strokeWidth="1.3" strokeLinecap="round" />
      <circle cx="100" cy="91" r="15" fill={ink.glass} stroke="#175f51" strokeWidth="1.8" />
      {r1 ? (
        <path
          d="m90 92 5 1 3-7 3 11 3-7 5-1"
          stroke="#e4ffff"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      ) : (
        <path
          d="M92 87c4 1 4 8 8 8s5-7 9-8m-13 0c1 2 2 3 4 3s3-1 5-3"
          stroke="#e5ffe7"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      )}
      <Flare x={59} y={61} r={4} fill="#e4ffea" />
      <Flare x={146} y={106} r={2.2} fill="#cbfff0" />
      <Microtype x={100} y={158} anchor="middle">
        {r1 ? 'ENGINE 02   •   DEEPSEEK R1' : 'ENGINE 01   •   HUNYUAN'}
      </Microtype>
    </ArchivePrint>
  )
}

export function QwenCardArt(props: CardArtProps) {
  const ink = useStudioInk('#292454', '#806ac7', '#c2b5ff')
  const matrix = [
    [38, 86],
    [53, 57],
    [78, 42],
    [109, 32],
    [137, 49],
    [154, 77],
    [164, 104],
    [146, 123],
    [125, 137],
    [91, 146],
    [62, 136],
    [43, 111],
  ]
  return (
    <ArchivePrint {...props} etchedBackdrop={false} series="NEBULA / OPEN WEIGHTS">
      {ink.defs}
      <defs>
        <radialGradient id={ink.id + '-nebula'} cx="50%" cy="45%" r="54%">
          <stop stopColor="#b7a8ff" />
          <stop offset=".42" stopColor="#8176c9" />
          <stop offset="1" stopColor="#5d698e" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="101" cy="91" rx="79" ry="67" fill={'url(#' + ink.id + '-nebula)'} opacity=".5" />
      <g stroke="currentColor" opacity=".31" strokeWidth=".65" fill="none">
        <path d="m18 116 80 44 86-48M23 121l75 43 78-42M20 104l81-46 79 46M29 126l79-45 67 38" />
        <path
          d="m38 86 15-29 25-15 31-10 28 17 17 28 10 27-18 19-21 14-34 9-29-10-19-25z"
          strokeDasharray="1 3"
        />
      </g>
      {matrix.map(([x, y], i) => (
        <circle
          key={x}
          cx={x}
          cy={y}
          r={i % 3 === 0 ? 1.4 : 0.85}
          fill={i % 2 ? '#8370c7' : 'currentColor'}
        />
      ))}
      <g transform="translate(100 90)" strokeLinejoin="round" strokeWidth="1">
        {[0, 120, 240].map((turn, i) => (
          <g key={turn} transform={'rotate(' + turn + ')'}>
            <path d="M0-45 28-29 19-14 8-20-11-9-25-17-25-31Z" fill={ink.metal} stroke="#3e3869" />
            <path
              d="M-25-31-11-23 8-34 25-25 28-29 0-45Z"
              fill={i === 1 ? '#a7acec' : '#d2cfff'}
              opacity=".9"
            />
            <path d="m-25-17 14 8 19-11v-6l-19 10-14-8Z" fill={i === 1 ? '#698dba' : '#625996'} />
            <path d="M-21-30 0-42 21-30" stroke="#f0f2ff" opacity=".82" />
          </g>
        ))}
        <path d="m0-12 10 6v12L0 12-10 6V-6Z" fill={ink.glass} stroke="#d5e6ff" />
        <path d="m0-12 10 6L0 0-10-6m10 6v11" stroke="#d8daff" strokeWidth=".7" />
      </g>
      <Flare x={58} y={52} r={4} fill="#e4e4ff" />
      <Flare x={149} y={111} r={4.5} fill="#e1dbff" />
      <Flare x={86} y={37} r={2} fill="#ece8fb" />
    </ArchivePrint>
  )
}

const chipTraces = [
  'M-31-23h-10l-10-10h-17',
  'M-31-15h-18l-13-12h-11',
  'M-31-7h-27l-9-7h-10',
  'M-31 1h-42',
  'M-31 9h-23l-11 10h-12',
  'M-31 17h-15l-14 13h-11',
  'M-31 25h-9l-14 15h-10',
]
export function ZhipuCardArt(props: CardArtProps) {
  const ink = useStudioInk('#1b2943', '#5d79aa', '#9bcde9')
  return (
    <ArchivePrint {...props} etchedBackdrop={false} series="GLM / MICROARCHITECTURE">
      {ink.defs}
      <g transform="translate(100 96)" strokeLinecap="round">
        {[0, 90, 180, 270].map((turn) => (
          <g key={turn} transform={'rotate(' + turn + ')'}>
            {chipTraces.map((d, i) => (
              <g key={d}>
                <path d={d} stroke="#3d546b" strokeWidth="2.1" />
                <path d={d} stroke={i % 2 === 0 ? '#a5c8e4' : '#aaa3c6'} strokeWidth=".85" />
              </g>
            ))}
            {[
              [-68, -33],
              [-73, -27],
              [-77, -14],
              [-73, 1],
              [-77, 19],
              [-71, 30],
              [-64, 40],
            ].map(([x, y]) => (
              <circle
                key={y}
                cx={x}
                cy={y}
                r="1.6"
                fill="#bbe6ed"
                stroke="#476c84"
                strokeWidth=".85"
              />
            ))}
          </g>
        ))}
        <rect x="-35" y="-32" width="70" height="67" rx="6" fill="#202e42" />
        <rect
          x="-35"
          y="-35"
          width="70"
          height="68"
          rx="6"
          fill={ink.metal}
          stroke="#51607b"
          strokeWidth="1.5"
        />
        <rect
          x="-29"
          y="-29"
          width="58"
          height="56"
          rx="4"
          fill="#1c263b"
          stroke="#aca3cb"
          strokeWidth=".7"
        />
        <g stroke="#baceed" opacity=".26" strokeWidth=".45">
          {[-19, -14, -9, -4, 1, 6, 11, 16, 21].map((n) => (
            <path key={n} d={'M-25 ' + n + 'h50M' + n + ' -25v48'} />
          ))}
        </g>
        <path
          d="m-15 7 13-24 5 9L-5 7l4 7h-12zm15 7L9-5l7 12-4 7Z"
          fill={ink.metal}
          stroke="#c9e2ff"
          strokeWidth=".8"
        />
        <circle cx="-23" cy="-23" r="1.6" fill="#a8eeff" />
        <Microtype x={1} y={22} size={3.1} anchor="middle" fill="#d0d9eb">
          GLM / LOGIC DIE
        </Microtype>
      </g>
    </ArchivePrint>
  )
}

export function XingyeCardArt(props: CardArtProps) {
  const ink = useStudioInk('#44304b', '#a36c9d', '#f2c4dd')
  const gold = useStudioInk('#684b37', '#c3a263', '#ffe8af')
  const stars = Math.max(0, Number(props.attributes?.stars) || 0)
  return (
    <ArchivePrint {...props} etchedBackdrop={false} series="ARCANA / ASTRAL BOND">
      {ink.defs}
      {gold.defs}
      <g transform="rotate(-13 90 97)">
        <rect
          x="52"
          y="36"
          width="78"
          height="115"
          rx="5"
          fill="#4d424c"
          stroke={gold.metal}
          strokeWidth="2"
        />
        <rect x="56" y="40" width="70" height="107" rx="4" stroke="#c1a4a8" strokeWidth=".9" />
        <path
          d="M58 42 123 145m-65 0 64-104m-64 32 46 72m-46-44 28 44"
          stroke="#bf9fbe"
          opacity=".42"
          strokeWidth=".65"
        />
      </g>
      <g transform="rotate(9 108 93)">
        <rect
          x="74"
          y="28"
          width="77"
          height="121"
          rx="5"
          fill="#372b39"
          stroke={gold.metal}
          strokeWidth="2.5"
        />
        <rect x="78" y="32" width="69" height="113" rx="4" stroke="#d3af83" strokeWidth=".8" />
        <path d="M87 128V73a25 25 0 0 1 50 0v55Z" fill={ink.ink} stroke="#e3c294" />
        <path d="M92 124V73a20 20 0 0 1 40 0v51" stroke="#efd3dd" opacity=".65" strokeWidth=".6" />
        <path
          d="m85 125 53-22m-51 17 50-19m-50 14 42-16"
          stroke="#e4c6c6"
          opacity=".44"
          strokeWidth=".7"
        />
        <path
          d="M116 60a14 14 0 1 0 9 20c-9 3-19-6-9-20Z"
          fill={gold.metal}
          stroke="#ffe9c1"
          strokeWidth=".7"
        />
        <Flare x={121} y={60} r={3.4} fill="#f9ddd7" />
        <Flare x={101} y={86} r={3.3} fill="#fff1cf" />
        <Flare x={127} y={90} r={1.8} fill="#edd4de" />
        <path d="m112 92 7 9-7 13-7-13Z" fill={ink.glass} stroke="#f2d1cb" strokeWidth=".8" />
        <Microtype x={112} y={139} anchor="middle" fill="#ecd4af" size={4}>
          XIV · THE STAR
        </Microtype>
      </g>
      <Microtype x={100} y={166} anchor="middle" size={4.4}>
        {stars.toLocaleString('en-US')} ✧ STARDUST
      </Microtype>
    </ArchivePrint>
  )
}

export function WenxiaoyanCardArt(props: CardArtProps) {
  const ink = useStudioInk('#293963', '#587db9', '#c0dedc')
  const silver = useEngravingInks()
  return (
    <ArchivePrint {...props} etchedBackdrop={false} series="ERNIE / MARGINALIA">
      {ink.defs}
      {silver.defs}
      <g transform="rotate(-8 95 100)" strokeLinejoin="round">
        <path
          d="M39 51c23-8 46-5 59 5 15-7 32-8 61-3l1 80c-22-4-42-2-59 6-23-9-39-10-62-3Z"
          fill="#4f6676"
          stroke="#46596a"
          strokeWidth="2"
        />
        <path
          d="M40 130c23-5 39-4 59 4 23-10 42-9 60-6v4c-24-2-42 0-59 8-21-8-39-9-60-4Z"
          fill={silver.alloy}
        />
        <path
          d="M37 46c24-6 45-4 62 7v80c-18-9-38-11-62-6Z"
          fill="#dedbcc"
          stroke="#6c7982"
          strokeWidth="1.2"
        />
        <path
          d="M99 53c18-9 39-10 59-5v80c-22-6-41-2-59 5Z"
          fill="#eae9df"
          stroke="#6c7982"
          strokeWidth="1.2"
        />
        <g stroke="#637079" opacity=".54" strokeWidth="1">
          {[0, 1, 2, 3, 4, 5, 6].map((n) => (
            <path key={n} d={'M47 ' + (73 + n * 5.5) + 'q23-5 42 3m18 -2q17-6 40-4'} />
          ))}
        </g>
        <path d="M47 59q16-4 26 0m-26 4q11-3 16-1" stroke="#798f9b" strokeWidth="1.5" />
      </g>
      <g transform="rotate(32 123 71)" strokeLinejoin="round">
        <path d="M118 26q5-6 10 0v13h-10z" fill={silver.alloy} stroke="#666d73" />
        <path d="M115 38h16l-1.5 49h-13Z" fill={ink.metal} stroke="#34445b" strokeWidth="1.3" />
        <path
          d="M117 85h12l2 12-8 20-8-20Z"
          fill={silver.alloy}
          stroke="#626c74"
          strokeWidth="1.2"
        />
        <path d="M123 116V99" stroke="#374459" strokeWidth=".9" />
        <circle cx="123" cy="97" r="1.8" fill="#52647b" />
        <path d="M119 41v39" stroke="#e5eeec" opacity=".8" />
      </g>
      <path
        d="M99 111c-4 4-11 8-19 7-13-1-17 5-10 8 5 3 8-2 4-4"
        stroke={ink.ink}
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path d="M38 146q22-7 45-3" stroke="currentColor" opacity=".3" strokeDasharray="2 2" />
    </ArchivePrint>
  )
}
