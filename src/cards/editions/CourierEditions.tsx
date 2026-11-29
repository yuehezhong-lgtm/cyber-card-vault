import { useLocale } from '../../i18n/locale'
import type { CardArtProps } from '../../types/card'
import { ArchivePrint } from '../ArchivePrint'
import { useEngravingInks } from '../EngravingInks'
import { RimTab, useDieId } from './RimTab'

function DeliveryRim({ orders, brand }: { orders: number; brand: 'meituan' | 'eleme' }) {
  const { t: tr } = useLocale()
  if (orders > 300) {
    return (
      <RimTab kind="midnight">
        <svg viewBox="0 0 20 20" aria-hidden="true">
          <path d="M14.3 2a7.8 7.8 0 1 0 3.1 13.8A8.1 8.1 0 0 1 14.3 2Z" fill="#f3ca73" />
          <path d="m16 4 .65 1.6 1.65.5-1.6.6L16 8.5l-.6-1.8-1.65-.6 1.65-.5Z" fill="#ffebbb" />
        </svg>
        {tr('深夜干饭王')}
      </RimTab>
    )
  }
  return <RimTab kind={brand + '-count'}>{tr('年度外卖 {orders} 单', { orders })}</RimTab>
}

function Mileage({ orders }: { orders: number }) {
  const { t: tr } = useLocale()
  if (orders <= 300) return null
  return (
    <g
      data-feature="order-odometer"
      fontFamily="'Microsoft YaHei',sans-serif"
      textAnchor="middle"
      fill="currentColor"
    >
      <path d="M46 154h16m76 0h16" stroke="currentColor" opacity=".5" strokeWidth=".65" />
      <text x="100" y="156.5" fontSize="6.5" letterSpacing=".55">
        {tr('年度外卖 {orders} 单', { orders })}
      </text>
    </g>
  )
}

function Wheel({ x, y, edge, rim }: { x: number; y: number; edge: string; rim: string }) {
  return (
    <g transform={'translate(' + x + ' ' + y + ')'}>
      <circle r="17.6" fill="#263039" stroke={edge} strokeWidth="1.8" />
      <circle r="13.6" fill="none" stroke="#8b979b" strokeWidth=".7" strokeDasharray=".9 2.9" />
      <circle r="11.5" fill={rim} stroke={edge} strokeWidth="1.2" />
      <g stroke="#49545a" strokeWidth="1.1">
        {Array.from({ length: 6 }, (_, i) => (
          <path key={i} d="M0-9.7 2.4-4" transform={'rotate(' + i * 60 + ')'} />
        ))}
      </g>
      <circle r="3.9" fill="#3b454b" />
      <circle cx="-.5" cy="-.8" r="2.05" fill={edge} />
    </g>
  )
}

export function MeituanCardArt(props: CardArtProps) {
  const ink = useEngravingInks()
  const id = useDieId()
  const orders = Number(props.attributes?.orders ?? 0)
  return (
    <ArchivePrint
      {...props}
      series="MEITUAN · CITY DELIVERY"
      etchedBackdrop={false}
      ornament={<DeliveryRim orders={orders} brand="meituan" />}
    >
      {ink.defs}
      <defs>
        <linearGradient id={id + '-yellow'} x1=".08" x2=".9" y1="0" y2="1">
          <stop stopColor="#ffebaa" />
          <stop offset=".31" stopColor="#efd064" />
          <stop offset=".72" stopColor="#c79b43" />
          <stop offset="1" stopColor="#856630" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="currentColor" opacity=".39">
        <path d="m18 64 28-17h26l15-11h23m45 75 18-16v-8m-139 53h119" strokeWidth=".72" />
        <path
          d="m26 68 22-13h29l15-10h15m50 71 20-17m-140 46h111"
          strokeWidth=".63"
          strokeDasharray="1.1 3.1"
        />
        <circle cx="109" cy="36" r="2.4" strokeWidth="1.15" />
      </g>
      <g strokeLinejoin="round" strokeLinecap="round">
        <Wheel x={53} y={123} edge={ink.edge} rim={ink.alloy} />
        <Wheel x={146} y={123} edge={ink.edge} rim={ink.alloy} />
        <path
          d="m51 123 19-20 18 12-2 4-27 6Z"
          fill={ink.enamel}
          stroke={ink.edge}
          strokeWidth="1.4"
        />
        <path d="m75 115-5-14m3 12-5-12" stroke="#9a804e" strokeWidth="1" />
        <path d="m118 79 12-7 20 50-5 2Z" fill={ink.alloy} stroke={ink.edge} strokeWidth="1.4" />
        <path
          d="M131 111q16-20 33 7l-5-1c-8-9-17-9-25-3Z"
          fill={'url(#' + id + '-yellow)'}
          stroke="#54504a"
          strokeWidth="1.1"
        />
        <path
          d="M33 101q16-12 36-11h25l-2 16q0 6 7 6h11q6 0 6-7l1-26 9-6q9 2 7 10l-6 28-11 9H86l-13-12c-16-7-27-5-38 0Z"
          fill={'url(#' + id + '-yellow)'}
          stroke={ink.edge}
          strokeWidth="2"
        />
        <path d="M36 104q20-11 38-1l14 14h28" fill="none" stroke="#463f36" strokeWidth="2.1" />
        <path d="m61 97 10-2 9 1m-17 3 12-.2" stroke="#fff0b8" strokeWidth="1.15" />
        <path
          d="M71 90q-2-5 4-6l21-.4q6 .6 5 5l-8 3H73Z"
          fill="#353a3b"
          stroke={ink.edge}
          strokeWidth="1.2"
        />
        <path d="m121 77 5-16-10-5" fill="none" stroke={ink.edge} strokeWidth="3.5" />
        <path d="m118 56-7-3m17 9 9-2" stroke="#353b3a" strokeWidth="2.8" />
        <path
          d="m124 60 4-7 8 2-1 8Z"
          fill={'url(#' + id + '-yellow)'}
          stroke={ink.edge}
          strokeWidth="1.1"
        />
        <path d="m133 55 3 1-1 6-3-.3Z" fill="#fff3c8" />
        <path
          d="m32 60 30-4 8 4v28l-32 4-6-5Z"
          fill="#45463e"
          stroke={ink.edge}
          strokeWidth="1.4"
        />
        <path
          d="m37 62 33-3v27l-33 4Z"
          fill={'url(#' + id + '-yellow)'}
          stroke="#726141"
          strokeWidth="1"
        />
        <path d="m31 60 31-4 9 2.6-35 4.5Z" fill="#3c4140" stroke={ink.edge} strokeWidth="1" />
        <g fill="#494436">
          <path d="m41 80 5-7h4l-5 7zm7-.6 5-7h4l-5 7zm7-.8 5-7h4l-5 7Z" />
        </g>
        <path d="m38 87 31-4" stroke="#f3df90" strokeWidth="1.5" />
      </g>
      <Mileage orders={orders} />
    </ArchivePrint>
  )
}

