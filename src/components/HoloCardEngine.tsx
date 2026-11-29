import { useEffect, useRef } from 'react'
import type { CSSProperties, PointerEvent, ReactNode, RefObject } from 'react'
import type { Material, Tier } from '../types/card'
import type { Tilt } from '../hooks/useGyroscope'

import { CrystalOptics } from './CrystalOptics'
import { moveSound, stopRub } from '../audio/cardSound'
import { useLocale } from '../i18n/locale'

interface Props {
  back?: ReactNode
  flipped?: boolean
  material: Material
  frame?: Tier['frame']
  plating?: Tier['plating']
  ground?: Tier['ground']
  edgeGlow?: Tier['edgeGlow']
  wash?: Tier['wash']
  theme: string
  verified?: boolean
  sensor?: RefObject<Tilt>
  interactive?: boolean
  children: ReactNode
}
function SurfaceLight({ material }: { material: Material }) {
  return (
    <>
      <div className="material-etch" />
      {material === 'crystal' && <CrystalOptics />}
      <div className="material-flare" />
      <div className="material-sparkle" />
    </>
  )
}
function Frame({ frame }: { frame: NonNullable<Tier['frame']> }) {
  const { t } = useLocale()
  return (
    <>
      <div className="edition-frame" />
      <div className={'edition-tab' + (frame.style === 'level' ? ' level-tab' : '')}>
        {t(frame.label)}
      </div>
    </>
  )
}
export function HoloCardEngine({
  material,
  frame,
  plating,
  ground,
  edgeGlow,
  wash,
  theme,
  verified,
  sensor,
  interactive = true,
  back,
  flipped = false,
  children,
}: Props) {
  const body = useRef<HTMLDivElement>(null)
  const target = useRef<Tilt>({ x: 0, y: 0 })
  const awake = useRef<() => void>(() => {})
  const pointer = useRef<number | null>(null)
  const lastMove = useRef<{ x: number; y: number; at: number } | null>(null)
  const { t } = useLocale()
  const keyLight = useRef(false)
  useEffect(() => {
    if (!interactive || !body.current) return
    const el = body.current
    let x = 0,
      y = 0,
      vx = 0,
      vy = 0,
      raf = 0,
      last = 0
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    function step(now: number) {
      const dt = Math.max(0.001, Math.min((now - last) / 1000, 0.032))
      last = now
      const to = keyLight.current
        ? { x: 0.84, y: -0.76 }
        : pointer.current === null && sensor
          ? sensor.current
          : target.current
      if (reduced.matches) {
        x = to.x * 0.24
        y = to.y * 0.24
        vx = vy = 0
      } else {
        const decay = Math.exp(-20 * dt)
        vx = (vx + (to.x - x) * 210 * dt) * decay
        vy = (vy + (to.y - y) * 210 * dt) * decay
        x += vx * dt
        y += vy * dt
      }
      // Raking light reveals the latent image in the upper-right pose.
      // Reduced motion softens rotation while preserving access to the engraving.
      const exposure = reduced.matches ? to : { x, y }
      const rake = Math.min(exposure.x, -exposure.y)
      el.style.setProperty(
        '--latent-ink',
        Math.max(0, Math.min(1, (rake - 0.12) / 0.48)).toFixed(3),
      )
      el.style.setProperty('--rx', (-y * 15).toFixed(3) + 'deg')
      el.style.setProperty('--ry', (x * 19).toFixed(3) + 'deg')
      el.style.setProperty('--lx', (48 + x * 43).toFixed(2) + '%')
      el.style.setProperty('--ly', (40 + y * 42).toFixed(2) + '%')
      el.style.setProperty('--opt-x', (x * 10).toFixed(2) + 'px')
      el.style.setProperty('--opt-y', (y * 9).toFixed(2) + 'px')
      el.style.setProperty('--shift', (x * 48 + y * 12).toFixed(2) + 'px')
      if (
        sensor ||
        (!reduced.matches &&
          Math.abs(to.x - x) + Math.abs(to.y - y) + Math.abs(vx) + Math.abs(vy) > 0.001)
      )
        raf = requestAnimationFrame(step)
      else raf = 0
    }
    awake.current = () => {
      if (!raf) {
        last = performance.now()
        raf = requestAnimationFrame(step)
      }
    }
    const mount = el.closest('button')
    function keyDown(event: KeyboardEvent) {
      if (event.key.toLowerCase() !== 'l' || event.ctrlKey || event.altKey || event.metaKey) return
      keyLight.current = true
      awake.current()
    }
    function resetKey() {
      keyLight.current = false
      awake.current()
    }
    function keyUp(event: KeyboardEvent) {
      if (event.key.toLowerCase() === 'l') resetKey()
    }
    mount?.addEventListener('keydown', keyDown)
    mount?.addEventListener('keyup', keyUp)
    mount?.addEventListener('blur', resetKey)
    awake.current()
    return () => {
      mount?.removeEventListener('keydown', keyDown)
      mount?.removeEventListener('keyup', keyUp)
      mount?.removeEventListener('blur', resetKey)
      keyLight.current = false
      cancelAnimationFrame(raf)
      stopRub()
      awake.current = () => {}
    }
  }, [interactive, sensor])
  function move(e: PointerEvent<HTMLDivElement>) {
    if (!interactive || (e.pointerType !== 'mouse' && pointer.current !== e.pointerId)) return
    if (pointer.current !== null && pointer.current !== e.pointerId) return
    const rect = e.currentTarget.getBoundingClientRect()
    const clamp = (n: number) => Math.max(-1, Math.min(1, n))
    target.current = {
      x: clamp(((e.clientX - rect.left) / rect.width) * 2 - 1),
      y: clamp(((e.clientY - rect.top) / rect.height) * 2 - 1),
    }
    const prev = lastMove.current
    const at = e.timeStamp
    if (prev && at > prev.at && at - prev.at < 250) {
      const travel = Math.hypot(e.clientX - prev.x, e.clientY - prev.y)
      if (travel > 0.8)
        moveSound(
          { material, ground, plating },
          travel / Math.max(8, at - prev.at),
          (target.current.x + 1) / 2,
        )
    }
    lastMove.current = { x: e.clientX, y: e.clientY, at }
    pointer.current = e.pointerId
    awake.current()
  }
  function release() {
    if (interactive) stopRub()
    lastMove.current = null
    pointer.current = null
    target.current = { x: 0, y: 0 }
    awake.current()
  }
  const finish =
    (plating ? ' finish-' + plating : '') +
    (frame?.aura ? ' has-aura' : '') +
    (ground ? ' ground-' + ground : '') +
    (edgeGlow ? ' edge-glow-' + edgeGlow : '') +
    (wash ? ' wash-' + wash : '')
  const frameClass = frame ? ' has-frame' + (frame.style === 'level' ? ' level-frame' : '') : ''
  return (
    <div
      className={
        'card-scene' +
        (interactive ? ' interactive' : '') +
        (material === 'crystal' ? ' thick-glass' : '')
      }
      style={{ '--theme': theme } as CSSProperties}
      onPointerMove={move}
      onPointerDown={(e) => {
        if (!interactive || !e.isPrimary) return
        pointer.current = e.pointerId
        e.currentTarget.setPointerCapture(e.pointerId)
        move(e)
      }}
      onLostPointerCapture={release}
      onPointerUp={release}
      onPointerCancel={release}
      onPointerLeave={(e) => {
        if (!e.currentTarget.hasPointerCapture(e.pointerId)) release()
      }}
    >
      <div className="card-pose" ref={body}>
        <div className="card-rotor" data-side={flipped && back ? 'back' : 'front'}>
          <div
            className={'card-body front-face mat-' + material + frameClass + finish}
            aria-hidden={flipped && !!back}
          >
            <div className="material-base" />
            <SurfaceLight material={material} />
            {children}
            {verified && (
              <div className="verify-seal" aria-label={t('已核验')}>
                ✧ VERIFIED
              </div>
            )}
            {frame && <Frame frame={frame} />}
          </div>
          {back && (
            <>
              <div className="card-edge edge-left" />
              <div className="card-edge edge-right" />
              <div
                className={'card-body back-face back-' + material + finish + frameClass}
                aria-hidden={!flipped}
              >
                <div className={'back-coating mat-' + material + finish} aria-hidden="true">
                  <SurfaceLight material={material} />
                  <div className="back-specular" />
                </div>
                {back}
                {frame && <Frame frame={frame} />}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
