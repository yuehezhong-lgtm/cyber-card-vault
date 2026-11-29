import { useLocale } from '../../i18n/locale'
import type { CardArtProps } from '../../types/card'
import { ArchivePrint } from '../ArchivePrint'
import { useEngravingInks } from '../EngravingInks'
import { RimTab, useDieId } from '../editions/RimTab'

const reelHoles = Array.from({ length: 18 }, (_, i) => 12 + i * 6.8)
const palmLeaves = Array.from({ length: 9 }, (_, i) => i)
const starfield = [
  [21, 60, 1],
  [28, 94, 0.8],
  [37, 48, 1.4],
  [56, 18, 1.2],
  [88, 24, 0.8],
  [119, 20, 1.4],
  [144, 30, 1.1],
  [171, 48, 0.8],
  [177, 79, 1.4],
  [160, 114, 1.1],
  [167, 145, 1],
  [139, 158, 1.4],
  [109, 169, 0.9],
  [77, 164, 1.2],
  [44, 151, 0.9],
  [31, 122, 1.5],
]
const orbitBars = Array.from({ length: 74 }, (_, i) => {
  const a = (i * Math.PI) / 37
  const pulse = 2 + 5 * Math.abs(Math.sin(i * 1.8) * Math.cos(i * 0.19))
  return (
    'M' +
    (100 + 69 * Math.cos(a)).toFixed(2) +
    ' ' +
    (95 + 24 * Math.sin(a)).toFixed(2) +
    'l' +
    (pulse * Math.cos(a)).toFixed(2) +
    ' ' +
    (pulse * 0.76 * Math.sin(a)).toFixed(2)
  )
}).join(' ')
const bubbleField = [
  [68, 119, 3],
  [74, 95, 1.7],
  [80, 111, 4],
  [88, 82, 2.3],
  [95, 132, 3.2],
  [103, 103, 4.2],
  [112, 88, 2],
  [121, 114, 3],
  [127, 97, 1.4],
  [117, 135, 2.2],
  [89, 124, 1.5],
  [107, 119, 1.5],
]

function FilmEdge() {
  return (
    <svg
      className="mv-film-edge"
      viewBox="0 0 100 140"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <g fill="none" stroke="currentColor" strokeWidth=".3" opacity=".52">
        <path d="M3.9 10v119m3.1-119v119m86-119v119m3.1-119v119" />
      </g>
      <g fill="currentColor" opacity=".55">
        {reelHoles.map((y) => (
          <g key={y}>
            <rect x="4.5" y={y} width="1.8" height="2.9" rx=".45" />
            <rect x="93.7" y={y} width="1.8" height="2.9" rx=".45" />
          </g>
        ))}
      </g>
    </svg>
  )
}

function PalmAward() {
  return (
    <g stroke="#c5a25d" strokeLinejoin="round">
      <path d="M65 127Q90 107 130 57" stroke="#f3d994" strokeWidth="2.4" />
      {palmLeaves.map((i) => (
        <g
          key={i}
          transform={
            'translate(' +
            (74 + i * 6.35) +
            ' ' +
            (119 - i * 6.85) +
            ') scale(' +
            (0.54 + 0.5 * Math.sin((Math.PI * i) / 9)) +
            ')'
          }
        >
          <path d="M0 0C-9-2-17-15-19-30-10-24-4-14 0 0Z" fill="#c9a257" strokeWidth=".75" />
          <path d="M0 0C9-12 20-15 31-13 21-5 11-1 0 0Z" fill="#ead08a" strokeWidth=".75" />
          <path d="m-1-1-12-19m15 18 19-8" stroke="#927644" strokeWidth=".6" fill="none" />
        </g>
      ))}
      <path d="M51 122h10m-7 3h7" stroke="#d4b269" strokeWidth=".85" />
    </g>
  )
}

