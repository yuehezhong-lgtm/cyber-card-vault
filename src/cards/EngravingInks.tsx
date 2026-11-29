import { useId, type ReactNode } from 'react'

// Each mounted print owns its gradients, including its copies in the slot picker.
export function useEngravingInks() {
  const prefix = 'plate-' + useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const paint = (name: string) => 'url(#' + prefix + '-' + name + ')'
  const defs = (
    <defs>
      <linearGradient id={prefix + '-alloy'} x1="4%" y1="3%" x2="84%" y2="98%">
        <stop stopColor="var(--relief-light)" />
        <stop offset=".19" stopColor="var(--relief-mid)" />
        <stop offset=".39" stopColor="var(--relief-light)" />
        <stop offset=".55" stopColor="var(--relief-mid)" />
        <stop offset=".78" stopColor="var(--relief-shadow)" />
        <stop offset="1" stopColor="var(--relief-light)" />
      </linearGradient>
      <linearGradient id={prefix + '-edge'} x1="0%" y1="72%" x2="92%" y2="15%">
        <stop stopColor="var(--relief-shadow)" />
        <stop offset=".32" stopColor="var(--relief-mid)" />
        <stop offset=".48" stopColor="#f9f6eb" />
        <stop offset=".58" stopColor="var(--relief-shadow)" />
        <stop offset=".88" stopColor="var(--relief-light)" />
      </linearGradient>
      <linearGradient id={prefix + '-enamel'} x1="5%" y1="10%" x2="85%" y2="92%">
        <stop stopColor="var(--enamel-glint)" />
        <stop offset=".33" stopColor="var(--enamel-mid)" />
        <stop offset=".73" stopColor="var(--enamel-dark)" />
        <stop offset="1" stopColor="var(--enamel-mid)" />
      </linearGradient>
      <radialGradient id={prefix + '-lens'} cx="37%" cy="28%" r="77%">
        <stop stopColor="var(--relief-light)" />
        <stop offset=".19" stopColor="var(--enamel-glint)" />
        <stop offset=".49" stopColor="var(--enamel-mid)" />
        <stop offset=".82" stopColor="var(--enamel-dark)" />
        <stop offset="1" stopColor="var(--enamel-glint)" />
      </radialGradient>
    </defs>
  )
  return {
    defs,
    alloy: paint('alloy'),
    edge: paint('edge'),
    enamel: paint('enamel'),
    lens: paint('lens'),
  }
}

export function LatentInk({ children }: { children: ReactNode }) {
  return (
    <g className="latent-ink" aria-hidden="true">
      {children}
    </g>
  )
}
