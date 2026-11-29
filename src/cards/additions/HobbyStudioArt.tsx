import type { CSSProperties } from 'react'
import { ArchivePrint } from '../ArchivePrint'
import { LatentInk } from '../EngravingInks'
import { Flare, Microtype, useStudioInk } from '../expansion/AiOptics'
import type { CardArtProps } from '../../types/card'

const frequencyBars = [9, 13, 19, 16, 24, 28, 21, 15, 10, 18, 26, 30, 19, 14, 17, 25, 16, 11, 8]
export function SunoCardArt(props: CardArtProps) {
  const ink = useStudioInk('#464155', '#8a819a', '#d6cec6')
  const foil = useStudioInk('#7b6978', '#c19894', '#edcfac')
  const clip = ink.id + '-meter-window'
  return (
    <ArchivePrint {...props} etchedBackdrop={false} series="SUNO / PRESSING SESSION">
      {ink.defs}
      {foil.defs}
      <defs>
        <linearGradient
          id={ink.id + '-spectrum'}
          gradientUnits="userSpaceOnUse"
          x1="49"
          y1="116"
          x2="154"
          y2="116"
        >
          <stop stopColor="#99c4c2" />
          <stop offset=".37" stopColor="#9ca4cf" />
          <stop offset=".69" stopColor="#c599b2" />
          <stop offset="1" stopColor="#e9bb8c" />
        </linearGradient>
        <clipPath id={clip}>
          <rect x="49" y="116" width="105" height="29" rx="2" />
        </clipPath>
      </defs>
      <g transform="rotate(-7 100 83)">
        <rect
          x="37"
          y="35"
          width="121"
          height="92"
          rx="5"
          fill="#514d55"
          stroke={ink.metal}
          strokeWidth="2"
        />
        <rect
          x="40"
          y="38"
          width="115"
          height="84"
          rx="4"
          fill="#66616d"
          stroke="#b1a6a8"
          strokeWidth="1"
        />
        <circle cx="91" cy="80" r="40.3" fill="#272b32" stroke="#c2b7b0" strokeWidth="1.7" />
        {Array.from({ length: 12 }, (_, i) => (
          <circle
            key={i}
            cx="91"
            cy="80"
            r={16 + i * 1.86}
            stroke={i % 3 === 0 ? '#b6aeb1' : '#7b7783'}
            strokeWidth={i % 3 === 0 ? 0.7 : 0.48}
            opacity=".72"
          />
        ))}
        <path d="M63 55a37 37 0 0 1 16-10l9 22a15 15 0 0 0-9 5Z" fill="#ada7ae" opacity=".34" />
        <path d="M116 106a36 36 0 0 1-14 8l-8-20a15 15 0 0 0 8-5Z" fill="#b1aca8" opacity=".26" />
        <circle cx="91" cy="80" r="13" fill={foil.metal} />
        <circle cx="91" cy="80" r="2.3" fill="#3e3945" stroke="#e3d6c1" />
        <circle cx="142" cy="53" r="6" fill={ink.metal} stroke="#494650" />
        <path d="m142 53-1 22-9 11-7 5" stroke="#39353f" strokeWidth="4.8" strokeLinecap="round" />
        <path d="m142 52-1 22-9 11-7 5" stroke="#dbd8c7" strokeWidth="2.2" strokeLinecap="round" />
        <path d="m124 88 5 4-6 6-5-5Z" fill={foil.metal} />
      </g>
      <rect
        x="46"
        y="112"
        width="111"
        height="36"
        rx="3"
        fill="#272934"
        stroke={ink.metal}
        strokeWidth="1.5"
      />
      <g clipPath={'url(#' + clip + ')'}>
        {frequencyBars.map((height, i) => (
          <path
            key={i}
            className="hobby-band"
            style={{ '--band-phase': Math.sin(i * 1.91).toFixed(3) } as CSSProperties}
            d={'M' + (51 + i * 5.5) + ' ' + (145 - height * 0.8) + 'V151'}
            stroke={'url(#' + ink.id + '-spectrum)'}
            strokeWidth="3.5"
          />
        ))}
        <path
          d="M49 131c7 0 9-5 16-5s11 10 17 10c5 0 9-12 15-12 7 0 10 13 15 13 5 0 7-11 13-11s12 9 18 4l12-3"
          stroke="#f8e4cc"
          strokeWidth=".88"
          opacity=".71"
        />
      </g>
      <Microtype x={100} y={162} size={3.8} anchor="middle">
        STEREO / 33⅓ RPM
      </Microtype>
    </ArchivePrint>
  )
}

