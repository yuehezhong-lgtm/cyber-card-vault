import { useId } from 'react'
import type { CardArtProps } from '../../types/card'
import { ArchivePrint } from '../ArchivePrint'
import { useEngravingInks } from '../EngravingInks'
import './tech-art.css'

const whaleOutline =
  'M16 93C21 72 40 57 63 54c30-6 50 4 68 14 12 6 23-1 29-11-1-9-7-17-12-22 11 1 21 5 27 16 2-10 10-18 19-21 0 16-7 30-17 37-9 6-13 14-18 23-13 27-37 46-67 51-29 6-61 0-72-17-7-10-8-22-4-31Z'
const meshLines = [
  'M13 94 40 82 54 61 69 81 93 58 114 80 132 69 143 88 161 62 173 61 190 38',
  'M17 94 33 107 40 82 66 106 69 81 92 97 114 80 116 102 143 88 151 102',
  'M18 115 33 107 51 133 66 106 78 133 92 97 111 122 116 102 133 114',
  'm20 124 31 9 27 0 14 8m-52-59 29-1 24-23m-27 48 26-9 24 5 27-14m-29-8 18-11',
]
const soundings = [
  [20, 137],
  [37, 153],
  [60, 157],
  [157, 128],
  [174, 112],
  [184, 93],
]

export function DeepSeekCardArt(props: CardArtProps) {
  const ink = useEngravingInks()
  const id = 'whale-' + useId().replace(/[^a-z\d_-]/gi, '')
  const developer = props.tier.id === 'developer'
  return (
    <ArchivePrint {...props} series="BATHYMETRY · ABYSSAL INTELLIGENCE" etchedBackdrop={false}>
      {ink.defs}
      <defs>
        <linearGradient id={id + '-body'} x1="12%" y1="0%" x2="85%" y2="100%">
          <stop stopColor={developer ? '#c2eff8' : '#a9c4cc'} />
          <stop offset=".29" stopColor={developer ? '#5499cf' : '#7697ac'} />
          <stop offset=".67" stopColor={developer ? '#254875' : '#42647a'} />
          <stop offset="1" stopColor="#24364f" />
        </linearGradient>
        <linearGradient id={id + '-water'} x1="0%" y1="0%" x2="20%" y2="100%">
          <stop stopColor="#78c4ed" stopOpacity=".95" />
          <stop offset=".55" stopColor="#f3f5eb" />
          <stop offset="1" stopColor="#82e4eb" stopOpacity=".45" />
        </linearGradient>
        <clipPath id={id + '-mask'}>
          <path d={whaleOutline} />
        </clipPath>
      </defs>
      <g fill="none" stroke="currentColor" opacity=".41" strokeWidth=".75">
        {[0, 1, 2].map((i) => (
          <path
            key={i}
            transform={'translate(0 ' + i * 4 + ')'}
            d="M13 135c19-2 30 20 53 17m64-16c25-3 19-14 37-23q12-5 15-12"
          />
        ))}
        <path d="M21 66 63 36l41 5m29 6 14-8" strokeDasharray="2 4.2" />
        {soundings.map(([x, y]) => (
          <circle key={x} cx={x} cy={y} r="1.45" />
        ))}
      </g>
      <path
        d={whaleOutline}
        transform="translate(0 2.4)"
        fill="#162c47"
        stroke="var(--enamel-dark)"
        strokeWidth="2"
      />
      <path d={whaleOutline} fill={'url(#' + id + '-body)'} stroke={ink.edge} strokeWidth="2" />
      <g clipPath={'url(#' + id + '-mask)'}>
        <path
          d="M12 107c22 17 60 18 87 5 22-12 38-26 64-42-10 25-34 61-81 75-25 8-65-4-70-38Z"
          fill={ink.alloy}
          opacity=".75"
        />
        <g stroke="#dcf2ef" strokeWidth=".65" fill="none" opacity=".63">
          {meshLines.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
        <g className="whale-liquid-light" fill="none" stroke={'url(#' + id + '-water)'}>
          <path d="M-5 93c22-17 44-5 61-17s33-26 63-18 41 4 58-13" opacity=".8" strokeWidth="1.7" />
          <path d="M-1 99c24-21 43-6 61-18s35-26 60-19 40 4 59-12" opacity=".45" strokeWidth=".8" />
          <path d="M6 107c26 8 49 13 69 5 20-9 31-20 49-20" opacity=".58" strokeWidth="1.1" />
        </g>
        <path d="M21 113q15 13 29 8" stroke="#243c4e" strokeWidth="1.4" fill="none" />
      </g>
      <path
        d="M90 105c7 12 3 35-14 45-5-14-8-28-4-37"
        fill={'url(#' + id + '-body)'}
        stroke={ink.edge}
        strokeWidth="1.5"
      />
      <path d="m74 117 4 22 11-30" fill="none" stroke="#bce2e6" strokeWidth=".65" />
      <circle cx="40" cy="93" r="3.2" fill="#18364c" stroke="#a9d6df" strokeWidth=".75" />
      <circle cx="39" cy="92.2" r=".85" fill="#e3ffff" />
      <g fill="none" strokeLinecap="round" stroke="#69a8cb" opacity=".85" strokeWidth="1.05">
        <path d="M62 47q2-10-4-15m6 14q2-13 10-17" />
        <circle cx="55" cy="29" r="1.5" />
        <circle cx="77" cy="25" r="1.1" />
      </g>
    </ArchivePrint>
  )
}
