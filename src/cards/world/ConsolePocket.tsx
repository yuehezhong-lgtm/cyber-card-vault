import { useLocale } from '../../i18n/locale'
import type { CardArtProps } from '../../types/card'
import { ArchivePrint } from '../ArchivePrint'
import { useEngravingInks } from '../EngravingInks'
import { useDieId } from '../editions/RimTab'

const coinCut = 'M-3-8h6v1h2v2h1v2h1v6H6v2H5v2H3v1h-6V7h-2V5h-1V3h-1v-6h1v-2h1v-2h2Z'
function GameCoin({
  x,
  y,
  scale = 1,
  metal,
  shadow = false,
}: {
  x: number
  y: number
  scale?: number
  metal: string
  shadow?: boolean
}) {
  return (
    <g transform={'translate(' + x + ' ' + y + ') scale(' + scale + ')'} strokeLinejoin="miter">
      <path
        d={coinCut}
        transform="translate(1.2 1)"
        fill={shadow ? '#6b7171' : '#9c703a'}
        stroke="#725b42"
        strokeWidth=".52"
      />
      <path d={coinCut} fill={metal} stroke={shadow ? '#858e8c' : '#b38e4d'} strokeWidth=".55" />
      <path
        d="M-2-6h4v1h2v3h.8V3H4v2H2v1h-4V5h-2V3h-.8v-6h1v-2H-2Z"
        fill="none"
        stroke={shadow ? '#c5d2cb' : '#ffe5a1'}
        strokeWidth=".72"
      />
      <path d="M-1.3-4.8h2.5v9.6h-2.5Z" fill={shadow ? '#7c898b' : '#ae8647'} />
      <path d="M-1.3-4.6v9" stroke={shadow ? '#dde3db' : '#ffecae'} strokeWidth=".65" />
    </g>
  )
}
export function SwitchOnlineCardArt(props: CardArtProps) {
  const id = useDieId()
  const ink = useEngravingInks()
  const active = props.tier.id !== 'none'
  const family = props.tier.id.startsWith('family')
  const expansion = props.tier.id.includes('expansion')
  const coinMetal = active ? 'url(#' + id + '-coin)' : ink.alloy
  return (
    <ArchivePrint {...props} etchedBackdrop={false} series="NINTENDO · 8-BIT COIN CABINET">
      {ink.defs}
      <defs>
        <linearGradient id={id + '-red'} x1="1%" y1="4%" x2="95%" y2="94%">
          <stop stopColor="#ffa79b" />
          <stop offset=".21" stopColor="#eb6458" />
          <stop offset=".45" stopColor="#d74742" />
          <stop offset=".76" stopColor="#923f42" />
          <stop offset="1" stopColor="#e47564" />
        </linearGradient>
        <linearGradient id={id + '-coin'} x1="6%" y1="8%" x2="90%" y2="95%">
          <stop stopColor="#f9e8a0" />
          <stop offset=".25" stopColor="#dcb26a" />
          <stop offset=".54" stopColor="#f7d689" />
          <stop offset=".81" stopColor="#ba8c4e" />
          <stop offset="1" stopColor="#deb96c" />
        </linearGradient>
        <pattern id={id + '-lcd'} width="3" height="3" patternUnits="userSpaceOnUse">
          <path d="M.3 2.7h2.4V.4" stroke="#6d8075" strokeWidth=".45" opacity=".4" />
        </pattern>
      </defs>
      <g data-feature="nintendo-pixel-coin" strokeLinejoin="round" strokeLinecap="round">
        <g fill="none" stroke="currentColor" opacity=".43" strokeWidth=".75">
          <path
            d="M18 105h8V93h9V81h8M154 127h10v-10h10v-10h7M65 40h11v-7h8m50-5h7v7h7"
            strokeDasharray="2 2"
          />
        </g>
        <g transform="rotate(-7 99 90)">
          <path
            d="M47 52q-13 .2-15 14l-2 39q0 15 14 17h109q15-.2 16-15l.7-41q0-13-15-14Z"
            fill="#704848"
            stroke="#896057"
            strokeWidth="1.55"
            transform="translate(0 4)"
          />
          <path
            d="M47 51q-13 .2-15 14l-2 39q0 15 14 17h109q15-.2 16-15l.7-41q0-13-15-14Z"
            fill={'url(#' + id + '-red)'}
            stroke="#875e54"
            strokeWidth="1.6"
          />
          <path d="m51 53-2 65m97-65-1 66" stroke="#8c544d" strokeWidth="1.4" />
          <rect
            x="53"
            y="55"
            width="90"
            height="62"
            rx="2.7"
            fill="#353f43"
            stroke="#93786a"
            strokeWidth="1.05"
          />
          <rect
            x="57"
            y="59"
            width="82"
            height="53"
            rx="1.1"
            fill="#b9c7b0"
            stroke="#243c3f"
            strokeWidth="1.35"
          />
          <rect x="57" y="59" width="82" height="53" fill={'url(#' + id + '-lcd)'} />
          <path d="M58 102h9V94h8v9h8v2h29v-8h7v-5h6v8h13v12H58Z" fill="#7f9688" opacity=".82" />
          <path d="M58 105h13v-4h5v5h24v-5h6v6h32v5H58Z" fill="#617c71" opacity=".77" />
          <path d="M61 73h7v-3h5v3h5v2H61Zm59 6h6v-2h4v1h4v2h-14Z" fill="#d6dccc" />
          <g className="wc-coin-hop">
            <GameCoin x={98} y={83} scale={1.93} metal={coinMetal} shadow={!active} />
          </g>
          {expansion && (
            <g data-feature="switch-extra-coins">
              <GameCoin x={73} y={89} scale={0.58} metal={coinMetal} />
              <GameCoin x={125} y={85} scale={0.55} metal={coinMetal} />
            </g>
          )}
          <g fill="#8e594f" stroke="#ddb8a2" strokeWidth=".65">
            <circle cx="41" cy="75" r="5.2" />
            <circle cx="155.5" cy="97" r="5.1" />
          </g>
          <g fill="#624c48" stroke="#996c5d" strokeWidth=".6">
            <circle cx="40.5" cy="74.8" r="3.6" />
            <circle cx="155.4" cy="96.7" r="3.4" />
          </g>
          <path
            d="M39 89h2.7v3.3h3.5V95h-3.5v3.4H39V95h-3.6v-2.7H39Z"
            fill="#835549"
            stroke="#dcb09b"
            strokeWidth=".6"
          />
          {[
            [156, 69],
            [160, 73],
            [152, 73],
            [156, 77],
          ].map(([x, y]) => (
            <circle
              key={x + '-' + y}
              cx={x}
              cy={y}
              r="1.65"
              fill="#8a584d"
              stroke="#deb7a1"
              strokeWidth=".47"
            />
          ))}
          <g fill="#c5a38e">
            <circle cx="36" cy="108" r=".75" />
            <circle cx="40" cy="108" r=".75" />
            <circle cx="44" cy="108" r=".75" />
            <path d="M151 58h7v.9h-7Z" />
          </g>
          <path
            d="m47 55-4 .1q-6 2-7 8m111-8h6q6 .7 8.3 5"
            stroke="#f2ceaf"
            strokeWidth="1"
            fill="none"
          />
        </g>
        <g className="wc-pixel-spark" fill={active ? '#e7bc6c' : '#90a09d'}>
          <path d="M111 32h3v4h4v3h-4v4h-3v-4h-4v-3h4Zm16 4h2v2h2v2h-2v2h-2v-2h-2v-2h2Z" />
        </g>
        <g stroke="currentColor" opacity=".5" strokeWidth=".75" fill="none">
          <path d="M49 135h102m-88 3h51" strokeDasharray="2 2" />
        </g>
      </g>
      <text x="100" y="154" textAnchor="middle" className="wc-caption">
        {family
          ? 'FAMILY PLAY / 01–08'
          : expansion
            ? 'EXPANSION PACK / 8-BIT'
            : 'PLAYER ONE / 8-BIT'}
      </text>
    </ArchivePrint>
  )
}