function IDETile({
  x,
  y,
  angle,
  label,
  accent,
}: {
  x: number
  y: number
  angle: number
  label: string
  accent: string
}) {
  return (
    <g transform={'translate(' + x + ' ' + y + ') rotate(' + angle + ')'} strokeLinejoin="round">
      <path d="m-23-23 39-2 10 12-4 36-42 4-6-14Z" fill={accent} stroke="#5b4f69" strokeWidth="1" />
      <path d="M-18-18h36v36h-36Z" fill="#26272e" stroke="#766f79" strokeWidth=".8" />
      <text
        x="-13"
        y=".5"
        fill="#f3eee7"
        fontFamily="Arial,sans-serif"
        fontSize="13"
        fontWeight="700"
        letterSpacing="-.8"
      >
        {label}
      </text>
      <path d="M-13 10h12" stroke="#f3eee8" strokeWidth="2" />
    </g>
  )
}
export function JetBrainsCardArt(props: CardArtProps) {
  const ink = useStudioInk('#4c4159', '#a289b1', '#dbc8d5')
  const green = useStudioInk('#4b6976', '#79b8ad', '#e0dabc')
  const coral = useStudioInk('#70566d', '#d091a0', '#f0cf9d')
  return (
    <ArchivePrint {...props} etchedBackdrop={false} series="JETBRAINS / TOOLBOX FOLIO">
      {ink.defs}
      {green.defs}
      {coral.defs}
      <g fill="none" strokeLinecap="round">
        <path
          d="M19 117c44-11 38-71 94-61 25 4 43 3 68-13M23 135c57-13 50-67 100-57 25 5 43-4 57-18"
          stroke={ink.ink}
          strokeWidth="2.2"
          opacity=".56"
        />
        <g className="hobby-glint">
          <path
            d="M17 114c50-22 45-65 92-60 27 3 46 6 74-15"
            stroke={green.metal}
            strokeWidth="6.5"
            opacity=".77"
          />
          <path
            d="M21 124c53-23 49-67 97-59 32 6 48-4 66-19"
            stroke={ink.metal}
            strokeWidth="4.8"
            opacity=".78"
          />
          <path
            d="M27 134c55-22 49-63 97-58 25 3 44-6 56-16"
            stroke={coral.metal}
            strokeWidth="3.4"
            opacity=".75"
          />
        </g>
      </g>
      <IDETile x={74} y={74} angle={-12} label="IJ" accent={coral.metal} />
      <IDETile x={128} y={85} angle={10} label="WS" accent={green.metal} />
      <IDETile x={97} y={110} angle={-3} label="PY" accent={ink.metal} />
      <Microtype x={100} y={157} size={3.8} anchor="middle">
        ALL PRODUCTS / TOOLBOX
      </Microtype>
    </ArchivePrint>
  )
}

