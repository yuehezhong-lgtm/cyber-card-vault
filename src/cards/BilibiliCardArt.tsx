import { useId } from 'react'
import type { CardArtProps } from '../types/card'
import { ArchivePrint } from './ArchivePrint'
import { LatentInk } from './EngravingInks'

// Mirrored botanical steel engraving, printed only on the rose edition.
function RoseEngraving() {
  const id = 'rose' + useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const use = (name: string) => '#' + id + name
  return (
    <svg className="rose-engraving" viewBox="0 0 250 350" aria-hidden="true">
      <defs>
        <linearGradient id={id + 'petal'} x2=".82" y2=".82">
          <stop stopColor="#fff1b5" />
          <stop offset=".36" stopColor="#e3b57a" />
          <stop offset=".7" stopColor="#b77b4c" />
          <stop offset="1" stopColor="#d6a967" />
        </linearGradient>
        <g
          id={id + 'bloom'}
          stroke="#79502e"
          strokeWidth=".98"
          strokeLinejoin="round"
          fill={'url(#' + id + 'petal)'}
        >
          <path d="M-15-12Q-17-19-9-19Q-4-25 3-21Q9-23 13-16Q21-16 20-7Q26-1 20 6Q20 15 10 17Q5 24-3 20Q-12 23-16 14Q-25 10-21 2Q-25-6-15-12Z" />
          <path d="M-15-12Q-7-18 3-13Q11-12 14-4Q8-10 0-8Q-5-5-8-1Q-11-8-15-12Z" />
          <path d="M3-21Q0-16 3-13M13-16Q15-12 14-4Q20-10 20-7M20 6Q15 7 9 13Q13 6 11 0Q16 1 20 6Z" />
          <path d="M-21 2Q-14-6-8-1Q-7 6 1 9Q-9 8-12 14Q-15 5-21 2Z" />
          <path d="M-3 20Q-6 14 1 9Q10 8 11 0Q14 10 9 13Q3 13-3 20Z" />
          <path d="M-8-1Q-5-10 3-9Q10-10 11 0Q6 7 1 9Q-6 6-8-1Z" />
          <path d="M-5 0Q-5-6 1-6Q7-8 8-2Q6 3 2 5Q-1 2-5 0Z" />
          <path d="M-1-1Q0-4 4-3L5-1 2 1Z" />
          <g fill="none" strokeWidth=".62">
            <path d="M-14-15q6-3 11-2m-9 4q5-2 9-1m-15 19q3 2 5 5m-7-3q3 3 4 5m21 3q7-1 9-4m-11 6q5 0 8-2m2-28q2 2 2 4" />
            <path stroke="#fff0bf" d="M-13-11q8-5 15-1m-8 12q-1 5 7 8m12-5q1 4-2 8M-2-5q5-3 8 1" />
          </g>
        </g>
        <g id={id + 'leaf'} fill="#c29d59" stroke="#76572e" strokeWidth=".8">
          <path d="M0 0Q3-9 9-10l-1 2 5-1-2 2 5 1-2 1 4 1Q9 2 0 0Z" />
          <path d="m1-1 15-3m-12 2 3-5m1 4 3-4" fill="none" strokeWidth=".55" />
        </g>
        <g id={id + 'spray'}>
          <g fill="none" strokeLinecap="round">
            <path
              d="M24 234Q33 214 23 193T27 146Q41 122 28 98T34 61"
              stroke="#75572e"
              strokeWidth="2.2"
            />
            <path
              d="M24 233Q34 214 24 192T28 146Q42 122 29 97T35 62"
              stroke="#fff0ab"
              strokeWidth=".95"
            />
            <path
              d="M25 190q-8-14-14-19m14 9q7-16 11-19m-9-16q-11-10-12-21m18 12q8-6 11-17m-15-16q-8-10-11-23m11 8q11-11 12-22"
              stroke="#96713e"
              strokeWidth="1.2"
            />
          </g>
          <use href={use('leaf')} transform="translate(25 210) rotate(-85) scale(.85)" />
          <use href={use('leaf')} transform="translate(26 199) rotate(-18) scale(.8)" />
          <use href={use('leaf')} transform="translate(13 175) rotate(-88) scale(.65)" />
          <use href={use('leaf')} transform="translate(26 180) rotate(-52) scale(.95)" />
          <use href={use('leaf')} transform="translate(26 146) rotate(-97) scale(.8)" />
          <use href={use('leaf')} transform="translate(35 138) rotate(-37) scale(.94)" />
          <use href={use('leaf')} transform="translate(22 90) rotate(-90) scale(.77)" />
          <use href={use('leaf')} transform="translate(31 78) rotate(-29) scale(.76)" />
          <use href={use('bloom')} transform="translate(25 164) rotate(18) scale(.52)" />
          <use href={use('bloom')} transform="translate(31 112) rotate(-18) scale(.81)" />
          <use href={use('bloom')} transform="translate(35 61) rotate(24) scale(.45)" />
        </g>
      </defs>
      <use href={use('spray')} />
      <use href={use('spray')} transform="translate(250 0) scale(-1 1)" />
    </svg>
  )
}
export function BilibiliCardArt(props: CardArtProps) {
  const id = 'crt' + useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const url = (key: string) => 'url(#' + id + key + ')'
  const roses = props.tier.artVariant === 'roses'
  return (
    <ArchivePrint
      {...props}
      series={roses ? 'ROSE ENGRAVED SERIES' : 'BROADCAST SERIES'}
      etchedBackdrop={false}
      ornament={roses ? <RoseEngraving /> : undefined}
    >
      <defs>
        <linearGradient id={id + 'case'} x1="0" y1="0" x2=".91" y2="1">
          <stop stopColor="var(--tv-bright, #f3efe5)" />
          <stop offset=".18" stopColor="var(--tv-mid, #a5a29e)" />
          <stop offset=".41" stopColor="var(--tv-bright, #ede9e1)" />
          <stop offset=".79" stopColor="var(--tv-mid, #a8a3a2)" />
          <stop offset="1" stopColor="var(--tv-shade, #68676b)" />
        </linearGradient>
        <linearGradient id={id + 'screen'} x2="1" y2=".75">
          <stop stopColor="#273136" />
          <stop offset=".43" stopColor="#182827" />
          <stop offset=".78" stopColor="#364949" />
          <stop offset="1" stopColor="#151d20" />
        </linearGradient>
        <linearGradient id={id + 'chrome'} x1="0" y1="1" x2=".78" y2="0">
          <stop stopColor="var(--tv-shade, #646465)" />
          <stop offset=".36" stopColor="var(--tv-bright, #f1f0e7)" />
          <stop offset=".57" stopColor="var(--tv-mid, #a9aba7)" />
          <stop offset=".9" stopColor="var(--tv-bright, #fff7eb)" />
        </linearGradient>
        <linearGradient id={id + 'foil'} x2=".9" y2=".23">
          <stop stopColor="#99edf0" />
          <stop offset=".38" stopColor="#d6b5ef" />
          <stop offset=".68" stopColor="#efcba9" />
          <stop offset="1" stopColor="#a3d9c6" />
        </linearGradient>
        <clipPath id={id + 'mask'}>
          <path d="M53 71q-2-5 4-6l66-4q5 0 5 5v43q0 4-5 5l-64 4q-6 0-6-5Z" />
        </clipPath>
      </defs>
      <g stroke="currentColor" fill="none" opacity=".48">
        <ellipse cx="100" cy="91" rx="78" ry="70" strokeWidth=".48" />
        <ellipse cx="100" cy="91" rx="74" ry="66" strokeDasharray="1 3.3" strokeWidth=".7" />
        <path d="M26 92h9m129 0h10M98 17v6m0 134v7" strokeWidth=".9" />
      </g>
      <g strokeLinejoin="round" strokeLinecap="round">
        <path d="M78 55 61 31m60 20 18-22" fill="none" stroke="#484744" strokeWidth="6.3" />
        <path d="M77 53 61 30m60 19 18-21" fill="none" stroke={url('chrome')} strokeWidth="4" />
        <circle cx="61" cy="30" r="3.1" fill={url('case')} />
        <circle cx="139" cy="28" r="3.1" fill={url('case')} />
        <path
          d="m53 133 2 14 10 1 5-13m66-6 2 13 9-1 4-15"
          fill={url('chrome')}
          stroke="#534f4b"
          strokeWidth="1.6"
        />
        <path
          d="m44 57 104-8 11 9v65l-8 8-102 8-9-8V65Z"
          fill="var(--tv-shade,#62616b)"
          stroke="#39393c"
          strokeWidth="1.65"
        />
        <path
          d="m43 57 101-8q7-1 7 7v64q0 7-6 8l-97 8q-8 1-8-7V65q0-6 3-8Z"
          fill={url('case')}
          stroke="var(--tv-bright,#e7e3dc)"
          strokeWidth="1.5"
        />
        <path
          d="m49 64 78-6q5 0 5 6v49q0 5-5 6l-74 5q-6 0-6-6V70q0-5 2-6Z"
          fill="#666866"
          stroke={url('chrome')}
          strokeWidth="2.7"
        />
        <path d="M53 71q-2-5 4-6l66-4q5 0 5 5v43q0 4-5 5l-64 4q-6 0-6-5Z" fill={url('screen')} />
        <g clipPath={url('mask')}>
          {Array.from({ length: 19 }, (_, i) => (
            <path
              key={i}
              d={'M48 ' + (64 + i * 3.3) + 'l87-6'}
              stroke="#9ecabf"
              opacity=".23"
              strokeWidth=".68"
            />
          ))}
          <path d="m48 64 42-4-38 50h-7Z" fill="#e2f3e8" opacity=".09" />
          <path
            d="m64 83 14 5m24-3 13-8m-32 22q7 8 14-2"
            stroke="var(--tv-phosphor,#e1d6d9)"
            fill="none"
            strokeWidth="3.1"
          />
        </g>
        {[67, 84].map((y) => (
          <g key={y}>
            <circle cx="141" cy={y} r="5.1" fill={url('chrome')} stroke="#5c5b57" strokeWidth="1" />
            <path d={'m139 ' + (y + 2) + ' 4-4'} stroke="#585656" strokeWidth="1" />
          </g>
        ))}
        {Array.from({ length: 6 }, (_, i) => (
          <path
            key={i}
            d={'m136 ' + (98 + i * 3.1) + ' 10-.8'}
            stroke="var(--tv-shade,#6c6768)"
            strokeWidth="1.25"
          />
        ))}
        <path
          d="m44 127 100-7"
          stroke={props.tier.material === 'prismatic' ? url('foil') : url('chrome')}
          strokeWidth="1.5"
        />
      </g>
      <g aria-hidden="true" transform="translate(80 164)">
        {Array.from({ length: 6 }, (_, i) => (
          <rect
            key={i}
            x={i * 7}
            y="0"
            width="4.8"
            height="2"
            fill="currentColor"
            opacity={i < (props.level ?? 1) ? '.85' : '.16'}
          />
        ))}
      </g>
      <LatentInk>
        <g
          transform="translate(156 146) rotate(-12)"
          stroke="currentColor"
          fill="none"
          strokeWidth="1.15"
        >
          <ellipse cx="4" cy="-2" rx="5.5" ry="6.4" />
          <ellipse cx="-2" cy="0" rx="5.5" ry="6.4" fill="var(--tv-bright)" />
          <path d="M-4-1h4m-3-2 2 2-2 3" />
        </g>
      </LatentInk>
    </ArchivePrint>
  )
}