export function DoubanCardArt(props: CardArtProps) {
  const ink = useEngravingInks()
  const palm = props.tier.artVariant === 'palm'
  const movies = Number(props.attributes?.movies ?? 0)
  const books = Number(props.attributes?.books ?? 0)
  return (
    <ArchivePrint
      {...props}
      series="35 MM · FILM & PAPER"
      ornament={<FilmEdge />}
      etchedBackdrop={false}
    >
      {ink.defs}
      <g transform="rotate(-6 100 94)" strokeLinejoin="round">
        <rect
          x="30"
          y="34"
          width="139"
          height="117"
          rx="5"
          fill="#25453b"
          stroke={ink.edge}
          strokeWidth="2"
        />
        <rect
          x="35"
          y="40"
          width="129"
          height="89"
          rx="2"
          fill={palm ? '#233e31' : '#dce3cf'}
          stroke="#658b72"
          strokeWidth="1.3"
        />
        <path d="M36 44h126M36 126h126" stroke="#849880" strokeWidth=".6" />
        {palm ? (
          <PalmAward />
        ) : (
          <>
            <circle cx="135" cy="59" r="8" fill="#a5b994" />
            <path d="m36 102 38-30 25 21 22-12 41 27v17H36Z" fill="#a7b49a" />
            <path d="m36 117 36-22 24 12 36-20 30 20v18H36Z" fill="#7c9c7b" />
            <g fill="none" stroke="#315e49" strokeWidth="1.1">
              <path
                d="M68 103V66q18-3 32 8 14-10 32-8v37q-16-1-32 10-17-12-32-10Z"
                fill="#c9d4b9"
              />
              <path d="M64 70v37q20-2 36 10 17-12 36-11V71" strokeWidth="2" />
            </g>
            <path d="M100 76v34" stroke="#406949" strokeWidth="1.3" />
            {[0, 1, 2, 3].map((i) => (
              <path
                key={i}
                d={'M72 ' + (75 + i * 6) + 'q12 0 22 7m12-1q9-6 21-7'}
                fill="none"
                stroke="#709177"
                strokeWidth=".7"
              />
            ))}
            {books >= 100 && (
              <path
                d="M114 69h9v24l-4.5-3-4.5 5Z"
                fill={books >= 300 ? '#d3ac58' : '#72b197'}
                stroke="#46664a"
                strokeWidth=".6"
              />
            )}
          </>
        )}
        <g fill="#c2d7b9" fontFamily="monospace" fontSize="6.2">
          <text x="39" y="142">
            FILM {movies}
          </text>
          <text x="157" y="142" textAnchor="end">
            BOOK {books}
          </text>
        </g>
      </g>
      <text
        x="99"
        y="166"
        textAnchor="middle"
        fontSize="5.9"
        letterSpacing="1.4"
        fill="currentColor"
      >
        35 MM / {palm ? 'PALME D’OR' : 'CONTACT PRINT'}
      </text>
    </ArchivePrint>
  )
}

