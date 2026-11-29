import type { CardArtProps } from '../../types/card'
import { ArchivePrint } from '../ArchivePrint'
import { useEngravingInks } from '../EngravingInks'
import { useDieId } from '../editions/RimTab'

const cloud =
  'M62 125c-13 0-23-8-23-20 0-11 7-19 18-21 1-13 10-23 24-23 5-16 17-24 31-23 17 1 30 12 32 29 12 0 21 8 22 20 9 2 15 10 14 18-1 13-10 20-26 20Z'
const iceFacets = [
  [71, 132, 14],
  [93, 125, 7],
  [132, 72, 12],
  [159, 121, 9],
  [54, 85, 8],
  [108, 53, 6],
  [61, 100, 7],
  [115, 122, 9],
  [144, 92, 8],
  [82, 63, 6],
  [113, 76, 5],
  [146, 130, 6],
]
const irisBlades = Array.from({ length: 7 }, (_, i) => (i * 360) / 7)
const focusTicks = Array.from({ length: 32 }, (_, i) => i * 11.25)

export function ICloudCardArt(props: CardArtProps) {
  const id = useDieId()
  const ink = useEngravingInks()
  const crystal = props.tier.material === 'crystal'
  const facets = props.tier.id === '12tb' ? 12 : 6
  return (
    <ArchivePrint {...props} series="CLOUD STORAGE · GCBD" etchedBackdrop={false}>
      {ink.defs}
      <defs>
        <linearGradient id={id + '-cloud'} x1=".1" y1=".15" x2=".86" y2=".95">
          <stop stopColor="#f8fafa" />
          <stop offset=".3" stopColor="#dcebf0" />
          <stop offset=".54" stopColor="#f0f6f3" />
          <stop offset=".83" stopColor="#b2c9d5" />
          <stop offset="1" stopColor="#e8f1f0" />
        </linearGradient>
        <linearGradient id={id + '-edge'} x1="0" y1=".2" x2="1" y2=".7">
          <stop stopColor="#93aebf" />
          <stop offset=".2" stopColor="#d9e3f1" />
          <stop offset=".48" stopColor="#82a7ba" />
          <stop offset=".69" stopColor="#b9cadf" />
          <stop offset=".86" stopColor="#c3d8d2" />
          <stop offset="1" stopColor="#7899a6" />
        </linearGradient>
        <radialGradient id={id + '-vapor'}>
          <stop stopColor="#f9fffd" stopOpacity=".94" />
          <stop offset=".43" stopColor="#d9ebf1" stopOpacity=".72" />
          <stop offset="1" stopColor="#cbe3f1" stopOpacity="0" />
        </radialGradient>
        <clipPath id={id + '-cut'}>
          <path d={cloud} />
        </clipPath>
      </defs>
      <g className="mv-far" opacity={crystal ? 0.6 : 0.9}>
        <ellipse cx="97" cy="106" rx="87" ry="40" fill={'url(#' + id + '-vapor)'} />
        <ellipse cx="125" cy="83" rx="61" ry="36" fill={'url(#' + id + '-vapor)'} />
      </g>
      <g fill="none" stroke="#8cabb9" strokeWidth=".6" opacity=".62">
        <ellipse cx="109" cy="136" rx="67" ry="12" />
        <ellipse cx="105" cy="136" rx="47" ry="7" strokeDasharray="1 3" />
        <path d="M29 70q4-10 17-13m113 0q10 2 15 11M32 112h-8m153-3h7" strokeDasharray="2 2" />
      </g>
      <path
        d={cloud}
        transform="translate(-4 7)"
        fill="#adbfca"
        fillOpacity={crystal ? 0.32 : 0.73}
        stroke="#8da8b7"
        strokeWidth="1.15"
      />
      <path
        d={cloud}
        transform="translate(-2 4)"
        fill="#e4eff1"
        fillOpacity={crystal ? 0.36 : 0.89}
        stroke="#afc6d1"
        strokeWidth="1"
      />
      <path
        d={cloud}
        fill={'url(#' + id + '-cloud)'}
        fillOpacity={crystal ? 0.38 : 0.93}
        stroke={'url(#' + id + '-edge)'}
        strokeWidth={crystal ? 2.5 : 2}
      />
      <g clipPath={'url(#' + id + '-cut)'}>
        <g className="mv-cloud-fog" opacity={crystal ? 0.39 : 0.64}>
          <ellipse cx="80" cy="108" rx="39" ry="15" fill={'url(#' + id + '-vapor)'} />
          <ellipse cx="121" cy="81" rx="39" ry="19" fill={'url(#' + id + '-vapor)'} />
          <g stroke="#a3bfcd" strokeWidth=".72" fill="none">
            {[0, 1, 2, 3, 4].map((i) => (
              <path key={i} d={'M22 ' + (103 + i * 5) + 'q33 8 54-2t51 2 61-7'} />
            ))}
          </g>
        </g>
        {crystal && (
          <g className="mv-near">
            {iceFacets.slice(0, facets).map(([x, y, size], i) => (
              <g
                key={x}
                transform={'translate(' + x + ' ' + y + ') rotate(' + (i * 23 - 25) + ')'}
                strokeWidth=".7"
              >
                <path
                  d={'M0 ' + -size + ' ' + size * 0.68 + ' 0 0 ' + size + ' ' + -size * 0.6 + ' 0Z'}
                  fill={i % 2 ? '#deebf2' : '#c1dce7'}
                  fillOpacity=".7"
                  stroke="#8aafc1"
                />
                <path
                  d={
                    'M0 ' +
                    -size +
                    ' 1 0 ' +
                    -size * 0.6 +
                    ' 0M1 0 0 ' +
                    size +
                    'm1-' +
                    size +
                    ' ' +
                    (size * 0.68 - 1) +
                    ' 0'
                  }
                  fill="none"
                  stroke="#f5faff"
                />
              </g>
            ))}
          </g>
        )}
      </g>
      <path
        d="M46 96q3-7 13-9 2-13 12-18m16-7q7-17 22-18m38 28q9 3 12 11"
        stroke={crystal ? '#faffff' : '#f4faf9'}
        fill="none"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <text
        x="105"
        y="161"
        textAnchor="middle"
        fill="currentColor"
        fontFamily="monospace"
        fontSize="6.5"
        letterSpacing="1.4"
      >
        {crystal ? facets + ' FACETS / ' : ''}CLOUD ARCHIVE
      </text>
    </ArchivePrint>
  )
}

