import type { CardArtProps } from '../../types/card'
import { ArchivePrint } from '../ArchivePrint'
import { useEngravingInks } from '../EngravingInks'
import { useDieId } from '../editions/RimTab'

const towers = [
  [38, 69, 11],
  [51, 57, 12],
  [65, 76, 9],
  [76, 53, 17],
  [97, 62, 11],
  [110, 47, 13],
  [126, 67, 12],
  [143, 56, 10],
  [155, 76, 12],
]
export function UberOneCardArt(props: CardArtProps) {
  const id = useDieId(),
    ink = useEngravingInks()
  return (
    <ArchivePrint {...props} etchedBackdrop={false} series="NIGHT SERVICE · CITY RIDES">
      {ink.defs}
      <defs>
        <linearGradient id={id + '-midnight'} x2=".09" y2="1">
          <stop stopColor="#233043" />
          <stop offset=".56" stopColor="#35444c" />
          <stop offset="1" stopColor="#222932" />
        </linearGradient>
        <linearGradient id={id + '-street'} x2=".74" y2="1">
          <stop stopColor="#b19c6e" />
          <stop offset=".42" stopColor="#d4bf8a" />
          <stop offset="1" stopColor="#917855" />
        </linearGradient>
        <clipPath id={id + '-frame'}>
          <rect x="31" y="37" width="138" height="107" rx="4" />
        </clipPath>
      </defs>
      <rect
        x="29"
        y="35"
        width="142"
        height="112"
        rx="5"
        fill="#37454b"
        stroke={ink.edge}
        strokeWidth="1.6"
      />
      <rect
        x="32"
        y="38"
        width="136"
        height="105"
        rx="4"
        fill={'url(#' + id + '-midnight)'}
        stroke="#8a8d84"
        strokeWidth=".8"
      />
      <g clipPath={'url(#' + id + '-frame)'}>
        <circle cx="146" cy="53" r="7" fill="#c9bd96" />
        <circle cx="149" cy="50" r="6.6" fill="#2d3e49" />
        <g className="wl-uber-skyline">
          {towers.map(([x, y, w], i) => (
            <g key={x}>
              <path
                d={'M' + x + ' 104V' + y + 'l' + w + '-2v' + (106 - y) + 'Z'}
                fill={i % 2 ? '#3f4d53' : '#48575d'}
                stroke="#74817f"
                strokeWidth=".6"
              />
              {[0, 1, 2, 3].map((j) => (
                <path
                  key={j}
                  d={'M' + (x + 2) + ' ' + (y + 5 + j * 5) + 'h' + (w - 5)}
                  stroke={i % 3 === 0 ? '#b5ab88' : '#7f9191'}
                  strokeWidth=".65"
                  strokeDasharray="1.7 1.8"
                />
              ))}
            </g>
          ))}
        </g>
        <path d="M29 98h142v48H29Z" fill="#222c35" />
        <path
          d="M38 144q55-33 70-43t37-6m-79 50q28-21 53-34t50-12"
          fill="none"
          stroke={'url(#' + id + '-street)'}
          strokeWidth="3"
        />
        <g className="wl-uber-trails" fill="none" strokeLinecap="round">
          <path d="M25 143q39-20 56-29" stroke="#debd83" strokeWidth="1.4" />
          <path d="M65 145q29-19 51-30" stroke="#e6c79a" strokeWidth="1.8" />
          <path d="M115 139q29-19 56-25" stroke="#ad7771" strokeWidth="1.55" />
        </g>
        <g transform="translate(94 108) rotate(-27)" strokeLinejoin="round">
          <path
            d="m-14 0 6-6 10-.8 6 5 7 2 2 4-2 4-30-2-2-3Z"
            fill="#424949"
            stroke="#d0bc8e"
            strokeWidth="1.05"
          />
          <path d="m-7-4 8-.8 5 3.8-16-.4Z" fill="#7e979d" stroke="#c0c4b0" strokeWidth=".6" />
          <path d="M-13 5h4m16 .6 6 .3" stroke="#e8c888" strokeWidth="1.25" />
          <circle cx="-8" cy="6" r="2" fill="#29313a" stroke="#909890" strokeWidth=".55" />
          <circle cx="9" cy="7" r="2" fill="#29313a" stroke="#909890" strokeWidth=".55" />
        </g>
        <g transform="translate(63 76)" fill="#d6bb7f" stroke="#35444b" strokeWidth=".85">
          <path d="M0 13q-8-9-8-14a8 8 0 0 1 16 0q0 5-8 14Z" />
          <circle cy="-1" r="3" fill="#4a5553" stroke="none" />
        </g>
      </g>
      <text
        x="100"
        y="159"
        fill="currentColor"
        textAnchor="middle"
        fontFamily="monospace"
        fontSize="6.4"
        letterSpacing="1.1"
      >
        PICKUP / CITY AFTER DARK
      </text>
    </ArchivePrint>
  )
}
