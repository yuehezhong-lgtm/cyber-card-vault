import type { CardArtProps } from '../../types/card'
import { ArchivePrint } from '../ArchivePrint'
import { useEngravingInks } from '../EngravingInks'
import { PlateCaption, RimBand, useDieId } from './SportsPrint'

export function KeepCardArt(props: CardArtProps) {
  const id = useDieId()
  const ink = useEngravingInks()
  const distance = Number(props.attributes?.distance ?? 0)
  const medals = Number(props.attributes?.medals ?? 0)
  const gold = distance > 500
  const face = 'url(#' + id + '-medal)'
  return (
    <ArchivePrint {...props} series="KEEP · DISTANCE MEDAL" etchedBackdrop={false}>
      {ink.defs}
      <defs>
        <linearGradient id={id + '-medal'} x1="8%" y1="4%" x2="91%" y2="100%">
          <stop stopColor={gold ? '#806143' : '#7d798e'} />
          <stop offset=".19" stopColor={gold ? '#f4d389' : '#cecdd3'} />
          <stop offset=".30" stopColor={gold ? '#a88a54' : '#908e9e'} />
          <stop offset=".54" stopColor={gold ? '#fbeab7' : '#e1dce5'} />
          <stop offset=".76" stopColor={gold ? '#a67c4f' : '#85808f'} />
          <stop offset="1" stopColor={gold ? '#e6c48b' : '#cac4cc'} />
        </linearGradient>
        <linearGradient id={id + '-velvet'} x1="0%" y1="15%" x2="92%" y2="83%">
          <stop stopColor="#c4a9d5" />
          <stop offset=".26" stopColor="#745e8f" />
          <stop offset=".64" stopColor="#574663" />
          <stop offset=".82" stopColor="#9d89aa" />
          <stop offset="1" stopColor="#554260" />
        </linearGradient>
        <pattern
          id={id + '-ribs'}
          width="2.6"
          height="2.6"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(28)"
        >
          <path d="M0 0h2.6" stroke="#ead9ee" opacity=".52" strokeWidth=".7" />
        </pattern>
      </defs>
      <g
        data-feature="keep-medal"
        data-medal-foil={gold ? 'purple-gold' : 'alloy'}
        strokeLinejoin="round"
      >
        <g opacity=".41" stroke="currentColor" fill="none" strokeWidth=".65">
          <path
            d="M24 102a75 75 0 0 1 27-64m99 0a75 75 0 0 1 26 66M30 104h10m120 0h10"
            strokeDasharray="1.4 3.4"
          />
          <path d="M35 92v9m-3-4h7m122-5v9m-4-4h8" />
        </g>
        <g fill={'url(#' + id + '-velvet)'} stroke="#5a4a68" strokeWidth="1.1">
          <path d="m54 22 31-3 27 44-15 16Z" />
          <path d="m117 19 31 6-41 53-15-13Z" />
        </g>
        <g fill={'url(#' + id + '-ribs)'}>
          <path d="m54 22 31-3 27 44-15 16Z" />
          <path d="m117 19 31 6-41 53-15-13Z" />
        </g>
        <g fill="none" strokeLinecap="round">
          <path
            d="m59 22 40 51m-34-52 38 48m35-45-35 48m29-49-33 44"
            stroke={gold ? '#e9c67c' : '#cdb3da'}
            strokeWidth="1.4"
          />
          <path d="m64 21 38 49m33-47-34 47" stroke="#695774" strokeWidth=".6" />
        </g>
        <path d="M88 70h24l-2 6H90Z" fill={ink.edge} stroke="#514658" strokeWidth="1.1" />
        <circle cx="100" cy="111" r="36" fill="#504959" stroke={face} strokeWidth="2" />
        <circle cx="100" cy="107" r="36.5" fill={face} stroke="#675e68" strokeWidth="1.2" />
        <circle cx="100" cy="107" r="33.5" fill="none" stroke="#f4e7d0" strokeWidth="1.2" />
        <circle
          cx="100"
          cy="107"
          r="31.4"
          fill="none"
          stroke="#736473"
          strokeWidth="2.8"
          strokeDasharray=".65 2.1"
        />
        <circle
          cx="100"
          cy="107"
          r="28.6"
          fill={'url(#' + id + '-velvet)'}
          stroke={face}
          strokeWidth="2.1"
        />
        <g fill="none" stroke={face} strokeWidth=".8">
          <path d="M78 118q6 12 18 14m9 0q12-2 18-14" />
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={'translate(' + i * 3.8 + ' ' + i * 2.7 + ')'}>
              <path d="M79 119q-5.5-.5-5-4 4.5.8 5 4Zm.1-.4q-.1-4 2.2-4.2 1.4 2.4-2.2 4.2Z" />
            </g>
          ))}
          {[0, 1, 2, 3].map((i) => (
            <g key={i} transform={'translate(' + -i * 3.8 + ' ' + i * 2.7 + ')'}>
              <path d="M121 119q5.5-.5 5-4-4.5.8-5 4Zm-.1-.4q.1-4-2.2-4.2-1.4 2.4 2.2 4.2Z" />
            </g>
          ))}
        </g>
        <path
          d="m83 114 12-21h7l-10 16 19-17h8l-16 15 9 10h-10l-7-8-5 8h-8Z"
          fill="#473c4d"
          stroke="#483e49"
          strokeWidth=".85"
        />
        <path
          d="m83 112 12-21h7l-10 16 19-17h8l-16 15 9 10h-10l-7-8-5 8h-8Z"
          fill={face}
          stroke="#faecd7"
          strokeWidth=".55"
        />
        <text
          x="100"
          y="123"
          fill="#f4ead8"
          fontSize="3.1"
          fontFamily="Consolas,monospace"
          textAnchor="middle"
          letterSpacing=".88"
        >
          FINISHER
        </text>
      </g>
      <PlateCaption y={156}>
        {distance.toLocaleString('en-US')} KM · {medals.toLocaleString('en-US')} MEDALS
      </PlateCaption>
    </ArchivePrint>
  )
}

