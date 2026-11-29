import { ArchivePrint } from '../ArchivePrint'
import { Flare, Microtype, pointString, radialPoint, useStudioInk } from './AiOptics'
import type { CardArtProps } from '../../types/card'

const filmHoles = [36, 48, 60, 72, 84, 96, 108, 120, 132]
export function KlingCardArt(props: CardArtProps) {
  const ink = useStudioInk('#302a25', '#aa8653', '#eedaaf')
  const glass = useStudioInk('#1e343c', '#456b70', '#e1d6ad')
  return (
    <ArchivePrint {...props} etchedBackdrop={false} series="CINÉMA / OPTICAL GATE">
      {ink.defs}
      {glass.defs}
      <g transform="rotate(-9 100 92)">
        <path d="M36 27h128v125H36Z" fill="#302c2c" stroke={ink.metal} strokeWidth="2" />
        {[39, 151].map((x) => (
          <g key={x}>
            {filmHoles.map((y) => (
              <rect key={y} x={x} y={y} width="9" height="6.7" rx="1.4" fill={ink.metal} />
            ))}
          </g>
        ))}
        <rect x="52" y="33" width="95" height="113" rx="2" stroke="#968060" strokeWidth="1.2" />
        <Microtype x={58} y={44} size={3.5} fill="#d0b991">
          35 MM 1 · A
        </Microtype>
        <Microtype x={143} y={138} size={3.5} anchor="end" fill="#d0b991">
          K / 24 FPS
        </Microtype>
      </g>
      <circle cx="100" cy="90" r="44" fill="#1c272c" stroke={ink.metal} strokeWidth="4" />
      <circle cx="100" cy="90" r="40" stroke="#b19569" strokeWidth="2" strokeDasharray=".6 2.1" />
      <circle cx="100" cy="90" r="35.8" fill="#20272a" stroke={glass.metal} strokeWidth="1.6" />
      <g transform="translate(100 90)">
        {[0, 60, 120, 180, 240, 300].map((turn, i) => (
          <g key={turn} transform={'rotate(' + turn + ')'}>
            <path
              d="M0-33a33 33 0 0 1 28.6 16.5L9.8-9.3l-18.5.2Z"
              fill={i % 2 ? ink.ink : ink.metal}
              stroke="#37302e"
              strokeWidth=".85"
            />
            <path d="M1.1-30.5 23-17.1l-12 4.4" stroke="#e0cda6" opacity=".57" strokeWidth=".7" />
          </g>
        ))}
        <path d="m0-10 9 5v10l-9 5-9-5V-5z" fill={glass.glass} />
        <ellipse cx="-3" cy="-4" rx="2.8" ry="1.3" fill="#e4ece7" opacity=".74" />
      </g>
      <Microtype x={100} y={166} anchor="middle">
        F / 1.4 — SHUTTER 180°
      </Microtype>
    </ArchivePrint>
  )
}

