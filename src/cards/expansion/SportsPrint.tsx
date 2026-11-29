import { type ReactNode } from 'react'
import { useDieId } from '../editions/RimTab'

export { useDieId }

export function RimBand({
  children,
  variant,
  description,
}: {
  children: ReactNode
  variant: string
  description?: string
}) {
  return (
    <div className={'sf-rim sf-rim-' + variant} data-rim={variant} aria-label={description}>
      {children}
    </div>
  )
}

export function PlateCaption({
  children,
  x = 100,
  y = 155,
}: {
  children: ReactNode
  x?: number
  y?: number
}) {
  return (
    <text x={x} y={y} textAnchor="middle" className="sf-cap">
      {children}
    </text>
  )
}
