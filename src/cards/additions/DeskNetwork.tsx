import type { CardArtProps } from '../../types/card'
import { ArchivePrint } from '../ArchivePrint'
import { useEngravingInks } from '../EngravingInks'
import { useDieId } from '../editions/RimTab'

const shield = 'M100 25 144 41l-.8 42q-1 28-42 53-42-24-44-52L56 42Z'
export function ProtonCardArt(props: CardArtProps) {
  const id = useDieId()
  const crystal = props.tier.id === 'visionary'
  return (
    <ArchivePrint {...props} etchedBackdrop={false} series="PROTON · PRIVATE CORRESPONDENCE">
      <defs>
        <linearGradient id={id + '-wall'} x1="3%" y1="8%" x2="89%" y2="98%">
          <stop stopColor="#d6d3eb" />
          <stop offset=".18" stopColor="#a5a5c5" />
          <stop offset=".42" stopColor="#c6beda" />
          <stop offset=".61" stopColor="#837ba2" />
          <stop offset=".84" stopColor="#574e70" />
          <stop offset="1" stopColor="#afa5c3" />
        </linearGradient>
        <linearGradient id={id + '-facet'} x1="5%" y1="4%" x2="86%" y2="94%">
          <stop stopColor={crystal ? '#d7c6f4' : '#b7aacf'} />
          <stop offset=".29" stopColor="#9b83be" />
          <stop offset=".58" stopColor="#725e94" />
          <stop offset=".82" stopColor="#514864" />
          <stop offset="1" stopColor="#9581ae" />
        </linearGradient>
        <pattern id={id + '-cipher'} width="5" height="5" patternUnits="userSpaceOnUse">
          <path d="M.3 1h1.5m.3 2.3h1.1m.3-2.3h1" stroke="#e6d7f3" opacity=".5" strokeWidth=".5" />
        </pattern>
      </defs>
      <g data-feature="proton-shield" strokeLinecap="round" strokeLinejoin="round">
        <g fill="none" stroke="currentColor" opacity=".46" strokeWidth=".72">
          <path
            d="M24 65h10l9-8h11m94 49h8l9-8h11M24 114h14l9 5h14m87-61h8l8 9h10"
            strokeDasharray="2.2 1.8"
          />
          <path d="M21 75h19l9-9m103 48h13m-128 2-5 4" />
        </g>
        <path
          d={shield}
          fill="#414453"
          stroke="#786f8a"
          strokeWidth="2"
          transform="translate(1.3 3.1)"
        />
        <path d={shield} fill={'url(#' + id + '-wall)'} stroke="#736d85" strokeWidth="1.5" />
        <path
          d="m100 30 39 14-.8 39q-1.5 25-37 48-37.5-22-39.5-48.4L61 45Z"
          fill="#424158"
          stroke="#c6bed6"
          strokeWidth="1"
        />
        <path
          d="m100 34 35.2 12.7-.6 35.7q-1 22.7-33.4 44.2-33-21-35-44.5l-.5-34.7Z"
          fill={'url(#' + id + '-facet)'}
          stroke="#9385a8"
          strokeWidth=".95"
        />
        <g className="desk-prism-panels">
          <path d="m99.5 35 .1 45L67 48Z" fill="#c2b4db" opacity=".8" />
          <path d="m100 35 34 12-34.2 33Z" fill="#a39ac5" />
          <path d="m66.7 49 33.2 31.5-28.1 16Z" fill="#796890" />
          <path d="m134.1 48.4-3 43.4L99.9 80.5Z" fill="#8a77a9" />
          <path d="m71.8 96.6 28.1-16.1 1 43.7Z" fill="#a496b9" />
          <path d="m100 80.5 29.9 11.4q-10.4 19-29 32.3Z" fill="#706185" />
          <path
            d="m71.2 52.9 27.5 27.5M100 37v42m2.2.4 30.5-29.8m-31.8 33 .5 37"
            fill="none"
            stroke={crystal ? '#e7d9ff' : '#c3b4d3'}
            strokeWidth=".73"
          />
        </g>
        <path
          d="m100 39 30 11-.5 29Q128 104 101 120 75 103.5 72 81l-.4-31Z"
          fill={'url(#' + id + '-cipher)'}
          opacity=".57"
        />
        <g transform="translate(99.7 79)">
          <path
            d="M-13-1v-7q.2-12 13-12 12.2 0 12.2 12v7h-4.3v-7.3q0-7.8-8.2-8-8 .1-8.1 8V.4Z"
            fill={'url(#' + id + '-wall)'}
            stroke="#514763"
            strokeWidth="1.1"
          />
          <path
            d="m-12-1.8 24-.4 4 3.8-.9 16.2-4 4.3-22 .1-4-4.3-.8-15.7Z"
            fill="#665b80"
            stroke="#cdbfd9"
            strokeWidth="1"
          />
          <path
            d="M-.2 3.3a3.4 3.4 0 0 1 2.2 6l1.2 6.8h-6.3L-2 9.3a3.4 3.4 0 0 1 1.8-6Z"
            fill="#d6c9df"
            stroke="#90869d"
            strokeWidth=".6"
          />
        </g>
        <path d="m58.8 43.1 41.4-15.3 39.6 14.1" fill="none" stroke="#ece5ee" strokeWidth="1" />
      </g>
      <text x="100" y="155" textAnchor="middle" className="desk-caption">
        GENEVA · CIPHER SEAL 095
      </text>
    </ArchivePrint>
  )
}

