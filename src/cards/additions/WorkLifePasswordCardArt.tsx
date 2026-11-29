import type { CardArtProps } from '../../types/card'
import { ArchivePrint } from '../ArchivePrint'
import { useEngravingInks } from '../EngravingInks'
import { useDieId } from '../editions/RimTab'

const tickMarks = Array.from({ length: 60 }, (_, i) => i * 6)
export function OnePasswordCardArt(props: CardArtProps) {
  const id = useDieId(),
    ink = useEngravingInks()
  return (
    <ArchivePrint {...props} etchedBackdrop={false} series="VAULT ONE · PRECISION LOCK">
      {ink.defs}
      <defs>
        <linearGradient id={id + '-steel'} x1="0" y1=".1" x2=".92" y2=".8">
          <stop stopColor="#dce5dc" />
          <stop offset=".19" stopColor="#9faeb4" />
          <stop offset=".4" stopColor="#d7e0db" />
          <stop offset=".66" stopColor="#748894" />
          <stop offset=".81" stopColor="#566e81" />
          <stop offset="1" stopColor="#b9c5c5" />
        </linearGradient>
        <radialGradient id={id + '-disc'} cx=".36" cy=".28" r=".78">
          <stop stopColor="#8ba8b7" />
          <stop offset=".45" stopColor="#4c6c85" />
          <stop offset=".85" stopColor="#344c67" />
          <stop offset="1" stopColor="#788e9d" />
        </radialGradient>
      </defs>
      <g transform="translate(100 94)">
        <path
          d="m-43-50 86 .3 14 15v75l-13 14-90-1-12-11v-77Z"
          fill="#495c6b"
          stroke={ink.edge}
          strokeWidth="1.7"
        />
        <path
          d="M-44-46h85l11 12v71l-10 12h-84l-11-11v-70Z"
          fill="#344c63"
          stroke="#8095a1"
          strokeWidth="1.1"
        />
        <g fill="#8197a3" stroke="#bdc8c4" strokeWidth=".75">
          {[
            [-44, -34],
            [42, -34],
            [-44, 36],
            [42, 36],
          ].map(([x, y]) => (
            <g key={x + '-' + y}>
              <circle cx={x} cy={y} r="2.25" />
              <path d={'m' + (x - 1.2) + ' ' + (y + 0.65) + ' 2.3-1.3'} stroke="#4e6979" />
            </g>
          ))}
        </g>
        <circle r="43.2" fill={'url(#' + id + '-steel)'} stroke="#293e53" strokeWidth="2" />
        <circle r="39.9" fill="#2d455e" stroke="#8399a8" strokeWidth="1.25" />
        <g className="wl-lock-dial">
          <circle r="36.8" fill={'url(#' + id + '-disc)'} stroke="#bccdd0" strokeWidth=".9" />
          <g stroke="#d1dfdf" fill="none">
            {tickMarks.map((a, i) => (
              <path
                key={a}
                transform={'rotate(' + a + ')'}
                d={'M0-35v' + (i % 5 === 0 ? 5 : 2.5)}
                strokeWidth={i % 5 === 0 ? 1.2 : 0.58}
              />
            ))}
          </g>
          {[0, 10, 20, 30, 40, 50].map((v, i) => (
            <text
              key={v}
              x="0"
              y="-24"
              transform={'rotate(' + i * 60 + ')'}
              textAnchor="middle"
              fontSize="5.8"
              fill="#dde5dc"
              fontFamily="monospace"
            >
              {v}
            </text>
          ))}
          <circle r="20" fill={'url(#' + id + '-steel)'} stroke="#344e63" strokeWidth="1.5" />
          <circle r="16.6" fill="#56738a" stroke="#a9b8bc" strokeWidth=".85" />
          <path
            d="m-4-9 5-3h2v20h2v3H-5V8h3V-6l-3 2Z"
            fill="#d4dedb"
            stroke="#344d64"
            strokeWidth=".8"
          />
        </g>
        <path d="M-3.2-42.5h6.4L0-37Z" fill="#dac29a" stroke="#ebd5a3" strokeWidth=".6" />
      </g>
      <text
        x="100"
        y="160"
        textAnchor="middle"
        fill="currentColor"
        fontFamily="monospace"
        fontSize="6.3"
        letterSpacing="1.15"
      >
        PRECISION / SIXTY INDEX
      </text>
    </ArchivePrint>
  )
}