function FocusRing({ id, compact = false }: { id: string; compact?: boolean }) {
  return (
    <g>
      <circle r="39" fill="#475855" stroke="#9ca89a" strokeWidth="1.5" />
      <circle r="36.5" fill="#243230" stroke="#bac1b0" strokeWidth=".8" />
      <g stroke="#a3aca0" strokeWidth=".65">
        {focusTicks.map((angle) => (
          <path key={angle} d="M0-37v2.2" transform={'rotate(' + angle + ')'} />
        ))}
      </g>
      <circle r="32.7" fill={'url(#' + id + '-coat)'} stroke="#97aaa0" strokeWidth="1.4" />
      <circle r="28.6" fill="#4e625e" stroke="#283c3c" strokeWidth="1.2" />
      <g>
        {irisBlades.map((angle, i) => (
          <path
            key={angle}
            d="M-2-27q12 0 21 7l-7 13-10-6-14 8Z"
            transform={'rotate(' + angle + ')'}
            fill={['#597875', '#71867a', '#748478', '#5c716f', '#4c6669', '#70788a', '#817e90'][i]}
            stroke="#405553"
            strokeWidth=".72"
          />
        ))}
      </g>
      <circle r="13.2" fill="#283947" stroke="#adb7ab" strokeWidth=".55" />
      <circle r="8.3" fill={'url(#' + id + '-core)'} />
      <g className="mv-lens-glint" fill="none" strokeLinecap="round">
        <path d="M-26-12q4-12 15-15" stroke="#d8edc4" opacity=".9" strokeWidth="2.8" />
        <path d="M16 20q7-4 10-13" stroke="#c6accb" opacity=".87" strokeWidth="2.3" />
        <ellipse
          cx="-4"
          cy="-4.5"
          rx="3.4"
          ry="2"
          transform="rotate(-29 -4 -4.5)"
          fill="#cfdbce"
          opacity=".9"
        />
      </g>
      {!compact && (
        <text
          x="0"
          y="48"
          fill="#c4d2bd"
          fontFamily="monospace"
          fontSize="5.8"
          textAnchor="middle"
          letterSpacing="1"
        >
          1 : 1.4 / 50 MM
        </text>
      )}
    </g>
  )
}

function LensColours({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={id + '-coat'} x1=".1" y1=".1" x2=".9" y2=".95">
        <stop stopColor="#d0dcad" />
        <stop offset=".27" stopColor="#81aa93" />
        <stop offset=".53" stopColor="#536578" />
        <stop offset=".77" stopColor="#a88db6" />
        <stop offset="1" stopColor="#556e69" />
      </linearGradient>
      <radialGradient id={id + '-core'} cx=".28" cy=".22" r=".8">
        <stop stopColor="#95bd9e" />
        <stop offset=".47" stopColor="#5a6b80" />
        <stop offset=".75" stopColor="#40495b" />
        <stop offset="1" stopColor="#91799c" />
      </radialGradient>
    </defs>
  )
}

