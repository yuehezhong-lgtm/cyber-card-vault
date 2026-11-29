import { useId } from 'react'
import type { CardArtProps } from '../../types/card'
import { ArchivePrint } from '../ArchivePrint'
import { useEngravingInks } from '../EngravingInks'

const porcelain =
  'M47 100c1-20 13-35 28-44 10-6 18-11 23-23 5 8 12 12 23 15 20 6 38 25 39 47 3 22-15 39-42 43-33 6-66-2-70-26q-2-6-1-12Z'

export function DoubaoCardArt(props: CardArtProps) {
  const ink = useEngravingInks()
  const id = 'porcelain-' + useId().replace(/[^a-z\d_-]/gi, '')
  return (
    <ArchivePrint {...props} etchedBackdrop={false} series="VOICE COMPANION · PORCELAIN">
      {ink.defs}
      <defs>
        <radialGradient id={id + '-bun'} cx="33%" cy="28%" r="85%">
          <stop stopColor="#fff7e8" />
          <stop offset=".39" stopColor="#e1dccf" />
          <stop offset=".72" stopColor="#d6b8aa" />
          <stop offset="1" stopColor="#936f77" />
        </radialGradient>
        <linearGradient id={id + '-basket'} x1="0%" y1="0%" x2="92%" y2="92%">
          <stop stopColor="#a88068" />
          <stop offset=".22" stopColor="#e0bea0" />
          <stop offset=".5" stopColor="#c49478" />
          <stop offset=".81" stopColor="#876768" />
          <stop offset="1" stopColor="#baa097" />
        </linearGradient>
        <clipPath id={id + '-weave'}>
          <path d="M36 111q65 24 128-2l-5 25c-24 23-91 27-119 3Z" />
        </clipPath>
      </defs>
      <g fill="none" stroke="currentColor" opacity=".37" strokeWidth=".6">
        <ellipse cx="101" cy="106" rx="83" ry="55" strokeDasharray="1.7 4.9" />
        <path d="M18 112q1-16 9-25m139 53 10-12" />
      </g>
      <g strokeLinejoin="round">
        <path
          d="M31 107c-1-14 28-28 70-28s72 12 70 27l-9 28c-15 26-103 32-124 3Z"
          fill={'url(#' + id + '-basket)'}
          stroke="#765e5a"
          strokeWidth="1.8"
        />
        <ellipse
          cx="101"
          cy="105"
          rx="69"
          ry="23"
          fill="#665560"
          stroke={ink.edge}
          strokeWidth="2.3"
        />
        <ellipse
          cx="100"
          cy="105"
          rx="62"
          ry="17"
          fill="#a68978"
          stroke="#cead97"
          strokeWidth="1.15"
        />
        <path d={porcelain} fill={'url(#' + id + '-bun)'} stroke="#8f7b80" strokeWidth="1.75" />
        <path
          d="M54 96q5-24 24-32 13-8 20-23m1 0q1 10-13 24m15-22q4 9-1 18m3-18q10 10 11 16"
          fill="none"
          stroke="#c5a8a0"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M57 88q7-18 20-24m23-24 2.5 2.5"
          fill="none"
          stroke="#fff6dd"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
        <g transform="rotate(-4 100 92)">
          <ellipse cx="82" cy="90" rx="2.8" ry="4.6" fill="#414554" />
          <ellipse cx="120" cy="90" rx="2.8" ry="4.6" fill="#414554" />
          <circle cx="82" cy="88.7" r=".9" fill="#fcf5e5" />
          <circle cx="120" cy="88.7" r=".9" fill="#fcf5e5" />
          <path
            d="M95 98q6 7 12-1"
            fill="none"
            stroke="#775e65"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <g fill="#cc9092" opacity=".62">
            <ellipse cx="74" cy="97" rx="4.8" ry="2.6" />
            <ellipse cx="127" cy="97" rx="4.8" ry="2.6" />
          </g>
        </g>
        <path
          d="M31 108q67 35 139-2l-8 28c-18 26-106 31-124 3Z"
          fill={'url(#' + id + '-basket)'}
          stroke="#8b6b67"
          strokeWidth="1.65"
        />
        <g clipPath={'url(#' + id + '-weave)'} fill="none" opacity=".81">
          {Array.from({ length: 21 }, (_, i) => (
            <g key={i} transform={'translate(' + i * 7 + ' 0)'}>
              <path d="m14 108 29 52" stroke="#8e6862" strokeWidth=".9" />
              <path d="m16 108 29 52" stroke="#e7c8a7" strokeWidth="1.1" />
              <path d="m18 156 28-42" stroke="#ab826b" strokeWidth=".9" />
            </g>
          ))}
        </g>
        <path
          d="M33 111q65 33 136-3m-131 27q52 33 123-3"
          fill="none"
          stroke="#e4c4a5"
          strokeWidth="2.9"
        />
        <path d="M41 139q52 30 117-3" fill="none" stroke="#715a61" strokeWidth=".9" />
        <g transform="translate(93 128)">
          <rect width="23" height="15" rx="4" fill={ink.alloy} stroke="#7c747d" strokeWidth="1.1" />
          <path d="M7 5h9v5h-5l-3 2v-2H7Z" fill="#8798b2" stroke="#58677c" strokeWidth=".65" />
        </g>
      </g>
      <g
        transform="translate(150 37) rotate(6)"
        fill="none"
        stroke="#729ac0"
        strokeWidth="1.25"
        strokeLinecap="round"
      >
        <path
          d="M-8-7h16q4 0 4 4v9q0 3-4 3H2l-5 4V9h-5q-4 0-4-3v-9q0-4 4-4Z"
          fill="#d3deea"
          stroke="#7989a3"
        />
        <path d="M-6 0v2m3-4v5m3-7v9m3-7v5m3-3v1" />
      </g>
    </ArchivePrint>
  )
}
