import { useId } from 'react'
import type { CardArtProps } from '../types/card'
import { ArchivePrint } from './ArchivePrint'
import { LatentInk } from './EngravingInks'

export function MusicCardArt(props: CardArtProps) {
  const id = 'vinyl' + useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const url = (key: string) => 'url(#' + id + key + ')'
  const foil = props.tier.material === 'prismatic'
  const laser = props.tier.material === 'holo'
  return (
    <ArchivePrint {...props} etchedBackdrop={false} series="ANALOG SOUND SERIES">
      <defs>
        <linearGradient id={id + 'lacquer'} x2=".85" y2=".75">
          <stop stopColor="#141b21" />
          <stop offset=".28" stopColor={laser ? '#314d63' : '#353638'} />
          <stop offset=".50" stopColor="#171a1f" />
          <stop offset=".76" stopColor={foil ? '#444057' : '#34383a'} />
          <stop offset="1" stopColor="#11151a" />
        </linearGradient>
        <linearGradient id={id + 'light'} x1=".1" y1=".2" x2="1" y2=".84">
          <stop stopColor={foil ? '#79e0d6' : laser ? '#66b7e3' : '#a8aaa4'} />
          <stop offset=".27" stopColor={foil ? '#a9a6f2' : laser ? '#b4e6f4' : '#e5dccb'} />
          <stop offset=".54" stopColor={foil ? '#ebbbbf' : '#71858a'} />
          <stop offset=".76" stopColor={foil ? '#e6cf8f' : laser ? '#a3bcdf' : '#c5c2ac'} />
          <stop offset="1" stopColor={foil ? '#8ed4c9' : '#868c8c'} />
        </linearGradient>
        <linearGradient id={id + 'arm'} x2=".8" y2=".7">
          <stop stopColor="#68645c" />
          <stop offset=".33" stopColor="#f3e5c9" />
          <stop offset=".51" stopColor="#9b9992" />
          <stop offset=".81" stopColor="#ece8d7" />
          <stop offset="1" stopColor="#726d68" />
        </linearGradient>
        <radialGradient id={id + 'label'} cx=".38" cy=".29" r=".8">
          <stop stopColor="#db6d54" />
          <stop offset=".63" stopColor="#b94f42" />
          <stop offset="1" stopColor="#85372f" />
        </radialGradient>
        <clipPath id={id + 'disk'}>
          <circle cx="93" cy="91" r="66" />
        </clipPath>
      </defs>
      <g stroke="currentColor" fill="none" opacity=".48">
        <circle cx="93" cy="91" r="73" strokeWidth=".65" />
        <circle cx="93" cy="91" r="77" strokeWidth=".9" strokeDasharray="1 4.1" />
        <path d="M9 91h8m76-81v6m0 153v8" strokeWidth="1" />
      </g>
      <circle cx="94.5" cy="93.2" r="67.5" fill="#121519" opacity=".55" />
      <circle
        cx="93"
        cy="91"
        r="67"
        fill={url('lacquer')}
        stroke={url('light')}
        strokeWidth="1.6"
      />
      <g clipPath={url('disk')}>
        <g className="vinyl-reflection">
          <path
            d="M93 91 108 23q23 4 38 23Z M93 91 70 160q-21-6-37-24Z"
            fill={url('light')}
            opacity={foil ? '.67' : '.37'}
          />
          <path d="m93 91 37-61 3 2ZM93 91l-42 55-3-2Z" fill="#e0f4f2" opacity=".4" />
        </g>
        {Array.from({ length: 33 }, (_, i) => (
          <circle
            key={i}
            cx="93"
            cy="91"
            r={23 + i * 1.28}
            fill="none"
            stroke={url('light')}
            opacity={i % 6 === 0 ? '.87' : '.51'}
            strokeWidth={i % 6 === 0 ? '.94' : '.55'}
          />
        ))}
      </g>
      <circle cx="93" cy="91" r="22" fill={url('label')} stroke="#673932" strokeWidth="1.1" />
      <circle
        cx="93"
        cy="91"
        r="18.8"
        fill="none"
        stroke="#eed0aa"
        strokeDasharray="1 2.2"
        opacity=".69"
      />
      <g fill="none" stroke="#fff0d6" strokeWidth="1.8" strokeLinecap="round">
        <path d="M96 78q-8 0-11 8c-5 12 12 18 17 7 3-7-7-12-11-6-3 5 3 8 6 4m-5-4q2-6 7-9" />
      </g>
      <circle cx="93" cy="91" r="1.8" fill="#3d3530" />
      <circle cx="92.5" cy="90.5" r=".7" fill="#f2edd6" />
      <g strokeLinecap="round" strokeLinejoin="round">
        <circle cx="164" cy="42" r="13" fill="#414446" stroke={url('arm')} strokeWidth="2.6" />
        <path d="m165 45-5 45-22 34" fill="none" stroke="#1c2123" strokeWidth="7" />
        <path d="m164 44-5 45-22 34" fill="none" stroke={url('arm')} strokeWidth="4.3" />
        <circle cx="164" cy="42" r="6.5" fill={url('arm')} stroke="#5b5f60" strokeWidth="1" />
        <path d="m161 44 6-4" stroke="#77756d" />
        <path d="m131 120 7-2 6 6-8 11-8-5Z" fill={url('arm')} stroke="#504d47" strokeWidth="1.4" />
        <path d="m130 131-2 4" stroke="#e6c4a8" strokeWidth="1.4" />
      </g>
      <LatentInk>
        <path
          d="M145 141c-7-6-11-9-8-12 3-4 6-2 8 1 3-4 7-5 9-2 3 4-1 8-9 13Z"
          fill="#c75d59"
          stroke="var(--relief-light)"
          strokeWidth="1"
        />
      </LatentInk>
    </ArchivePrint>
  )
}
