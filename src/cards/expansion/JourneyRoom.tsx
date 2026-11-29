import { useLocale } from '../../i18n/locale'
import type { CardArtProps } from '../../types/card'
import { ArchivePrint } from '../ArchivePrint'
import { useEngravingInks } from '../EngravingInks'
import { RimTab, useDieId } from '../editions/RimTab'

const shrineStars = [
  [34, 71, 1.2],
  [46, 42, 1.9],
  [68, 29, 0.9],
  [76, 54, 1.4],
  [130, 32, 1.3],
  [157, 51, 1],
  [167, 83, 1.4],
  [156, 119, 1.1],
  [143, 137, 1.6],
  [47, 128, 1.5],
  [35, 111, 1],
]
const seatWindows = [93, 103, 113, 123, 133, 143, 153]
const membershipStars: Record<string, number> = { two: 2, three: 3, four: 4, five: 5 }
const coasts =
  'm-35-13 8-12 10-3 6 5-5 5 6 4-2 6-8 3-2 6-6-2-1-6-5-1Zm18 16 9-4 5 3 2 7-4 7-3 8-4-1-1-10-3-4Zm19-18 6-6 9 1 3 5 8-3 10 4-2 5-9 2-4 5-3-2-3-7-5 1-4-3Zm4 13 7-5 9 3 3 8-5 8-3 7-4-1-4-9Zm24 17 6-4 6 1 2 4-7 3-8-1Z'
const barWidths = [1, 2.5, 1, 3, 1, 1.4, 2, 1, 3.2, 1.3, 1, 2.4, 1, 2.7, 1, 2.5, 1.4, 1, 3.2, 1]

export function MiyousheCardArt(props: CardArtProps) {
  const id = useDieId()
  const ink = useEngravingInks()
  const wish = props.tier.material === 'crystal'
  const dark = '#624e45'
  return (
    <ArchivePrint {...props} series="ASTRAL RELIQUARY · STELLA" etchedBackdrop={false}>
      {ink.defs}
      <defs>
        <radialGradient id={id + '-aura'}>
          <stop stopColor="#fff3bc" stopOpacity=".98" />
          <stop offset=".38" stopColor="#ffda80" stopOpacity=".81" />
          <stop offset="1" stopColor="#d8a247" stopOpacity="0" />
        </radialGradient>
        <linearGradient id={id + '-gilt'} x1="0" y1="0" x2="1" y2=".61">
          <stop stopColor="#bd9149" />
          <stop offset=".17" stopColor="#f4d78c" />
          <stop offset=".4" stopColor="#a77841" />
          <stop offset=".58" stopColor="#f1d7a1" />
          <stop offset=".81" stopColor="#a67d4e" />
          <stop offset="1" stopColor="#e0be85" />
        </linearGradient>
      </defs>
      {wish && (
        <g className="mv-far">
          <circle cx="99" cy="92" r="71" fill={'url(#' + id + '-aura)'} />
          <path d="m42 143 92-103-10-9Z" fill="#f9df9b" opacity=".36" />
          <path d="m54 143 94-101-4-5Z" fill="#f6d98f" opacity=".55" />
        </g>
      )}
      <g fill="none" stroke="#b7a174" strokeWidth=".85">
        <circle cx="99" cy="92" r="58" strokeDasharray="1 3.3" />
        <ellipse cx="100" cy="92" rx="77" ry="34" transform="rotate(-36 100 92)" />
        <ellipse cx="100" cy="92" rx="73" ry="28" transform="rotate(36 100 92)" opacity=".7" />
      </g>
      {shrineStars.map(([x, y, r]) => (
        <circle key={x} cx={x} cy={y} r={r} fill="#d9bd86" stroke={ink.edge} strokeWidth=".45" />
      ))}
      <g strokeLinejoin="round" strokeLinecap="round">
        <path
          d="M72 71q-13-16-18-1-5 17 25 28m49-27q13-16 18-1 5 17-25 28"
          fill="none"
          stroke={dark}
          strokeWidth="4"
        />
        <path
          d="M72 70Q58 58 57 71q-2 14 23 24m48-25q14-12 15 1 2 14-23 24"
          fill="none"
          stroke="#d9be80"
          strokeWidth="2.2"
        />
        <path
          d="M65 62q34-15 70 0l-9 30q-8 19-20 23v11l12 8 5 6q-22 7-47 0l6-7 13-7v-11q-14-7-21-24Z"
          fill={'url(#' + id + '-gilt)'}
          stroke={dark}
          strokeWidth="1.9"
        />
        <path d="M66 63q31-13 67 0-28 12-67 0Z" fill="#5a5b57" stroke="#f2d99c" strokeWidth="1.5" />
        <path
          d="M73 69q28 8 55 0l-8 20q-5 14-18 21-17-9-23-25Z"
          fill="#547a78"
          stroke={dark}
          strokeWidth=".95"
        />
        <path
          d="m74 70 14 12 12-8 12 8 15-12-8 16-7 5-11-8-11 8-9-8Z"
          fill="#d9bc7e"
          stroke="#8a6c47"
          strokeWidth=".8"
        />
        <path
          d="m101 77 9 13-9 12-8-12Z"
          fill={wish ? '#ffe49b' : '#a4c8b3'}
          stroke="#fff0c6"
          strokeWidth="1.25"
        />
        <path d="m101 79 1 11 6-1m-7 12 1-11-7 .5" stroke="#7b8d78" strokeWidth=".8" />
        <path d="M89 131q10 5 22 0m-30 7q17 5 38 0" stroke="#ead3a5" strokeWidth="1.2" />
        <path
          d="M79 59q4-12 11-10 8 1 11-10 2 11 11 11 7 0 12 9"
          fill="none"
          stroke="#cbb380"
          strokeWidth="1.4"
        />
        <path
          d="m101 32 2.1 9.3 7.8 2.1-7.8 2.4-2.1 8.6-2.5-8.6-7.8-2.4 7.8-2.1Z"
          fill={wish ? '#fff1bc' : '#e8cea0'}
          stroke="#b59462"
          strokeWidth=".75"
        />
      </g>
      <text
        x="100"
        y="162"
        textAnchor="middle"
        fill="currentColor"
        fontFamily="monospace"
        fontSize="7"
        letterSpacing="1.5"
      >
        DAY {String(Number(props.attributes?.days ?? 0)).padStart(3, '0')}
      </text>
    </ArchivePrint>
  )
}

