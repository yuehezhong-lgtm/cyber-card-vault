import type { CardSurface } from '../types/card'

type Timbre = 'metal' | 'foil' | 'spectrum' | 'glass' | 'paper'
type Direction = 'activate' | 'upgrade' | 'downgrade'
export interface SoundSettings {
  enabled: boolean
  volume: number
}
const storageKey = 'cyber-card-vault:sound'
const defaults: SoundSettings = { enabled: true, volume: 0.42 }

function restore(): SoundSettings {
  try {
    const saved = JSON.parse(localStorage.getItem(storageKey) ?? 'null')
    return {
      enabled: typeof saved?.enabled === 'boolean' ? saved.enabled : defaults.enabled,
      volume:
        typeof saved?.volume === 'number' && Number.isFinite(saved.volume)
          ? Math.max(0, Math.min(1, saved.volume))
          : defaults.volume,
    }
  } catch {
    return defaults
  }
}
let settings = restore()
const listeners = new Set<() => void>()
export const soundPreferences = {
  read: () => settings,
  subscribe: (notify: () => void) => {
    listeners.add(notify)
    return () => {
      listeners.delete(notify)
    }
  },
  change(patch: Partial<SoundSettings>) {
    settings = { ...settings, ...patch }
    if (!settings.enabled || !settings.volume) silence()
    if (master && context)
      master.gain.setTargetAtTime(
        settings.enabled ? settings.volume * 0.75 : 0,
        context.currentTime,
        0.015,
      )
    try {
      localStorage.setItem(storageKey, JSON.stringify(settings))
    } catch {
      /* The control still works without storage. */
    }
    listeners.forEach((notify) => notify())
    if (settings.enabled && settings.volume) armAudio()
  },
}

const tone: Record<Timbre, { sweep: number; band: number; ring: number; noise: number }> = {
  metal: { sweep: 1370, band: 1.1, ring: 681, noise: 0.19 },
  foil: { sweep: 920, band: 3.2, ring: 408, noise: 0.14 },
  spectrum: { sweep: 1290, band: 3.8, ring: 548, noise: 0.115 },
  glass: { sweep: 2250, band: 2.3, ring: 1060, noise: 0.052 },
  paper: { sweep: 690, band: 0.8, ring: 0, noise: 0.22 },
}
function timbre(surface: CardSurface): Timbre {
  if (surface.ground === 'paper') return 'paper'
  return ({ silver: 'metal', holo: 'foil', prismatic: 'spectrum', crystal: 'glass' } as const)[
    surface.material
  ]
}
let context: AudioContext | undefined
let master: GainNode | undefined
let noiseBuffer: AudioBuffer | undefined