export function LinkedInCardArt(props: CardArtProps) {
  const id = useDieId()
  const ink = useEngravingInks()
  const paid = props.tier.id === 'career'
  return (
    <ArchivePrint {...props} etchedBackdrop={false} series="LINKEDIN · CAREER NETWORK">
      {ink.defs}
      <defs>
        <linearGradient id={id + '-blue'} x1="5%" y1="0%" x2="93%" y2="92%">
          <stop stopColor="#a7cadd" />
          <stop offset=".26" stopColor="#679cbf" />
          <stop offset=".51" stopColor="#5383a6" />
          <stop offset=".78" stopColor="#345b79" />
          <stop offset="1" stopColor="#83a9bf" />
        </linearGradient>
        <linearGradient id={id + '-gold'} x1="2%" y1="2%" x2="86%" y2="97%">
          <stop stopColor="#ffedbc" />
          <stop offset=".3" stopColor="#d0b477" />
          <stop offset=".51" stopColor="#f2dca4" />
          <stop offset=".81" stopColor="#9f855b" />
          <stop offset="1" stopColor="#e8cc8f" />
        </linearGradient>
      </defs>
      <g data-feature="linkedin-nameplate" strokeLinejoin="round" strokeLinecap="round">
        <g fill="none" stroke="currentColor" opacity=".48" strokeWidth=".8">
          <path
            d="m20 73 16-12 8 .4m104-24h8l9 8h15M20 114l13 8h14m104-9h10l12-9"
            strokeDasharray="2.2 2.3"
          />
          {[
            [21, 73],
            [180, 45],
            [21, 114],
            [173, 104],
          ].map(([x, y]) => (
            <circle key={x + '-' + y} cx={x} cy={y} r="1.75" />
          ))}
        </g>
        <g transform="rotate(-7 100 85)">
          <path
            d="m44 52 91-4 12 8 2 61-92 5-12-6Z"
            fill="#849aab"
            stroke="#586e7c"
            strokeWidth="1.4"
          />
          <path d="m49 47 90 1 8 62-90 7-9-8Z" fill="#dbe0d9" stroke="#8da3aa" strokeWidth="1.2" />
          <path d="m48 48 92-1 8 58-88 8Z" fill="#c9d2ce" stroke="#93a8aa" strokeWidth="1" />
          <path
            d="M42 55 141 50l4 59-98 8Z"
            fill={'url(#' + id + '-blue)'}
            stroke="#547a90"
            strokeWidth="1.35"
          />
          <path d="m45 56 92-4m-91 7 .8 11" fill="none" stroke="#c7d9db" strokeWidth="1" />
          <g transform="translate(66 77)">
            <rect
              x="-10"
              y="-9"
              width="32"
              height="31"
              rx="2"
              fill="#476d88"
              stroke="#91b6c6"
              strokeWidth="1"
            />
            <g
              data-feature="linkedin-gold-in"
              className="desk-linked-gold"
              fill={'url(#' + id + '-gold)'}
              stroke="#a79673"
              strokeWidth=".38"
            >
              <circle cx="-1.8" cy="-1.8" r="2.25" />
              <path d="M-3.9 2h4.2v13h-4.2Zm7 0H7v1.9q1.7-2.3 5-2.3 5.8 0 5.8 6.8V15h-4.2V8.9q0-3.5-2.6-3.5-3.3 0-3.3 3.6v6H3.1Z" />
            </g>
          </g>
          <g fill="none" stroke="#cfdfdc" strokeWidth=".8" opacity=".83">
            <path d="M99 64.8h30m-30 4h23m-23 6h29" />
          </g>
          <path
            d="m103 91 9-6 8 2 14-10"
            fill="none"
            stroke={paid ? '#e4c58e' : '#c3c9b1'}
            strokeWidth="1.1"
          />
          {[
            [103, 91],
            [112, 85],
            [120, 87],
            [134, 77],
          ].map(([x, y]) => (
            <circle
              key={x}
              cx={x}
              cy={y}
              r="1.55"
              fill="#e2c990"
              stroke="#7d806d"
              strokeWidth=".6"
            />
          ))}
          <path
            d="m35 115 17-11 81-4 20 8-9 12-91 8Z"
            fill={ink.alloy}
            stroke="#71899a"
            strokeWidth="1.2"
          />
          <path
            d="m35 115 18 7 91-8 9-6-2 10-9 8-92 6-15-7Z"
            fill={'url(#' + id + '-blue)'}
            stroke="#57748a"
            strokeWidth="1.3"
          />
          <path d="m54 125 85-7" stroke="#b7c9c9" fill="none" strokeWidth=".85" />
        </g>
      </g>
      <text x="100" y="154" textAnchor="middle" className="desk-caption">
        PROFESSIONAL GRAPH · 096
      </text>
    </ArchivePrint>
  )
}

