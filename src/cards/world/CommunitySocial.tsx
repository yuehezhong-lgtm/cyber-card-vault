import type { CardArtProps } from '../../types/card'
import { ArchivePrint } from '../ArchivePrint'
import { useEngravingInks } from '../EngravingInks'
import { useDieId } from '../editions/RimTab'

const flightPath = 'M17 129c11 8 28 11 42 4 16-8 20-21 14-25-8-6-18 5-12 12 8 8 30 1 41-11'
const star = 'm0-12.8 3.6 8.2 9.1.9-6.9 6.2 1.9 8.9L0 6.8l-7.8 4.6 1.9-8.9-6.9-6.2 9.1-.9Z'

export function TelegramCardArt(props: CardArtProps) {
  const id = useDieId()
  const paid = props.tier.id === 'premium'
  return (
    <ArchivePrint {...props} etchedBackdrop={false} series="TELEGRAM · AIRMAIL EDITION">
      <defs>
        <linearGradient id={id + '-sky'} x1="19%" y1="0%" x2="87%" y2="92%">
          <stop stopColor="#c2efff" />
          <stop offset=".26" stopColor="#8dcced" />
          <stop offset=".58" stopColor="#56a4ce" />
          <stop offset="1" stopColor="#21698f" />
        </linearGradient>
        <linearGradient id={id + '-paper'} x1="2%" y1="0%" x2="81%" y2="96%">
          <stop stopColor="#fbfbf1" />
          <stop offset=".33" stopColor="#d5e8ec" />
          <stop offset=".78" stopColor="#8bb9cc" />
          <stop offset="1" stopColor="#e4f5f1" />
        </linearGradient>
        <linearGradient id={id + '-star'} x1="1%" y1="13%" x2="96%" y2="94%">
          <stop stopColor="#ffdcea" />
          <stop offset=".3" stopColor="#f2a7d0" />
          <stop offset=".56" stopColor="#a78cda" />
          <stop offset="1" stopColor="#7e7fbb" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="#568aa0" opacity=".48" strokeWidth=".75">
        <path d="M21 82c35-47 94-52 150-29m-155 48c26-45 70-72 119-72" strokeDasharray="1.2 2.5" />
        <path d="M30 53h12m-6-5v10m118 53h12m-6-5v10" />
        <circle cx="37" cy="91" r="2.2" />
        <circle cx="154" cy="41" r="1.6" />
      </g>
      <path
        d={flightPath}
        fill="none"
        stroke="#4986a4"
        strokeWidth=".85"
        strokeDasharray="2.2 2.5"
      />
      <path
        d={flightPath}
        className="wc-flight-trace"
        fill="none"
        stroke={paid ? '#d8a5dd' : '#e6f7ff'}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeDasharray="4 18"
      />
      <g data-feature="telegram-paper-plane" strokeLinejoin="round" strokeLinecap="round">
        <path
          d="m33 92 129-53-26 96-27-19-19 13-6-20Z"
          fill="#42687d"
          opacity=".4"
          transform="translate(1 3)"
        />
        <path
          d="M33 88 162 36l-28 94-33-26-15 16-5-19Z"
          fill={'url(#' + id + '-paper)'}
          stroke="#4d7891"
          strokeWidth="1.5"
        />
        <path
          d="m33 88 129-52-81 65Z"
          fill={'url(#' + id + '-sky)'}
          stroke="#4b8aa8"
          strokeWidth="1.05"
        />
        <path d="m81 101 81-65-70 60-6 24Z" fill="#739db6" stroke="#5c899f" strokeWidth=".8" />
        <path d="m86 120 6-24 9 8Z" fill="#c8dfe7" stroke="#6e99ab" strokeWidth=".8" />
        <path
          d="m92 96 70-60-28 94Z"
          fill={'url(#' + id + '-paper)'}
          stroke="#6b95a8"
          strokeWidth="1.1"
        />
        <path d="m38 87 115-46m-55 55 58-52-23 82" stroke="#f8ffff" fill="none" strokeWidth="1.2" />
        <path className="wc-wing-glint" d="m85 98 68-55" stroke="#f0fcff" strokeWidth="1.1" />
        <g stroke="#73a1b4" fill="none" opacity=".57" strokeWidth=".47">
          <path d="m106 101 26 20m-24-24 25 19m-23-21 24 18" strokeDasharray="1.4 1" />
        </g>
      </g>
      {paid && (
        <g data-feature="telegram-premium-star" className="wc-star-glint">
          <g transform="translate(149 114) rotate(12)" strokeLinejoin="round">
            <path
              d={star}
              fill="#736587"
              stroke="#a68bad"
              strokeWidth="1.3"
              transform="translate(.5 1.7)"
            />
            <path d={star} fill={'url(#' + id + '-star)'} stroke="#efd3e7" strokeWidth="1.05" />
            <path
              d="M0-12.1.3-.8l-12.4-2.7 9 3.2-3.8 10.5 7-8.2 7 8.2-3-10.2 8.2-3.3L1.5-1Z"
              fill="#f4d4f7"
              opacity=".53"
            />
            <path d="m1.3-4.1 1.8-.5" stroke="#fff1f8" strokeWidth=".9" />
          </g>
        </g>
      )}
      <text x="100" y="154" className="wc-caption" textAnchor="middle">
        AIR MAIL · 077
      </text>
    </ArchivePrint>
  )
}

