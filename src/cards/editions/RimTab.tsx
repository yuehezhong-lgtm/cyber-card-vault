import { useId, type ReactNode } from 'react'

export function useDieId() {
  return 'die-' + useId().replace(/[^a-zA-Z0-9_-]/g, '')
}

export function RimTab({
  kind,
  children,
  description,
}: {
  kind: string
  children: ReactNode
  description?: string
}) {
  return (
    <div className={'social-rim-tab ' + kind} data-rim={kind} aria-label={description}>
      {children}
    </div>
  )
}