export function PodcastCardArt(props: CardArtProps) {
  const id = useDieId()
  const ink = useEngravingInks()
  const nebula = props.tier.artVariant === 'nebula'
  return (
    <ArchivePrint {...props} series="ORBITAL RADIO · FM 300" etchedBackdrop={false}>
      {ink.defs}
      <defs>
        <radialGradient id={id + '-sky'} cx="38%" cy="32%" r="74%">
          <stop stopColor="#304468" />
          <stop offset=".58" stopColor="#192a4a" />
          <stop offset="1" stopColor="#101b35" />
        </radialGradient>
        <radialGradient id={id + '-planet'} cx="29%" cy="19%" r="87%">
          <stop stopColor="#d5e6ea" />
          <stop offset=".29" stopColor="#9bbcdc" />
          <stop offset=".65" stopColor="#687eaa" />
          <stop offset="1" stopColor="#283b66" />
        </radialGradient>
        <radialGradient id={id + '-mist'}>
          <stop stopColor="#d99cdc" stopOpacity=".9" />
          <stop offset=".5" stopColor="#7f8fdb" stopOpacity=".5" />
          <stop offset="1" stopColor="#8274d4" stopOpacity="0" />
        </radialGradient>
        <clipPath id={id + '-disc'}>
          <circle cx="100" cy="94" r="69" />
        </clipPath>
        <clipPath id={id + '-planet-clip'}>
          <circle cx="103" cy="93" r="34" />
        </clipPath>
      </defs>
      <circle cx="100" cy="94" r="72" stroke={ink.edge} strokeWidth="1" strokeDasharray="2 3" />
      <circle
        cx="100"
        cy="94"
        r="69"
        fill={'url(#' + id + '-sky)'}
        stroke={ink.alloy}
        strokeWidth="1.6"
      />
      <g clipPath={'url(#' + id + '-disc)'}>
        {nebula && (
          <g className="mv-far">
            <ellipse
              cx="84"
              cy="85"
              rx="70"
              ry="28"
              transform="rotate(-36 84 85)"
              fill={'url(#' + id + '-mist)'}
            />
            <ellipse
              cx="137"
              cy="117"
              rx="45"
              ry="18"
              transform="rotate(-42 137 117)"
              fill={'url(#' + id + '-mist)'}
            />
          </g>
        )}
        {starfield.map(([x, y, r]) => (
          <circle key={x} cx={x} cy={y} r={r} fill="#deebec" />
        ))}
        <g stroke="#9dbed8" strokeWidth=".5" fill="none" opacity=".75">
          <ellipse cx="98" cy="94" rx="80" ry="36" transform="rotate(-31 98 94)" />
          <ellipse
            cx="100"
            cy="95"
            rx="62"
            ry="45"
            transform="rotate(46 100 95)"
            strokeDasharray="1 4"
          />
        </g>
      </g>
      <g transform="rotate(-23 100 95)" fill="none">
        <ellipse cx="100" cy="95" rx="72" ry="26" stroke="#bfd3e3" strokeWidth="3" />
        <ellipse cx="100" cy="95" rx="72" ry="26" stroke="#6877aa" strokeWidth="1.2" />
      </g>
      <circle
        cx="103"
        cy="93"
        r="34"
        fill={'url(#' + id + '-planet)'}
        stroke="#d0d7ee"
        strokeWidth="1"
      />
      <g clipPath={'url(#' + id + '-planet-clip)'} fill="none" strokeWidth=".9">
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <path
            key={i}
            d={'M61 ' + (70 + i * 6) + 'q40 17 77-10'}
            stroke={i % 2 ? '#6f87ad' : '#ced9e1'}
            opacity=".7"
          />
        ))}
      </g>
      <g transform="rotate(-23 100 95)" fill="none">
        <path d="M28 95a72 26 0 0 0 144 0" stroke="#829dd4" strokeWidth="5.5" />
        <path d="M28 95a72 26 0 0 0 144 0" stroke="#d3dcf7" strokeWidth="1.25" />
        <path d={orbitBars} stroke={nebula ? '#dac4ff' : '#94d0df'} strokeWidth="1.25" />
      </g>
      <circle cx="155" cy="54" r="3" fill="#e5c4ab" stroke="#f9d7bb" strokeWidth=".8" />
      <text
        x="100"
        y="179"
        fill="currentColor"
        textAnchor="middle"
        fontFamily="monospace"
        fontSize="7.5"
        letterSpacing="1.1"
      >
        {Number(props.attributes?.hours ?? 0).toLocaleString('en-US')} H / LISTENED
      </text>
    </ArchivePrint>
  )
}

