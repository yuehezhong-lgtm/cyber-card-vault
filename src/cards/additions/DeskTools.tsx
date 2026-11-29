import type { CardArtProps } from '../../types/card'
import { ArchivePrint } from '../ArchivePrint'
import { useEngravingInks } from '../EngravingInks'
import { useDieId } from '../editions/RimTab'

export function GrammarlyCardArt(props: CardArtProps) {
  const id = useDieId()
  const paid = props.tier.id === 'pro'
  return (
    <ArchivePrint
      {...props}
      etchedBackdrop={false}
      series="GRAMMARLY · THE PROOFREADER"
      ornament={
        <div className="desk-score" data-feature="grammarly-score">
          <i />
          Score <b>99%</b>
        </div>
      }
    >
      <defs>
        <linearGradient id={id + '-paper'} x1="0%" y1="20%" x2="95%" y2="85%">
          <stop stopColor="#f1efe0" />
          <stop offset=".46" stopColor="#e6e5d7" />
          <stop offset="1" stopColor="#bbc9ba" />
        </linearGradient>
        <linearGradient id={id + '-lacquer'} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop stopColor="#abc9ac" />
          <stop offset=".21" stopColor={paid ? '#4f9e78' : '#7ca691'} />
          <stop offset=".52" stopColor="#376d5b" />
          <stop offset=".79" stopColor="#75a48e" />
          <stop offset="1" stopColor="#355e51" />
        </linearGradient>
        <linearGradient id={id + '-nib'} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop stopColor="#c2b687" />
          <stop offset=".28" stopColor="#ebe0b2" />
          <stop offset=".55" stopColor="#a18e65" />
          <stop offset="1" stopColor="#e5d2a0" />
        </linearGradient>
      </defs>
      <g fill="none" stroke="currentColor" strokeWidth=".65" opacity=".42">
        <path d="M16 85h18m-10-9v18m129-49h18m-9-7v15M32 132l16 7h110" strokeDasharray="1.6 2.7" />
      </g>
      <g data-feature="grammarly-proofsheet" strokeLinejoin="round" strokeLinecap="round">
        <g transform="rotate(-7 90 86)">
          <path d="m54 30 79 3 8 9-1 94-87-3Z" fill="#bbc5b3" stroke="#7b9183" strokeWidth="1.3" />
          <path d="m52 30 77 1 9 9-1 93-87-1Z" fill="#ced4c2" stroke="#8a9d8d" strokeWidth="1" />
          <path
            d="M50 28h76l9 10v91H50Z"
            fill={'url(#' + id + '-paper)'}
            stroke="#778b7c"
            strokeWidth="1.2"
          />
          <path d="m126 28-.4 11 9.4-1" fill="#c2cbba" stroke="#96a797" strokeWidth=".8" />
          <path d="M57 34v87" stroke="#99b1a1" strokeWidth=".75" />
          <text
            x="63"
            y="47"
            fill="#3c6857"
            fontFamily="Georgia,serif"
            fontWeight="bold"
            fontSize="10"
          >
            Proof no. 99
          </text>
          <path d="M63 51h60" fill="none" stroke="#8bad9a" strokeWidth=".7" />
          <g stroke="#879d8b" strokeWidth="1.3" opacity=".9">
            <path d="M63 59h19m4 0h29m-52 7h13m4 0h29m4 0h11m-61 7h25m4 0h24m-53 7h12m5 0h33m-50 7h28m3 0h30m-61 7h13m4 0h26m-43 7h24" />
          </g>
          <g className="desk-proof-ink" fill="none" stroke="#477d64" strokeWidth=".91">
            <path d="m78 68 4-5 5 5m5 8q5-2 12 0m-26 9 8-5m-5-.7 4.5 5.4M112 70q8 3 10-3l2 3.2" />
          </g>
          <g transform="translate(115 110) rotate(-8)" fill="none" stroke="#628966">
            <circle r="10.7" strokeDasharray=".7 1.2" />
            <circle r="8.8" strokeWidth=".7" />
            <path d="m-5 .3 3.5 3.3 7.2-7.5" strokeWidth="1.7" />
          </g>
          <text
            x="63"
            y="120"
            fontFamily="Consolas,monospace"
            fontSize="3.8"
            letterSpacing=".7"
            fill="#789584"
          >
            EDITOR'S PROOF
          </text>
        </g>
        <g transform="rotate(29 140 83)">
          <path
            d="M136 45q.1-4 4-4 4.1 0 4.1 4v56l-3.8 13.6-4.4-13.6Z"
            fill="#416d5c"
            stroke="#4d6a5b"
            strokeWidth="1.2"
          />
          <path
            d="M135 43q.1-4 4-4 4.1 0 4.1 4v55.8h-8.3Z"
            fill={'url(#' + id + '-lacquer)'}
            stroke="#4d6c5e"
            strokeWidth="1.1"
          />
          <path
            d="m135 94 8.3.3-.4 4.6-3.6 14-4.3-14Z"
            fill={'url(#' + id + '-nib)'}
            stroke="#877a58"
            strokeWidth=".8"
          />
          <path
            d="m139.4 102 .1 9.7m-1.7-10.2 1.5-1.7 1.4 1.8-1.3 1.8Z"
            stroke="#615a47"
            fill="none"
            strokeWidth=".65"
          />
          <path d="M136 48h5m-4-5v39" stroke="#c3d8b6" strokeWidth=".8" />
          <path d="M136 87h6m-6 2h6" stroke="#dfd1a2" strokeWidth=".9" />
        </g>
      </g>
      <text x="100" y="154" className="desk-caption" textAnchor="middle">
        COPY DESK · IMPRESSION 092
      </text>
    </ArchivePrint>
  )
}

