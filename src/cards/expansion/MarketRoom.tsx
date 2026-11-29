import type { CardArtProps } from '../../types/card'
import { ArchivePrint } from '../ArchivePrint'
import { useEngravingInks } from '../EngravingInks'
import { useDieId } from '../editions/RimTab'

const basket = 'M58 78h102l-13 42-76 2Z'
const crabLegs = [
  'M84 82 68 76 56 61 51 61',
  'M81 87 60 86 47 77',
  'M82 92 65 102l-14 1',
  'M85 95 75 109l-12 3',
]

export function SamsClubCardArt(props: CardArtProps) {
  const id = useDieId()
  const ink = useEngravingInks()
  const executive = props.tier.id === 'executive'
  const blue = executive ? '#47413c' : '#2e5671'
  const rail = executive ? '#e1bf83' : '#a1b9be'
  return (
    <ArchivePrint {...props} series="WHOLESALE · MARKET BASKET" etchedBackdrop={false}>
      {ink.defs}
      <defs>
        <clipPath id={id + '-mesh'}>
          <path d={basket} />
        </clipPath>
        <linearGradient id={id + '-bake'} x1=".15" y1="0" x2=".85" y2="1">
          <stop stopColor="#f4deaa" />
          <stop offset=".49" stopColor="#d1a56d" />
          <stop offset="1" stopColor="#a87851" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="currentColor" opacity=".43" strokeWidth=".8">
        <path d="M29 41h83m-83 6h48m59 0h38m-16 4h16M29 151h142" strokeDasharray="1.4 2.5" />
        <path d="M25 70V39h33m81 0h34v29" />
      </g>
      <g strokeLinejoin="round" strokeLinecap="round">
        <path d="M32 64h17l18 65q1.5 5 8 5h72" fill="none" stroke="#495b61" strokeWidth="5" />
        <path d="M32 63h17l18 65q1.5 5 8 5h72" fill="none" stroke={rail} strokeWidth="2.75" />
        <rect
          x="28"
          y="59"
          width="23"
          height="7"
          rx="3"
          fill={blue}
          stroke={ink.edge}
          strokeWidth="1.3"
        />
        <path d="M65 74h91l-11 40-70 2Z" fill={blue} stroke="#75868b" strokeWidth="1.55" />
        <g transform="rotate(-9 90 79)">
          <path
            d="M67 77q1-10 13-14l18-5q10-2 15 7l2 15-21 11-26 3Z"
            fill={'url(#' + id + '-bake)'}
            stroke="#946e4a"
            strokeWidth="1.25"
          />
          <path
            d="M68 82q0-12 10-14 12-4 16 7 4 12-6 16l-14 2q-6-2-6-11Z"
            fill="#e9d2a3"
            stroke="#a88057"
            strokeWidth="1.2"
          />
          <path
            d="M74 84q-1-8 5-10 7-2 10 4 3 6-2 8-5 2-7-2-2-4 2-5"
            stroke="#a87854"
            strokeWidth="2.15"
            fill="none"
          />
          <path d="m92 68 11-4m-9 8 13-4" fill="none" stroke="#f5dcad" strokeWidth=".9" />
        </g>
        <g transform="rotate(11 126 76)">
          <path
            d="m124 65-3-11q-4-5-.5-7 2-1 4 1 2-3 5 0 3 3-1 6l1 10"
            fill="#e8d4b0"
            stroke="#aa9576"
            strokeWidth="1.1"
          />
          <path
            d="M114 69q4-7 11-7 9 0 12 5 10-.5 14 7 6 13-12 18l-18 1q-11-4-7-15-6-4 0-9Z"
            fill="#b88b5c"
            stroke="#856344"
            strokeWidth="1.35"
          />
          <path
            d="M119 74q7-7 13-6m-12 12q3-4 7-4m10 6q8-2 8-6"
            fill="none"
            stroke="#e5b77f"
            strokeWidth="1.1"
          />
        </g>
        <path d={basket} fill={blue} fillOpacity=".41" stroke="#4e666d" strokeWidth="3.25" />
        <g clipPath={'url(#' + id + '-mesh)'} stroke={rail} strokeWidth="1.7" opacity=".95">
          {Array.from({ length: 12 }, (_, i) => (
            <path key={i} d={'M' + (51 + i * 10) + ' 75l5 48'} />
          ))}
          <path d="M61 91h95m-95 13h95m-91 11h88" />
        </g>
        <path d={basket} fill="none" stroke={rail} strokeWidth="2.2" />
        <path d="m100 89 13-6 12 6v16l-12 5-13-6Z" fill={blue} stroke={rail} strokeWidth=".95" />
        <path d="m105 97 7-6 8 5-7 7Z" stroke="#e7d4aa" fill="none" strokeWidth="1.2" />
        <g stroke="#4c5f66" strokeWidth="1.55">
          {[78, 135].map((x) => (
            <g key={x}>
              <circle cx={x} cy="140" r="6" fill={ink.alloy} />
              <circle cx={x} cy="140" r="2.1" fill={blue} />
            </g>
          ))}
        </g>
      </g>
      <text
        x="100"
        y="167"
        fill="currentColor"
        textAnchor="middle"
        fontSize="6.4"
        letterSpacing="1.1"
        fontFamily="monospace"
      >
        {executive ? 'EXECUTIVE' : 'MEMBER’S MARK'} / CLUB
      </text>
    </ArchivePrint>
  )
}

