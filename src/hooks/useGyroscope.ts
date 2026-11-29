import { useCallback, useEffect, useRef, useState } from 'react'

export interface Tilt {
  x: number
  y: number
}
const clamp = (v: number) => Math.max(-1, Math.min(1, v))
type OrientationAPI = typeof DeviceOrientationEvent & { requestPermission?: () => Promise<string> }
interface NativeMotion {
  available(): boolean
  setEnabled(enabled: boolean): void
}
function androidMotion(): NativeMotion | undefined {
  if (location.hostname !== 'appassets.androidplatform.net') return undefined
  return (window as Window & { CyberVaultMotion?: NativeMotion }).CyberVaultMotion
}
export function useGyroscope() {
  const [active, setActive] = useState(false)
  const [message, setMessage] = useState('')
  const [pending, setPending] = useState(false)
  const alive = useRef(false)
  const tilt = useRef<Tilt>({ x: 0, y: 0 })
  useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
    }
  }, [])
  useEffect(() => {
    if (!active) return
    let base: { beta: number; gamma: number; angle: number } | undefined
    const timer = window.setTimeout(() => {
      setActive(false)
      setMessage('未收到传感器读数，可用手指拖动卡片。')
    }, 3500)
    const native = androidMotion()
    const useNative = native?.available() === true
    function read(e: Pick<DeviceOrientationEvent, 'beta' | 'gamma'>) {
      if (
        e.beta == null ||
        e.gamma == null ||
        !Number.isFinite(e.beta) ||
        !Number.isFinite(e.gamma)
      )
        return
      clearTimeout(timer)
      const angle =
        window.screen.orientation?.angle ??
        (window as Window & { orientation?: number }).orientation ??
        0
      if (!base || base.angle !== angle) base = { beta: e.beta, gamma: e.gamma, angle }
      const dx = (e.gamma - base.gamma) / 24
      const dy = (((e.beta - base.beta + 540) % 360) - 180) / 24
      const rad = (angle * Math.PI) / 180
      tilt.current = {
        x: clamp(dx * Math.cos(rad) + dy * Math.sin(rad)),
        y: clamp(dy * Math.cos(rad) - dx * Math.sin(rad)),
      }
    }
    function rebase() {
      base = undefined
      tilt.current = { x: 0, y: 0 }
    }
    document.addEventListener('visibilitychange', rebase)
    const onNative = (event: Event) =>
      read((event as CustomEvent<{ beta: number; gamma: number }>).detail)
    if (useNative) {
      window.addEventListener('vault:tilt', onNative)
      native?.setEnabled(true)
    } else window.addEventListener('deviceorientation', read)
    return () => {
      clearTimeout(timer)
      document.removeEventListener('visibilitychange', rebase)
      window.removeEventListener('deviceorientation', read)
      window.removeEventListener('vault:tilt', onNative)
      if (useNative) native?.setEnabled(false)
      tilt.current = { x: 0, y: 0 }
    }
  }, [active])
  const toggle = useCallback(async () => {
    setMessage('')
    if (active) {
      setActive(false)
      return
    }
    if (!window.isSecureContext) {
      setMessage('陀螺仪需要 HTTPS 或 localhost。当前可以拖动赏卡。')
      return
    }
    if (androidMotion()?.available()) {
      setActive(true)
      return
    }
    const api = window.DeviceOrientationEvent as OrientationAPI | undefined
    if (!api) {
      setMessage('当前浏览器未提供陀螺仪，可拖动卡片赏玩。')
      return
    }
    setPending(true)
    try {
      const granted = !api.requestPermission || (await api.requestPermission()) === 'granted'
      if (!alive.current) return
      if (granted) setActive(true)
      else setMessage('未获得运动传感器权限，可拖动卡片或在浏览器中调整权限。')
    } catch {
      if (alive.current) setMessage('无法读取运动传感器，可继续拖动赏卡。')
    } finally {
      if (alive.current) setPending(false)
    }
  }, [active])
  return { active, pending, toggle, message, tilt }
}
