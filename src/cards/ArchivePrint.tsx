import { useId } from 'react'
import type { ReactNode } from 'react'
import type { CardArtProps } from '../types/card'
import { surfaceName } from '../types/card'

// Shared typography and mounting area; each software card supplies its own engraving.
export function ArchivePrint({
  card,
  tier,
  price,
  children,
  series,
  ornament,
  etchedBackdrop = true,
}: CardArtProps & {
  children: ReactNode
  series: string
  ornament?: ReactNode
  etchedBackdrop?: boolean
}) {
  const id = useId().replace(/:/g, '')
  return (
    <>
      {tier.material !== 'silver' && <div className="print-tint" aria-hidden="true" />}
      <div className="card-engraved-border" aria-hidden="true" />
      {ornament}
      <div className="card-top depth-text">
        <b>{card.issuer.toUpperCase()}</b>
        <span>NO. {card.serial}</span>
      </div>
      <div
        className={
          etchedBackdrop ? 'print-plate depth-symbol' : 'print-plate edition-plate depth-symbol'
        }
      >
        <svg viewBox="0 0 200 190" aria-hidden="true" fill="none">
          {etchedBackdrop && (
            <>
              <defs>
                <pattern
                  id={id}
                  width="4"
                  height="4"
                  patternUnits="userSpaceOnUse"
                  patternTransform="rotate(38)"
                >
                  <path d="M0 0v4" stroke="currentColor" strokeWidth=".55" opacity=".38" />
                </pattern>
              </defs>
              <rect x="12" y="11" width="176" height="168" rx="2" fill={'url(#' + id + ')'} />
              <g stroke="currentColor" strokeWidth=".6" opacity=".62">
                <path d="M7 27V7h20m146 0h20v20M7 163v20h20m146 0h20v-20" />
                <circle cx="100" cy="95" r="75" strokeDasharray="1 4" />
                <path d="M2 95h17m162 0h17m-98-91v12m0 157v13" />
              </g>
            </>
          )}
          {children}
        </svg>
      </div>
      <div className="card-lettering depth-text">
        <small>{series}</small>
        <strong>{card.name}</strong>
        <div>
          <span>{tier.name.toUpperCase()} EDITION</span>
          <span>{price} / MO</span>
        </div>
      </div>
      <div className="card-foot">
        <span>{surfaceName(tier).en.toUpperCase()}</span>
        <i className="barcode" />
      </div>
    </>
  )
}
