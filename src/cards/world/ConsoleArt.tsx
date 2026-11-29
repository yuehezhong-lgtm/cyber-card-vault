import type { CardArtProps } from '../../types/card'
import { ArchivePrint } from '../ArchivePrint'
import { useEngravingInks } from '../EngravingInks'
import { useDieId } from '../editions/RimTab'

const plusDie =
  'M90 43h20l4 4v19l20 .2 5 4v21l-5 4-20 .2V117l-4 4H90l-4-4V95l-20-.2-5-4v-21l5-4 20-.2V47Z'
const psShapes = [
  'M0-5.2 5.4 4.4H-5.4Z',
  'M5.3 0A5.3 5.3 0 1 1-5.3 0 5.3 5.3 0 0 1 5.3 0Z',
  'M-4.5-4.5l9 9m0-9-9 9',
  'M-4.7-4.7h9.4v9.4h-9.4Z',
]
export function PlayStationPlusCardArt(props: CardArtProps) {
  const id = useDieId()
  const ink = useEngravingInks()
  const black = props.tier.id === 'premium'
  const gold = black || props.tier.id === 'extra'
  return (
    <ArchivePrint {...props} etchedBackdrop={false} series="PLAYSTATION · SYMBOL SERIES">
      {ink.defs}
      <defs>
        <linearGradient id={id + '-die'} x1="3%" y1="4%" x2="88%" y2="96%">
          <stop stopColor={gold ? '#e3c887' : '#bbc7ce'} />
          <stop offset=".24" stopColor={gold ? '#c4a365' : '#8c9ba6'} />
          <stop offset=".44" stopColor={gold ? '#f7dba0' : '#e3e8e5'} />
          <stop offset=".67" stopColor={gold ? '#b18c52' : '#9ba5ad'} />
          <stop offset=".82" stopColor={gold ? '#8d744a' : '#717c87'} />
          <stop offset="1" stopColor={gold ? '#ebcf90' : '#c3cbcc'} />
        </linearGradient>
        <pattern
          id={id + '-cut'}
          width="3.5"
          height="3.5"
          patternUnits="userSpaceOnUse"
          patternTransform="rotate(34)"
        >
          <path d="M0 0v3.5" stroke="#3d4241" strokeOpacity=".5" strokeWidth=".47" />
        </pattern>
      </defs>
      <g data-feature="playstation-symbol-die" strokeLinejoin="round" strokeLinecap="round">
        <g fill="none" stroke="currentColor" strokeWidth=".7" opacity=".54">
          <circle cx="100" cy="81" r="57" strokeDasharray="1.1 2.6" />
          <path d="M50 47a65 65 0 0 1 93-6m5 82a65 65 0 0 1-98 1m-31-39h10m141 0h10" />
        </g>
        <g transform="rotate(-11 100 82)">
          <path
            d={plusDie}
            fill={black ? '#241f1e' : '#52545a'}
            stroke={black ? '#695840' : '#69737a'}
            strokeWidth="1.8"
            transform="translate(3 4)"
          />
          <path
            d={plusDie}
            fill={'url(#' + id + '-die)'}
            stroke={gold ? '#8c744c' : '#67757e'}
            strokeWidth="1.5"
          />
          <path
            d={plusDie}
            transform="translate(100 82) scale(.88) translate(-100 -82)"
            fill={black ? '#393434' : ink.alloy}
            stroke={gold ? '#ecd296' : '#cad4db'}
            strokeWidth="1.25"
          />
          <path
            d={plusDie}
            transform="translate(100 82) scale(.88) translate(-100 -82)"
            fill={'url(#' + id + '-cut)'}
          />
          <path
            d="M91 44h18l4 4v19l20 .2 4 3m-74 .9 4-3 20-.1V48l4-4"
            stroke={gold ? '#ffedbf' : '#f2f8f6'}
            strokeWidth="1"
            fill="none"
          />
          <g
            className="wc-ps-glyphs"
            stroke={black ? '#f2d390' : gold ? '#705737' : '#506674'}
            strokeWidth="1.13"
            fill="none"
          >
            {psShapes.map((d, i) => (
              <path
                key={d}
                d={d}
                transform={
                  'translate(' +
                  [
                    [100, 56],
                    [126.5, 81],
                    [100, 107],
                    [74, 81],
                  ][i].join(' ') +
                  ') scale(.82)'
                }
              />
            ))}
          </g>
          <circle
            cx="100"
            cy="81"
            r="8.05"
            fill="none"
            stroke={gold ? '#c0a578' : '#83939f'}
            strokeWidth=".65"
          />
          <path d="M97 81h6m-3-3v6" stroke={black ? '#e1c080' : '#657177'} strokeWidth="1" />
        </g>
        {psShapes.map((d, i) => (
          <g
            key={d}
            transform={
              'translate(' +
              [
                [57, 39],
                [155, 54],
                [151, 121],
                [50, 117],
              ][i].join(' ') +
              ')'
            }
          >
            <circle
              r="8.6"
              fill={black ? '#3d3530' : ink.edge}
              stroke={gold ? '#a78d62' : '#83959d'}
              strokeWidth=".8"
            />
            <circle
              r="7"
              fill={black ? '#242324' : '#a8b0ad'}
              stroke={gold ? '#d9be87' : '#d6ddda'}
              strokeWidth=".6"
            />
            <path
              d={d}
              transform="scale(.72)"
              stroke={black ? '#e4c786' : gold ? '#635747' : '#586a75'}
              strokeWidth="1.6"
              fill="none"
            />
          </g>
        ))}
        <g fill="none" stroke="currentColor" opacity=".37" strokeWidth=".6">
          <path d="m64 43 9 4m77 13-6 3m1 53-6-5m-81 0 7-4" strokeDasharray="1.4 1.5" />
        </g>
      </g>
      <text x="100" y="154" textAnchor="middle" className="wc-caption">
        △ ○ × □ · SYMBOL DIE Nº 080
      </text>
    </ArchivePrint>
  )
}

