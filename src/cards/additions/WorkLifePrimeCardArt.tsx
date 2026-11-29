import type { CardArtProps } from '../../types/card'
import { ArchivePrint } from '../ArchivePrint'
import { useEngravingInks } from '../EngravingInks'
import { useDieId } from '../editions/RimTab'

const smile = 'M60 103q17 23 49 18 12-2 22-9'
export function PrimeCardArt(props: CardArtProps) {
  const id = useDieId(),
    ink = useEngravingInks()
  return (
    <ArchivePrint {...props} etchedBackdrop={false} series="PRIME · DISPATCH LABEL">
      {ink.defs}
      <defs>
        <linearGradient id={id + '-front'} x2="1" y2="1">
          <stop stopColor="#ead1aa" />
          <stop offset=".56" stopColor="#c5a47f" />
          <stop offset="1" stopColor="#a78265" />
        </linearGradient>
        <linearGradient id={id + '-blue'} x2="1" y2="1">
          <stop stopColor="#547e98" />
          <stop offset=".54" stopColor="#2c5069" />
          <stop offset="1" stopColor="#233c55" />
        </linearGradient>
        <pattern id={id + '-fibers'} width="4.1" height="4.1" patternUnits="userSpaceOnUse">
          <path d="m.4 3.3 1-.5m1.3-2 1-.4" stroke="#756447" strokeWidth=".46" opacity=".33" />
        </pattern>
        <mask id={id + '-smile'}>
          <path d={smile} fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" />
        </mask>
      </defs>
      <g fill="none" stroke="#7997a0" strokeWidth=".7" opacity=".65">
        <path d="M22 100q11-14 41-18m74 61q26-3 43-19m-146 5q10 15 47 19" strokeDasharray="2 2.7" />
        <ellipse cx="102" cy="148" rx="58" ry="7" strokeDasharray="1 3" />
      </g>
      <g strokeLinejoin="round">
        <path
          d="m43 66 50-22 64 24-27 65-29 14-56-20Z"
          fill="#836f62"
          stroke={ink.edge}
          strokeWidth="1.9"
        />
        <path d="m43 66 49-23 65 23-53 26Z" fill="#ddc3a0" stroke="#9b886b" strokeWidth="1.2" />
        <path
          d="m43 66 61 26-2 54-56-21Z"
          fill={'url(#' + id + '-front)'}
          stroke="#91785e"
          strokeWidth="1.15"
        />
        <path
          d="m104 92 53-26-4 54-51 26Z"
          fill={'url(#' + id + '-blue)'}
          stroke="#657d89"
          strokeWidth="1.25"
        />
        <path d="m43 66 61 26-2 54-56-21Z" fill={'url(#' + id + '-fibers)'} />
        <path d="m65 55 13-6 65 24-13 6Z" fill="#315369" stroke="#57798a" strokeWidth="1" />
        <path d="m129 80 14-7-2 15-13 7Z" fill="#41657a" stroke="#7594a0" strokeWidth=".7" />
        <path d="m55 75 19 8v13l-19-8Z" fill="#ece0bf" stroke="#aa9c83" strokeWidth=".66" />
        <g stroke="#6a7069" strokeWidth=".7">
          {[0, 1, 2, 3, 4].map((i) => (
            <path key={i} d={'m' + (58 + i * 2.7) + ' ' + (78 + i * 1.14) + ' .1 6'} />
          ))}
        </g>
        <path d={smile} fill="none" stroke="#6e6147" strokeWidth="4.1" strokeLinecap="round" />
        <path d={smile} fill="none" stroke="#e7ad61" strokeWidth="2.45" strokeLinecap="round" />
        <path
          d="M124 111q5-4 11-3 1 5-5 12l1-8Z"
          fill="#e9af67"
          stroke="#986c4d"
          strokeWidth=".65"
        />
        <g mask={'url(#' + id + '-smile)'}>
          <g className="wl-prime-smile">
            <path d="m92 104 12 2-4 27-12-3Z" fill="#fff2b7" />
          </g>
        </g>
        <path
          d="m48 123 49 17m11-3 41-21m2-28-1 17"
          stroke="#e7d5b2"
          opacity=".64"
          strokeWidth=".75"
        />
      </g>
    </ArchivePrint>
  )
}