function MarketCrab() {
  return (
    <g strokeLinejoin="round" strokeLinecap="round">
      {[false, true].map((mirror) => (
        <g key={String(mirror)} transform={mirror ? 'translate(200 0) scale(-1 1)' : undefined}>
          <g fill="none" stroke="#446f72" strokeWidth="3.7">
            {crabLegs.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>
          <g fill="none" stroke="#8dbaa9" strokeWidth="1.6">
            {crabLegs.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>
          <path
            d="M86 83q-11-2-15-12l-8-11q-7 0-12-7l-3-10 6 4 3 4-1-8 3-3 5 10 5 4 3 9 13 12Z"
            fill="#719d97"
            stroke="#456e6e"
            strokeWidth="1.4"
          />
          <path d="m48 43 11 8 5 7m3 1 5 11" fill="none" stroke="#b8d2b8" strokeWidth="1.15" />
        </g>
      ))}
      <path
        d="m74 82 4-8 6 2 5-6 6 2 5-3 7 3 5-3 6 6 6-1 3 9-4 10-10 7-15 3-14-4-7-7Z"
        fill="#6c9e95"
        stroke="#416b69"
        strokeWidth="1.65"
      />
      <path
        d="M81 82q18-13 37-2m-34 6q7 8 15 9m14-10q-5 7-12 9m-12-15 5 2m9-2 5 1"
        fill="none"
        stroke="#bed4b6"
        strokeWidth="1"
      />
      <circle cx="89" cy="72" r="2.2" fill="#364c51" stroke="#b8caa7" strokeWidth=".65" />
      <circle cx="110" cy="72" r="2.2" fill="#364c51" stroke="#b8caa7" strokeWidth=".65" />
    </g>
  )
}

export function HemaCardArt(props: CardArtProps) {
  const ink = useEngravingInks()
  const premium = props.tier.id === 'diamond'
  return (
    <ArchivePrint {...props} series="FRESH MARKET · DAILY CATCH" etchedBackdrop={false}>
      {ink.defs}
      <g stroke="currentColor" strokeWidth=".7" fill="none" opacity=".46">
        <path d="M29 58V37h25m93 0h25v21M29 137v20h21m100 0h22v-20" />
        <path
          d="M30 112q16-5 31 0t31 0 31 0 31 0 22 0m-144 4q16-5 31 0t31 0 31 0 31 0 19 0"
          opacity=".7"
        />
      </g>
      <g strokeLinejoin="round">
        <path
          d="M65 127q7 6 22 7h29q13 0 21-8l-8 21H75Z"
          fill="#678c8a"
          stroke={ink.edge}
          strokeWidth="1.3"
        />
        <rect
          x="72"
          y="143"
          width="62"
          height="8"
          rx="2.5"
          fill={ink.alloy}
          stroke="#647e7d"
          strokeWidth="1.35"
        />
        <path d="M95 120h12v15H95Z" fill={ink.alloy} stroke="#799391" strokeWidth="1" />
        <ellipse cx="100" cy="119" rx="60" ry="11" fill="none" stroke="#7b9e98" strokeWidth="2.6" />
        <path
          d="M39 115q59 11 122 0-7 13-24 15H71q-22-2-32-15Z"
          fill="#b4cfbf"
          stroke="#638781"
          strokeWidth="1.65"
        />
        <path d="M45 117q48 7 109 0" fill="none" stroke="#e1e8ce" strokeWidth="1" />
        <path
          d="m57 111 10-10 11 1 6 9-10 5Zm66 0 6-9 12-2 7 10-10 6Z"
          fill="#b1dcd7"
          stroke="#80a9a4"
          strokeWidth=".8"
        />
        <MarketCrab />
        <circle cx="100" cy="137" r="11.5" fill="#d8e3d0" stroke="#567b79" strokeWidth="1.3" />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <path
            key={i}
            d="M100 128v2"
            transform={'rotate(' + (-75 + i * 25) + ' 100 137)'}
            stroke="#677c6c"
            strokeWidth="1"
          />
        ))}
        <path d="m100 138 5-7" stroke="#ae7357" strokeWidth="1.25" fill="none" />
        <circle cx="100" cy="137" r="1.45" fill="#557977" />
      </g>
      <g transform="rotate(-12 148 111)" stroke={premium ? '#b6a06b' : '#628d85'} fill="none">
        <circle cx="150" cy="107" r="12.5" strokeWidth="1.1" />
        <circle cx="150" cy="107" r="10.4" strokeWidth=".6" strokeDasharray="1.3 1.2" />
        <path d="m145 107 3 3 6-7" strokeWidth="1.5" />
      </g>
      <text
        x="100"
        y="165"
        textAnchor="middle"
        fill="currentColor"
        fontFamily="monospace"
        fontSize="6.8"
        letterSpacing="1.15"
      >
        FRESH INSPECTION
      </text>
    </ArchivePrint>
  )
}