const commandKey =
  'M-4-4h8v8h-8Zm0 0h-2.7a2.7 2.7 0 1 1 2.7-2.7Zm8 0v-2.7A2.7 2.7 0 1 1 6.7-4Zm0 8h2.7A2.7 2.7 0 1 1 4 6.7Zm-8 0v2.7A2.7 2.7 0 1 1-6.7 4Z'
export function RaycastCardArt(props: CardArtProps) {
  const id = useDieId()
  const active = props.tier.id !== 'free'
  return (
    <ArchivePrint {...props} etchedBackdrop={false} series="RAYCAST · COMMAND DECK">
      <defs>
        <linearGradient id={id + '-graphite'} x1="3%" y1="2%" x2="93%" y2="96%">
          <stop stopColor="#7a7a7d" />
          <stop offset=".19" stopColor="#50545b" />
          <stop offset=".53" stopColor="#383b43" />
          <stop offset=".83" stopColor="#242a31" />
          <stop offset="1" stopColor="#606267" />
        </linearGradient>
        <linearGradient id={id + '-red'} x1="3%" y1="0%" x2="94%" y2="95%">
          <stop stopColor="#f1a28d" />
          <stop offset=".27" stopColor="#d7775e" />
          <stop offset=".58" stopColor="#a75245" />
          <stop offset="1" stopColor="#744441" />
        </linearGradient>
      </defs>
      <g
        data-feature="raycast-shortcut"
        aria-label="⌘ + Space"
        strokeLinejoin="round"
        strokeLinecap="round"
      >
        <g fill="none" stroke="currentColor" opacity=".45" strokeWidth=".7">
          <path d="m22 81 65-40 70-3 19 10m-13 74-17 12H80l-44-8" strokeDasharray="1.4 2.8" />
          <path d="m26 75 21-12m91 73h20l12-9" />
        </g>
        <path
          d="m23 109 41-27 112 7v9l-41 29-111-9Z"
          fill="#32363f"
          stroke="#777977"
          strokeWidth="1.1"
        />
        <path
          d="m23 109 41-26 112 6-41 29Z"
          fill={'url(#' + id + '-graphite)'}
          stroke="#96908b"
          strokeWidth="1.3"
        />
        <path d="m30 110 36-22 98 4-32 21Z" fill="#4f4548" stroke="#b27465" strokeWidth="1" />
        <path
          d="m37 109 31-19 86 4-26 16Z"
          fill="none"
          stroke={active ? '#e69a80' : '#ad8378'}
          strokeWidth=".85"
          strokeDasharray="3.4 1.7"
        />
        <g className="desk-shortcut-lift">
          <g transform="translate(24 0)">
            <path
              d="m10 73 26-17 26 4-2 15-24 19-27-7Z"
              fill="#47434a"
              stroke="#7d7272"
              strokeWidth="1.2"
            />
            <path
              d="m12 70 24-16 25 4-3 14-23 17-25-7Z"
              fill={'url(#' + id + '-red)'}
              stroke="#ae7e72"
              strokeWidth="1.4"
            />
            <path
              d="m16 68 21-13 21 3-2 8-21 15-21-6Z"
              fill="#626068"
              stroke="#d29b88"
              strokeWidth="1"
            />
            <path
              d={commandKey}
              transform="matrix(.89 -.38 .45 .67 36 66.5)"
              fill="none"
              stroke="#f7e4d1"
              strokeWidth="1.6"
            />
            <path d="m12 80 22 6 23-16" stroke="#f0a285" strokeWidth="1.2" fill="none" />
          </g>
          <g transform="translate(4 -1)">
            <path
              d="m83 84 25-18 54 5-4 15-25 19-51-7Z"
              fill="#44464e"
              stroke="#63656b"
              strokeWidth="1.2"
            />
            <path
              d="m84 81 24-17 53 5-5 14-24 18-50-7Z"
              fill={'url(#' + id + '-graphite)'}
              stroke="#8a8685"
              strokeWidth="1.4"
            />
            <path
              d="m90 78 19-13 48 4-4 8-22 16-44-5Z"
              fill="#55575e"
              stroke="#a99a92"
              strokeWidth="1"
            />
            <text
              transform="matrix(1 .11 -.58 .64 122 82)"
              textAnchor="middle"
              fill="#ece3d2"
              fontFamily="Consolas,monospace"
              fontWeight="bold"
              fontSize="7.1"
              letterSpacing="1"
            >
              SPACE
            </text>
            <path d="m86 92 45 7 23-17" fill="none" stroke="#c67f66" strokeWidth="1" />
          </g>
          <path d="m82 73 5 .4m-2.5-3.1v5.1" stroke="#e9c7ad" strokeWidth="1.25" fill="none" />
        </g>
        <g transform="translate(57 117)" stroke="#ce8b73" strokeWidth="1.05">
          <path d="m0 0 8-5m-2 5 8-5m-2 5 8-5" />
        </g>
        <g opacity=".6" stroke="#bd8e7c" strokeWidth=".75">
          <path d="m152 49 10-7m-7 8 10-7m-7 8 10-7" />
        </g>
      </g>
      <text x="100" y="154" className="desk-caption" textAnchor="middle">
        COMMAND + SPACE · 093
      </text>
    </ArchivePrint>
  )
}

