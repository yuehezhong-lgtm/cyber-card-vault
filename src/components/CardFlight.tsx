import { useLayoutEffect, useRef, type RefObject } from 'react'
import type { CardDefinition } from '../types/card'
import type { VaultStore } from '../hooks/useVault'
import { playFlip } from '../audio/cardSound'
import { PhysicalCard } from './CardDisplay'

interface CardPose {
  left: number
  top: number
  width: number
  transform: string
}

export interface CardFlightRequest {
  id: string
  origin: 'cabinet' | 'library'
  source: CardPose
  pageTop: number
  pageWidth: number
}

function measure(element: HTMLElement): CardPose {
  const rect = element.getBoundingClientRect()
  const style = getComputedStyle(element)
  return {
    left: rect.left,
    top: rect.top,
    width: parseFloat(style.width),
    transform: style.transform,
  }
}

export function captureCardFlight(
  id: string,
  origin: CardFlightRequest['origin'],
  entry: HTMLElement | undefined,
  page: HTMLElement | null,
): CardFlightRequest | null {
  const thumbnail = entry?.querySelector<HTMLElement>('[data-card-thumbnail]')
  if (
    !thumbnail ||
    !page ||
    typeof thumbnail.animate !== 'function' ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
    return null
  const source = measure(thumbnail)
  const bounds = page.getBoundingClientRect()
  return source.width > 0
    ? { id, origin, source, pageTop: bounds.top, pageWidth: bounds.width }
    : null
}

// Match the projected bounds even when a thumbnail already has perspective and a hover tilt.
function fitToPose(plane: HTMLElement, width: number, pose: CardPose) {
  const scale = pose.width / width
  const tilt = pose.transform === 'none' ? '' : pose.transform
  const shape = tilt + ' scale3d(' + scale + ',' + scale + ',' + scale + ')'
  plane.style.transform = shape
  const bounds = plane.getBoundingClientRect()
  return (
    'translate3d(' + (pose.left - bounds.left) + 'px,' + (pose.top - bounds.top) + 'px,0) ' + shape
  )
}

export function CardFlight({
  flight,
  destination,
  card,
  store,
  finish,
}: {
  flight: CardFlightRequest
  destination: RefObject<HTMLDivElement | null>
  card: CardDefinition
  store: VaultStore
  finish: () => void
}) {
  const plane = useRef<HTMLDivElement>(null)
  const arc = useRef<HTMLDivElement>(null)
  const { material, ground, plating } = store.tierOf(card)
  useLayoutEffect(() => {
    const flyer = plane.current
    const lift = arc.current
    const target = destination.current?.querySelector<HTMLElement>('.mounted-card')
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)')
    if (!flyer || !lift || !target || motion.matches) {
      finish()
      return
    }
    const end = measure(target)
    if (!end.width) {
      finish()
      return
    }
    // The new route opens at the top. Its layout may commit before scroll restoration.
    end.top += window.scrollY
    end.left += window.scrollX
    flyer.style.width = end.width + 'px'
    const startTransform = fitToPose(flyer, end.width, flight.source)
    const endTransform = fitToPose(flyer, end.width, end)
    flyer.style.transform = endTransform
    const shelf = flight.origin === 'cabinet'
    const direction = flight.source.left < end.left ? 1 : -1
    const duration = shelf ? 850 : 555
    const travel = flyer.animate([{ transform: startTransform }, { transform: endTransform }], {
      duration,
      easing: shelf ? 'cubic-bezier(.34,.06,.19,1)' : 'cubic-bezier(.23,.13,.18,1)',
      fill: 'both',
    })
    const animations = [travel]
    animations.push(
      lift.animate(
        [
          { transform: 'translateY(0) rotate(0deg)' },
          {
            transform:
              'translateY(' +
              (shelf ? -49 : -13) +
              'px) rotate(' +
              direction * (shelf ? 6 : 1.8) +
              'deg)',
            offset: 0.39,
          },
          { transform: 'translateY(0) rotate(0deg)' },
        ],
        { duration, easing: 'ease-in-out', fill: 'both' },
      ),
    )
    let cueFrame = 0
    if (shelf) {
      const rotor = flyer.querySelector<HTMLElement>('.card-rotor')
      if (rotor)
        animations.push(
          rotor.animate(
            [
              { transform: 'rotateY(0deg) rotateX(0deg)', easing: 'cubic-bezier(.43,.06,.38,.97)' },
              { transform: 'rotateY(' + 163 * direction + 'deg) rotateX(-9deg)', offset: 0.43 },
              {
                transform: 'rotateY(' + 193 * direction + 'deg) rotateX(-7deg)',
                offset: 0.54,
                easing: 'cubic-bezier(.4,.04,.19,1)',
              },
              { transform: 'rotateY(' + 360 * direction + 'deg) rotateX(0deg)' },
            ],
            { duration, fill: 'both' },
          ),
        )
      cueFrame = requestAnimationFrame(() => playFlip({ material, ground, plating }, false))
    }
    const leavePage = () => {
      if (document.hidden) finish()
    }
    travel.addEventListener('finish', finish, { once: true })
    window.addEventListener('resize', finish)
    window.addEventListener('wheel', finish, { passive: true })
    window.addEventListener('pointerdown', finish, true)
    window.addEventListener('keydown', finish, true)
    document.addEventListener('visibilitychange', leavePage)
    motion.addEventListener('change', finish)
    return () => {
      cancelAnimationFrame(cueFrame)
      travel.removeEventListener('finish', finish)
      for (const animation of animations) animation.cancel()
      window.removeEventListener('resize', finish)
      window.removeEventListener('wheel', finish)
      window.removeEventListener('pointerdown', finish, true)
      window.removeEventListener('keydown', finish, true)
      document.removeEventListener('visibilitychange', leavePage)
      motion.removeEventListener('change', finish)
    }
  }, [flight, destination, material, ground, plating, finish])

  return (
    <div className="card-flight" data-flight={flight.origin} aria-hidden="true" inert>
      <div className="flight-plane" ref={plane}>
        <div className="flight-arc" ref={arc}>
          <PhysicalCard card={card} store={store} twoSided={flight.origin === 'cabinet'} />
        </div>
      </div>
    </div>
  )
}
