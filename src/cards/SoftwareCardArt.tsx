import type { CardArtProps } from '../types/card'
import { ArchivePrint } from './ArchivePrint'
import { LatentInk } from './EngravingInks'

export function SteamCardArt(props: CardArtProps) {
  return (
    <ArchivePrint {...props} series="MECHANICAL SERIES">
      <g stroke="#304553">
        <circle cx="118" cy="71" r="39" fill="#8ca6b4" strokeWidth="2" />
        {Array.from({ length: 16 }, (_, i) => (
          <path
            key={i}
            d="M114 33v8h7v-8"
            transform={'rotate(' + i * 22.5 + ' 118 71)'}
            strokeWidth="1.1"
            fill="#607f91"
          />
        ))}
        <circle cx="118" cy="71" r="27" fill="#d0d7cd" strokeWidth="3" />
        <path
          d="m103 52-53 63c-16 20 8 41 25 28l64-56c17-19-13-47-36-35Z"
          fill="#8ba2ac"
          strokeWidth="2.4"
        />
        <path
          d="m57 120 53-60c13-15 33 3 20 17l-61 53Z"
          fill="#617d8b"
          stroke="#d6ddd2"
          strokeWidth="1.5"
        />
        <circle cx="119" cy="70" r="13" fill="#c7d0c8" strokeWidth="2" />
        <circle cx="119" cy="70" r="7" fill="#415c6b" />
        <circle cx="63" cy="128" r="13" fill="#b7c4bf" strokeWidth="2" />
        <circle cx="63" cy="128" r="6" fill="#4e6772" />
        <path d="m25 112 33 8 8 9-7 5-39-12Z" fill="#8699a0" strokeWidth="2" />
      </g>
      <LatentInk>
        <g
          transform="translate(162 51)"
          fill="none"
          stroke="#475e69"
          strokeWidth="1.5"
          strokeLinecap="round"
        >
          <path d="M-5 4c-5-6 3-7 0-13m5 15c-4-6 5-7 1-15m5 13c-2-4 3-5 2-8" />
        </g>
      </LatentInk>
    </ArchivePrint>
  )
}
