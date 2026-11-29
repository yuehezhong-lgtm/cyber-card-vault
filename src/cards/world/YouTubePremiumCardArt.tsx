import { useLocale } from '../../i18n/locale'
import type { CardArtProps } from '../../types/card'
import { ArchivePrint } from '../ArchivePrint'
import { useEngravingInks } from '../EngravingInks'
import { RimTab, useDieId } from '../editions/RimTab'
import './StreamingStudio.css'

const regions: Record<string, { name: string; code: string }> = {
  us: { name: '美区', code: 'US' },
  hk: { name: '港区', code: 'HK' },
  tr: { name: '土区', code: 'TR' },
  ng: { name: '尼区', code: 'NG' },
  in: { name: '印区', code: 'IN' },
}
function SealFlag({ region }: { region: string }) {
  const id = useDieId()
  return (
    <svg className="world-region-flag" viewBox="0 0 22 14" aria-hidden="true">
      <defs>
        <clipPath id={id}>
          <rect x="1" y="1" width="20" height="12" rx="2" />
        </clipPath>
      </defs>
      <g clipPath={'url(#' + id + ')'}>
        {region === 'us' && (
          <>
            <rect width="22" height="14" fill="#eee2d4" />
            {[1, 4, 7, 10, 13].map((y) => (
              <rect key={y} x="0" y={y} width="22" height="1.5" fill="#a64e52" />
            ))}
            <path d="M0 0h10v7H0Z" fill="#4c6280" />
            <g fill="#e8ecdf">
              <circle cx="3" cy="2.4" r=".65" />
              <circle cx="6.3" cy="2.4" r=".65" />
              <circle cx="4.6" cy="4.7" r=".65" />
              <circle cx="7.6" cy="4.7" r=".65" />
            </g>
          </>
        )}
        {region === 'hk' && (
          <>
            <rect width="22" height="14" fill="#bc4d54" />
            {[0, 72, 144, 216, 288].map((deg) => (
              <path
                key={deg}
                transform={'rotate(' + deg + ' 11 7)'}
                d="M11 7q-4-1.3-2-4.5 3.2-.2 2 4.5Z"
                fill="#efe8d8"
              />
            ))}
          </>
        )}
        {region === 'tr' && (
          <>
            <rect width="22" height="14" fill="#b74950" />
            <circle cx="9" cy="7" r="4.1" fill="#efe6d9" />
            <circle cx="10.4" cy="6.2" r="3.25" fill="#b74950" />
            <path
              d="m15 4.5.7 1.7 1.8.2-1.4 1.2.4 1.7L15 8.4l-1.5.9.4-1.7-1.4-1.2 1.8-.2Z"
              fill="#efe6d9"
            />
          </>
        )}
        {region === 'ng' && (
          <>
            <rect width="22" height="14" fill="#32826c" />
            <path d="M7.3 0h7.3v14H7.3Z" fill="#e9ebd9" />
          </>
        )}
        {region === 'in' && (
          <>
            <rect width="22" height="14" fill="#e8e8d6" />
            <path d="M0 0h22v4.6H0Z" fill="#d39964" />
            <path d="M0 9.3h22V14H0Z" fill="#548a70" />
            <circle cx="11" cy="7" r="1.6" stroke="#566889" strokeWidth=".75" fill="none" />
            <circle cx="11" cy="7" r=".37" fill="#566889" />
          </>
        )}
      </g>
      <rect
        x="1"
        y="1"
        width="20"
        height="12"
        rx="2"
        stroke="#b6a999"
        fill="none"
        strokeWidth=".65"
      />
    </svg>
  )
}

