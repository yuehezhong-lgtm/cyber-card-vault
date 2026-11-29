import type { CardArtProps } from '../../types/card'
import { ArchivePrint } from '../ArchivePrint'
import { useEngravingInks } from '../EngravingInks'
import { useDieId } from '../editions/RimTab'
import './StreamingStudio.css'

const ruling = [103, 108, 113, 118, 123, 128]
export function NotionCardArt(props: CardArtProps) {
  const id = useDieId(),
    ink = useEngravingInks()
  return (
    <ArchivePrint
      {...props}
      series="BLOCK STUDY · PAPER & PORCELAIN"
      etchedBackdrop={false}
      ornament={<div className="world-paper-stock" aria-hidden="true" />}
    >
      {ink.defs}
      <defs>
        <linearGradient id={id + '-paper'} x1=".06" y1=".15" x2=".95" y2=".86">
          <stop stopColor="#f6f0dc" />
          <stop offset=".49" stopColor="#e6e0cc" />
          <stop offset="1" stopColor="#d6cfb8" />
        </linearGradient>
        <linearGradient id={id + '-china'} x2=".86" y2="1">
          <stop stopColor="#f8f5e9" />
          <stop offset=".48" stopColor="#e8e6d9" />
          <stop offset="1" stopColor="#d0d0c3" />
        </linearGradient>
      </defs>
      <g transform="rotate(-9 99 101)" strokeLinejoin="round">
        <path d="M49 55h108v93H47v-90Z" stroke="#8a8779" fill="#c6c3ae" strokeWidth="1.2" />
        <path d="M46 51h111v93H46Z" stroke="#9a9785" fill="#e1ddc9" strokeWidth=".85" />
        <path
          d="M47 47h111v93H47Z"
          fill={'url(#' + id + '-paper)'}
          stroke="#716d63"
          strokeWidth="1.3"
        />
        <path d="M53 56h24m-24 4h15m63-4h19" stroke="#888579" strokeWidth=".6" />
        <g stroke="#928a77" strokeWidth=".6" opacity=".72">
          {ruling.map((y, i) => (
            <path key={y} d={'M54 ' + y + 'h' + (i % 2 ? 93 : 87)} />
          ))}
        </g>
        <g fill="none" stroke="#79786d" strokeWidth=".8">
          <rect x="55" y="77" width="4" height="4" />
          <rect x="55" y="87" width="4" height="4" />
          <path d="m55 87.8 1.6 2.3 4-4M63 79h11m-11 10h8" />
        </g>
        <path d="m146 140 12-12v12Z" fill="#bfb9a5" stroke="#97917e" strokeWidth=".72" />
      </g>
      <g transform="translate(1 -5)" strokeLinejoin="round">
        <path
          className="world-notion-shadow"
          d="m74 122 41 8 34-15-28-9Z"
          fill="#8b897b"
          opacity=".48"
        />
        <path
          d="M73 67 92 48l51 6-1 57-19 17-50-7Z"
          fill="#373b38"
          stroke="#3f413d"
          strokeWidth="1.8"
        />
        <path d="m75 67 17-16 47 5-17 16Z" fill="#f6f2e4" stroke="#494b45" strokeWidth="1.2" />
        <path d="m123 73 16-16v53l-16 14Z" fill="#bcc0b5" stroke="#56594f" strokeWidth="1.25" />
        <path
          d="m75 68 46 6v50l-46-6Z"
          fill={'url(#' + id + '-china)'}
          stroke="#454943"
          strokeWidth="1.8"
        />
        <path d="m79 72 38 5v41l-38-5Z" fill="none" stroke="#aaa99b" strokeWidth=".65" />
        <path
          d="m82 80 8 1 16 23V85l-4-1v-3l13 2v3l-4 .3v27l-6-.8-16-24v19l4 1.3v3l-13-1.7v-3l4-.2V83l-2-1Z"
          fill="#3e423f"
        />
        <g className="world-notion-edge" fill="none" stroke="#fffcf1" strokeWidth="1.4">
          <path d="m80 67 13-12 38 4M77 71v27" />
        </g>
      </g>
      <text
        x="100"
        y="165"
        textAnchor="middle"
        fill="#6b6b60"
        fontFamily="monospace"
        fontSize="6.3"
        letterSpacing="1.3"
      >
        TYPE NO. 074 / BLOCK
      </text>
    </ArchivePrint>
  )
}