export function SetappCardArt(props: CardArtProps) {
  const id = useDieId()
  const ink = useEngravingInks()
  const gold = props.tier.id === 'personal'
  const stamp = 'M-9-3-3-9h8l-5 5h-3l-1 1h5l4 4-6 6h-9l4.5-4.5H-5l1.8-1.5h-4Z'
  return (
    <ArchivePrint {...props} etchedBackdrop={false} series="SETAPP · THE APP CABINET">
      {ink.defs}
      <defs>
        <linearGradient id={id + '-case'} x1="0%" y1="0%" x2="92%" y2="100%">
          <stop stopColor="#f0deaf" />
          <stop offset=".25" stopColor={gold ? '#d5b77c' : '#bdae8a'} />
          <stop offset=".49" stopColor="#e8d6aa" />
          <stop offset=".79" stopColor="#998365" />
          <stop offset="1" stopColor="#c8af86" />
        </linearGradient>
      </defs>
      <g data-feature="setapp-library" strokeLinejoin="round" strokeLinecap="round">
        <g stroke="currentColor" fill="none" opacity=".46" strokeWidth=".65">
          <path d="m21 87 13-8m110-44 20 12m-19 91H52l-17-10" strokeDasharray="1.4 2.5" />
          <circle cx="153" cy="50" r="1.7" />
        </g>
        <g transform="rotate(-6 100 85)">
          <path
            d="m37 77 24-26 82-3 19 24v33l-22 22-85 .7-20-21Z"
            fill="#8f7c60"
            stroke="#766a56"
            strokeWidth="1.55"
          />
          <path
            d="m37 78 23-29 84-2 20 24-24 25-85 .5Z"
            fill={'url(#' + id + '-case)'}
            stroke="#93855e"
            strokeWidth="1.4"
          />
          <path
            d="m46 77 18-21 75-1 15 17-18 17-78 .8Z"
            fill="#6d655a"
            stroke="#f1deaa"
            strokeWidth="1.1"
          />
          <g className="desk-software-drawers">
            {[0, 1, 2].map((i) => (
              <g key={i} transform={'translate(' + i * 21 + ' ' + -i * 1.2 + ')'}>
                <path
                  d="m64 65 10-11 14 1 4 5-12 12-14-.5Z"
                  fill={ink.alloy}
                  stroke="#827761"
                  strokeWidth=".85"
                />
                <path
                  d="m67 64 8-8 11 1 2.5 2.5-9 9-10-.6Z"
                  fill={i === 1 ? '#b29c76' : '#b9b5a0'}
                />
                {i === 0 ? (
                  <path d="m73 62 4-3 3 1-4 4Z" fill="none" stroke="#6a665a" strokeWidth="1" />
                ) : i === 1 ? (
                  <path d="m73 62 2-3 3 1m-1 4 4-3" fill="none" stroke="#655742" strokeWidth="1" />
                ) : (
                  <circle cx="76" cy="61.5" r="2.2" stroke="#647165" strokeWidth=".85" />
                )}
              </g>
            ))}
          </g>
          <path
            d="m38 76 18 18 83-.6 23-22-2 11-20 25-85 1.6-18-19Z"
            fill={'url(#' + id + '-case)'}
            stroke="#9b8966"
            strokeWidth="1.4"
          />
          <path
            d="m38 93 17 17 85-1 20-23-1.6 16-19 22-81.5 1.4-19-17Z"
            fill={'url(#' + id + '-case)'}
            stroke="#8f7a59"
            strokeWidth="1.2"
          />
          <path d="m57 99 79-1.2m-79 18.7 79-1.6" stroke="#f2e2bb" strokeWidth="1" fill="none" />
          <path
            d="m83 100.4 22-.6-.2 4.8-22 .6Zm0 15.4 21-.4v3.7l-21 .6Z"
            fill="#796d59"
            stroke="#dfcc9e"
            strokeWidth=".75"
          />
          <g transform="translate(131 73) scale(.7)">
            <path d={stamp} fill="#e9d39c" stroke="#92815d" strokeWidth=".7" />
          </g>
        </g>
      </g>
      <text x="100" y="155" className="desk-caption" textAnchor="middle">
        THE SOFTWARE CABINET · 094
      </text>
    </ArchivePrint>
  )
}