export function ElemeCardArt(props: CardArtProps) {
  const ink = useEngravingInks()
  const id = useDieId()
  const orders = Number(props.attributes?.orders ?? 0)
  return (
    <ArchivePrint
      {...props}
      series="ELE.ME · BLUE DISPATCH"
      etchedBackdrop={false}
      ornament={<DeliveryRim orders={orders} brand="eleme" />}
    >
      {ink.defs}
      <defs>
        <linearGradient id={id + '-blue'} x1="0" x2=".86" y1=".1" y2="1">
          <stop stopColor="#c4f3ff" />
          <stop offset=".25" stopColor="#85cee8" />
          <stop offset=".52" stopColor="#4697c9" />
          <stop offset="1" stopColor="#315a86" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="currentColor" opacity=".38" strokeLinecap="round">
        <path
          d="M24 94c-9-17 2-26 18-31s53-10 87-26q15-5 25 4"
          strokeWidth=".65"
          strokeDasharray="1.7 3.5"
        />
        <path d="M24 88q-5-12 9-18m91-29 11-5M110 144h52m-18 3h13" strokeWidth=".85" />
        <path d="M130 44h18m-8 4h15m-12 5h17" strokeWidth=".65" />
        <circle cx="154" cy="41" r="2.3" strokeWidth=".9" />
      </g>
      <g strokeLinejoin="round" strokeLinecap="round">
        <Wheel x={49} y={123} edge={ink.edge} rim={ink.alloy} />
        <Wheel x={144} y={123} edge={ink.edge} rim={ink.alloy} />
        <path
          d="m144 123-25-10-17 5 2 5 34 3Z"
          fill={ink.enamel}
          stroke={ink.edge}
          strokeWidth="1.5"
        />
        <path d="m52 123 15-32-4-2-17 33Z" fill={ink.alloy} stroke={ink.edge} strokeWidth="1.3" />
        <path
          d="M30 117q17-24 37-7l-1 4q-19-12-31 6Z"
          fill={'url(#' + id + '-blue)'}
          stroke={ink.edge}
          strokeWidth="1.7"
        />
        <path
          d="m55 90 9-19 11-5 6 7-8 21q-4 11 3 17l19 1 15-17 19-8h30l5 7-7 7-15 1q-15 0-23 8l-13 12-35-.7-10-7q-5-13 0-22Z"
          fill={'url(#' + id + '-blue)'}
          stroke={ink.edge}
          strokeWidth="2.15"
        />
        <path d="m57 91 17-22-4 18-10 20-2-5Z" fill="#bce7eb" stroke={ink.edge} strokeWidth="1.2" />
        <path
          d="m61 109 5 6 37 2 17-16 24-6m-65 17 13 .5"
          stroke="#31536b"
          strokeWidth="1.9"
          fill="none"
        />
        <path
          d="M96 95q4-6 12-7l20-2q5 1 3 5l-9 3-24 4Z"
          fill="#343e4a"
          stroke={ink.edge}
          strokeWidth="1.4"
        />
        <path d="m71 68-1-8 10-5m-9 4-7-2" fill="none" stroke={ink.edge} strokeWidth="3.1" />
        <path
          d="m67 63-7-4-9 3 2 5 13 1Z"
          fill={'url(#' + id + '-blue)'}
          stroke={ink.edge}
          strokeWidth="1.4"
        />
        <path d="m51 62 2 5 3 .25-1-6Z" fill="#e7fbff" />
        <path
          d="m68 62-10-17-4 1 4 17"
          fill="#a1d5e3"
          opacity=".75"
          stroke={ink.edge}
          strokeWidth="1.25"
        />
        <path
          d="m123 63 30-6 10 5-1 25-30 4-9-5Z"
          fill="#34495e"
          stroke={ink.edge}
          strokeWidth="1.4"
        />
        <path
          d="m131 67 32-5-1 25-30 4Z"
          fill={'url(#' + id + '-blue)'}
          stroke={ink.edge}
          strokeWidth="1.2"
        />
        <path d="m122 62 32-6 10 5-33 6Z" fill="#a6dded" stroke={ink.edge} />
        <path d="m140 76 11-2 5 1-11 1.7-6 5 6-1" fill="none" stroke="#edf5e9" strokeWidth="1.6" />
        <path d="m153 89 9-1" stroke="#ffd497" strokeWidth="2" />
      </g>
      <Mileage orders={orders} />
    </ArchivePrint>
  )
}
