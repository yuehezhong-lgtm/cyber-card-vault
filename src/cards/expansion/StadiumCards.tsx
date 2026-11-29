import { useLocale } from '../../i18n/locale'
import type { CardArtProps } from '../../types/card'
import { ArchivePrint } from '../ArchivePrint'
import { PlateCaption, RimBand, useDieId } from './SportsPrint'

function Floodlight({ x, y, mirrored = false }: { x: number; y: number; mirrored?: boolean }) {
  return (
    <g transform={'translate(' + x + ' ' + y + ') scale(' + (mirrored ? -1 : 1) + ' 1)'}>
      <path d="M-2 5v24m4-24v24M-2 9l4 5-4 4 4 4-4 5" stroke="#718d86" strokeWidth="1.15" />
      <path d="M-9 1-6-5h13l3 6-2 4H-7Z" fill="#173c39" stroke="#91aaa0" strokeWidth="1.15" />
      {[0, 1, 2].map((i) => (
        <g key={i} transform={'translate(' + (i * 4.8 - 4.9) + ' -.2)'}>
          <path d="m-1.7-2.4 3.5-.2 1.1 3.8-3.9.3Z" fill="#e2ffe2" />
          <path d="m-1.2-1.1 2.1-.2" stroke="white" strokeWidth=".65" />
        </g>
      ))}
    </g>
  )
}

export function MiguSportsCardArt(props: CardArtProps) {
  const id = useDieId()
  const active = props.tier.id !== 'free'
  return (
    <ArchivePrint {...props} series="MIGU · MATCHDAY COLLECTION" etchedBackdrop={false}>
      <defs>
        <linearGradient id={id + '-seat'} x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#88a99a" />
          <stop offset=".35" stopColor="#24483f" />
          <stop offset=".65" stopColor="#16332f" />
          <stop offset="1" stopColor="#8b9b87" />
        </linearGradient>
        <linearGradient id={id + '-grass'} x1="0" y1="0" x2="1" y2=".85">
          <stop stopColor={active ? '#65b484' : '#789486'} />
          <stop offset=".45" stopColor={active ? '#157856' : '#427565'} />
          <stop offset="1" stopColor="#123f37" />
        </linearGradient>
        <linearGradient id={id + '-beam'} x1="0" y1="0" x2="0" y2="1">
          <stop stopColor="#e1ffe2" stopOpacity=".86" />
          <stop offset=".5" stopColor="#bdddc1" stopOpacity=".23" />
          <stop offset="1" stopColor="#d6f3b0" stopOpacity="0" />
        </linearGradient>
        <pattern id={id + '-turf'} width="3" height="3" patternUnits="userSpaceOnUse">
          <path
            d="m.3 2.7.9-1.5m1.1.3.6-.9"
            stroke="#e6fade"
            strokeOpacity=".28"
            strokeWidth=".38"
          />
        </pattern>
      </defs>
      <g data-feature="stadium-die" transform="translate(0 -3)" strokeLinejoin="round">
        <path
          d="m10 94 122-42q5-1.8 9 1.5l49 42.5v7l-123 45q-5 1.2-9-2L11 102Z"
          fill="#293c39"
          stroke="#89968a"
          strokeWidth="1.3"
        />
        <path
          d="m9.8 93.6 122-42q5-1.8 9 1.5l49 42.5-123 44.2q-5 1.2-9-2Z"
          fill={'url(#' + id + '-seat)'}
          stroke="#c3d0bd"
          strokeWidth="1.2"
        />
        <path
          d="m17 93.8 116.2-40.6 49.4 42.9-117.1 41.3Z"
          fill="#34594a"
          stroke="#acb4a0"
          strokeWidth=".85"
          strokeDasharray="1 1.3"
        />
        <path
          d="m25 94.8 108.4-37.5 44.4 39.6-109.6 37.5Z"
          fill="#253f32"
          stroke="#7d9d82"
          strokeWidth="2.4"
        />
        <g transform="matrix(1.01 -.344 .611 .543 28 95)">
          <rect width="104" height="67" fill={'url(#' + id + '-grass)'} />
          {Array.from({ length: 5 }, (_, i) => (
            <rect key={i} x={i * 20.8} width="10.4" height="67" fill="#c5f7bc" opacity=".12" />
          ))}
          <rect width="104" height="67" fill={'url(#' + id + '-turf)'} />
          <g fill="none" stroke="#dbf5cd" strokeWidth="1" opacity=".92">
            <rect x="2" y="2" width="100" height="63" />
            <path d="M52 2v63M2 16h15v35H2m100-35H87v35h15M2 24h6v19H2m100-19h-6v19h6" />
            <circle cx="52" cy="33.5" r="9.5" />
            <path d="M17 26q8 7.5 0 15m70-15q-8 7.5 0 15M2 5q3 0 3-3m94 0q0 3 3 3M5 65q0-3-3-3m100 0q-3 0-3 3" />
          </g>
          <g fill="#e3f8d8">
            <circle cx="52" cy="33.5" r="1.4" />
            <circle cx="12" cy="33.5" r=".8" />
            <circle cx="92" cy="33.5" r=".8" />
          </g>
        </g>
        <g stroke="#d6ddcb" strokeWidth=".85" fill="none">
          <path d="m45 111-3-5 7-2.1 3.2 4.8m104-32.5 1.2-5.3 6.2 5.5-1.3 5.6" />
        </g>
        <g stroke="#91a99b" strokeWidth=".8">
          <path d="m18 100 37 31m14 12 111-40" strokeDasharray="1.1 2.2" />
        </g>
        <g data-feature="floodlights">
          <Floodlight x={29} y={61} />
          <Floodlight x={83} y={41} />
          <Floodlight x={144} y={26} mirrored />
          <Floodlight x={177} y={62} mirrored />
        </g>
        <g className="sf-lightcones" fill={'url(#' + id + '-beam)'} opacity={active ? 0.79 : 0.5}>
          <path d="m23 62 10-2 40 54-54-4Z" />
          <path d="m79 42 9-2 44 46-51 8Z" />
          <path d="m140 26 9 2-13 69-61-10Z" />
          <path d="m173 61 9 4-26 48-43 2Z" />
        </g>
      </g>
      <PlateCaption>90′ + 04 · UNDER THE FLOODLIGHTS</PlateCaption>
    </ArchivePrint>
  )
}

