import { ArchivePrint } from '../ArchivePrint'
import { Flare, Microtype, useStudioInk } from '../expansion/AiOptics'
import type { CardArtProps } from '../../types/card'

const star =
  'M95 30C100 66 114 82 153 90 115 97 102 111 95 150 87 112 72 97 36 90 73 82 88 67 95 30Z'

export function GeminiCardArt(props: CardArtProps) {
  const blue = useStudioInk('#344c84', '#718fc2', '#c5def0')
  const violet = useStudioInk('#655483', '#aaa0cb', '#e9ddeb')
  const cut = blue.id + '-star'
  return (
    <ArchivePrint {...props} etchedBackdrop={false} series="GEMINI / BINARY STAR">
      {blue.defs}
      {violet.defs}
      <defs>
        <radialGradient id={blue.id + '-sky'} cx="53%" cy="45%" r="50%">
          <stop stopColor="#d7d5ed" stopOpacity=".72" />
          <stop offset=".55" stopColor="#9598c5" stopOpacity=".32" />
          <stop offset="1" stopColor="#878abd" stopOpacity="0" />
        </radialGradient>
        <clipPath id={cut}>
          <path d={star} />
        </clipPath>
      </defs>
      <ellipse cx="102" cy="91" rx="82" ry="74" fill={'url(#' + blue.id + '-sky)'} />
      <g transform="rotate(-28 99 94)" fill="none">
        <ellipse
          cx="99"
          cy="94"
          rx="83"
          ry="26"
          stroke={violet.metal}
          strokeWidth=".95"
          opacity=".85"
        />
        <ellipse
          cx="99"
          cy="94"
          rx="77"
          ry="22"
          stroke="currentColor"
          strokeWidth=".55"
          strokeDasharray="1.2 3"
          opacity=".35"
        />
      </g>
      <g>
        <path d={star} transform="translate(.8 2.6)" fill="#586785" opacity=".75" />
        <path d={star} fill={blue.glass} stroke="#7888a9" strokeWidth="1.2" />
        <path
          d="M95 30C100 66 114 82 153 90 126 89 103 87 95 88 92 76 94 46 95 30Z"
          fill={violet.ink}
        />
        <path
          d="M153 90C115 97 102 111 95 150 100 119 100 98 95 88c20-2 42 1 58 2Z"
          fill={blue.ink}
        />
        <path d="M95 150C87 112 72 97 36 90c20 0 41-1 59-2 5 17 6 36 0 62Z" fill={violet.glass} />
        <path d="M36 90C73 82 88 67 95 30c-4 31-5 46 0 58-23 3-41 3-59 2Z" fill={blue.metal} />
        <path
          d="M95 33c-2 26-4 43 0 55 13-.9 30 .3 53 2m-52 0c4 15 4 33 .2 52"
          stroke="#ecf4f3"
          strokeWidth=".85"
          opacity=".82"
        />
        <g clipPath={'url(#' + cut + ')'}>
          <g className="world-ai-light">
            <path d="M44 125C69 91 91 69 119 42" stroke="#eff9ff" strokeWidth="7.7" opacity=".32" />
            <path d="M65 138c19-29 45-58 74-81" stroke="#c4e9fa" strokeWidth="2.7" opacity=".43" />
          </g>
        </g>
      </g>
      <g transform="translate(149 63) rotate(5) scale(.24) translate(-95 -90)">
        <path d={star} fill={violet.metal} stroke="#8884a8" strokeWidth="2" />
        <path d="M95 35v55h54m-54 0-55 .5" stroke="#efecf8" strokeWidth="1.9" />
      </g>
      <Flare x={48} y={121} r={3.4} fill="#b7d6ed" />
      <Flare x={147} y={117} r={2.8} fill="#ded7f4" />
      <circle cx="60" cy="54" r="1.55" fill="#a9bed7" />
      <circle cx="129" cy="41" r=".9" fill="#a4b5cd" />
      <Microtype x={104} y={162} anchor="middle" size={3.8}>
        BINARY / SPECTRUM
      </Microtype>
    </ArchivePrint>
  )
}
