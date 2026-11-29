import { memo, useId } from 'react'
import type { CardArtProps } from '../types/card'
import { materials } from '../types/card'
import { LatentInk } from './EngravingInks'
import metalKnot from './artwork/knot-metal.webp'
import glassKnot from './artwork/knot-glass.webp'

function guilloche(offset: number) {
  const points = Array.from({ length: 601 }, (_, i) => {
    const a = (i * Math.PI) / 300
    const r = 78 + 8 * Math.sin(a * 36 + offset)
    return (100 + r * Math.cos(a)).toFixed(2) + ',' + (100 + r * Math.sin(a)).toFixed(2)
  })
  return 'M' + points.join('L') + 'Z'
}
const rosette = Array.from({ length: 8 }, (_, i) => guilloche((i * Math.PI) / 4))
const Guilloche = memo(function Guilloche() {
  const id = useId().replace(/:/g, '')
  return (
    <svg className="rosette" viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <path id={id} d="M100 100m-94 0a94 94 0 1 1 188 0a94 94 0 1 1-188 0" />
      </defs>
      <g fill="none" stroke="currentColor">
        {rosette.map((d, i) => (
          <path key={i} d={d} strokeWidth=".36" />
        ))}
        {[68, 70, 88, 90].map((r) => (
          <circle key={r} cx="100" cy="100" r={r} strokeWidth=".42" />
        ))}
      </g>
      <LatentInk>
        <g transform="translate(102 157)" stroke="currentColor" fill="none">
          <path d="m-17 -3 4 3-4 3" strokeWidth="1.7" />
          <text
            x="-9"
            y="3"
            stroke="none"
            fill="currentColor"
            fontFamily="monospace"
            fontSize="7.2"
          >
            hello_
          </text>
        </g>
      </LatentInk>
      <text fontSize="4.25" letterSpacing="2" fill="currentColor">
        <textPath href={'#' + id} textLength="585">
          OPENAI • NEURAL SERIES • MEMBERSHIP ARCHIVE • CYBER CARD VAULT • ARTIFICIAL INTELLIGENCE
          •{' '}
        </textPath>
      </text>
    </svg>
  )
})
export function ChatGPTCardArt({ card, tier, price }: CardArtProps) {
  return (
    <>
      <div className="card-engraved-border" aria-hidden="true" />
      <div className="card-top depth-text">
        <b>OPENAI</b>
        <span>NO. {card.serial}</span>
      </div>
      <div className="coin-layer depth-etch">
        <Guilloche />
      </div>
      <div className="knot-layer depth-symbol">
        <img src={tier.material === 'crystal' ? glassKnot : metalKnot} alt="" draggable="false" />
      </div>
      <div className="card-lettering depth-text">
        <small>MEMBERSHIP CARD</small>
        <strong>{card.name}</strong>
        <div>
          <span>{tier.name.toUpperCase()} EDITION</span>
          <span>{price} / MO</span>
        </div>
      </div>
      <div className="card-foot">
        <span>{materials[tier.material].en.toUpperCase()}</span>
        <i className="barcode" />
      </div>
    </>
  )
}