const boardLines = [
  'M20 54h160',
  'M20 66h160',
  'M20 78h160',
  'M20 90h160',
  'M20 102h160',
  'M20 114h160',
  'M20 126h160',
  'M44 42v12m66-12v12m-38 0v12m76-12v12m-101 0v12m69-12v12m-38 0v12m71-12v12m-98 0v12m74-12v12m-48 0v12m72-12v12m-96 0v12m75-12v12m-51 0v12',
]
export function TencentSportsCardArt(props: CardArtProps) {
  const { t: tr } = useLocale()
  const id = useDieId()
  const premium = props.tier.id === 'super'
  const savedTeam = String(props.attributes?.team || '我的主队')
  const team = savedTeam === '我的主队' ? tr(savedTeam) : savedTeam
  return (
    <ArchivePrint
      {...props}
      series="TENCENT · HARDWOOD CLASSICS"
      etchedBackdrop={false}
      ornament={
        <RimBand variant="team" description={tr('主队应援条 {team}', { team })}>
          <i />
          {team}
          <i />
        </RimBand>
      }
    >
      <defs>
        <linearGradient id={id + '-floor'} x1="0%" y1="0%" x2="98%" y2="100%">
          <stop stopColor="#c7a77b" />
          <stop offset=".37" stopColor="#8e6346" />
          <stop offset=".78" stopColor="#70513c" />
          <stop offset="1" stopColor="#c09563" />
        </linearGradient>
        <linearGradient id={id + '-wood-glare'} x1="0%" y1="0%" x2="100%" y2="90%">
          <stop stopColor="#efe2b8" stopOpacity=".15" />
          <stop offset=".45" stopColor="#ddc6a7" stopOpacity="0" />
          <stop offset=".62" stopColor="#ffecd1" stopOpacity=".33" />
          <stop offset=".9" stopColor="#32251e" stopOpacity=".11" />
        </linearGradient>
        <radialGradient id={id + '-ball'} cx="34%" cy="22%" r="77%">
          <stop stopColor={premium ? '#ffe4a4' : '#f0b277'} />
          <stop offset=".32" stopColor={premium ? '#d69a3e' : '#d38654'} />
          <stop offset=".7" stopColor={premium ? '#9c5d24' : '#a05b38'} />
          <stop offset="1" stopColor="#4c3730" />
        </radialGradient>
        <pattern id={id + '-dots'} width="2.2" height="2.2" patternUnits="userSpaceOnUse">
          <circle cx=".8" cy=".9" r=".55" fill="#4f3226" opacity=".49" />
          <circle cx="1.3" cy="1.3" r=".3" fill="#f1ce9a" opacity=".7" />
        </pattern>
        <pattern id={id + '-grain'} width="31" height="6" patternUnits="userSpaceOnUse">
          <path
            d="M0 2q10-2 22-.4l9-.4m-22 4q9-1 18-1"
            stroke="#432d26"
            strokeWidth=".38"
            opacity=".6"
          />
        </pattern>
        <clipPath id={id + '-round'}>
          <circle cx="128" cy="90" r="30" />
        </clipPath>
      </defs>
      <g transform="rotate(-7 100 91)" strokeLinejoin="round">
        <path d="M18 43h164v85l-3 4H21l-3-3Z" fill="#453c37" stroke="#756252" strokeWidth="1.5" />
        <rect
          x="18.5"
          y="40"
          width="163"
          height="88"
          rx="2.5"
          fill={'url(#' + id + '-floor)'}
          stroke="#d4ba95"
          strokeWidth="1.1"
        />
        <g fill="none" stroke="#5d463b" strokeWidth=".8" opacity=".68">
          {boardLines.map((d) => (
            <path key={d} d={d} />
          ))}
        </g>
        <rect x="20" y="42" width="160" height="84" fill={'url(#' + id + '-grain)'} />
        <g stroke="#f3e8cc" strokeWidth="1.15" fill="none" opacity=".83">
          <rect x="24" y="46" width="151" height="76" rx=".6" />
          <path d="M99.5 46v76M24 66h23v36H24m151-36h-23v36h23M24 51q67 32 0 66" />
          <circle cx="99.5" cy="84" r="11" />
          <path d="M48 72a13 13 0 0 1 0 24" />
        </g>
        <g stroke="#faf4da" strokeWidth="1.6" fill="none" strokeLinecap="round">
          <path d="M40 104q11-24 30-16 13 5 19-17" strokeDasharray="2.5 3" />
          <path d="m84 74 5-4 2 6M50 63l5 6m0-6-5 6m17 35 5 6m0-6-5 6" />
          <circle cx="39" cy="105" r="3" />
        </g>
        <rect x="19" y="41" width="162" height="86" fill={'url(#' + id + '-wood-glare)'} />
      </g>
      <ellipse cx="130" cy="118" rx="25" ry="3.2" fill="#251c19" opacity=".38" />
      <g data-feature="amber-basketball" transform="translate(0 -1)">
        <circle
          cx="128"
          cy="90"
          r="30.6"
          fill={'url(#' + id + '-ball)'}
          stroke="#573d2f"
          strokeWidth="1.8"
        />
        <circle cx="128" cy="90" r="29.6" fill={'url(#' + id + '-dots)'} />
        <g clipPath={'url(#' + id + '-round)'} stroke="#503d31" strokeWidth="2" fill="none">
          <path d="M110 60q24 27 46 39m-55 8q26-18 48-42M98 77q26 9 33 44m-15-64q2 34 46 35" />
          <path d="M109 60q24 28 46 40m-55 8q26-18 50-43" stroke="#e2b67a" strokeWidth=".55" />
        </g>
        <path
          d="M106 76q6-11 16-12"
          fill="none"
          stroke="#fff0c8"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
      </g>
      <PlateCaption>HOME COURT · PLAYBOOK 24</PlateCaption>
    </ArchivePrint>
  )
}