export function RailwayCardArt(props: CardArtProps) {
  const id = useDieId()
  const ink = useEngravingInks()
  const stars = membershipStars[props.tier.id] ?? 2
  const ti = stars === 5
  return (
    <ArchivePrint {...props} series="FUXING · HIGH SPEED RAIL" etchedBackdrop={false}>
      {ink.defs}
      <defs>
        <linearGradient id={id + '-body'} x1="0" y1="0" x2=".12" y2="1">
          <stop stopColor={ti ? '#f1d599' : '#e8ece5'} />
          <stop offset=".44" stopColor={ti ? '#e7c785' : '#f0f2e9'} />
          <stop offset=".62" stopColor={ti ? '#b69b69' : '#b9c6c7'} />
          <stop offset="1" stopColor={ti ? '#74664e' : '#7f8d91'} />
        </linearGradient>
      </defs>
      <g stroke="currentColor" opacity=".5" strokeWidth=".7" fill="none">
        <path d="M18 146 172 127m-149 27 150-16" />
        <path d="m34 150 10-8m18 5 10-8m18 5 10-8m18 4 11-8m19 5 10-8" strokeWidth="1.3" />
        <path d="M29 57h21m3 0h21m63-4h32m-20 4h25m-18-8h11" strokeDasharray="4 2" />
      </g>
      <g transform="rotate(-7 99 99)" strokeLinejoin="round">
        <path
          d="M26 117q5-8 16-16l20-23q12-13 39-15l71 1-3 47-24 13-97 5-21-4Z"
          fill={'url(#' + id + '-body)'}
          stroke="#536367"
          strokeWidth="1.8"
        />
        <path d="M29 119q30 1 53-10l16-8 71-1v6l-69 1-14 7q-34 15-58 10Z" fill="#af3441" />
        <path
          d="m48 125 26-4 30-10h64m-112 18 34-6 17-6 44-1"
          fill="none"
          stroke="#707d7c"
          strokeWidth=".9"
        />
        <path
          d="M52 96q12-20 29-25l12-1-15 17q-8 7-26 9Z"
          fill="#304652"
          stroke="#879ba1"
          strokeWidth="1.4"
        />
        <path d="M60 90q10-12 17-15l6-1-8 9Z" fill="#7a989f" />
        <path d="m92 75 77-1-1 16-81 1Z" fill="#4d6066" stroke="#a3b2ae" strokeWidth="1.1" />
        <g fill="#8babb0">
          {seatWindows.map((x) => (
            <path key={x} d={'M' + x + ' 78h6l-.6 8h-6Z'} />
          ))}
        </g>
        <path d="m141 71-1 37m3-37-1 38" stroke="#6e8386" strokeWidth=".8" />
        <path d="M150 97h13" stroke="#ad3541" strokeWidth="1.8" />
        <path d="m32 110 12-4-1.5 4-9 3Z" stroke="#677777" strokeWidth=".7" fill="#fff4cd" />
        <path d="M45 104q13-4 21-9l8-4" stroke="#ac4650" strokeWidth="1.3" fill="none" />
        <g fill="#364b51" stroke="#728181" strokeWidth=".9">
          <path d="m57 127 7-1q-2 8-9 8-4 0-3-4Z" />
          <path d="m142 122 8-2q-2 6-7 8-6 1-5-2Z" />
        </g>
      </g>
      <g
        className="mv-rail-stars"
        fill={ti ? '#eac981' : '#a58e62'}
        stroke={ink.edge}
        strokeWidth=".5"
      >
        {Array.from({ length: stars }, (_, i) => (
          <path
            key={i}
            transform={'translate(' + (100 + (i - (stars - 1) / 2) * 10) + ' 40)'}
            d="m0-3.6 1.1 2.3 2.7.4-1.9 1.9.4 2.6L0 2.4l-2.3 1.2.4-2.6-1.9-1.9 2.7-.4Z"
          />
        ))}
      </g>
      <text
        x="100"
        y="167"
        textAnchor="middle"
        fill="currentColor"
        fontFamily="monospace"
        fontSize="6.8"
        letterSpacing="1.4"
      >
        CR400 · FUXING
      </text>
    </ArchivePrint>
  )
}

