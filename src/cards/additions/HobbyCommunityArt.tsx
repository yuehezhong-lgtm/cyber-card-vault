import { ArchivePrint } from '../ArchivePrint'
import { LatentInk } from '../EngravingInks'
import { Flare, Microtype, pointString, useStudioInk } from '../expansion/AiOptics'
import type { CardArtProps } from '../../types/card'

export function PixivCardArt(props: CardArtProps) {
  const blue = useStudioInk('#285a78', '#63aaca', '#dcf4f3')
  const grid = blue.id + '-grid'
  return (
    <ArchivePrint {...props} etchedBackdrop={false} series="PIXIV / BLUE PENCIL STUDY">
      {blue.defs}
      <defs>
        <pattern id={grid} width="8" height="8" patternUnits="userSpaceOnUse">
          <path d="M8 0H0v8" stroke="#67a5be" strokeWidth=".54" />
        </pattern>
      </defs>
      <g transform="rotate(-6 100 89)">
        <rect x="42" y="34" width="112" height="112" fill="#75a8b9" rx="1.7" stroke="#4b788f" />
        <path d="M49 29h113v112H49Z" fill="#e7f2ef" stroke="#81a9b3" strokeWidth="1.4" />
        <path d="M54 34h102v100H54Z" fill={'url(#' + grid + ')'} />
        <path d="M52 41v-8h8m87 0h8v8m-103 83v8h8m88 0h7v-8" stroke="#5590a2" strokeWidth=".9" />
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M63 106c7 10 18 12 32 6 17-7 13-20 22-31 6-8 15-12 26-13-4 10-12 17-23 19 7-1 12 1 17 5-9 6-18 7-25 4-3 17-15 28-28 26-12-1-18-7-21-16Z"
            fill={blue.ink}
            opacity=".88"
            stroke="#447c94"
            strokeWidth="1.15"
          />
          <path
            d="M83 115c15-1 21-12 24-23 4-12 16-15 25-21m-29 35c-3 6-9 12-16 12m28-27c6 2 10 2 16 1"
            stroke="#c9eded"
            strokeWidth="1.05"
          />
          <path
            d="M77 109c6 3 10 2 13 0m-12-4c3 2 7 3 11 2m-5-7 7 3"
            stroke="#396d82"
            strokeWidth=".65"
          />
          <path
            d="M62 95c5-10 13-14 20-13m-21 5c5-8 13-13 23-13"
            stroke="#8ab8c6"
            strokeWidth=".8"
          />
        </g>
        <path d="m54 40 20 0" stroke="#4c8ba5" strokeWidth="1.2" />
        <Microtype x={150} y={136.5} anchor="end" size={3.5} fill="#518398">
          AQUA / 01
        </Microtype>
      </g>
      <g transform="rotate(34 147 107)" strokeLinejoin="round">
        <path d="M142 65h9l-1 59-4 10-4-10Z" fill={blue.metal} stroke="#607b83" strokeWidth="1.1" />
        <path d="m142.4 124 7.1.2-3.5 9Z" fill="#d3c2a5" stroke="#807e72" strokeWidth=".6" />
        <path d="m145 131 2.2.1-1.2 2.8Z" fill="#335e74" />
      </g>
      <LatentInk>
        <path d="m84 142 12.5-2.5m2.5 0 4.4-1" stroke="#88d6ee" strokeWidth="1.1" />
      </LatentInk>
    </ArchivePrint>
  )
}

