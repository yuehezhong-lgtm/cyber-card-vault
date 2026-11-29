import { ArchivePrint } from '../ArchivePrint'
import { Microtype, pointString, radialPoint, useStudioInk } from '../expansion/AiOptics'
import type { CardArtProps } from '../../types/card'

const leaf =
  'M49 29 70 27 91 28 112 26 135 27 157 25 160 48 159 72 162 95 161 119 164 144 143 145 120 147 100 146 79 149 56 148 54 125 54 103 51 81 51 59Z'
const radii = [47, 36, 42, 49, 37, 45, 39, 43, 49, 38, 45, 35, 46, 39, 48]
const rays = radii.map((radius, i) => {
  const degrees = (i * 360) / radii.length - 88 + ((i % 3) - 1) * 3.4
  const halfWidth = i % 3 === 0 ? 4.3 : 3.2
  const rootA = pointString(radialPoint(103, 89, 6, degrees - 72))
  const tipA = pointString(radialPoint(103, 89, radius, degrees - halfWidth))
  const tipB = pointString(radialPoint(103, 89, radius - (i % 3), degrees + halfWidth))
  const rootB = pointString(radialPoint(103, 89, 6, degrees + 72))
  return 'M' + rootA + ' L' + tipA + ' ' + tipB + ' ' + rootB + 'Z'
})
const asterisk = rays.join(' ')

export function ClaudeCardArt(props: CardArtProps) {
  const copper = useStudioInk('#713f30', '#c37654', '#f5c69c')
  const grain = copper.id + '-fiber'
  const cut = copper.id + '-star'
  const max = props.tier.id === 'max5' || props.tier.id === 'max20'
  return (
    <ArchivePrint {...props} etchedBackdrop={false} series="ANTHROPIC / THE DIALOGUE FOLIO">
      {copper.defs}
      <defs>
        <linearGradient id={copper.id + '-paper'} x1="0" y1="0" x2="1" y2=".9">
          <stop stopColor="#d0b595" />
          <stop offset=".28" stopColor="#f4ead1" />
          <stop offset=".61" stopColor="#e9d9bb" />
          <stop offset="1" stopColor="#c8ad91" />
        </linearGradient>
        <pattern id={grain} width="11" height="13" patternUnits="userSpaceOnUse">
          <path
            d="m.6 2 2.4-.3m3.5 2.6 3.4-.7M2 8.4l1 .5m2.3 2.8 3.3-.2"
            stroke="#786653"
            strokeWidth=".45"
            opacity=".42"
          />
          <path d="m1.4 5 2.2.5m3.3 3.8 2.5-.4" stroke="#fff4da" strokeWidth=".55" opacity=".8" />
        </pattern>
        <clipPath id={cut}>
          <path d={asterisk} />
        </clipPath>
      </defs>
      <path
        d={leaf}
        transform="translate(-8 4) rotate(-3 103 90)"
        fill="#bc9d82"
        stroke="#8c705b"
        strokeWidth="1.2"
      />
      <path
        d={leaf}
        transform="translate(-4 3)"
        fill="#e2ceb5"
        stroke="#a5876c"
        strokeWidth="1.1"
      />
      <path d={leaf} fill={'url(#' + copper.id + '-paper)'} stroke="#ad9174" strokeWidth="1.3" />
      <path d={leaf} fill={'url(#' + grain + ')'} />
      <g stroke="#927c65" strokeWidth=".65" fill="none" opacity=".7">
        <path d="m57 38 24-1m49-3 19-1M61 136l18-1m51-.7 24-1" />
        <circle cx="103" cy="89" r="45" strokeDasharray=".7 3" />
      </g>
      <Microtype x={61} y={44} size={3} fill="#77614f">
        DIALOGUES
      </Microtype>
      <path d={asterisk} transform="translate(.9 1.5)" fill="#825a46" opacity=".78" />
      <path
        d={asterisk}
        fill={copper.ink}
        stroke="#9b5d42"
        strokeWidth=".4"
        strokeLinejoin="round"
      />
      <g clipPath={'url(#' + cut + ')'}>
        <g className="world-ai-light">
          <path d="m48 126 84-103m-64 124 95-115" stroke="#f1c39c" strokeWidth="9" opacity=".39" />
          <path d="m65 137 89-110" stroke="#ffe8b9" strokeWidth="1.6" opacity=".78" />
        </g>
      </g>
      <g fill="#b98362">
        <circle cx="104" cy="88" r="2.1" />
        <circle cx="102.9" cy="87.1" r=".8" fill="#dfb083" />
      </g>
      <Microtype x={149} y={141} anchor="end" size={3.3} fill="#735b48">
        {max ? 'MAX / IMPRESSION' : 'FIRST IMPRESSION'}
      </Microtype>
    </ArchivePrint>
  )
}