export function XingzheCardArt(props: CardArtProps) {
  const id = useDieId()
  const ink = useEngravingInks()
  const ftp = Number(props.attributes?.ftp ?? 0)
  const km = Number(props.attributes?.rideKm ?? 0)
  return (
    <ArchivePrint
      {...props}
      series="XINGZHE · CARBON DRIVETRAIN"
      etchedBackdrop={false}
      ornament={
        <>
          <div className="sf-carbon-mat" aria-hidden="true" />
          <RimBand variant="ride">
            FTP <b>{ftp} W</b> <span>／</span> <b>{km.toLocaleString('en-US')} km</b>
          </RimBand>
        </>
      }
    >
      {ink.defs}
      <defs>
        <linearGradient id={id + '-carbon'} x1="3%" y1="5%" x2="95%" y2="90%">
          <stop stopColor="#839396" />
          <stop offset=".23" stopColor="#2d383d" />
          <stop offset=".57" stopColor="#56646a" />
          <stop offset=".74" stopColor="#182327" />
          <stop offset="1" stopColor="#748388" />
        </linearGradient>
        <pattern
          id={id + '-tow'}
          width="6"
          height="6"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(-18)"
        >
          <path
            d="M0 1.1h3m0 2.9h3M.5 3v3m3.1-6v3"
            stroke="#c0d4d5"
            strokeWidth="1.1"
            opacity=".31"
          />
          <path d="M0 2.3h3m0 2.9h3" stroke="#080e12" strokeWidth=".8" opacity=".64" />
        </pattern>
      </defs>
      <g fill="none" stroke="currentColor" opacity=".38" strokeWidth=".75">
        <path
          d="M16 93a57 57 0 0 1 83-49m18-16h45m-38 5h41M19 126l16 13h99"
          strokeDasharray="1.5 3.2"
        />
        <path d="M147 45h16v15m-3-11h-10m-122 72v-9" />
      </g>
      <g data-feature="carbon-crankset" transform="translate(4 -1)" strokeLinejoin="round">
        <g transform="translate(80 92)">
          {Array.from({ length: 40 }, (_, i) => (
            <path
              key={i}
              d="m-2.8-43.5 1.1-4.8 2-.2 1.9 4.8Z"
              fill={ink.alloy}
              stroke="#435155"
              strokeWidth=".75"
              transform={'rotate(' + i * 9 + ')'}
            />
          ))}
          <circle r="43.7" fill={'url(#' + id + '-carbon)'} stroke={ink.edge} strokeWidth="2.7" />
          <circle
            r="38.7"
            fill="none"
            stroke="#a3b1ab"
            strokeWidth=".76"
            strokeDasharray="1.7 1.8"
          />
          {Array.from({ length: 5 }, (_, i) => (
            <g key={i} transform={'rotate(' + i * 72 + ')'}>
              <path
                d="M-6-34q10-4 19 1l-7 15a5 5 0 0 1-5 1l-7-8Z"
                fill="#182126"
                stroke="#6c7b7c"
                strokeWidth="1.15"
              />
              <path d="M-5-33q9-2 16 0" fill="none" stroke="#c1c7be" strokeWidth=".7" />
              <circle cx="-13" cy="-25" r="3.15" fill={ink.edge} stroke="#333c40" strokeWidth="1" />
              <path d="m-14.5-25 1-1.5 1.7.1.7 1.5-1 1.2-1.6-.1Z" fill="#3d464a" />
            </g>
          ))}
          <circle r="14" fill={ink.alloy} stroke="#31393d" strokeWidth="1.2" />
        </g>
        <g transform="rotate(-31 80 92)">
          <path
            d="M68 83q0-5 10-6l68 6q8 1 12 8l-1 6q-4 5-10 5l-69 6q-10 0-12-7Z"
            fill="#222d32"
            stroke="#7b8d8f"
            strokeWidth="1.3"
          />
          <path
            d="M68 81q1-5 10-6l69 6q9 1 12 8l-2 5q-2 4-9 5l-69 6q-10 0-12-8Z"
            fill={'url(#' + id + '-carbon)'}
            stroke={ink.edge}
            strokeWidth="1.2"
          />
          <path d="m85 83 60 1q5 0 8 4l-2 5-68 7Z" fill={'url(#' + id + '-tow)'} />
          <path
            d="m94 87 38-.5m-42 4.5 38-.5m-30 4 24-1"
            stroke="#cad9d4"
            opacity=".73"
            strokeWidth=".7"
          />
          <circle cx="78" cy="90" r="7.5" fill={ink.edge} stroke="#48565b" />
          <circle cx="78" cy="90" r="4" fill="#283439" />
          <circle cx="148" cy="90" r="5" fill="#283439" stroke={ink.edge} strokeWidth="1.5" />
        </g>
        <path d="m65 135 66 1m-61 2.5h47" stroke="currentColor" opacity=".42" strokeWidth=".7" />
      </g>
      <PlateCaption>CARBON / 04 · POWER TRANSMISSION</PlateCaption>
    </ArchivePrint>
  )
}
