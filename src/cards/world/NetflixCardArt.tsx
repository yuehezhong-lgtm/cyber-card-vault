import { useLocale } from '../../i18n/locale'
import type { CardArtProps } from '../../types/card'
import { ArchivePrint } from '../ArchivePrint'
import { useEngravingInks } from '../EngravingInks'
import { RimTab, useDieId } from '../editions/RimTab'
import './StreamingStudio.css'

export function NetflixCardArt(props: CardArtProps) {
  const { t: tr } = useLocale()
  const id = useDieId(),
    ink = useEngravingInks()
  const premium = props.tier.id === 'premium'
  return (
    <ArchivePrint
      {...props}
      series="VELVET THEATRE · SCREENING"
      etchedBackdrop={false}
      ornament={
        premium ? (
          <RimTab kind="world-dolby-rim" description={tr('4K Dolby Vision 激光标')}>
            <span aria-hidden="true">✦</span>
            <b>4K Dolby Vision</b>
            <i aria-hidden="true">⌁</i>
          </RimTab>
        ) : undefined
      }
    >
      {ink.defs}
      <defs>
        <linearGradient id={id + '-velvet'} x1="0" y1="0" x2="1" y2="0" spreadMethod="reflect">
          <stop stopColor="#44323d" />
          <stop offset=".2" stopColor="#633c47" />
          <stop offset=".43" stopColor="#8a4f58" />
          <stop offset=".65" stopColor="#63333e" />
          <stop offset=".87" stopColor="#3b2932" />
          <stop offset="1" stopColor="#583541" />
        </linearGradient>
        <linearGradient id={id + '-ruby'} x1="0" y1=".2" x2="1" y2=".8">
          <stop stopColor="#f39588" />
          <stop offset=".26" stopColor="#dc5d62" />
          <stop offset=".55" stopColor="#b43c4c" />
          <stop offset=".82" stopColor="#95313f" />
          <stop offset="1" stopColor="#d17877" />
        </linearGradient>
        <radialGradient id={id + '-auditorium'} cx=".55" cy=".32" r=".84">
          <stop stopColor="#67424d" />
          <stop offset=".55" stopColor="#392b38" />
          <stop offset="1" stopColor="#201e2a" />
        </radialGradient>
        <clipPath id={id + '-stage'}>
          <path d="M37 47q63-9 126 0v91H37Z" />
        </clipPath>
        <pattern id={id + '-fabric'} width="3.2" height="3.2" patternUnits="userSpaceOnUse">
          <path d="M0 .5 3 3.5m-3 0 3-3" stroke="#d6a7a6" opacity=".22" strokeWidth=".42" />
        </pattern>
      </defs>
      <path
        d="M32 43q68-10 136 0v99q-67 7-136 0Z"
        fill="#493c43"
        stroke={ink.edge}
        strokeWidth="1.8"
      />
      <path
        d="M37 47q63-9 126 0v91H37Z"
        fill={'url(#' + id + '-auditorium)'}
        stroke="#8a7773"
        strokeWidth=".9"
      />
      <g clipPath={'url(#' + id + '-stage)'}>
        {[false, true].map((mirror) => (
          <g key={String(mirror)} transform={mirror ? 'translate(200 0) scale(-1 1)' : undefined}>
            <path
              d="M36 41h38q-4 25-22 49 5 14 6 49H36Z"
              fill={'url(#' + id + '-velvet)'}
              stroke="#5f3a46"
              strokeWidth=".8"
            />
            <path d="M36 41h38q-4 25-22 49 5 14 6 49H36Z" fill={'url(#' + id + '-fabric)'} />
            <g stroke="#b57977" fill="none" strokeWidth=".75" opacity=".69">
              <path d="M43 46q4 20 3 42m8-45q-1 26-6 45m14-45q-4 21-12 45m-4 3q-5 26-4 47m8-46q3 18 3 46" />
            </g>
            <path d="m37 89 15-3 1 3-16 3Z" fill="#b69570" />
            <path d="m50 89 5 10" stroke="#c3a27b" strokeWidth=".9" />
          </g>
        ))}
        <path d="M32 135q69-6 135 0v8H32Z" fill="#67555a" />
        <path d="M33 135q68-6 134 0" fill="none" stroke="#a38580" strokeWidth="1" />
        <g className="world-velvet-sheen">
          <path d="M20 102 89 32h9l-64 75Z" fill="#c18c88" opacity=".09" />
        </g>
      </g>
      <g className="world-n-ribbon" strokeLinejoin="round">
        <path d="m73 62 18-1v61l-18 3Z" fill="#9f3947" stroke="#e27674" strokeWidth="1.1" />
        <path d="m108 61 18 1v63l-18-2Z" fill="#963544" stroke="#c55f67" strokeWidth="1.1" />
        <path
          d="m73 62 18-1 35 64-18-2Z"
          fill={'url(#' + id + '-ruby)'}
          stroke="#dc726b"
          strokeWidth="1.2"
        />
        <path d="m78 66 32 54m-29-54 31 54" stroke="#f09d8b" opacity=".65" strokeWidth=".6" />
      </g>
      <path d="M51 148q48 5 98 0" stroke="currentColor" opacity=".52" strokeWidth="1" fill="none" />
      <text
        x="100"
        y="163"
        fontSize="6.1"
        fill="currentColor"
        textAnchor="middle"
        fontFamily="monospace"
        letterSpacing="1.2"
      >
        SCREEN 01 / 24 FPS
      </text>
    </ArchivePrint>
  )
}
