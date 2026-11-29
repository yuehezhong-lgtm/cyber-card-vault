import { useLocale } from '../../i18n/locale'
import type { CardArtProps } from '../../types/card'
import { ArchivePrint } from '../ArchivePrint'
import { useEngravingInks } from '../EngravingInks'
import { PlateCaption, RimBand, useDieId } from './SportsPrint'

export function FutuCardArt(props: CardArtProps) {
  const { t: tr } = useLocale()
  const ink = useEngravingInks()
  const id = useDieId()
  const bronze = 'url(#' + id + '-bronze)'
  const midnight = 'url(#' + id + '-blue)'
  return (
    <ArchivePrint
      {...props}
      series="FUTU · MARKET DEPTH COLLECTION"
      etchedBackdrop={false}
      ornament={
        <RimBand variant="nasdaq" description={tr('NASDAQ LV2 本地行情样灯')}>
          <i />
          NASDAQ LV2
        </RimBand>
      }
    >
      {ink.defs}
      <defs>
        <linearGradient id={id + '-bronze'} x1="0%" y1="0%" x2="92%" y2="99%">
          <stop stopColor="#ffd1a0" />
          <stop offset=".22" stopColor="#e8a16d" />
          <stop offset=".48" stopColor="#bb704b" />
          <stop offset=".7" stopColor="#9c543d" />
          <stop offset="1" stopColor="#e6a474" />
        </linearGradient>
        <linearGradient id={id + '-blue'} x1="3%" y1="0%" x2="95%" y2="88%">
          <stop stopColor="#98c3de" />
          <stop offset=".33" stopColor="#638dba" />
          <stop offset=".7" stopColor="#334966" />
          <stop offset="1" stopColor="#80a2c2" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="currentColor" strokeWidth=".7" opacity=".45">
        <path
          d="M21 91H8m10 9h24m-31 6h19m124-55h22l9-7m-27 13h19l7-6M24 126h16l6 10h103l10-8h17"
          strokeDasharray="2.6 2.4"
        />
        <path d="M14 55h20l7 6h16m90 64h22l8-7" />
        <g transform="translate(26 55)">
          <circle r="1.6" />
        </g>
      </g>
      <g data-feature="polyhedral-bull" strokeLinejoin="round" strokeLinecap="round">
        <g opacity=".87">
          <path
            d="M76 96 83 113l-5 16 4 7h14l-5-6 9-19-5-19Z"
            fill={midnight}
            stroke="#3b5369"
            strokeWidth="1.2"
          />
          <path
            d="m119 95 20 15 10 14 10-1 6 5-16 4-16-13-18-7Z"
            fill={midnight}
            stroke="#3b5369"
            strokeWidth="1.2"
          />
        </g>
        <path
          d="M48 84q-15 7-22-2l-5-15 3-7 2 6q3 16 16 11l8-5Z"
          fill={bronze}
          stroke="#a1705b"
          strokeWidth="1.2"
        />
        <path
          d="m21 67-5-9 2-10 5-4-1 7 5 7-2 7Z"
          fill={midnight}
          stroke="#4e667a"
          strokeWidth="1.1"
        />
        <path
          d="m43 78 15-18 29-4 21-10 17 5 9 13 13 1 12 12 10 8 4 9-10 8-18-3-9 7-17-4-10 11-11 11-1 8-13 1 3-12 9-13-17-4-17 3-10 12-2 9-15 1 5-12 9-13-1-9Z"
          fill={bronze}
          stroke="#584b45"
          strokeWidth="1.65"
        />
        <path d="m43 78 15-18 16 5-14 19Z" fill="#d89869" />
        <path d="m58 60 29-4-13 9Z" fill="#f1be87" />
        <path d="m43 78 17 6 9 12-8 12-13 12 9-18-1-10Z" fill="#8a655c" />
        <path d="m60 84 14-19 14 12-7 27-12-8Z" fill={bronze} />
        <path d="m74 65 13-9 21-10 2 15-22 16Z" fill="#f3ba83" />
        <path d="m88 77 22-16 14 14-12 22-31 7Z" fill={bronze} />
        <path d="m110 61-2-15 17 5 9 13-10 11Z" fill="#e8ab78" />
        <path d="m112 97 12-22 11 18-16 9-10 11-12 10 5-9Z" fill={midnight} />
        <path d="m69 96 12 8-17 3-9 11 1-10Z" fill="#5b6678" />
        <path d="m124 75 10-11 13 1 12 12-9 11-15 5Z" fill="#e7a16f" />
        <path d="m135 93 15-5 9-11 3 5-5 12 6 8-18-3-10 7-16-4Z" fill="#9a675d" />
        <path d="m157 94 5-12 7 3 4 9-10 8Z" fill={midnight} />
        <path
          d="M149 75q18-11 22-28l4 2q-1 17-11 25l-8 9Z"
          fill={ink.alloy}
          stroke="#546878"
          strokeWidth="1.15"
        />
        <path d="M171 48q0 13-15 29" fill="none" stroke="#ebd5a5" strokeWidth="1.4" />
        <path
          d="m138 70-12-9-5-15 2-12 3 1 1 13 6 8 11 7Z"
          fill={midnight}
          stroke="#52718a"
          strokeWidth="1.1"
        />
        <path d="m124 37 1.5 11 5 10 8 6" fill="none" stroke="#cfdfdf" strokeWidth=".8" />
        <path d="m136 72 13 4-1 4-4-1Z" fill="#463e3e" />
        <path d="m144 76 4 .5-2 1Z" fill="#ffddb0" />
        <path d="m163 92 3-3 2 1-2 3Z" fill="#d3b099" />
        <g fill="none" strokeWidth=".74">
          <path
            d="m45 78 14-17 15 4 14 12 22-16 14 14m-64 9 14-19 15 12m-8 26 31-6 12-22 11 18 15-5"
            stroke="#f1be91"
          />
          <path d="m109 47 1 14 14 14 10-11 13 1 12 12m-60 43-3 9 5 1m-53-2 7-2" stroke="#f2c59c" />
        </g>
        <path d="m43 128 14-1-1 3-14 1Zm41 6 13-1-.3 3-13 1Zm66-3 14-3 1 2-14 4Z" fill="#485c6f" />
        <path d="m36 140 109-1m-74 4 48-.6" stroke="currentColor" opacity=".46" strokeWidth=".8" />
      </g>
      <PlateCaption>
        {props.tier.id === 'hk-lv2'
          ? 'HKEX · MARKET DEPTH'
          : props.tier.id === 'us-lv2'
            ? 'US EQUITY · MARKET DEPTH'
            : 'MARKET DEPTH · OFFLINE EDITION'}
      </PlateCaption>
    </ArchivePrint>
  )
}