function CheckSeal({ color }: { color: 'blue' | 'gold' }) {
  const id = useDieId()
  const gold = color === 'gold'
  return (
    <g data-feature="x-collectible-check" data-check={color} transform="translate(147 112)">
      <defs>
        <linearGradient id={id} x1="5%" y1="7%" x2="89%" y2="98%">
          <stop stopColor={gold ? '#fff3c4' : '#c1e9ff'} />
          <stop offset=".28" stopColor={gold ? '#e3b870' : '#6bb3e9'} />
          <stop offset=".7" stopColor={gold ? '#a27838' : '#4385c2'} />
          <stop offset="1" stopColor={gold ? '#f2d991' : '#a6c8ef'} />
        </linearGradient>
      </defs>
      <path
        d="m0-12.8 3.2 1.9 3.7-.3 2 3 3.2 1.4.3 3.7L14 .2l-2.1 3.1-.3 3.5-3.5 1.5-1.6 3.2-3.8-.3L0 13l-3.3-1.9-3.6.3-1.8-3.3-3.4-1.4-.3-3.8L-14 0l1.7-3.1.5-3.7 3.4-1.4 1.8-3 3.7.1Z"
        fill={'url(#' + id + ')'}
        stroke={gold ? '#89713f' : '#446b8b'}
        strokeWidth="1.1"
      />
      <path
        d="m-5.6 0 3.8 3.9 7.7-8"
        fill="none"
        stroke="#fff6e6"
        strokeWidth="2.5"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </g>
  )
}
export function XCardArt(props: CardArtProps) {
  const ink = useEngravingInks()
  const id = useDieId()
  const badge = props.attributes?.badge
  return (
    <ArchivePrint {...props} etchedBackdrop={false} series="X / GROK · TITANIUM EDITION">
      {ink.defs}
      <defs>
        <linearGradient id={id + '-ti'} x1="3%" y1="6%" x2="98%" y2="95%">
          <stop stopColor="#3f4955" />
          <stop offset=".17" stopColor="#e1e5e3" />
          <stop offset=".38" stopColor="#9ca8a9" />
          <stop offset=".50" stopColor="#f5f4e7" />
          <stop offset=".58" stopColor="#939d9f" />
          <stop offset=".78" stopColor="#63717a" />
          <stop offset="1" stopColor="#d8dcdc" />
        </linearGradient>
        <pattern
          id={id + '-brushed'}
          width="4"
          height="4"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(39)"
        >
          <path d="M0 0v4m1.4-3v3" stroke="#263340" strokeWidth=".35" opacity=".56" />
        </pattern>
      </defs>
      <g data-feature="x-titanium" strokeLinejoin="round">
        <g opacity=".49" stroke="currentColor" fill="none">
          <ellipse
            cx="100"
            cy="85"
            rx="77"
            ry="39"
            transform="rotate(-23 100 85)"
            strokeWidth=".7"
            strokeDasharray="1.2 2"
          />
          <path d="M27 112c18 9 57 1 93-17s54-42 45-50" strokeWidth=".8" />
          <path d="m32 123 9-4m104-83 7-5" strokeWidth="1.2" />
        </g>
        <g transform="translate(2 0)">
          <path
            d="m52 40 22 .2 66 89h-23L51 40Zm70 0h17l-91 90h-9Z"
            fill="#252e37"
            stroke="#6c7b80"
            strokeWidth="2.1"
            transform="translate(2 3)"
          />
          <path
            d="m122 40 16-.1-90 90-7 .1Z"
            fill={'url(#' + id + '-ti)'}
            stroke="#708087"
            strokeWidth="1.2"
          />
          <path
            d="m52 40 23 .3 66 89H117Z"
            fill={'url(#' + id + '-ti)'}
            stroke="#647178"
            strokeWidth="1.3"
          />
          <path d="m62 46 10 .4 57 77h-9Z" fill="#35414a" stroke="#c6cacf" strokeWidth=".95" />
          <path d="m52 40 23 .3 66 89H117Z" fill={'url(#' + id + '-brushed)'} />
          <path
            d="m55 41 19 .2 65 87m-16-86 10-.2-34 33"
            fill="none"
            stroke="#f5f6ed"
            strokeWidth=".95"
          />
        </g>
        <path
          d="m33 142 32-6m62-8 10-3 8-6"
          opacity=".38"
          stroke="currentColor"
          fill="none"
          strokeWidth=".75"
        />
        <g className="wc-x-star" transform="translate(0 0)" fill={ink.edge}>
          <path d="m158 36 1.7 4.4 4.4 1.6-4.4 1.6-1.7 4.4-1.6-4.4-4.5-1.6 4.5-1.6Z" />
        </g>
        {(badge === 'blue' || badge === 'gold') && <CheckSeal color={badge} />}
      </g>
      <text x="100" y="155" textAnchor="middle" className="wc-caption">
        X-078 / GROK ORBIT
      </text>
    </ArchivePrint>
  )
}