export function XboxGamePassCardArt(props: CardArtProps) {
  const id = useDieId()
  const active = props.tier.id !== 'none'
  const pc = props.tier.id === 'pc'
  return (
    <ArchivePrint {...props} etchedBackdrop={false} series="XBOX · ARMOUR BAY">
      <defs>
        <linearGradient id={id + '-armor'} x1="4%" y1="0%" x2="96%" y2="91%">
          <stop stopColor="#b6cbaa" />
          <stop offset=".21" stopColor="#8aa179" />
          <stop offset=".46" stopColor="#728a69" />
          <stop offset=".77" stopColor="#475d52" />
          <stop offset="1" stopColor="#849c82" />
        </linearGradient>
        <linearGradient id={id + '-visor'} x1="0%" y1="15%" x2="93%" y2="83%">
          <stop stopColor={active ? '#d6f9bc' : '#adb9a9'} />
          <stop offset=".17" stopColor={pc ? '#95dec5' : active ? '#99dc93' : '#9aa995'} />
          <stop offset=".36" stopColor={active ? '#507b60' : '#667c72'} />
          <stop offset=".52" stopColor={active ? '#a8d895' : '#97a59c'} />
          <stop offset=".8" stopColor="#435c51" />
          <stop offset="1" stopColor="#91b180" />
        </linearGradient>
        <pattern id={id + '-mesh'} width="3.5" height="3" patternUnits="userSpaceOnUse">
          <path
            d="m0 0 1.7 1.7L3.5 0m-2 3 1.1-1.1"
            stroke="#acbb9b"
            strokeWidth=".46"
            opacity=".48"
          />
        </pattern>
      </defs>
      <g data-feature="xbox-armour" strokeLinejoin="round" strokeLinecap="round">
        <g fill="none" stroke="currentColor" opacity=".45" strokeWidth=".73">
          <path
            d="m21 60 20-25h37m46 0h31l23 26m0 48-21 27h-34m-47 0H44l-22-27"
            strokeDasharray="2 2.6"
          />
          <path d="m34 88 8-13m-14 12 10-17m122 4 10 15m-5-17 10 15" />
        </g>
        <path
          d="m55 65 15-23 22-10h20l23 10 16 23 2 27-9 24-24 17-17 6-20-5-27-17-9-27Z"
          fill="#344a41"
          stroke="#657a69"
          strokeWidth="1.45"
          transform="translate(0 2.6)"
        />
        <path
          d="m53 64 17-24 22-10h20l23 10 17 24-.5 29-10 19-23 18-17 6-19-5-26-16-10-24Z"
          fill={'url(#' + id + '-armor)'}
          stroke="#4a6154"
          strokeWidth="1.5"
        />
        <path
          d="m68 54 15-14 15-4h9l16 5 15 15-23-6H89Z"
          fill="#809879"
          stroke="#c0c8aa"
          strokeWidth="1"
        />
        <path d="m75 50 15-11 8-2 4 8-14 3m19-11 11 3 12 10-16-5Z" fill="#b6c2a4" />
        <path
          d="m53 65 16-11 20-6 13 2 13-2 25 7 12 11-10 9-39 9-37-9Z"
          fill="#45584b"
          stroke="#7f977d"
          strokeWidth="1.1"
        />
        <path
          d="m60 67 18-7 13-2 11 3 12-3 15 3 13 7-8 12-22 6-10 8-11-8-23-7Z"
          fill={'url(#' + id + '-visor)'}
          stroke="#344c42"
          strokeWidth="1.4"
        />
        <path
          className="wc-visor-glint"
          d="m64 66 18-5 10-1 10 3 13-3 17 5"
          fill="none"
          stroke={active ? '#d4f2b9' : '#c3d3c5'}
          strokeWidth="1.25"
        />
        <path
          d="m57 76 12 9 16 6 8 10-6 8-14-10-13-3Zm89 0-13 10-15 5-8 10 6 8 16-9 11-7Z"
          fill="#516a5b"
          stroke="#879c81"
          strokeWidth="1"
        />
        <path d="m58 85 7 8-1 13-7-12Zm88 0-7 8 1 11 7-12Z" fill="#283d37" stroke="#60766c" />
        <path
          d="m70 105 12 6 7-2 6-12 8-4 8 4 6 12 7 2 12-7-7 14-18 11-9 3-11-3-17-11Z"
          fill={'url(#' + id + '-armor)'}
          stroke="#4d6157"
          strokeWidth="1.1"
        />
        <path d="m86 116 6-8h20l7 8-12 11H98Z" fill="#394f46" stroke="#93a389" strokeWidth="1" />
        <path d="m88 115 5-6h18l6 7-11 9h-7Z" fill={'url(#' + id + '-mesh)'} />
        <g stroke="#bbc9ae" fill="none" strokeWidth=".83">
          <path d="m55 64 16-22 16-8m47 9 15 21m-82 36 5 10 13 7m47-18-4 10-12 8M77 83l7 2m38 1 7-2" />
        </g>
        <g fill={active ? '#abe8a8' : '#8fa391'}>
          <path d="m48 83 3 .6.4 5.9-3-.7Zm104 .3 3-1-.3 5.9-3 1Z" />
        </g>
        <g opacity=".55" fill="none" stroke="currentColor" strokeWidth=".75">
          <path d="m31 123 15-9h6m95 0h8l12 8" />
        </g>
      </g>
      <text x="100" y="155" textAnchor="middle" className="wc-caption">
        {pc ? 'PC BAY / ONLINE' : active ? 'ARMOUR BAY / ONLINE' : 'ARMOUR BAY / STANDBY'}
      </text>
    </ArchivePrint>
  )
}
