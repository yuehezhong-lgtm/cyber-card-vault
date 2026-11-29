import type { CardArtProps } from '../../types/card'
import { ArchivePrint } from '../ArchivePrint'
import { useDieId } from '../editions/RimTab'

// Fixed ink densities and drawn hatching preserve an e-paper print at every angle.
const branches = [
  'M63 99q4-4 10-6l3-7m-4 8 9-4',
  'M70 88q4-3 7-11l5-7m-6 13 8-6 4-1',
  'M76 88q7-5 14-6l10-6m-14 7 7 1',
  'M75 90q-2-6-1-13l-3-7m3 10 3-8',
  'M70 91q-9-4-12-10m6 6-12-3',
  'M69 88l-3-10-7-6m9 12-1-10',
  'M82 78l4-6 7-4m-4 6 7-2',
  'M65 80l-9-3-4-4',
]
const foliage = [
  [50, 78, 7, 3],
  [53, 74, 5, 3],
  [58, 70, 7, 4],
  [66, 71, 8, 4],
  [69, 67, 5, 4],
  [78, 66, 7, 3.5],
  [85, 68, 8, 3],
  [92, 65, 6, 3],
  [97, 70, 6, 3.8],
  [100, 74, 6.5, 3],
  [89, 77, 7, 2.8],
  [81, 73, 7.5, 3],
  [62, 77, 6.5, 3.8],
  [55, 82, 8, 2.5],
]
export function KindleUnlimitedCardArt(props: CardArtProps) {
  const id = useDieId()
  const paid = props.tier.id === 'unlimited'
  return (
    <ArchivePrint {...props} etchedBackdrop={false} series="KINDLE · THE READING ROOM">
      <defs>
        <pattern id={id + '-dots'} width="2.5" height="2.5" patternUnits="userSpaceOnUse">
          <circle cx=".7" cy=".85" r=".37" fill="#484a41" />
          <circle cx="2.1" cy="1.9" r=".28" fill="#757568" />
        </pattern>
        <pattern id={id + '-bark'} width="3" height="3" patternUnits="userSpaceOnUse">
          <path d="m-.2 2.5 2-1.3m.8 2.7 1.1-.8" stroke="#535347" strokeWidth=".48" />
        </pattern>
      </defs>
      <g
        data-feature="kindle-paper-etch"
        data-paper-edition={paid ? 'library' : 'reader'}
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <g transform="rotate(-4 102 85)">
          <path
            d="m44 38 90-3 14 8 .5 88-91 4-14-5Z"
            fill="#b7b7a9"
            stroke="#6f7166"
            strokeWidth="1.1"
          />
          <path
            d="m45 34 91-3 10 6-1 91-91 5-10-4Z"
            fill="#dedecf"
            stroke="#838779"
            strokeWidth=".85"
          />
          <path
            d="m45 31 89-3 10 6-1 91-90 5-9-4Z"
            fill="#e7e6d8"
            stroke="#909082"
            strokeWidth=".85"
          />
          <path
            d="M44 28q-2.5 0-2.5 3v94q0 2.3 2.6 2.2l90-1q3 0 3-2.7v-91l-5-6Z"
            fill="#dedfd1"
            stroke="#696d61"
            strokeWidth="1.2"
          />
          <path d="M46 30.4h82v92H46Z" fill="#e7e7da" stroke="#adb0a0" strokeWidth=".6" />
          <path d="M48 32v89" stroke="#bbbdb0" strokeWidth=".6" />
          <text
            x="53"
            y="42"
            fill="#858777"
            fontFamily="Consolas,monospace"
            fontSize="3.7"
            letterSpacing=".6"
          >
            THE READING ROOM
          </text>
          <path d="M53 44h69" stroke="#a0a291" strokeWidth=".55" />
          <text
            x="53"
            y="55.5"
            fill="#54574c"
            fontFamily="Georgia,serif"
            fontSize="8.7"
            fontStyle="italic"
          >
            Under the tree
          </text>
          <g fill="#c6c8b8" stroke="#787c68" strokeWidth=".55">
            {foliage.map(([x, y, rx, ry], i) => (
              <ellipse
                key={x + '-' + y}
                cx={x + 2}
                cy={y + 1}
                rx={rx}
                ry={ry}
                fill={i % 3 === 0 ? '#a6aa96' : '#c5c7b6'}
              />
            ))}
          </g>
          <g opacity=".76" fill={'url(#' + id + '-dots)'}>
            {foliage.map(([x, y, rx, ry]) => (
              <ellipse key={x + '-' + y} cx={x + 2} cy={y + 1} rx={rx} ry={ry} />
            ))}
          </g>
          <g fill="none" stroke="#717665" strokeWidth=".95">
            {branches.map((d) => (
              <path key={d} d={d} />
            ))}
          </g>
          <path
            d="M58 114q4-3 6-10l2-15 4-5 2 .4-2.3 7.6-.7 9.4 3-5.2 5-4.6 2.2-.4-5.3 10.5-3.1 10q3.8 2.5 9 2.5-8.5 1.4-13-.9l-9 1.2Z"
            fill="#797d6c"
            stroke="#606454"
            strokeWidth=".65"
          />
          <path
            d="M62 113q3.4-5 4.2-9.7m4.7 8.2 3.2-10.1"
            fill="none"
            stroke="#bcbca8"
            strokeWidth=".65"
          />
          <path
            d="M52 115.4q15-3.2 38-.1 14 1 30-1.8m-65 4.5q14.8-1.8 35-.1t26.5-.2"
            stroke="#9a9d89"
            strokeWidth=".72"
            fill="none"
          />
          <g fill="#686d5e" stroke="#585d50" strokeWidth=".65">
            <circle cx="91" cy="101" r="2.7" />
            <path d="m88.7 104 3.5-.1 2.1 4.4 5.1.9 1.7 5.5-1.7.3-2.3-3.9-7.5-.6-3.6 2.7-1.4-.7Z" />
          </g>
          <path
            d="m93 104.5 3-.9 3.6-1.9-.8 3.3-2.7 1.8-2.5.5Z"
            fill="#c4c7b6"
            stroke="#797d6b"
            strokeWidth=".69"
          />
          <g stroke="#909580" fill="none" strokeWidth=".47">
            <path d="m52 109 4-1m1 6 3-1m44-.9 3-1m5 4 4.4-.7m-32-27 4-.3m18 24.7 2.8-.6" />
          </g>
          {paid && (
            <g data-feature="kindle-library-ribbon">
              <path
                d="M112 29h8.7v24.7l-4.25-3.2-4.45 3.4Z"
                fill={'url(#' + id + '-bark)'}
                stroke="#7d8171"
                strokeWidth=".66"
              />
              <path d="M114.2 33h4.1m-4.1 1.9h4.1" stroke="#727767" strokeWidth=".5" />
            </g>
          )}
          <text
            x="120.2"
            y="121"
            fill="#878b79"
            textAnchor="end"
            fontFamily="Georgia,serif"
            fontSize="3.7"
          >
            98
          </text>
        </g>
      </g>
      <text x="100" y="154" textAnchor="middle" className="desk-caption desk-paper-caption">
        ELECTROPHORETIC PRINT · 098
      </text>
    </ArchivePrint>
  )
}