export function DiscordCardArt(props: CardArtProps) {
  const id = useDieId()
  const nitro = props.tier.id === 'nitro'
  const active = props.tier.id !== 'free'
  return (
    <ArchivePrint {...props} etchedBackdrop={false} series="DISCORD · VOICE CHANNEL">
      <defs>
        <linearGradient id={id + '-shell'} x1="0%" y1="10%" x2="83%" y2="97%">
          <stop stopColor="#c4c7f4" />
          <stop offset=".26" stopColor="#9697e6" />
          <stop offset=".57" stopColor="#6869be" />
          <stop offset=".81" stopColor="#49477c" />
          <stop offset="1" stopColor="#929bd8" />
        </linearGradient>
        <linearGradient id={id + '-crystal'} x1="9%" y1="2%" x2="83%" y2="95%">
          <stop stopColor="#fbd5ef" />
          <stop offset=".33" stopColor="#deb7ed" />
          <stop offset=".62" stopColor="#a486dd" />
          <stop offset="1" stopColor="#7b79b8" />
        </linearGradient>
      </defs>
      <g data-feature="discord-voice-console" strokeLinejoin="round">
        <g opacity=".48" fill="none" stroke="currentColor">
          <ellipse cx="100" cy="110" rx="73" ry="24" strokeDasharray="1.2 2.6" strokeWidth=".8" />
          <path d="M29 105q7-20 27-22m90-2q19 4 27 23" strokeWidth=".6" />
        </g>
        <path
          d="m36 90 12-23q3-4 8-6l11-2 9 10 47-1 10-9 11 3q7 2 10 8l12 25-1 16q-2 9-12 13l-20-3-7-7-49 1-7 7-17 2q-13-2-17-12Z"
          fill="#404263"
          stroke="#686986"
          strokeWidth="1.5"
          transform="translate(0 3)"
        />
        <path
          d="m36 88 12-23q3-4 8-6l11-2 9 10 47-1 10-9 11 3q7 2 10 8l12 25-1 16q-2 9-12 13l-20-3-7-7-49 1-7 7-17 2q-13-2-17-12Z"
          fill={'url(#' + id + '-shell)'}
          stroke="#565878"
          strokeWidth="1.6"
        />
        <path
          d="m41 92 12-24 10-5 11 10 52-.5 10-9 9 4 13 26-3 13q-3 4-9 4l-13-4-63 1-12 5-11-.5q-7-1-8-6Z"
          fill="#7774b6"
          stroke="#c9c8e9"
          strokeWidth="1"
        />
        <path
          d="M59 78q14-11 40-11 31 0 44 12l7 20q-9 9-19 10l-6-6q-10 4-25 4-16 .1-26-4l-6 7q-13-3-20-10Z"
          fill="#b9b7de"
          stroke="#676b93"
          strokeWidth="1.1"
        />
        <path d="M63 80q15-8 36-8 30 0 41 9" fill="none" stroke="#eae7fb" strokeWidth="1.2" />
        <ellipse cx="82" cy="91" rx="5.1" ry="6.1" fill="#514e81" />
        <ellipse cx="117" cy="91" rx="5.1" ry="6.1" fill="#514e81" />
        <circle cx="81" cy="89.3" r="1.1" fill="#deddf5" />
        <circle cx="115.8" cy="89.5" r="1.1" fill="#deddf5" />
        <g
          className="wc-voice-strips"
          fill="none"
          stroke={active ? '#d9bde9' : '#8883a8'}
          strokeWidth="1.25"
          strokeLinecap="round"
        >
          <path d="M29 84v11m-3-7v4m6-12v19m139-14v11m-3-15v20m6-13v6" />
        </g>
        <g stroke="#d3cde6" strokeWidth="1.1">
          <path d="m43 109 5 5 11 1m80-2 9 2 7-3" />
        </g>
      </g>
      {nitro && (
        <g data-feature="discord-boost-crystal" className="wc-boost-gem" strokeLinejoin="round">
          <path
            d="m100 24 14 15-2 11-12 12-13-12-1-10Z"
            fill={'url(#' + id + '-crystal)'}
            stroke="#9b7bab"
            strokeWidth="1.1"
          />
          <path d="m100 24 1 18-15-2 11-4Z" fill="#edc5eb" />
          <path d="m101 42 13-3-2 11-12 12Z" fill="#b18fd8" />
          <path d="m101 42-1 20-13-12Z" fill="#9483ba" />
          <path
            d="m100.2 26 1.4 13.5 10.3-.6m-11.7 4.6.1 13.3"
            fill="none"
            stroke="#ffecf8"
            strokeWidth="1.1"
          />
          <path
            d="m78 33 1.3 3.4 3.6 1.3-3.6 1.3-1.3 3.3-1.3-3.3-3.4-1.3 3.4-1.3Zm42-8 1.2 2.8 2.9 1-2.9 1.1-1.2 2.9-1-2.9-2.9-1.1 2.9-1Z"
            fill="#eec5ef"
          />
        </g>
      )}
      <text x="100" y="153.5" textAnchor="middle" className="wc-caption">
        VOICE CHANNEL · 48 kHz
      </text>
    </ArchivePrint>
  )
}