const spectralRays = ['#92cde1', '#9aacae', '#ce94cc', '#cf7f9b', '#f0ad86', '#edd6ad']
export function JimengCardArt(props: CardArtProps) {
  const iris = useStudioInk('#363555', '#8e7eb7', '#c2e8e4')
  const value = Math.max(0, Number(props.attributes?.inspiration) || 0)
  return (
    <ArchivePrint {...props} etchedBackdrop={false} series="DREAMINA / SPECTRAL STUDY">
      {iris.defs}
      <defs>
        <linearGradient id={iris.id + '-facet'} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#cae7dc" />
          <stop offset=".32" stopColor="#7eaac4" />
          <stop offset=".59" stopColor="#dfacd3" />
          <stop offset=".82" stopColor="#897bb1" />
          <stop offset="1" stopColor="#e1d0b9" />
        </linearGradient>
      </defs>
      <g stroke="currentColor" opacity=".27" strokeWidth=".6">
        <path d="M25 137h151M34 143h126m-15-103v11m-5-5h11M36 67v6m-3-3h6" />
      </g>
      <g strokeLinecap="round">
        <path d="M17 100c22 1 42-5 66-14" stroke="#5e667a" strokeWidth="3.5" />
        <path d="M17 99c22 1 42-5 66-14" stroke="#ebf0e2" strokeWidth="1.2" />
        {spectralRays.map((color, i) => (
          <path
            key={color}
            d={'M108 90 Q145 ' + (70 + i * 6) + ' 180 ' + (51 + i * 10)}
            stroke={color}
            strokeWidth="1.7"
          />
        ))}
      </g>
      <path
        d="M47 124 96 43l43 23 24 55-59 24Z"
        fill={iris.ink}
        stroke="#594f74"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M47 124 96 43l8 102Z"
        fill={'url(#' + iris.id + '-facet)'}
        stroke="#d2d6eb"
        strokeWidth=".8"
      />
      <path d="m96 43 43 23-35 79Z" fill={iris.metal} stroke="#c0c4d0" strokeWidth=".9" />
      <path
        d="m139 66 24 55-59 24Z"
        fill={'url(#' + iris.id + '-facet)'}
        opacity=".82"
        stroke="#c7becd"
        strokeWidth=".8"
      />
      <path
        d="m53 122 41-67m10 83 31-66m-31 70 51-21"
        stroke="#fff4e4"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      {spectralRays.slice(0, 4).map((color, i) => (
        <path
          key={color}
          d={'M69 ' + (96 + i * 0.8) + 'l32 ' + (4 + i * 0.8) + ' 27 ' + (-13 - i * 2.2)}
          stroke={color}
          opacity=".74"
          strokeWidth=".8"
        />
      ))}
      <Flare x={96} y={46} r={4.5} fill="#fff3e2" />
      <Flare x={150} y={115} r={2.5} fill="#def5f3" />
      <Microtype x={100} y={161} anchor="middle">
        INSPIRATION / {value.toLocaleString('en-US')}
      </Microtype>
    </ArchivePrint>
  )
}

// All septa radiate from one logarithmic spiral, like sectioned shell chambers.
function shellPoint(degree: number, radiusFactor = 1) {
  const angle = (degree * Math.PI) / 180
  const radius = 49 * Math.exp(0.21 * (angle - 2.12 * Math.PI)) * radiusFactor
  return [100 + radius * Math.cos(angle), 91 + radius * Math.sin(angle)] as const
}
const spiralPath = Array.from({ length: 141 }, (_, i) =>
  pointString(shellPoint(-177 + i * 4)),
).join(' L ')
const shellShape =
  'M150 104C158 72 144 44 119 33 82 17 47 35 38 67 29 99 42 125 67 139 93 155 126 148 150 128 156 123 160 117 163 110Z'
export function HailuoCardArt(props: CardArtProps) {
  const pearl = useStudioInk('#62796d', '#b6c7a7', '#f1d9d4')
  const gold = useStudioInk('#835638', '#b39265', '#f9d99a')
  const clip = pearl.id + '-shell'
  return (
    <ArchivePrint {...props} etchedBackdrop={false} series="MINIMAX / NAUTILUS SECTION">
      {pearl.defs}
      {gold.defs}
      <defs>
        <clipPath id={clip}>
          <path d={shellShape} />
        </clipPath>
        <linearGradient id={pearl.id + '-nacre'} x1="0" y1="0" x2=".83" y2="1">
          <stop stopColor="#e5d2af" />
          <stop offset=".17" stopColor="#c7d4d3" />
          <stop offset=".29" stopColor="#b6a8bd" />
          <stop offset=".44" stopColor="#e9d8cb" />
          <stop offset=".52" stopColor="#b9d3bf" />
          <stop offset=".72" stopColor="#d8c4ba" />
          <stop offset=".85" stopColor="#bacbc7" />
          <stop offset="1" stopColor="#8e9893" />
        </linearGradient>
      </defs>
      <g transform="rotate(-10 100 92)">
        <path
          d={shellShape}
          transform="translate(0 2)"
          fill="#5f665e"
          stroke="#706b60"
          strokeWidth="2"
        />
        <path
          d={shellShape}
          fill={'url(#' + pearl.id + '-nacre)'}
          stroke={gold.metal}
          strokeWidth="2.4"
        />
        <g clipPath={'url(#' + clip + ')'}>
          {Array.from({ length: 31 }, (_, i) => {
            const a = -70 + i * 10
            const start = pointString(shellPoint(a))
            const bend = pointString(radialPoint(100, 91, 51, a - 18))
            const end = pointString(radialPoint(100, 91, 82, a - 35))
            return (
              <path
                key={a}
                d={'M' + start + ' Q' + bend + ' ' + end}
                stroke={i % 3 === 0 ? gold.ink : '#85857c'}
                strokeWidth={i % 3 === 0 ? 1.1 : 0.55}
                opacity=".66"
              />
            )
          })}
          <g className="ai-nacre-light">
            <path
              d="M23 122C28 85 55 41 86 14m-51 127C54 88 71 53 111 15"
              stroke="#fff5df"
              strokeWidth="10"
              opacity=".32"
            />
            <path d="M65 152c9-38 37-86 85-129" stroke="#b2f6e8" strokeWidth="13" opacity=".25" />
            <path d="M90 157c16-39 41-75 80-102" stroke="#edbed4" strokeWidth="10" opacity=".32" />
          </g>
          <path d={'M' + spiralPath} stroke="#81776b" strokeWidth="3" strokeLinecap="round" />
          <path d={'M' + spiralPath} stroke={gold.metal} strokeWidth="1.85" strokeLinecap="round" />
          <path
            d="M43 65c11-33 51-47 78-29"
            stroke="#fcf6e8"
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </g>
        <ellipse cx="102" cy="92" rx="3.4" ry="2.5" fill={pearl.glass} />
      </g>
      <Microtype x={100} y={164} anchor="middle">
        NAUTILUS / LOG SPIRAL
      </Microtype>
    </ArchivePrint>
  )
}

