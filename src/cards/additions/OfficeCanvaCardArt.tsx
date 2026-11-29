import type { CardArtProps } from '../../types/card'
import { ArchivePrint } from '../ArchivePrint'
import { useEngravingInks } from '../EngravingInks'
import { useDieId } from '../editions/RimTab'

const wing =
  'M99 88C83 61 62 55 66 76c2 11 12 20 25 23-13-1-18 4-14 12 5 10 16 4 23-8 9 12 18 17 23 8 4-8 0-13-11-12 13-6 24-17 23-28-1-14-21-4-34 17Z'
const dust = [
  [129, 68, 2.1],
  [145, 75, 1.5],
  [139, 88, 1.25],
  [119, 57, 1.25],
  [145, 105, 0.95],
  [126, 114, 1.3],
  [115, 61, 0.8],
  [151, 86, 0.9],
]
export function CanvaCardArt(props: CardArtProps) {
  const id = useDieId(),
    ink = useEngravingInks()
  return (
    <ArchivePrint {...props} etchedBackdrop={false} series="MAGIC STUDIO · CUTOUT PROOF">
      {ink.defs}
      <defs>
        <pattern id={id + '-grid'} width="9" height="9" patternUnits="userSpaceOnUse">
          <rect width="9" height="9" fill="#dbe1d7" />
          <path d="M0 0h4.5v4.5H0Zm4.5 4.5H9V9H4.5Z" fill="#b8c3be" />
        </pattern>
        <linearGradient id={id + '-film'} x2="1" y2=".7">
          <stop stopColor="#6db9b0" />
          <stop offset=".43" stopColor="#629ba5" />
          <stop offset=".76" stopColor="#897fae" />
          <stop offset="1" stopColor="#81719d" />
        </linearGradient>
        <linearGradient id={id + '-wing'} x1=".08" y1=".9" x2=".92" y2=".11">
          <stop stopColor="#b8dfc6" />
          <stop offset=".26" stopColor="#71b4a9" />
          <stop offset=".63" stopColor="#7c8db9" />
          <stop offset="1" stopColor="#c09cc4" />
        </linearGradient>
        <clipPath id={id + '-rect'}>
          <rect x="44" y="51" width="113" height="79" rx="1" />
        </clipPath>
      </defs>
      <g transform="rotate(-5 100 94)" strokeLinejoin="round">
        <rect
          x="38"
          y="40"
          width="125"
          height="105"
          rx="4"
          fill="#5c636c"
          stroke={ink.edge}
          strokeWidth="1.5"
        />
        <path d="M41 43h119v98H41Z" fill="#e0ddd5" stroke="#b3c1b8" strokeWidth=".9" />
        <rect x="44" y="51" width="113" height="79" rx="1" fill={'url(#' + id + '-grid)'} />
        <g clipPath={'url(#' + id + '-rect)'}>
          <path
            className="wl-canva-removal"
            d="M38 47h95q-10 16-10 28-3 10-12 22t-6 39H38Z"
            fill={'url(#' + id + '-film)'}
          />
          <g className="wl-canva-cutout">
            <path d={wing} fill={'url(#' + id + '-wing)'} stroke="#d8e9dd" strokeWidth="1.5" />
            <g fill="none" stroke="#536d7d" strokeWidth="1.15">
              <path d="M99 99 74 68m25 31-27-15m28 16-16 11m18-14 26-25m-26 26 24-12m-24 14 15 10" />
              <path d="M99 87q-5-9-8-9m11 9q4-7 8-8" strokeWidth=".9" />
            </g>
            <path d="m99 88 1 17 2-18Z" fill="#4d6468" />
            <path
              d={wing}
              transform="translate(-4 2) scale(1.035 1.018)"
              fill="none"
              stroke="#eff3dd"
              strokeDasharray="1.6 2.3"
              strokeWidth="1"
            />
          </g>
          <g className="wl-canva-dust" fill="#faf2d5">
            {dust.map(([x, y, r]) => (
              <path
                key={x + ',' + y}
                transform={'translate(' + x + ' ' + y + ') scale(' + r + ')'}
                d="m0-2 .6 1.4L2 .1.6.7 0 2-.6.7-2 .1-.6-.6Z"
              />
            ))}
          </g>
        </g>
        <g stroke="#796e9a" fill="#e0d9e5" strokeWidth=".8">
          {[
            [47, 54],
            [154, 54],
            [47, 127],
            [154, 127],
          ].map(([x, y]) => (
            <rect key={x + '-' + y} x={x - 1.45} y={y - 1.45} width="2.9" height="2.9" />
          ))}
        </g>
        <g fill="#717687">
          <circle cx="47" cy="46.8" r="1.1" />
          <circle cx="51" cy="46.8" r="1.1" />
          <circle cx="55" cy="46.8" r="1.1" />
        </g>
        <text
          x="45"
          y="138"
          fill="#626c74"
          fontFamily="monospace"
          fontSize="5.3"
          letterSpacing=".75"
        >
          CUTOUT / ALPHA CHANNEL
        </text>
      </g>
    </ArchivePrint>
  )
}
