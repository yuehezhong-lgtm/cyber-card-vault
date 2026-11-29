import { useId } from 'react'
import type { CardArtProps } from '../../types/card'
import { ArchivePrint } from '../ArchivePrint'
import { useEngravingInks } from '../EngravingInks'

const audioEnvelope = Array.from({ length: 57 }, (_, i) => {
  const attack = Math.abs(Math.sin(i * 0.28) * Math.cos(i * 0.39))
  const height = 1.2 + attack * 5.8 + Math.abs(Math.sin(i * 1.59)) * 2.7
  const x = 40 + i * 2.16
  return 'M' + x.toFixed(2) + ' ' + (128 - height).toFixed(2) + 'v' + (height * 2).toFixed(2)
}).join(' ')

export function JianyingCardArt(props: CardArtProps) {
  const ink = useEngravingInks()
  const id = 'cut' + useId().replace(/[^a-zA-Z0-9_-]/g, '')
  return (
    <ArchivePrint {...props} series="EDITING SUITE · TIMELINE" etchedBackdrop={false}>
      {ink.defs}
      <defs>
        <linearGradient id={id + 'beam'}>
          <stop stopColor="white" stopOpacity="0" />
          <stop offset=".46" stopColor="white" stopOpacity=".88" />
          <stop offset=".53" stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <mask id={id + 'mask'} maskUnits="userSpaceOnUse" x="26" y="104" width="149" height="37">
          <rect
            className="jianying-wave-light"
            x="79"
            y="103"
            width="50"
            height="40"
            fill={'url(#' + id + 'beam)'}
          />
        </mask>
      </defs>
      <g fill="none" stroke="currentColor" opacity=".43" strokeWidth=".65">
        <path d="M21 54V37h25m112 0h20v16M21 144v11h23m114 0h18v-13" />
        <path d="M31 80h48m49 0h41" strokeDasharray="1 3" />
      </g>
      <g strokeLinejoin="round">
        <path d="m40 60 23-23 76 6-21 19Z" fill="#303c47" stroke={ink.edge} strokeWidth="1.8" />
        <path d="m42 59 22-20 70 5-4 4-64-4-17 16Z" fill="#8cdee1" />
        <path
          d="m51 66 69-15 26-23 7 3-24 29-61 20Z"
          fill="#28313b"
          stroke={ink.edge}
          strokeWidth="1.2"
        />
        <path d="m75 71 54-14 21-25" stroke="#efadca" strokeWidth="1.5" />
        <path d="m35 85 126-7 14 11-126 8Z" fill={ink.alloy} stroke={ink.edge} strokeWidth="1.5" />
        <path
          d="m32 89 136-4 5 6v50l-6 6-130 3-8-7V96Z"
          fill="#111c28"
          stroke={ink.edge}
          strokeWidth="2.3"
        />
        <path d="M36 94h131m-130 48h130" stroke="#617782" strokeWidth=".9" />
        {Array.from({ length: 25 }, (_, i) => (
          <path
            key={i}
            d={'M' + (39 + i * 5.1) + ' 97v' + (i % 4 === 0 ? '5.4' : '2.8')}
            stroke="#93a4b2"
            strokeWidth=".7"
          />
        ))}
        <g strokeWidth=".7">
          <rect x="38" y="105" width="35" height="9" rx="1" fill="#3f6777" stroke="#86ccd4" />
          <rect x="75" y="105" width="44" height="9" rx="1" fill="#77687e" stroke="#d6a8cd" />
          <rect x="121" y="105" width="43" height="9" rx="1" fill="#355366" stroke="#83b8d4" />
          <path
            d="m47 108 7 4 5-4 8 3m14 0 7-4 7 5 6-4 8 3m20 0 7-4 8 4 8-3"
            stroke="#f3d3db"
            opacity=".8"
          />
        </g>
        <rect
          x="38"
          y="117"
          width="126"
          height="22"
          rx="2"
          fill="#21454b"
          stroke="#527c82"
          strokeWidth=".8"
        />
        <path d={audioEnvelope} stroke="#72adb3" strokeWidth="1.25" strokeLinecap="round" />
        <g mask={'url(#' + id + 'mask)'} className="jianying-wave-reflection">
          <path d={audioEnvelope} stroke="#9bfff6" strokeWidth="2.1" strokeLinecap="round" />
          <path d="M39 128h123" stroke="#e7fff0" strokeWidth=".65" />
          <path d="M39 107h124" stroke="#fff3ed" strokeWidth="2.3" />
        </g>
        <g className="jianying-playhead">
          <path d="M97 91h8v6l-4 4-4-4Z" fill="#f3d9ba" />
          <path d="M101 99v40" stroke="#ffe8b9" strokeWidth="1" />
        </g>
      </g>
    </ArchivePrint>
  )
}