// Called by a real keyboard or pointer action, before the first audible gesture.
export function armAudio() {
  if (!settings.enabled || !settings.volume || typeof window === 'undefined' || document.hidden)
    return
  try {
    if (!context) {
      const Audio =
        window.AudioContext ??
        (window as Window & { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (!Audio) return
      const ctx = new Audio()
      const gain = ctx.createGain()
      gain.gain.value = settings.volume * 0.75
      const limiter = ctx.createDynamicsCompressor()
      limiter.threshold.value = -15
      limiter.ratio.value = 6
      limiter.attack.value = 0.004
      limiter.release.value = 0.13
      gain.connect(limiter).connect(ctx.destination)
      context = ctx
      master = gain
    }
    if (context.state === 'suspended') void context.resume().catch(() => {})
  } catch {
    /* Audio is optional when a browser or output device has disabled it. */
  }
}
function noise(ctx: AudioContext) {
  if (!noiseBuffer) {
    noiseBuffer = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.79), ctx.sampleRate)
    const samples = noiseBuffer.getChannelData(0)
    let previous = 0,
      seed = 41352
    for (let i = 0; i < samples.length; i++) {
      seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
      previous = 0.32 * previous + 0.68 * (seed / 2147483648 - 1)
      samples[i] = previous
    }
  }
  const source = ctx.createBufferSource()
  source.buffer = noiseBuffer
  source.loop = true
  return source
}
function audible() {
  return settings.enabled && settings.volume > 0 && context && master && !document.hidden
}
interface Rub {
  kind: Timbre
  gain: GainNode
  filter: BiquadFilterNode
  ring?: OscillatorNode
  nodes: AudioNode[]
  source: AudioBufferSourceNode
}
let rub: Rub | undefined
let idle: number | undefined
export function stopRub() {
  window.clearTimeout(idle)
  const prev = rub
  rub = undefined
  if (!context || !prev) return
  const time = context.currentTime
  prev.gain.gain.cancelScheduledValues(time)
  prev.gain.gain.setTargetAtTime(0, time, 0.024)
  prev.source.stop(time + 0.13)
  prev.ring?.stop(time + 0.13)
  prev.source.onended = () => prev.nodes.forEach((n) => n.disconnect())
}
function createRub(ctx: AudioContext, kind: Timbre): Rub {
  const profile = tone[kind],
    gain = ctx.createGain(),
    filter = ctx.createBiquadFilter(),
    source = noise(ctx)
  gain.gain.value = 0
  gain.connect(master!)
  filter.type = 'bandpass'
  filter.frequency.value = profile.sweep
  filter.Q.value = profile.band
  source.connect(filter).connect(gain)
  source.start()
  const nodes: AudioNode[] = [gain, filter, source]
  let ring: OscillatorNode | undefined
  if (profile.ring) {
    ring = ctx.createOscillator()
    const harmonic = ctx.createGain()
    ring.type = kind === 'glass' ? 'sine' : 'triangle'
    harmonic.gain.value =
      kind === 'glass' ? 0.27 : kind === 'spectrum' ? 0.15 : kind === 'metal' ? 0.037 : 0.1
    ring.frequency.value = profile.ring
    ring.connect(harmonic).connect(gain)
    ring.start()
    nodes.push(ring, harmonic)
  }
  return { kind, gain, filter, source, ring, nodes }
}
// One friction voice follows the moving card. Stationary pointers let it decay into silence.
export function moveSound(surface: CardSurface, speed: number, horizontal: number) {
  if (!audible() || !context || context.state !== 'running' || speed < 0.045) return
  const kind = timbre(surface),
    profile = tone[kind],
    now = context.currentTime
  if (rub?.kind !== kind) {
    stopRub()
    rub = createRub(context, kind)
  }
  const energy = Math.min(1, speed),
    sweep = Math.max(0, Math.min(1, horizontal))
  rub.filter.frequency.setTargetAtTime(
    profile.sweep * (0.59 + sweep * 0.82 + energy * 0.36),
    now,
    0.045,
  )
  rub.ring?.frequency.setTargetAtTime(
    profile.ring * (0.92 + sweep * (kind === 'metal' ? 0.075 : 0.33)),
    now,
    0.045,
  )
  rub.gain.gain.setTargetAtTime(profile.noise * (0.12 + energy * 0.88), now, 0.023)
  window.clearTimeout(idle)
  idle = window.setTimeout(stopRub, 105)
}
type Cue = { gain: GainNode; sources: Set<AudioScheduledSourceNode> }
let active: Cue | undefined
export function endCue() {
  const prior = active
  active = undefined
  if (!prior || !context) return
  const t = context.currentTime
  prior.gain.gain.setTargetAtTime(0, t, 0.012)
  for (const voice of prior.sources) {
    try {
      voice.stop(t + 0.065)
    } catch {
      /* Already ended. */
    }
  }
}
function cue(): { ctx: AudioContext; bus: Cue } | undefined {
  if (!audible() || !context || !master) return
  endCue()
  stopRub()
  const gain = context.createGain()
  gain.connect(master)
  active = { gain, sources: new Set() }
  return { ctx: context, bus: active }
}
function track(bus: Cue, source: AudioScheduledSourceNode, nodes: AudioNode[]) {
  bus.sources.add(source)
  source.onended = () => {
    nodes.forEach((n) => n.disconnect())
    bus.sources.delete(source)
    if (!bus.sources.size) {
      bus.gain.disconnect()
      if (active === bus) active = undefined
    }
  }
}
function strike(
  ctx: AudioContext,
  bus: Cue,
  start: number,
  hz: number,
  endHz: number,
  life: number,
  level: number,
  wave: OscillatorType = 'sine',
) {
  const osc = ctx.createOscillator(),
    amp = ctx.createGain()
  osc.type = wave
  osc.frequency.setValueAtTime(hz, start)
  osc.frequency.exponentialRampToValueAtTime(endHz, start + life)
  amp.gain.setValueAtTime(0.0001, start)
  amp.gain.exponentialRampToValueAtTime(level, start + 0.009)
  amp.gain.exponentialRampToValueAtTime(0.0001, start + life)
  osc.connect(amp).connect(bus.gain)
  track(bus, osc, [osc, amp])
  osc.start(start)
  osc.stop(start + life + 0.01)
}
function brush(
  ctx: AudioContext,
  bus: Cue,
  start: number,
  from: number,
  to: number,
  life: number,
  level: number,
) {
  const n = noise(ctx),
    f = ctx.createBiquadFilter(),
    a = ctx.createGain()
  f.type = 'bandpass'
  f.Q.value = 1.25
  f.frequency.setValueAtTime(from, start)
  f.frequency.exponentialRampToValueAtTime(to, start + life)
  a.gain.setValueAtTime(0.0001, start)
  a.gain.exponentialRampToValueAtTime(level, start + life * 0.21)
  a.gain.exponentialRampToValueAtTime(0.0001, start + life)
  n.connect(f).connect(a).connect(bus.gain)
  track(bus, n, [n, f, a])
  n.start(start)
  n.stop(start + life + 0.01)
}
export function playFlip(surface: CardSurface, reverse: boolean) {
  const sound = cue()
  if (!sound) return
  const { ctx, bus } = sound,
    now = ctx.currentTime,
    profile = tone[timbre(surface)]
  brush(ctx, bus, now, reverse ? 1550 : 630, reverse ? 600 : 1650, 0.17, 0.25)
  if (profile.ring)
    strike(ctx, bus, now + 0.104, profile.ring * 0.78, profile.ring * 0.71, 0.19, 0.04)
}
export function playReveal(surface: CardSurface, direction: Direction, reducedMotion: boolean) {
  const sound = cue()
  if (!sound) return
  const { ctx, bus } = sound,
    start = ctx.currentTime,
    impact = start + (reducedMotion ? 0.045 : 0.7)
  const down = direction === 'downgrade',
    kind = timbre(surface)
  if (!reducedMotion)
    brush(ctx, bus, start + 0.08, down ? 2100 : 400, down ? 600 : 3000, 0.61, down ? 0.17 : 0.26)
  brush(ctx, bus, impact, down ? 1850 : 2350, down ? 320 : 650, 0.24, down ? 0.2 : 0.39)
  strike(ctx, bus, impact, down ? 116 : 152, down ? 65 : 74, 0.23, 0.18)
  const base = direction === 'activate' ? 392 : down ? 349.23 : 440
  const intervals =
    direction === 'activate' ? [1, 1.5, 2] : down ? [1.5, 1.1892, 1] : [1, 1.2599, 1.5, 2]
  intervals.forEach((ratio, i) => {
    const at = impact + i * (down ? 0.092 : 0.074),
      hz = base * ratio
    strike(
      ctx,
      bus,
      at,
      hz,
      hz * (down ? 0.986 : 1.002),
      down ? 0.32 : 0.55,
      i === 0 ? 0.19 : 0.13,
      'sine',
    )
    if (kind === 'glass' || kind === 'spectrum')
      strike(ctx, bus, at + 0.014, hz * 2.48, hz * 2.45, 0.39, 0.034)
    else if (kind === 'metal')
      strike(ctx, bus, at + 0.006, hz * 1.53, hz * 1.5, 0.16, 0.028, 'triangle')
  })
}
export function silence() {
  if (typeof window === 'undefined') return
  stopRub()
  endCue()
}