export function YouTubePremiumCardArt(props: CardArtProps) {
  const { t: tr } = useLocale()
  const id = useDieId(),
    ink = useEngravingInks()
  const selected = String(props.attributes?.region ?? 'us')
  const region = regions[selected] ?? regions.us
  return (
    <ArchivePrint
      {...props}
      series="PLAYBACK · RED ENAMEL"
      etchedBackdrop={false}
      ornament={
        <RimTab
          kind="world-yt-rim"
          description={tr('收藏地区 {region}', { region: tr(region.name) })}
        >
          <SealFlag region={selected in regions ? selected : 'us'} />
          <span>{tr(region.name)}</span>
          <b>{region.code}</b>
        </RimTab>
      }
    >
      {ink.defs}
      <defs>
        <linearGradient id={id + '-player'} x1=".12" y1=".05" x2=".89" y2=".9">
          <stop stopColor="#536066" />
          <stop offset=".22" stopColor="#2f383e" />
          <stop offset=".61" stopColor="#182025" />
          <stop offset="1" stopColor="#555359" />
        </linearGradient>
        <linearGradient id={id + '-red'} x1=".04" y1=".13" x2=".87" y2=".83">
          <stop stopColor="#ec8987" />
          <stop offset=".36" stopColor="#d94e53" />
          <stop offset=".7" stopColor="#b53843" />
          <stop offset="1" stopColor="#7c3a49" />
        </linearGradient>
        <clipPath id={id + '-clip'}>
          <path d="m50 54 95 1 14 13v54l-14 12-95-1-12-13V69Z" />
        </clipPath>
      </defs>
      <g fill="none" stroke="currentColor" strokeWidth=".7" opacity=".47">
        <path d="M25 62V41h29m90 1h30v19M25 132v17h29m94 0h25v-17" />
        <path d="M39 151h119" strokeDasharray="1 3" />
      </g>
      <g transform="rotate(-6 99 95)" strokeLinejoin="round">
        <path
          d="m49 52 96 1 16 13v57l-14 15-99-1-13-14V70Z"
          fill="#242a31"
          stroke={ink.edge}
          strokeWidth="2"
        />
        <path
          d="m50 54 95 1 14 13v54l-14 12-95-1-12-13V69Z"
          fill={'url(#' + id + '-player)'}
          stroke="#909495"
          strokeWidth="1.1"
        />
        <g clipPath={'url(#' + id + '-clip)'}>
          <g stroke="#7b8587" strokeWidth=".8" opacity=".43">
            {Array.from({ length: 16 }, (_, i) => (
              <path key={i} d={'M' + (18 + i * 10) + ' 62l-36 72'} />
            ))}
          </g>
          <g className="world-yt-ray">
            <path d="m28 123 82-87h10l-82 91Z" fill="#a8666e" opacity=".16" />
            <path d="m66 137 90-100" stroke="#a66a72" strokeWidth="1.2" opacity=".57" />
          </g>
        </g>
        <g fill="#92959a" stroke="#303b40" strokeWidth=".8">
          {[
            [46, 72],
            [148, 70],
            [46, 117],
            [149, 117],
          ].map(([x, y]) => (
            <g key={x + '-' + y}>
              <circle cx={x} cy={y} r="2" />
              <path d={'m' + (x - 1) + ' ' + y + ' 2 .3'} fill="none" />
            </g>
          ))}
        </g>
        <path d="M51 115h29m34 0h29m-92 4h15m61 0h15" stroke="#788988" strokeWidth=".7" />
        <g className="world-yt-key">
          <path
            d="m81 69 45 23v8l-43 24-5-3v-48Z"
            fill="#75313c"
            stroke="#692b37"
            strokeWidth="1.7"
          />
          <path
            d="m80 67 43 23q4 2 0 5l-43 24q-3 2-3-2V70q0-5 3-3Z"
            fill={'url(#' + id + '-red)'}
            stroke="#f09789"
            strokeWidth="1.5"
          />
          <path d="m82 73 34 19-34 19Z" fill="none" stroke="#ec7779" strokeWidth=".8" />
        </g>
      </g>
    </ArchivePrint>
  )
}