function StreakFlame({ lit }: { lit: boolean }) {
  const id = useDieId()
  return (
    <g data-feature="duolingo-flame" data-lit={lit} transform="translate(143 109)">
      <defs>
        <linearGradient id={id} x1="14%" y1="91%" x2="86%" y2="5%">
          <stop stopColor={lit ? '#d87b4f' : '#74857f'} />
          <stop offset=".42" stopColor={lit ? '#ed9a59' : '#98a49b'} />
          <stop offset=".77" stopColor={lit ? '#f5c178' : '#b1bba8'} />
          <stop offset="1" stopColor={lit ? '#ffe0a4' : '#cbd0ba'} />
        </linearGradient>
      </defs>
      <g className={lit ? 'wc-flame-live' : undefined}>
        <path
          d="M-3-22c5 9 1 13 3 17 4.5-2 6-5 7-9 4 3.4 9 9.9 8.4 17.7-.8 9-8.5 14-16.2 14-8.9 0-15.5-6-15.2-14.3.2-5.7 3.4-10.4 6.5-14.1.5 3.6.8 5.7 2.8 7.2C-8.5-11-3.5-15.2-3-22Z"
          fill={'url(#' + id + ')'}
          stroke={lit ? '#aa784f' : '#788578'}
          strokeWidth="1.2"
        />
        <path
          d="M0-2c2.3 4.1 1.7 6.4 2.2 7.7 1.9-1 3-2.2 3.5-3.8 2.4 2.8 3.2 6.2 1.5 9.3-1.4 2.5-4.1 3.9-7 3.8-4.6-.2-7.4-3-7-6.9.1-2.5 1.3-4.2 2.8-6 .3 1.6.4 2.4 1.3 3.3C-2.8 2.5-.5.5 0-2Z"
          fill={lit ? '#f9d790' : '#c2c9b6'}
        />
        <path d="m-9 12 2 1" stroke={lit ? '#ffe6b5' : '#d4d8ca'} strokeWidth=".8" fill="none" />
      </g>
    </g>
  )
}
export function DuolingoCardArt(props: CardArtProps) {
  const { t: tr } = useLocale()
  const id = useDieId()
  const days = Number(props.attributes?.streak ?? 0)
  const lit = days > 0
  return (
    <ArchivePrint
      {...props}
      etchedBackdrop={false}
      series="DUOLINGO · STREAK KEEPER"
      ornament={
        <div
          className={'wc-streak-tab' + (lit ? ' lit' : '')}
          data-rim="duolingo-streak"
          title={tr('连续打卡 {days} 天', { days })}
        >
          {tr('连胜 {days} 天', { days: days.toLocaleString('en-US') })}
        </div>
      }
    >
      <defs>
        <linearGradient id={id + '-leaf'} x1="1%" y1="8%" x2="89%" y2="95%">
          <stop stopColor="#d7eda6" />
          <stop offset=".22" stopColor="#a5d767" />
          <stop offset=".48" stopColor="#85c454" />
          <stop offset=".78" stopColor="#5e9950" />
          <stop offset="1" stopColor="#b2d476" />
        </linearGradient>
        <linearGradient id={id + '-face'} x1="1%" y1="4%" x2="83%" y2="92%">
          <stop stopColor="#f5edd0" />
          <stop offset=".44" stopColor="#e4e7cb" />
          <stop offset="1" stopColor="#c1d0b0" />
        </linearGradient>
        <linearGradient id={id + '-beak'} x1="0%" y1="0%" x2="100%" y2="95%">
          <stop stopColor="#ffe0a0" />
          <stop offset=".45" stopColor="#e6b074" />
          <stop offset="1" stopColor="#b67d50" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="currentColor" opacity=".45" strokeWidth=".7">
        <path
          d="M27 100a65 65 0 0 1 19-50m4-4a77 77 0 0 1 89-7m26 31a62 62 0 0 1 1 30"
          strokeDasharray="1.2 2.5"
        />
        <path d="M32 111h10m-5-5v10m115-67h6m-3-3v6" />
      </g>
      <g
        data-feature="duolingo-owl"
        strokeLinejoin="round"
        strokeLinecap="round"
        transform="translate(-5 0)"
      >
        <g fill={'url(#' + id + '-beak)'} stroke="#ad926a" strokeWidth="1">
          <path d="M75 119q-5 4-8 8-1.2 3.6 5 2l4-2q1.4 4 6 1l5-7Zm31 0 5 8q3.4 3.7 6 0l4 1q6 1 4-3l-7-6Z" />
        </g>
        <path
          d="M53 47q0-11 6-16l15 10q10-3 22-2 15-.7 27 2l15-10q4 7 2 18l-1 28q6 13 5 23-1 15-15 21-14 8-33 8-25 0-39-11-9-7-8-19 0-10 5-23Z"
          fill="#78995f"
          stroke="#68855e"
          strokeWidth="1.6"
          transform="translate(1 2)"
        />
        <path
          d="M53 45q0-10 6-16l15 11q10-3 22-2 15-.8 27 2l15-11q4 7 2 18l-1 28q6 13 5 23-1 15-15 21-14 8-33 8-25 0-39-11-9-7-8-19 0-10 5-23Z"
          fill={'url(#' + id + '-leaf)'}
          stroke="#6c895e"
          strokeWidth="1.5"
        />
        <path d="m58 40 1-6 14 10 18 .3-15 5Zm78 .2-1-6-13 10-15 .1 12 5Z" fill="#b7d089" />
        <path
          d="M67 56q9-10 22-7l9 3 8-3q14-3 22 8 5 8 4 18-1 17-14 20-13 3-21-6-9 9-22 6-12-3-14-17-2-13 6-22Z"
          fill="#86ab69"
          stroke="#779963"
          strokeWidth=".85"
        />
        <ellipse
          cx="82"
          cy="73"
          rx="14"
          ry="17"
          fill={'url(#' + id + '-face)'}
          stroke="#88a36f"
          strokeWidth="1.3"
        />
        <ellipse
          cx="111.5"
          cy="73"
          rx="14"
          ry="17"
          fill={'url(#' + id + '-face)'}
          stroke="#88a36f"
          strokeWidth="1.3"
        />
        <g className="wc-duo-eyes">
          <ellipse cx="85" cy="75" rx="5.5" ry="7.1" fill="#465951" />
          <ellipse cx="108.3" cy="75" rx="5.5" ry="7.1" fill="#465951" />
          <circle cx="84" cy="72.3" r="1.8" fill="#e6eada" />
          <circle cx="107.2" cy="72.3" r="1.8" fill="#e6eada" />
        </g>
        <path
          d="M90 87q6-7.6 12-.5l-3.8 5.3q-1.9 1.4-3.8-.1Z"
          fill={'url(#' + id + '-beak)'}
          stroke="#b79861"
          strokeWidth=".8"
        />
        <path
          d="M48 93q-6-8-9-5-5 4-2 11 6 13 21 15 7 .4 4-6Zm93-4q6-12 11-9 5 4 1 13-4 12-13 15l-4-5Z"
          fill={'url(#' + id + '-leaf)'}
          stroke="#739463"
          strokeWidth="1.2"
        />
        <g fill="#b8d58a" opacity=".85">
          <path d="M78 102q4 3 8 .1-2 7-7.6 4Zm14 0q4 3 8 .1-2 7-7.6 4Zm15 0q4 3 8 .1-2 7-7.6 4Zm-22 8q4 3 8 .1-2 7-7.6 4Zm15 0q4 3 8 .1-2 7-7.6 4Z" />
        </g>
        <path d="M54 53q1-8 4-13m65 6 11-9" fill="none" stroke="#d8e9a5" strokeWidth="1" />
      </g>
      <StreakFlame lit={lit} />
      <text x="100" y="155" textAnchor="middle" className="wc-caption">
        STREAK KEEPER · 083
      </text>
    </ArchivePrint>
  )
}
