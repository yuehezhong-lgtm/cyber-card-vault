import { useId, type ReactNode } from 'react'

export function useStudioInk(deep: string, pigment: string, flash: string) {
  const id = 'ai-' + useId().replace(/[^a-z0-9_-]/gi, '')
  const paint = (part: string) => 'url(#' + id + '-' + part + ')'
  const defs = (
    <defs>
      <linearGradient
        id={id + '-metal'}
        x1=".02"
        y1=".05"
        x2=".86"
        y2=".98"
        gradientUnits="objectBoundingBox"
      >
        <stop stopColor={deep} />
        <stop offset=".18" stopColor={pigment} />
        <stop offset=".33" stopColor={flash} />
        <stop offset=".39" stopColor="#fffcf0" />
        <stop offset=".45" stopColor={pigment} />
        <stop offset=".65" stopColor={deep} />
        <stop offset=".86" stopColor={pigment} />
        <stop offset="1" stopColor={flash} />
      </linearGradient>
      <radialGradient id={id + '-glass'} cx="34%" cy="23%" r="84%">
        <stop stopColor="#f1fcfc" />
        <stop offset=".13" stopColor={flash} />
        <stop offset=".44" stopColor={pigment} />
        <stop offset=".83" stopColor={deep} />
        <stop offset="1" stopColor={flash} />
      </radialGradient>
      <linearGradient id={id + '-ink'} x1="0" y1="0" x2=".86" y2="1">
        <stop stopColor={flash} />
        <stop offset=".34" stopColor={pigment} />
        <stop offset="1" stopColor={deep} />
      </linearGradient>
    </defs>
  )
  return { id, defs, metal: paint('metal'), glass: paint('glass'), ink: paint('ink') }
}

export function Microtype({
  x,
  y,
  children,
  fill = 'currentColor',
  anchor = 'start',
  size = 4,
}: {
  x: number
  y: number
  children: ReactNode
  fill?: string
  anchor?: 'start' | 'middle' | 'end'
  size?: number
}) {
  return (
    <text
      x={x}
      y={y}
      fontFamily="ui-monospace, Consolas, monospace"
      fontWeight="600"
      fontSize={size}
      letterSpacing=".65"
      textAnchor={anchor}
      fill={fill}
    >
      {children}
    </text>
  )
}

export function Flare({
  x,
  y,
  r = 4,
  fill = 'currentColor',
}: {
  x: number
  y: number
  r?: number
  fill?: string
}) {
  return (
    <path
      transform={'translate(' + x + ' ' + y + ') scale(' + r + ')'}
      d="M0-1C.1-.24.22-.11 1 0 .21.1.1.24 0 1-.1.22-.22.1-1 0-.22-.1-.1-.22 0-1Z"
      fill={fill}
    />
  )
}

export function radialPoint(cx: number, cy: number, radius: number, degrees: number) {
  const angle = (degrees * Math.PI) / 180
  return [cx + radius * Math.cos(angle), cy + radius * Math.sin(angle)] as const
}

export function pointString(point: readonly [number, number]) {
  return point.map((n) => Number(n.toFixed(2))).join(' ')
}