export function XingtuCardArt(props: CardArtProps) {
  const id = useDieId()
  const ink = useEngravingInks()
  return (
    <ArchivePrint {...props} series="FOCUS STUDY · OPTICAL PROOF" etchedBackdrop={false}>
      {ink.defs}
      <LensColours id={id} />
      <g transform="rotate(-5 100 95)">
        <rect
          x="44"
          y="29"
          width="110"
          height="133"
          fill="#d0d6c3"
          stroke={ink.edge}
          strokeWidth="1.6"
        />
        <rect
          x="48"
          y="33"
          width="102"
          height="125"
          fill="#3e514d"
          stroke="#7d9184"
          strokeWidth=".85"
        />
        <text
          x="53"
          y="50"
          fill="#d3d9bb"
          fontFamily="Georgia,serif"
          fontSize="17"
          fontWeight="bold"
          letterSpacing="1.5"
        >
          FOCUS
        </text>
        <g fill="#adbea6" fontFamily="monospace" fontSize="4.7" textAnchor="end">
          <text x="144" y="41">
            STUDIO
          </text>
          <text x="144" y="47">
            VOL. 051
          </text>
        </g>
        <path d="M53 54h92" stroke="#9baa96" strokeWidth=".8" />
        <g fill="none" stroke="#c1d1b5" strokeWidth="1.1">
          <path d="M55 71v-9h9m70 0h9v9m-88 55v9h9m70 0h9v-9" />
        </g>
        <g transform="translate(99 97)">
          <FocusRing id={id} />
        </g>
        <g stroke="#9faf99" strokeWidth=".6">
          <path d="M54 149h18m-18 3h13m61-1h15" />
        </g>
      </g>
    </ArchivePrint>
  )
}

export function MeituCardArt(props: CardArtProps) {
  const id = useDieId()
  const ink = useEngravingInks()
  return (
    <ArchivePrint {...props} series="COVER STUDY · PORTRAIT ISSUE" etchedBackdrop={false}>
      {ink.defs}
      <LensColours id={id} />
      <defs>
        <linearGradient id={id + '-cover'} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#e8d5ca" />
          <stop offset=".55" stopColor="#d3b2b5" />
          <stop offset="1" stopColor="#a98d9e" />
        </linearGradient>
        <clipPath id={id + '-cut'}>
          <rect x="53" y="40" width="91" height="101" />
        </clipPath>
      </defs>
      <g transform="rotate(6 100 95)">
        <path d="M45 26h108v134H45Z" fill="#9d989b" stroke={ink.edge} strokeWidth="1.45" />
        <rect
          x="48"
          y="25"
          width="104"
          height="132"
          fill="#ecdcd1"
          stroke="#8e8a89"
          strokeWidth=".85"
        />
        <rect
          x="52"
          y="36"
          width="96"
          height="106"
          fill={'url(#' + id + '-cover)'}
          stroke="#958384"
          strokeWidth=".65"
        />
        <g clipPath={'url(#' + id + '-cut)'} strokeLinejoin="round">
          <circle cx="103" cy="88" r="40" stroke="#efe0c9" strokeWidth="1.1" fill="none" />
          <path
            d="M62 147q7-20 21-26 8-5 8-14l-2-11q-10-7-8-25 2-22 23-25 18-3 27 12 8 13-1 22-6 5-6 11l4 8q0 3-5 4 1 4-3 5 1 8-6 9l-4-1q0 8 9 11l16 10 6 11Z"
            fill="#d4ada8"
            stroke="#8b7d83"
            strokeWidth="1"
          />
          <path
            d="M87 113q7-6 3-15-10-9-7-23 1-10 8-16 13 15 26 8 10-3 12 6 7-11-2-21-10-11-24-10-20 1-28 19-10 17 1 40l-7 26Z"
            fill="#635862"
            stroke="#756a72"
            strokeWidth="1.2"
          />
          <path
            d="M79 85q-5-20 12-30m-9 42q-6-9-6-15m22-29q11-2 20 4"
            fill="none"
            stroke="#aa969e"
            strokeWidth=".9"
          />
          <path
            d="M116 82q6-3 10 0m-9 3q4 2 7 0m-4 19q3 1 5-1"
            stroke="#6b5f68"
            strokeWidth=".9"
            fill="none"
          />
          <path
            d="M92 115q4 9 13 11l-13 17H64l3-13Z"
            fill="#748f88"
            stroke="#617973"
            strokeWidth="1"
          />
          <path d="m92 114 6 11-8 15-5-20Z" fill="#b3c3ad" stroke="#799387" strokeWidth=".75" />
          <circle cx="98" cy="89" r="2.3" fill="none" stroke="#efd9ae" strokeWidth="1.1" />
        </g>
        <text
          x="54"
          y="47"
          fill="#624e60"
          fontFamily="Georgia,serif"
          fontWeight="bold"
          fontSize="15.2"
          letterSpacing="1.5"
        >
          MUSE
        </text>
        <text
          x="145"
          y="33"
          textAnchor="end"
          fill="#725f68"
          fontFamily="monospace"
          fontSize="4.7"
          letterSpacing=".55"
        >
          MEITU / COVER
        </text>
        <text
          x="53"
          y="150.4"
          fill="#785d6a"
          fontFamily="monospace"
          letterSpacing="1"
          fontSize="5.5"
        >
          PORTRAIT № 052
        </text>
        <g transform="translate(134 124) scale(.375)">
          <FocusRing id={id} compact />
        </g>
        <g stroke="#74626b" strokeWidth=".8">
          <path d="M130 147h14m-14 3h14" />
        </g>
      </g>
    </ArchivePrint>
  )
}
