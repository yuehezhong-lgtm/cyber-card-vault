import { useId } from 'react'
import { ArchivePrint } from '../ArchivePrint'
import type { CardArtProps } from '../../types/card'
import './developer-prints.css'

const cellInks = ['#253e38', '#285742', '#26784c', '#42a65d', '#96df87']
function heatmap(commits: number) {
  const paths = cellInks.map(() => '')
  const density = Math.min(0.92, commits / (commits + 205))
  for (let week = 0; week < 52; week++) {
    for (let day = 0; day < 7; day++) {
      const seed = Math.sin((week + 1) * 73.7 + day * 37.9) * 23841.63
      const sample = seed - Math.floor(seed)
      const ink = sample < density ? 1 + Math.min(3, Math.floor((sample / density) * 4)) : 0
      paths[ink] +=
        'M' + (4 + week * 3.1).toFixed(1) + ' ' + (5 + day * 4.95).toFixed(2) + 'h2.45v3.86h-2.45Z'
    }
  }
  return paths
}

export function GitHubCardArt(props: CardArtProps) {
  const id = 'contribution-' + useId().replace(/[^\w-]/g, '')
  const copper = 'url(#' + id + '-metal)'
  const layout = heatmap(Number(props.attributes?.commits) || 0)
  return (
    <ArchivePrint {...props} series="CONTRIBUTION GRAPH" etchedBackdrop={false}>
      <defs>
        <linearGradient id={id + '-metal'} x2=".84" y2="1">
          <stop stopColor="#e4f6cc" />
          <stop offset=".2" stopColor="#88bd96" />
          <stop offset=".52" stopColor="#214840" />
          <stop offset=".78" stopColor="#a8d4aa" />
          <stop offset="1" stopColor="#406255" />
        </linearGradient>
        <linearGradient id={id + '-light'}>
          <stop stopColor="#93ffba" stopOpacity="0" />
          <stop offset=".48" stopColor="#d3ffe4" stopOpacity=".94" />
          <stop offset="1" stopColor="#9effbe" stopOpacity="0" />
        </linearGradient>
        <clipPath id={id + '-grid'}>
          <path d={layout.join('')} />
        </clipPath>
      </defs>
      <g fill="none" stroke="currentColor" opacity=".48" strokeWidth=".6">
        <path
          d="M9 57h25M9 54v6m17-5v4M176 138h15m-5-3v6M13 157l20 0 3-3h19m90-119h22l9-7h15"
          strokeDasharray="2 2"
        />
      </g>
      <g transform="matrix(.96 -.34 .59 .86 7 99)" strokeLinejoin="round">
        <path
          d="M0 40h168v7H0Zm168-40v47l5-4V-3Z"
          fill="#273f39"
          stroke="#b2c5ac"
          strokeWidth=".65"
        />
        <path d="M0 42h167M0 45h167" stroke="#6f9c6d" strokeWidth=".7" />
        <rect width="168" height="40" rx="2" fill="#12271f" stroke={copper} strokeWidth="1.5" />
        {layout.map((d, i) => (
          <path key={i} d={d} fill={cellInks[i]} />
        ))}
        <g clipPath={'url(#' + id + '-grid)'}>
          <rect
            className="commit-scan"
            x="51"
            width="22"
            height="40"
            fill={'url(#' + id + '-light)'}
          />
        </g>
      </g>
      <g fill="none" strokeLinecap="round" strokeLinejoin="round">
        <path d="M48 115 128 84m-50 20c18-8 8-17 23-24l34-14" stroke="#081a18" strokeWidth="6" />
        <path d="M48 105 128 74m-50 20c18-8 8-17 23-24l34-14" stroke={copper} strokeWidth="4.8" />
        <path d="M48 104 128 73m-50 20c18-8 8-17 23-24l34-14" stroke="#d5f4d3" strokeWidth=".7" />
      </g>
      {[
        [47, 105],
        [80, 92],
        [129, 74],
        [135, 56],
      ].map(([x, y], i) => (
        <g key={x}>
          <path
            d={`M${x - 5} ${y}v6a5 3 0 0 0 10 0v-6`}
            fill="#335449"
            stroke="#b4d3b1"
            strokeWidth=".55"
          />
          <ellipse
            cx={x}
            cy={y}
            rx="5.5"
            ry="3.9"
            fill={copper}
            stroke="#deecd3"
            strokeWidth=".85"
          />
          <ellipse cx={x} cy={y} rx="2" ry="1.4" fill={i === 3 ? '#9cf4a0' : '#2c6047'} />
        </g>
      ))}
      <g transform="translate(119 144)" strokeWidth=".4" stroke="#567a5c">
        {cellInks.map((color, i) => (
          <rect key={color} x={i * 7} width="5" height="5" rx=".55" fill={color} />
        ))}
      </g>
    </ArchivePrint>
  )
}