const terrainLines = Array.from({ length: 13 }, (_, j) => {
  const radius = 4.5 + j * 4.7
  const pts = Array.from({ length: 71 }, (_, i) => {
    const a = (i * Math.PI * 2) / 70
    const w =
      1 +
      0.085 * Math.sin(a * 3 + 0.9) +
      0.12 * Math.cos(a * 2 - 0.4) +
      0.045 * Math.sin(a * 6 + j * 0.2)
    return pointString([93 + radius * w * Math.cos(a), 92 + radius * w * 0.86 * Math.sin(a)])
  })
  return 'M' + pts.join(' L') + 'Z'
})
const ridgeline = 'M49 116l14-3 6-7-2-7 10 2 8-7-12-4 8-6 15 6 6-7-15-7 8-6 18 3 3-6-7-6 15-10'
export function StravaCardArt(props: CardArtProps) {
  const ink = useStudioInk('#74432f', '#c57b44', '#f2c28b')
  const cut = ink.id + '-map'
  const tab = (
    <div className="hobby-rim hobby-kom" aria-hidden="true">
      <svg viewBox="0 0 19 12">
        <path d="m1 2 4 3L9.5 0 14 5l4-3-2 8H3Z" fill="currentColor" />
        <path d="M3 11h13" stroke="currentColor" strokeWidth=".8" />
      </svg>
      KOM
    </div>
  )
  return (
    <ArchivePrint {...props} ornament={tab} etchedBackdrop={false} series="STRAVA / SUMMIT TRACE">
      {ink.defs}
      <defs>
        <clipPath id={cut}>
          <path d="m38 50 92-18 30 19v71l-88 25-34-21Z" />
        </clipPath>
      </defs>
      <path
        d="m38 51 92-18 30 19v72l-88 25-34-21Z"
        fill="#47554c"
        stroke="#657463"
        strokeWidth="1.4"
      />
      <g clipPath={'url(#' + cut + ')'}>
        <rect x="36" y="32" width="127" height="117" fill="#778273" />
        <path d="m40 105 42-57 19 36 29-37 35 82-123 15Z" fill="#626f60" />
        {terrainLines.map((d, i) => (
          <path
            key={i}
            d={d}
            stroke={i % 3 === 0 ? '#e0d4b9' : '#c2c5af'}
            strokeWidth={i % 3 === 0 ? 1.05 : 0.62}
            opacity=".82"
          />
        ))}
        <path d={ridgeline} stroke="#4d4235" strokeWidth="4" strokeLinejoin="round" />
        <path d={ridgeline} stroke="#feb16e" strokeWidth="2.35" strokeLinejoin="round" />
        <path
          className="hobby-trace"
          d={ridgeline}
          stroke="#ffe4b2"
          strokeWidth="1.1"
          strokeDasharray="17 100"
          strokeLinecap="round"
        />
        <circle cx="49" cy="116" r="3.1" stroke="#f7cf9d" fill="#624e39" />
        <path d="m119 52 5-7 6 7Z" fill="#f4bb7d" stroke="#654a37" />
      </g>
      <path d="m38 51 92-18 30 19v71l-88 25-34-21Z" stroke={ink.metal} strokeWidth="2" />
      <Microtype x={101} y={160} size={3.6} anchor="middle">
        GPS / SEGMENT ASCENT
      </Microtype>
    </ArchivePrint>
  )
}

const scanlines = [55, 62, 69, 76, 83, 90, 97, 104]
export function TwitchCardArt(props: CardArtProps) {
  const ink = useStudioInk('#40334f', '#926db1', '#d6bfec')
  const months = Math.max(0, Number(props.attributes?.months) || 0)
  const clip = ink.id + '-screen-window'
  const tab = (
    <div className="hobby-rim hobby-streak" aria-hidden="true">
      SUB · {months.toLocaleString('en-US')} M
    </div>
  )
  return (
    <ArchivePrint {...props} ornament={tab} etchedBackdrop={false} series="TWITCH / PIXEL SIGNAL">
      {ink.defs}
      <defs>
        <clipPath id={clip}>
          <rect x="52" y="54" width="91" height="60" rx="3" />
        </clipPath>
      </defs>
      <path
        d="M48 40h97v6h8v71h-6v8h-27l-14 13h-9v-13H49v-7h-7V47h6Z"
        fill="#443b51"
        stroke="#413647"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path
        d="M44 38h98v6h8v70h-6v8h-27l-13 13h-9v-13H46v-7h-7V45h5Z"
        fill={ink.metal}
        stroke="#5f4b72"
        strokeWidth="1.35"
      />
      <rect
        x="49"
        y="50"
        width="97"
        height="68"
        rx="4"
        fill="#211c2b"
        stroke="#cdb3df"
        strokeWidth="1.15"
      />
      <g clipPath={'url(#' + clip + ')'}>
        <rect x="51" y="52" width="94" height="65" fill="#40324d" />
        {scanlines.map((y) => (
          <path key={y} d={'M52 ' + y + 'h91'} stroke="#a686ba" strokeWidth=".85" opacity=".39" />
        ))}
        <path
          d="M74 68h52v22l-14 15H98l-12 9v-9H74Z"
          fill="#dac5e9"
          stroke="#ab8ac3"
          strokeWidth="1.3"
        />
        <path d="M82 73h36v15l-10 10h-13l-6 5v-5h-7Z" fill="#745c8d" />
        <path d="M92 76h5v13h-5zm13 0h5v13h-5z" fill="#eddef4" />
        <g className="hobby-glitch">
          <path d="M60 80h19m25 13h30m-62 4h17" stroke="#be95d8" strokeWidth="2" />
          <path d="M64 77h11m43 9h20m-69 14h9" stroke="#a0d5d4" strokeWidth="1.2" />
        </g>
      </g>
      <g fill="#af8dbe">
        <path d="M36 68h-8v5h8zm124 28h10v5h-10z" />
        <path d="M148 128h6v4h-6z" opacity=".8" />
      </g>
      <Microtype x={98} y={150} size={3.9} anchor="middle">
        LIVE / SIGNAL LOCK
      </Microtype>
    </ArchivePrint>
  )
}