export function QishuiCardArt(props: CardArtProps) {
  const id = useDieId()
  const ink = useEngravingInks()
  const bottle =
    'M82 32h31v7l-3 5 1 19q1 6 12 12 9 5 10 14l3 51q1 11-10 14H74q-10-2-9-14l3-49q0-11 10-17 10-6 9-12V44l-5-5Z'
  return (
    <ArchivePrint {...props} series="SODA SOUND · EFFERVESCENT" etchedBackdrop={false}>
      {ink.defs}
      <defs>
        <clipPath id={id + '-bottle'}>
          <path d={bottle} />
        </clipPath>
        <linearGradient id={id + '-glass'} x2="1" y2=".45">
          <stop stopColor="#b0efe0" />
          <stop offset=".17" stopColor="#4d9fa4" />
          <stop offset=".42" stopColor="#235665" />
          <stop offset=".72" stopColor="#497978" />
          <stop offset="1" stopColor="#b3e4df" />
        </linearGradient>
        <linearGradient id={id + '-soda'} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#8dd8cf" />
          <stop offset=".4" stopColor="#65c4b4" />
          <stop offset=".7" stopColor="#7987bd" />
          <stop offset="1" stopColor="#9570aa" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="currentColor" strokeWidth=".7" opacity=".45">
        <ellipse cx="102" cy="157" rx="57" ry="9" />
        <ellipse cx="102" cy="157" rx="46" ry="6" strokeDasharray="2 3" />
        <path d="M42 75q-14 29 4 54m104-72q18 23 13 49" strokeDasharray="1.4 2.5" />
      </g>
      <g transform="rotate(8 97 99)">
        <path
          d={bottle}
          fill={'url(#' + id + '-glass)'}
          stroke={ink.edge}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <g clipPath={'url(#' + id + '-bottle)'}>
          <g className="mv-liquid">
            <path d="M51 94q18-11 37-8t37 0 26-2v76H51Z" fill={'url(#' + id + '-soda)'} />
            <path d="M51 94q18-11 37-8t37 0 26-2" stroke="#c1fff0" strokeWidth="2.2" fill="none" />
          </g>
          <g className="mv-bubbles-back" fill="#defcf3" opacity=".55">
            {bubbleField.map(
              ([x, y, r], i) => i % 2 === 0 && <circle key={x} cx={x} cy={y} r={r} />,
            )}
          </g>
          <g className="mv-bubbles-front" fill="none" stroke="#daf7ed" strokeWidth="1">
            {bubbleField.map(
              ([x, y, r], i) =>
                i % 2 === 1 && (
                  <g key={x}>
                    <circle cx={x} cy={y} r={r} />
                    <circle
                      cx={x - r * 0.33}
                      cy={y - r * 0.36}
                      r={r * 0.24}
                      fill="white"
                      stroke="none"
                    />
                  </g>
                ),
            )}
          </g>
          <path
            d="M76 77q-4 5-4 13l-3 43m10-57q-3 6-3 12"
            stroke="#d0f7e4"
            strokeWidth="1.75"
            opacity=".7"
            fill="none"
          />
          <g transform="rotate(-8 100 113)">
            <path
              d="M83 114v-13l22-7v12c6-2 10-1 10 3s-4 7-9 7q-5 0-5-4v-12l-14 4v11c0 4-5 7-9 7s-5-5-1-7q3-2 6-1Z"
              fill="#173d4a"
              stroke="#c5eeda"
              strokeWidth="1"
            />
          </g>
        </g>
        <rect
          x="81"
          y="31"
          width="33"
          height="9"
          rx="2.3"
          fill={ink.alloy}
          stroke={ink.edge}
          strokeWidth="1.5"
        />
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <path key={i} d={'M' + (85 + i * 4) + ' 33v5'} stroke="#46615e" strokeWidth=".75" />
        ))}
        <path d="M73 146q25 5 54 0" fill="none" stroke="#d5dfcf" strokeWidth=".9" />
      </g>
      <g className="mv-bubbles-front" fill="none" stroke="#7dbab5">
        <circle cx="139" cy="48" r="4" />
        <circle cx="147" cy="36" r="2" />
        <circle cx="57" cy="91" r="3.1" />
      </g>
    </ArchivePrint>
  )
}

