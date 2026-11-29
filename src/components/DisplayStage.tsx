import { useId } from 'react'

// An elliptical, lathe-cut pedestal, drawn independently of any displayed card.
export function DisplayStage() {
  const id = useId().replace(/:/g, '')
  const fill = (name: string) => 'url(#' + id + name + ')'
  return (
    <svg
      className="display-plinth"
      viewBox="0 0 520 128"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={id + 'wall'}>
          <stop stopColor="#0b0b0b" />
          <stop offset=".13" stopColor="#2e2c29" />
          <stop offset=".43" stopColor="#201f1d" />
          <stop offset=".72" stopColor="#10100f" />
          <stop offset=".92" stopColor="#282622" />
          <stop offset="1" stopColor="#0c0c0b" />
        </linearGradient>
        <radialGradient id={id + 'top'} cx=".41" cy=".27" r=".75">
          <stop stopColor="#615e55" />
          <stop offset=".55" stopColor="#393833" />
          <stop offset="1" stopColor="#1b1b19" />
        </radialGradient>
        <linearGradient id={id + 'rim'}>
          <stop stopColor="#34322e" />
          <stop offset=".28" stopColor="#afa58b" />
          <stop offset=".58" stopColor="#777163" />
          <stop offset="1" stopColor="#34322e" />
        </linearGradient>
        <radialGradient id={id + 'shadow'}>
          <stop stopOpacity=".82" />
          <stop offset="1" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="260" cy="97" rx="257" ry="30" fill={fill('shadow')} />
      <path d="M22 55 A238 34 0 0 1 498 55 V75 A238 34 0 0 1 22 75Z" fill={fill('wall')} />
      {[65, 72, 75].map((y) => (
        <path
          key={y}
          d={'M22 ' + y + 'a238 34 0 0 0 476 0'}
          fill="none"
          stroke="#626052"
          strokeOpacity=".22"
        />
      ))}
      <ellipse
        cx="260"
        cy="55"
        rx="238"
        ry="34"
        fill={fill('top')}
        stroke={fill('rim')}
        strokeWidth="1.2"
      />
      <ellipse cx="260" cy="55" rx="229" ry="30" fill="none" stroke="#aba389" strokeOpacity=".23" />
      <ellipse cx="260" cy="54" rx="139" ry="18" fill={fill('shadow')} />
    </svg>
  )
}
export function StageLines() {
  return (
    <svg
      className="stage-lines"
      viewBox="0 0 700 360"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      <g fill="none" stroke="currentColor" transform="rotate(-23 410 185)">
        {Array.from({ length: 17 }, (_, i) => (
          <ellipse
            key={i}
            cx="414"
            cy="176"
            rx={200 + i * 8}
            ry={148 + i * 6}
            strokeWidth={i % 4 === 0 ? '.8' : '.45'}
          />
        ))}
        <path d="M30 175h90m535 0h65M414 0v22m0 317v30" strokeDasharray="2 5" />
      </g>
    </svg>
  )
}
