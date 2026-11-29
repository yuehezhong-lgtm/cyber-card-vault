import { useLocale } from '../../i18n/locale'
import type { CardArtProps } from '../../types/card'
import { ArchivePrint } from '../ArchivePrint'
import { useEngravingInks } from '../EngravingInks'

export function ZhihuCardArt(props: CardArtProps) {
  const { t: tr } = useLocale()
  const ink = useEngravingInks()
  const salt = props.tier.id === 'salt'
  return (
    <ArchivePrint {...props} series="FOLDED PAGES · SALT STORIES" etchedBackdrop={false}>
      {ink.defs}
      <g stroke="currentColor" opacity=".38" strokeWidth=".65">
        <path d="M17 79 87 35l91 36m-161 47 86 31 78-43M95 22v10m-8 123v9" />
        <path d="m23 126 46 17m65-7 41-25" strokeDasharray="1 3" />
      </g>
      <g strokeLinejoin="round">
        <path
          d="m27 65 63-13 19 12 57-13 11 66-66 24-24-7-53 8Z"
          fill="#245986"
          stroke={ink.edge}
          strokeWidth="2.5"
        />
        <path
          d="m31 63 61-15 18 12 55-14 10 67-68 24-20-8-53 9Z"
          fill="#b8cbd2"
          stroke="#47667a"
          strokeWidth="1.3"
        />
        <path
          d="m32 57 51-14q11-2 20 5l7 7 49-16 12 70-65 23q-9-10-21-8l-48 9Z"
          fill="#f0eadb"
          stroke={ink.edge}
          strokeWidth="1.5"
        />
        <path d="m32 57 50-14q12-3 21 5l3 84q-9-10-21-8l-48 9Z" fill="#d8e6dc" />
        <path
          d="m41 66 42-10q9-2 16 2m-57 13 37-9m-36 18 21-5m-18 24 32-8m-31 13 39-9"
          stroke="#829ba4"
          strokeWidth=".85"
        />
        <path d="m103 48 7 7 49-16-45 29Z" fill="#89b5ce" />
        <path d="m110 55 5 69-9 8-3-84Z" fill="#7292a3" opacity=".75" />
        <path
          d="m120 77 31-11m-30 16 28-10m-26 22 22-8m-22 15 27-9"
          stroke="#9eaeb1"
          strokeWidth=".9"
        />
        <path d="m40 135 46-8 20 8 63-22" stroke="#716f68" opacity=".75" strokeWidth=".85" />
        <path d="m125 57 11-4 4 27-6-2-5 6Z" fill="#377da9" stroke="#285273" strokeWidth=".65" />
        <path
          d="m57 88 9-16 14 5 13-14-6 20-15 10-6-4-7 7 2-9Z"
          fill="#4e8bb5"
          stroke="#315b7d"
          strokeWidth=".7"
        />
        <path d="m57 88 15-7 8-4-8 16-6-4Z" fill="#9dcdda" />
      </g>
      <g className="zhihu-story-seal" aria-label={tr('盐选故事书')} transform="rotate(-9 136 128)">
        <path
          d="m108 120 5-6h47l6 6v15l-6 6h-47l-5-6Z"
          fill={salt ? '#215c8a' : ink.enamel}
          stroke={ink.alloy}
          strokeWidth="1.6"
        />
        <path
          d="m111 121 4-4h43l5 4v13l-5 4h-43l-4-4Z"
          stroke={salt ? '#d9ce99' : '#a7bebc'}
          strokeWidth=".65"
        />
        <text
          x="137"
          y="131"
          textAnchor="middle"
          fill={salt ? '#fbefc8' : '#e3e9db'}
          fontFamily="system-ui,sans-serif"
          fontSize="8"
          fontWeight="750"
          letterSpacing=".25"
        >
          {tr('盐选故事书')}
        </text>
      </g>
    </ArchivePrint>
  )
}