export function KaraokeCardArt(props: CardArtProps) {
  const { t: tr } = useLocale()
  const id = useDieId()
  const ink = useEngravingInks()
  return (
    <ArchivePrint
      {...props}
      series="ON AIR · VOCAL STAGE"
      etchedBackdrop={false}
      ornament={
        <RimTab kind="mv-song-rim" description={tr('SSS 歌神收藏舞台章')}>
          <i aria-hidden="true">✦</i> {tr('SSS 歌神')} <i aria-hidden="true">✦</i>
        </RimTab>
      }
    >
      {ink.defs}
      <defs>
        <pattern id={id + '-mesh'} width="4.7" height="4.7" patternUnits="userSpaceOnUse">
          <path d="m0 0 4.7 4.7m0-4.7L0 4.7" stroke="#a4b0aa" strokeWidth=".75" />
          <circle cx="2.35" cy="2.35" r=".5" fill="#eff0da" />
        </pattern>
        <linearGradient id={id + '-spot'} x2=".2" y2="1">
          <stop stopColor="#e9bc83" stopOpacity=".73" />
          <stop offset="1" stopColor="#d6bdb2" stopOpacity="0" />
        </linearGradient>
      </defs>
      <g className="mv-stage-light">
        <path d="m30 30 9-4 61 120-69 0Z" fill={'url(#' + id + '-spot)'} />
        <path d="m161 31 9 4-9 115-63-4Z" fill={'url(#' + id + '-spot)'} />
      </g>
      <g fill="none" stroke="currentColor" strokeWidth=".7" opacity=".52">
        <ellipse cx="103" cy="152" rx="58" ry="9" />
        <ellipse cx="103" cy="152" rx="48" ry="6" strokeDasharray="1 3" />
        <path d="M27 32 41 21m117 2 14 12" />
      </g>
      <g transform="rotate(22 97 93)" strokeLinejoin="round">
        <path
          d="M91 96q7 4 16 0l-3 48q-1 9-9 8-7-1-7-10Z"
          fill={ink.alloy}
          stroke={ink.edge}
          strokeWidth="2"
        />
        <path d="M94 102q4 1 9 0l-2 27-9 2Z" fill="#6c5259" stroke="#c6aaa7" strokeWidth=".9" />
        <rect
          x="95.1"
          y="105"
          width="4.7"
          height="9"
          rx="2"
          fill="#282d31"
          stroke="#d8d2bd"
          strokeWidth=".75"
        />
        <path d="M92 138h11m-12 4h11m-12 4h10" stroke="#6c6660" strokeWidth=".8" />
        <rect
          x="79"
          y="43"
          width="41"
          height="60"
          rx="20"
          fill="#566163"
          stroke={ink.edge}
          strokeWidth="2.3"
        />
        <rect x="82" y="46" width="35" height="54" rx="17" fill={'url(#' + id + '-mesh)'} />
        <path
          d="M79 72q18 8 40 0v5q-21 7-40-1Z"
          fill={ink.alloy}
          stroke="#e1d8c3"
          strokeWidth="1"
        />
        <path d="M84 58q4-10 12-12m17 42q-3 7-9 9" stroke="#edd8c4" strokeWidth="1.4" fill="none" />
        <path d="M93 151q1 7 14 8t20 6" fill="none" stroke={ink.alloy} strokeWidth="2" />
      </g>
      <g fill={ink.alloy} stroke="#d5b98b" strokeWidth=".65">
        <path d="m56 79 2.1 6.7 6.3 1.8-6.3 2.2-2.1 6.4-2-6.4-6.3-2.2 6.3-1.8Z" />
        <path d="m142 64 1.5 4.9 4.7 1.5-4.7 1.4-1.5 5-1.5-5-4.9-1.4 4.9-1.5Z" />
      </g>
    </ArchivePrint>
  )
}