const flame =
  'M101 34c0 14 13 23 19 32 5 8 8 13 7 22 6-4 9-10 9-17 13 16 13 37 3 51-10 15-29 22-45 20-22-2-39-15-41-36-2-15 5-26 13-35-2 10 1 17 8 20-1-15 10-23 16-33 5-8 8-15 11-24Z'
export function TinderCardArt(props: CardArtProps) {
  const rose = useStudioInk('#855b57', '#d79888', '#f6dfbe')
  const core = useStudioInk('#a46464', '#d18d8c', '#f4c8af')
  const clip = rose.id + '-flame'
  return (
    <ArchivePrint {...props} etchedBackdrop={false} series="TINDER / ROSE ALLOY">
      {rose.defs}
      {core.defs}
      <defs>
        <clipPath id={clip}>
          <path d={flame} />
        </clipPath>
      </defs>
      <g stroke={rose.metal}>
        <ellipse cx="101" cy="102" rx="63" ry="47" transform="rotate(-28 101 102)" opacity=".55" />
        <ellipse
          cx="101"
          cy="102"
          rx="69"
          ry="52"
          transform="rotate(-28 101 102)"
          opacity=".31"
          strokeWidth=".7"
          strokeDasharray="1 3"
        />
      </g>
      <path
        d={flame}
        transform="translate(1.7 2.2)"
        fill="#80584e"
        stroke="#7b544a"
        strokeWidth="1.8"
      />
      <path d={flame} fill={rose.metal} stroke="#a77766" strokeWidth="1.5" />
      <path
        d="M99 48c0 16 12 25 15 35 4 11 1 19-3 25 10-3 17-12 19-19 5 16 0 32-14 42-14 10-35 7-45-4-9-9-11-20-7-29 3 8 8 13 15 15-7-23 12-35 20-65Z"
        fill={core.ink}
        stroke="#eac6ad"
        strokeWidth="1.1"
      />
      <path
        d="M103 89c1 12-5 18-4 25 2 4 5 6 9 7 6 0 10-2 14-7-3 12-17 19-28 15-8-4-10-11-7-19 3-7 11-12 16-21Z"
        fill={rose.glass}
        stroke="#edc6ae"
        strokeWidth=".9"
      />
      <g clipPath={'url(#' + clip + ')'}>
        <g className="hobby-glint">
          <path d="m52 110 63-90m-47 121 73-104" stroke="#fce4cd" strokeWidth="3.2" opacity=".35" />
        </g>
      </g>
      <Flare x={125} y={74} r={2.7} fill="#f9ecd7" />
      <Microtype x={100} y={162} anchor="middle" size={3.8}>
        ROSE GOLD / IGNITION
      </Microtype>
    </ArchivePrint>
  )
}