const portraits = [
  {
    x: 46,
    y: 63,
    ink: '#758a99',
    paper: '#bbc7cb',
    back: '#7d9eae',
    hair: 'M-5 0q.6-8.2 6.7-5.4L5.8-1 1.7-2l-5 2.4Z',
  },
  {
    x: 83,
    y: 63,
    ink: '#6f829a',
    paper: '#d2c9b9',
    back: '#8aa5c5',
    hair: 'M-5.5.7q-1-6.2 3.6-7.8 5.6-.8 7.6 5.3l-3.7-1-3.8 1.2-2.7 3Z',
  },
  {
    x: 120,
    y: 63,
    ink: '#657786',
    paper: '#c6bbad',
    back: '#97adb6',
    hair: 'M-5.4-1.5q.6-5.9 5.4-5.9 5.1.4 5.8 5.6l-3.5-.2-4.6-1.2Z',
  },
  {
    x: 46,
    y: 91,
    ink: '#708095',
    paper: '#cbbfb6',
    back: '#92a9c0',
    hair: 'M-5.4 2q-1.8-6.6 2.2-8.9 7.7-3 9 7.8l-3.1-4.1-5.3 1.1Z',
  },
  {
    x: 83,
    y: 91,
    ink: '#647e87',
    paper: '#c1c8b9',
    back: '#8ea8aa',
    hair: 'M-5.1-1q0-5.1 4.9-5.7 3-.5 5.5 3.8l-3.5.2-2.8-.6Z',
  },
  {
    x: 120,
    y: 91,
    ink: '#6b7a95',
    paper: '#d9c8bc',
    back: '#a5b1ca',
    hair: 'M-5.3-.8q-1-4.1 2.8-6.5 5-2.1 8.6 5.1L3-3.2l-5.9 1.6Z',
  },
]
export function ZoomCardArt(props: CardArtProps) {
  const id = useDieId()
  const paid = props.tier.id === 'pro'
  return (
    <ArchivePrint {...props} etchedBackdrop={false} series="ZOOM · GALLERY VIEW">
      <defs>
        <linearGradient id={id + '-bezel'} x1="5%" y1="0%" x2="97%" y2="92%">
          <stop stopColor="#c4dce6" />
          <stop offset=".28" stopColor="#82a9c2" />
          <stop offset=".53" stopColor="#a0bbcd" />
          <stop offset=".79" stopColor="#5c7895" />
          <stop offset="1" stopColor="#afc4cf" />
        </linearGradient>
      </defs>
      <g data-feature="zoom-gallery" strokeLinejoin="round" strokeLinecap="round">
        <g fill="none" stroke="currentColor" opacity=".42" strokeWidth=".7">
          <path d="M16 67h10l10-9m135 0 7 7h7m-171 43h16l7 6m129-5h10l8-6" strokeDasharray="2 2" />
        </g>
        <g transform="rotate(-4 100 86)">
          <path
            d="M36 48h127q3 0 3 4v65l-4 7H37l-4-5V52Z"
            fill="#546d80"
            stroke="#587287"
            strokeWidth="1.4"
          />
          <rect
            x="32"
            y="44"
            width="134"
            height="74.5"
            rx="4.4"
            fill={'url(#' + id + '-bezel)'}
            stroke="#66859b"
            strokeWidth="1.4"
          />
          <rect
            x="37"
            y="49"
            width="124"
            height="63"
            rx="2.5"
            fill="#435569"
            stroke="#c0d6dc"
            strokeWidth=".85"
          />
          {portraits.map((p, i) => (
            <g key={p.x + '-' + p.y} transform={'translate(' + p.x + ' ' + p.y + ')'}>
              <rect
                x="-.7"
                y="-9.5"
                width="33.2"
                height="23"
                rx="1.2"
                fill={p.back}
                stroke="#5a7286"
                strokeWidth=".75"
              />
              <path d="M4 12.8q4-8.5 12-8 8 .2 12.5 8Z" fill={p.ink} />
              <g transform="translate(15.8 .1)">
                <ellipse rx="5.2" ry="5.9" fill={p.paper} />
                <path d={p.hair} fill={p.ink} />
              </g>
              {i === 1 && paid && (
                <rect
                  data-feature="zoom-active-speaker"
                  className="desk-speaker"
                  x="-.9"
                  y="-9.7"
                  width="33.8"
                  height="23.3"
                  rx="1.2"
                  fill="none"
                  stroke="#b7eaff"
                  strokeWidth="1.55"
                />
              )}
              <path d="M1 11.1h6" stroke="#ced8dc" strokeWidth=".8" />
            </g>
          ))}
          <circle cx="98.8" cy="47" r=".95" fill="#465968" />
          <path
            d="M88 119h23l3.2 7-5.4 3H86.9l-3.5-3Z"
            fill="#7f98a7"
            stroke="#657d8d"
            strokeWidth="1"
          />
          <path
            d="m79 130 7-4h26l9 4-1 2H79Z"
            fill={'url(#' + id + '-bezel)'}
            stroke="#6b8191"
            strokeWidth=".8"
          />
          <path d="M49 114.7h13m4 0h5m70 0h9" stroke="#e0e8df" opacity=".7" strokeWidth=".8" />
          <g transform="translate(149 103)" strokeWidth=".8" stroke="#dfc2b6" fill="none">
            <rect x="-1.3" y="-3.3" width="2.6" height="4.2" rx=".85" />
            <path d="M-2.3-.3q0 4.1 4.6 0M0 2.2v1.2m-3.2-5.5 6.2 5.2" />
          </g>
        </g>
      </g>
      <text x="100" y="153.5" textAnchor="middle" className="desk-caption">
        {paid ? 'GALLERY VIEW · 30 H' : 'GALLERY VIEW · 40 MIN'}
      </text>
    </ArchivePrint>
  )
}
