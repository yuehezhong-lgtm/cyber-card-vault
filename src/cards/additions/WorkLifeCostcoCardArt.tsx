import type { CardArtProps } from '../../types/card'
import { ArchivePrint } from '../ArchivePrint'
import { useEngravingInks } from '../EngravingInks'
import { useDieId } from '../editions/RimTab'

export function CostcoCardArt(props: CardArtProps) {
  const id = useDieId(),
    ink = useEngravingInks(),
    black = props.tier.id === 'executive'
  return (
    <ArchivePrint {...props} etchedBackdrop={false} series="WAREHOUSE CLUB · FOOD COURT">
      {ink.defs}
      <defs>
        <linearGradient id={id + '-plate'} x2=".85" y2="1">
          <stop stopColor={black ? '#657079' : '#e6e7de'} />
          <stop offset=".42" stopColor={black ? '#303a43' : '#b6c3c3'} />
          <stop offset="1" stopColor={black ? '#202a32' : '#d9dfd5'} />
        </linearGradient>
        <linearGradient id={id + '-bun'} x2=".68" y2="1">
          <stop stopColor="#edd1a0" />
          <stop offset=".45" stopColor="#cfab76" />
          <stop offset="1" stopColor="#a98465" />
        </linearGradient>
      </defs>
      <g transform="rotate(-6 100 98)" strokeLinejoin="round">
        <path
          d="m39 48 119 .5 6 7v74l-7 8H40l-6-6V55Z"
          fill="#677782"
          stroke={ink.edge}
          strokeWidth="1.7"
        />
        <rect
          x="37"
          y="47"
          width="124"
          height="87"
          rx="5"
          fill={'url(#' + id + '-plate)'}
          stroke={black ? '#a4b5ba' : '#94a3a4'}
          strokeWidth="1.1"
        />
        <path d="M40 56h118v12H40Z" fill={black ? '#723d4a' : '#a84e53'} />
        <path d="M40 70h115m-112 3h104" stroke={black ? '#6e95ab' : '#587b97'} strokeWidth="1.35" />
        <text
          x="46"
          y="64.2"
          fill="#ede7d5"
          fontFamily="Arial,sans-serif"
          fontSize="7"
          fontWeight="700"
          letterSpacing="1.1"
        >
          WHOLESALE CLUB
        </text>
        <g transform="rotate(-7 91 102)">
          <rect
            x="48"
            y="84"
            width="76"
            height="33"
            rx="14"
            fill={black ? '#758381' : '#9faeab'}
            stroke="#657570"
            strokeWidth="1.1"
          />
          <rect
            x="51"
            y="87"
            width="70"
            height="27"
            rx="12"
            fill="#d5d9c9"
            stroke="#a0ada1"
            strokeWidth=".85"
          />
          <path
            d="M58 103q-4-8 6-12l37-2q13 0 12 8-1 11-12 13l-35 2q-8 0-8-9Z"
            fill={'url(#' + id + '-bun)'}
            stroke="#937856"
            strokeWidth="1.2"
          />
          <path
            d="m63 102 42-7"
            fill="none"
            stroke="#805045"
            strokeWidth="7.7"
            strokeLinecap="round"
          />
          <path
            d="m63 100 42-7"
            fill="none"
            stroke="#b8735d"
            strokeWidth="4.4"
            strokeLinecap="round"
          />
          <path
            d="m67 99 5-2.7 5 2.2 5-3.6 5 2.1 5-3.2 5 1.9 4-2.3"
            fill="none"
            stroke="#e9c66e"
            strokeWidth="1.35"
            strokeLinecap="round"
          />
        </g>
        <g className="wl-costco-gem" transform="translate(137 97)">
          <path
            d="m-13-3 6-7h14l6 7-13 16Z"
            fill={black ? '#36424a' : '#9aafba'}
            stroke={black ? '#cbd6d6' : '#547783'}
            strokeWidth="1.35"
          />
          <path
            d="m-13-3 13 16-4-16 4-7 4 7-4 16 13-16Zm0 0h26"
            fill="none"
            stroke={black ? '#a7bed0' : '#e4e9dd'}
            strokeWidth=".8"
          />
          <path d="m7-9 3 3m-15 5 2 6" stroke="#edf2e1" strokeWidth=".85" />
        </g>
        <text
          x="47"
          y="126"
          fontFamily="monospace"
          fontSize="6.9"
          fill={black ? '#dae1d3' : '#52676c'}
          fontWeight="bold"
        >
          FOOD COURT / $1.50
        </text>
        <path
          d="M132 125h19"
          stroke={black ? '#a1aeb4' : '#6b858a'}
          strokeWidth=".85"
          strokeDasharray="2 1"
        />
      </g>
    </ArchivePrint>
  )
}