export function UmetripCardArt(props: CardArtProps) {
  const { t: tr } = useLocale()
  const id = useDieId()
  const ink = useEngravingInks()
  const km = Number(props.attributes?.km ?? 0)
  let barX = 42
  return (
    <ArchivePrint
      {...props}
      series="BOARDING PASS · AIR LOG"
      etchedBackdrop={false}
      ornament={
        <RimTab kind="mv-flight-rim" description={tr('击败全国 98% 旅客，收藏模拟')}>
          <b>{tr('击败全国 98% 旅客')}</b>
          <span>{tr('收藏模拟')}</span>
        </RimTab>
      }
    >
      {ink.defs}
      <defs>
        <clipPath id={id + '-map'}>
          <circle cx="122" cy="86" r="38" />
        </clipPath>
      </defs>
      <g transform="rotate(-6 100 98)" strokeLinejoin="round">
        <path
          d="M23 45h155v48a4 4 0 0 0 0 8v39H23v-39a4 4 0 0 0 0-8Z"
          fill="#b4c6c6"
          stroke={ink.edge}
          strokeWidth="1.8"
        />
        <path d="M26 49h149v91H26Z" fill="#dce4d8" stroke="#7b9291" strokeWidth=".65" />
        <path d="M26 49h149v13H26Z" fill="#406979" />
        <text
          x="32"
          y="58"
          fontFamily="monospace"
          fontSize="6.6"
          fontWeight="bold"
          letterSpacing="1.3"
          fill="#e6f3e7"
        >
          BOARDING PASS
        </text>
        <text x="169" y="58" fontFamily="monospace" fontSize="6" textAnchor="end" fill="#dfede3">
          ETD
        </text>
        <g clipPath={'url(#' + id + '-map)'} opacity=".88">
          <circle cx="122" cy="86" r="38" fill="#bed3cb" />
          <path transform="translate(122 84)" d={coasts} fill="#80a397" stroke="none" />
          <g stroke="#698f8b" strokeWidth=".65" fill="none">
            <circle cx="122" cy="86" r="37" />
            <ellipse cx="122" cy="86" rx="18" ry="38" />
            <ellipse cx="122" cy="86" rx="30" ry="38" />
            <ellipse cx="122" cy="86" rx="38" ry="16" />
            <path d="M82 86h80m-40-38v77" />
          </g>
          <path
            d="M98 94q13-31 38-19t10 17"
            fill="none"
            stroke="#a96455"
            strokeWidth="1.4"
            strokeDasharray="2 1"
          />
          <circle cx="98" cy="94" r="1.7" fill="#aa6954" />
          <circle cx="146" cy="92" r="1.7" fill="#aa6954" />
        </g>
        <g
          transform="translate(125 77) rotate(20)"
          fill="#395965"
          stroke="#edf0d9"
          strokeWidth=".65"
        >
          <path d="m0-12 2 11 10 6v2L2 3l-1 6 4 2v1l-5-1-5 1v-1l4-2-1-6-10 4V5l10-6Z" />
        </g>
        <g fill="#43666d" fontFamily="monospace">
          <text x="33" y="77" fontSize="5.6" letterSpacing="1">
            FLIGHT LOG
          </text>
          <text x="32" y="92" fontSize="13.4" fontWeight="bold">
            CN
          </text>
          <text x="32" y="104" fontSize="5.8" letterSpacing=".6">
            ANNUAL KM
          </text>
          <text x="32" y="115" fontSize={km > 9999999 ? '7' : '9.1'} fontWeight="bold">
            {km.toLocaleString('en-US')}
          </text>
        </g>
        <path d="M27 121h145" stroke="#819b95" strokeDasharray="2.3 1.7" strokeWidth=".8" />
        <g fill="#50645c">
          {barWidths.map((width, i) => {
            const x = barX
            barX += width + 1.3
            return <rect key={i} x={x} y="126" width={width} height="8" />
          })}
        </g>
        <text x="168" y="133" textAnchor="end" fill="#496a70" fontSize="6.5" fontFamily="monospace">
          GATE 98
        </text>
      </g>
    </ArchivePrint>
  )
}