export function LiblibCardArt(props: CardArtProps) {
  const frame = useStudioInk('#3f3439', '#8e8172', '#e1cdb1')
  const image = useStudioInk('#353b59', '#898eaf', '#e4cfc8')
  return (
    <ArchivePrint {...props} etchedBackdrop={false} series="LIBLIB / MODEL GALLERY">
      {frame.defs}
      {image.defs}
      <g strokeLinejoin="round">
        <path
          d="m25 43 52-10 91 15v83l-54 24-89-22Z"
          fill="#393940"
          stroke={frame.metal}
          strokeWidth="1.5"
        />
        <path d="M26 43 77 34v85l-51 13Z" fill="#777984" />
        <path d="m77 34 91 14v84l-91-13Z" fill="#bab9b0" />
        <path d="m26 132 51-13 91 13-54 23Z" fill={frame.ink} />
        <g stroke="#f1e2cc" strokeWidth=".65" opacity=".57">
          <path d="m34 134 52-14m-32 20 48-17m-24 22 47-18m-72 8 88 4m-63-11 72 7m-102 3 75 10" />
        </g>
        <path d="m35 63 29-6v43l-29 6Z" fill={frame.metal} stroke="#3f4145" strokeWidth="1" />
        <path d="m38 66 23-5v36l-23 5Z" fill={image.ink} />
        <path d="m39 88 8-12 4 7 8-13v26l-20 4Z" fill="#afa7ad" />
        <path d="m87 52 66 11v44l-66-11Z" fill={frame.metal} stroke="#4b4846" strokeWidth="1.3" />
        <path d="m90 55 60 10v39l-60-10Z" fill="#e4ddce" />
        <path d="m93 58 54 9v33l-54-9Z" fill={image.ink} />
        <ellipse cx="134" cy="76" rx="4.3" ry="4.7" fill="#f4d9ae" />
        <path d="m93 90 17-18 7 14 12-9 18 20v3Z" fill="#737289" />
        <path d="m93 90 17-18-3 14 10 1 12-10-8 14 26 6v3Z" fill="#c3b8b8" />
        <path d="m91 103 13 2" stroke="#575762" strokeWidth="1" />
        <path d="m60 117 22-5 22 4-22 7z" fill="#e4d5bf" stroke="#8f8b82" strokeWidth=".7" />
        <path d="m60 117 22 6v13l-22-7z" fill="#918d8f" />
        <path d="m82 123 22-7v12l-22 8z" fill="#bab5ad" />
        <path
          d="m73 108 6-14 12 4 2 14-12 5Z"
          fill={image.glass}
          stroke="#cbc1c3"
          strokeWidth=".8"
        />
        <path d="m79 94 2 23 10-19" stroke="#b5c8d0" strokeWidth=".7" />
      </g>
      <Microtype x={100} y={167} anchor="middle">
        GALLERY I / LATENT SPACE
      </Microtype>
    </ArchivePrint>
  )
}