const shield = 'M100 33c17 9 33 12 53 14v35c0 29-19 46-53 65-33-17-53-35-53-65V47c18-1 36-5 53-14Z'
export function CloudflareCardArt(props: CardArtProps) {
  const amber = useStudioInk('#704631', '#c1814d', '#f7d09b')
  const inside = useStudioInk('#714932', '#b87d4d', '#e8aa72')
  const clip = amber.id + '-shield'
  return (
    <ArchivePrint {...props} etchedBackdrop={false} series="CLOUDFLARE / EDGE SHIELD">
      {amber.defs}
      {inside.defs}
      <defs>
        <clipPath id={clip}>
          <path d={shield} />
        </clipPath>
        <pattern id={amber.id + '-hex'} width="13.9" height="8" patternUnits="userSpaceOnUse">
          <path
            d="m0 4 2.3-4h4.6l2.3 4-2.3 4H2.3Zm9.2 0h4.7"
            stroke="#efd1a7"
            strokeWidth=".55"
            opacity=".68"
          />
        </pattern>
      </defs>
      <g stroke="currentColor" opacity=".4" strokeWidth=".8">
        <path d="M24 66h10l10 9m130-10h-9l-9 10M21 90h20m117 0h21m-25 12 8 8h13m-135-7-8 8H22" />
        {[21, 179].map((x) => (
          <circle key={x} cx={x} cy="90" r="2" fill="currentColor" />
        ))}
      </g>
      <path
        d={shield}
        transform="translate(0 2.4)"
        fill="#795b48"
        stroke="#685448"
        strokeWidth="2"
      />
      <path d={shield} fill={amber.metal} stroke="#9c7557" strokeWidth="1.6" />
      <path
        d="M100 41c13 7 31 11 45 12v29c0 25-16 40-45 57-28-15-45-32-45-57V53c18-2 34-7 45-12Z"
        fill={inside.ink}
        stroke="#eed0a5"
      />
      <path
        d="M100 45c13 7 28 10 41 12v25c0 24-14 37-41 54-27-16-42-30-42-54V57c15-2 29-5 42-12Z"
        fill={'url(#' + amber.id + '-hex)'}
      />
      <g clipPath={'url(#' + clip + ')'}>
        <g className="hobby-glint">
          <path d="m39 100 47-67m25 112 43-62" stroke="#f4c895" strokeWidth="5" opacity=".38" />
        </g>
      </g>
      <path
        d="M70 96c1-7 7-12 15-12 1-12 9-19 20-18 10 1 17 7 20 18 7 0 12 5 13 12Z"
        fill={amber.metal}
        stroke="#985e40"
        strokeWidth="1.2"
      />
      <path d="M68 100h66m-58 4h47" stroke="#ffe2ab" strokeWidth="1.6" strokeLinecap="round" />
      <Flare x={137} y={57} r={3.1} fill="#fff1ca" />
      <Microtype x={100} y={162} anchor="middle" size={3.8}>
        EDGE / REQUEST VERIFIED
      </Microtype>
    </ArchivePrint>
  )
}

export function VercelCardArt(props: CardArtProps) {
  const carbon = useStudioInk('#23282c', '#686d71', '#d7d9d4')
  const cut = carbon.id + '-prism'
  return (
    <ArchivePrint {...props} etchedBackdrop={false} series="VERCEL / DEPLOYMENT PRISM">
      {carbon.defs}
      <defs>
        <linearGradient id={carbon.id + '-white'} x1="0" y1="0" x2=".85" y2="1">
          <stop stopColor="#fffdf2" />
          <stop offset=".38" stopColor="#ebece2" />
          <stop offset=".7" stopColor="#cfd2ce" />
          <stop offset="1" stopColor="#b0b7b6" />
        </linearGradient>
        <clipPath id={cut}>
          <path d="M94 43 146 133H42Z" />
        </clipPath>
      </defs>
      <g stroke="#9b9f9e" opacity=".45" strokeWidth=".6">
        <path
          d="M30 140h139m-131 5h124M94 23v11m0 105v6m-68-11 12-4m113-2 18-3m-10-88-17 26"
          strokeDasharray="1.4 2.5"
        />
        <path d="M42 133 94 43l52 90Z" transform="translate(14 -10)" />
      </g>
      <path d="M42 133 94 43l14-9-52 91Z" fill="#747b7d" stroke="#9da3a3" strokeWidth=".8" />
      <path d="m94 43 14-9 52 90-14 9Z" fill={carbon.metal} stroke="#a0a8a6" strokeWidth="1" />
      <path
        d="M94 43 146 133H42Z"
        fill={'url(#' + carbon.id + '-white)'}
        stroke="#eceee4"
        strokeWidth="1.35"
      />
      <g clipPath={'url(#' + cut + ')'}>
        <g className="hobby-glint">
          <path d="m44 131 66-92m-42 99 63-85" stroke="#fffdf0" strokeWidth="4.4" opacity=".54" />
        </g>
      </g>
      <path d="m96 47 46 81" stroke="#fffef5" strokeWidth="1.25" />
      {props.tier.id === 'pro' && (
        <g stroke="#bdcbc8" fill="none" strokeWidth=".75">
          <path d="m133 66 10-12h17m-8 0h10" strokeDasharray="2 1.6" />
          <circle cx="164" cy="54" r="2.2" />
          <path d="M48 125h9m-4.5-4.5v9" opacity=".66" />
        </g>
      )}
      <LatentInk>
        <Microtype x={111} y={126} fill="#737e7e" size={3.8}>
          READY
        </Microtype>
      </LatentInk>
      <Microtype x={100} y={157} anchor="middle" size={3.8}>
        ▲ / PRODUCTION
      </Microtype>
    </ArchivePrint>
  )
}
