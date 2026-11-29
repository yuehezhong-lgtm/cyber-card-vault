import { useEffect, useRef } from 'react'
import type { ReactNode } from 'react'
export function Modal({
  children,
  onClose,
  label,
  className,
}: {
  children: ReactNode
  onClose: () => void
  label: string
  className: string
}) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current!
    const opener = document.activeElement as HTMLElement | null
    dialog.showModal()
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      dialog.close()
      document.body.style.overflow = overflow
      const focusTarget =
        opener?.isConnected && opener !== document.body
          ? opener
          : document.querySelector<HTMLElement>('main')
      focusTarget?.focus({ preventScroll: true })
    }
  }, [])
  return (
    <dialog
      ref={ref}
      aria-label={label}
      className={className}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
    >
      {children}
    </dialog>
  )
}
