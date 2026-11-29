import type { CardArtProps } from '../../types/card'
import { ArchivePrint } from '../ArchivePrint'
import { useEngravingInks } from '../EngravingInks'
import { useDieId } from '../editions/RimTab'

const services = [
  { x: 58, y: 52, kind: 'cloud' },
  { x: 135, y: 50, kind: 'music' },
  { x: 155, y: 96, kind: 'tv' },
  { x: 130, y: 136, kind: 'arcade' },
  { x: 65, y: 137, kind: 'news' },
  { x: 45, y: 94, kind: 'fitness' },
]
function ServiceGlyph({ kind }: { kind: string }) {
  if (kind === 'cloud') return <path d="M-5 3a3 3 0 0 1 0-6q2-6 7-2 5-1 5 3a2.5 2.5 0 0 1 0 5Z" />
  if (kind === 'music')
    return (
      <>
        <path d="M-3 3v-8l8-2v8" />
        <ellipse cx="-5" cy="4" rx="2.7" ry="1.7" />
        <ellipse cx="3" cy="2" rx="2.4" ry="1.6" />
      </>
    )
  if (kind === 'tv')
    return (
      <>
        <rect x="-7" y="-5" width="14" height="9" rx="2" />
        <path d="M-3 6h6m-4-8 4 2-4 1.7Z" />
      </>
    )
  if (kind === 'arcade')
    return (
      <>
        <path d="M-6-3q1-2 3-1h6q3-.5 4 3l1 5-2 1-3-3h-6l-3 3-2-1Z" />
        <path d="M-4-1v3m-1.5-1.5h3m5.5-.7h.1M5 1h.1" />
      </>
    )
  if (kind === 'news')
    return (
      <>
        <rect x="-6" y="-6" width="12" height="12" rx="1.2" />
        <path d="M-3-3h6m-6 3h2v3h-2m4-3h2m-2 3h2" />
      </>
    )
  return <path d="M-6-2q0-6 6-2 5-5 7 1 1 3-7 9-7-6-7-8Z" />
}
function TitaniumRim() {
  const id = useDieId()
  return (
    <svg
      className="wl-apple-rim"
      viewBox="0 0 100 140"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={id} x1="0" y1=".16" x2="1" y2=".73">
          <stop stopColor="#78b3c6" />
          <stop offset=".19" stopColor="#b2c5b0" />
          <stop offset=".39" stopColor="#dbbb94" />
          <stop offset=".57" stopColor="#b9a0c9" />
          <stop offset=".73" stopColor="#8eb3c9" />
          <stop offset="1" stopColor="#dbd3af" />
        </linearGradient>
      </defs>
      <rect
        x="1.6"
        y="1.6"
        width="96.8"
        height="136.8"
        rx="4.6"
        stroke={'url(#' + id + ')'}
        strokeWidth=".47"
        fill="none"
      />
      <rect
        x="2.3"
        y="2.3"
        width="95.4"
        height="135.4"
        rx="4.2"
        stroke="#f9fbef"
        opacity=".45"
        strokeWidth=".14"
        fill="none"
      />
    </svg>
  )
}
export function AppleOneCardArt(props: CardArtProps) {
  const id = useDieId(),
    ink = useEngravingInks()
  const premier = props.tier.id === 'premier'
  return (
    <ArchivePrint
      {...props}
      etchedBackdrop={false}
      series="ONE · TITANIUM BUNDLE"
      ornament={<TitaniumRim />}
    >
      {ink.defs}
      <defs>
        <linearGradient id={id + '-ti'} x1="0" y1=".05" x2=".93" y2=".88">
          <stop stopColor="#f0f0e5" />
          <stop offset=".19" stopColor="#c1c8c4" />
          <stop offset=".43" stopColor="#eaede4" />
          <stop offset=".66" stopColor="#9daab0" />
          <stop offset="1" stopColor="#dce2db" />
        </linearGradient>
        <linearGradient id={id + '-cut'} x1="0" y1="0" x2=".9" y2=".78">
          <stop stopColor="#a4c1c5" />
          <stop offset=".27" stopColor="#d3bccd" />
          <stop offset=".5" stopColor="#c6c3a6" />
          <stop offset=".78" stopColor="#aabbd4" />
          <stop offset="1" stopColor="#a5c8bf" />
        </linearGradient>
      </defs>
      <g fill="none" stroke={ink.edge} strokeWidth=".8">
        <ellipse cx="100" cy="94" rx="66" ry="54" transform="rotate(-11 100 94)" />
        <ellipse
          cx="100"
          cy="94"
          rx="73"
          ry="60"
          transform="rotate(-11 100 94)"
          strokeDasharray="1.2 4"
        />
      </g>
      <g className="wl-apple-service">
        {services.slice(0, premier ? 6 : 4).map(({ x, y, kind }) => (
          <g key={kind} transform={'translate(' + x + ' ' + y + ')'}>
            <rect
              x="-11"
              y="-11"
              width="22"
              height="22"
              rx="6"
              fill="#d1dbd5"
              stroke={'url(#' + id + '-cut)'}
              strokeWidth="1.35"
            />
            <g
              fill="none"
              stroke="#60737b"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <ServiceGlyph kind={kind} />
            </g>
          </g>
        ))}
      </g>
      <g className="wl-apple-one" strokeLinejoin="round">
        <path
          d="m76 82 25-22 15 3-.5 55 9 3v9H78v-8l13-2 1-33-12 6Z"
          fill="#9baab0"
          stroke="#a0a9aa"
          strokeWidth="1.7"
        />
        <path
          d="m75 77 25-21 13 3v56l10 3v8H76v-7l13-3 1-34-12 7Z"
          fill={'url(#' + id + '-ti)'}
          stroke={'url(#' + id + '-cut)'}
          strokeWidth="1.8"
        />
        <path d="m79 77 23-17 7 1v47m-30 13h39" fill="none" stroke="#f6f5e9" strokeWidth="1.2" />
        {premier && (
          <g fill="none" stroke="#9baebc" opacity=".62" strokeWidth=".8">
            <path d="m89 82 12-22 9 4-18 49 19-1m-17 6 27 1" />
          </g>
        )}
      </g>
    </ArchivePrint>
  )
}
