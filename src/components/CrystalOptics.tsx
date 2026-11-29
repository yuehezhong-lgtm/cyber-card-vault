import { memo, useId } from 'react'

// Adjacent cuts sample different sections of the same light field. The rays step
// at facet boundaries while spring-driven CSS variables move the incoming light.
const cuts = [
  {
    points: '0,0 91,0 47,52 0,100',
    sample: 'translate(-25 14) rotate(-9 70 55)',
    wash: '#b2eeff',
    alpha: 0.13,
  },
  {
    points: '91,0 191,0 145,27 47,52',
    sample: 'translate(21 -7) rotate(6 108 20)',
    wash: '#496eaf',
    alpha: 0.14,
  },
  {
    points: '191,0 250,0 250,56 208,79 145,27',
    sample: 'translate(-19 16) rotate(-14 187 42)',
    wash: '#b493ff',
    alpha: 0.21,
  },
  {
    points: '250,56 250,161 228,125 208,79',
    sample: 'translate(14 11) rotate(18 212 96)',
    wash: '#8bdcff',
    alpha: 0.22,
  },
  {
    points: '0,100 47,52 25,145 0,189',
    sample: 'translate(-17 24) rotate(-7 23 114)',
    wash: '#77e8d9',
    alpha: 0.12,
  },
  { points: '0,189 25,145 16,268 0,327', sample: 'translate(-29 9)', wash: '#779fb7', alpha: 0.08 },
  {
    points: '0,327 16,268 65,327 99,350 0,350',
    sample: 'translate(6 30) rotate(-13 31 327)',
    wash: '#a0dbe6',
    alpha: 0.16,
  },
  {
    points: '99,350 65,327 182,333 219,350',
    sample: 'translate(17 4)',
    wash: '#7771bf',
    alpha: 0.18,
  },
  {
    points: '219,350 182,333 231,276 250,217 250,350',
    sample: 'translate(-14 -23) rotate(14 218 300)',
    wash: '#aab9ee',
    alpha: 0.17,
  },
] as const
export const CrystalOptics = memo(function CrystalOptics() {
  const id = 'glass' + useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const url = (key: string) => 'url(#' + id + key + ')'
  const field = '#' + id + 'field'
  return (
    <svg
      viewBox="0 0 250 350"
      className="crystal-optics"
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id={id + 'spectrum'} x1="0" x2="1" y1="0" y2=".15">
          <stop stopColor="#0766ff" />
          <stop offset=".14" stopColor="#09d9ff" />
          <stop offset=".27" stopColor="color-mix(in srgb, var(--theme, #8affd7) 32%, #8affd7)" />
          <stop offset=".40" stopColor="#fbd58d" />
          <stop offset=".51" stopColor="#f79cad" />
          <stop offset=".63" stopColor="#ab69ff" />
          <stop offset=".78" stopColor="#5487ff" />
          <stop offset=".91" stopColor="#34d8ff" />
          <stop offset="1" stopColor="#cdfdf5" />
        </linearGradient>
        <linearGradient id={id + 'glint'} x1="0" x2="1" y1=".1" y2=".5">
          <stop stopColor="#81f5ff" stopOpacity="0" />
          <stop offset=".27" stopColor="#eefcff" />
          <stop offset=".54" stopColor="#c7c3ff" stopOpacity=".4" />
          <stop offset=".76" stopColor="#8eeaff" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={id + 'pool'} cx=".54" cy=".4" r=".6">
          <stop
            stopColor="color-mix(in srgb, var(--theme, #877bff) 55%, #877bff)"
            stopOpacity=".58"
          />
          <stop offset=".46" stopColor="#2b86bb" stopOpacity=".48" />
          <stop offset="1" stopColor="#4769ab" stopOpacity="0" />
        </radialGradient>
        <filter id={id + 'bloom'} x="-40%" y="-60%" width="180%" height="220%">
          <feGaussianBlur stdDeviation="5.4" />
        </filter>
        <path
          id={id + 'ray'}
          d="M-70 149C-5 135 21 105 58 66S117 19 155 25 219 68 311 3C227 83 183 55 149 43S90 52 70 75C18 135-18 167-70 169Z"
        />
        <path id={id + 'focus'} d="M-48 145C14 128 44 77 82 47S142 18 168 29 214 63 283 15" />
        <g id={id + 'field'}>
          <g className="crystal-light-field">
            <ellipse cx="117" cy="56" rx="167" ry="103" fill={url('pool')} />
            <use
              href={'#' + id + 'ray'}
              fill={url('spectrum')}
              filter={url('bloom')}
              opacity=".7"
            />
            <use href={'#' + id + 'ray'} fill={url('spectrum')} opacity=".24" />
            <g fill="none">
              <use
                href={'#' + id + 'focus'}
                stroke={url('spectrum')}
                strokeWidth="10"
                opacity=".91"
                filter={url('bloom')}
              />
              <use
                href={'#' + id + 'focus'}
                stroke={url('spectrum')}
                strokeWidth="3.6"
                opacity=".87"
              />
              <use href={'#' + id + 'focus'} stroke={url('glint')} strokeWidth=".92" />
              <use
                href={'#' + id + 'focus'}
                transform="translate(1.4 -3.3)"
                stroke={url('spectrum')}
                strokeWidth=".7"
                opacity=".62"
              />
            </g>
            <path
              d="M-30 136C39 114 63 40 113 30S192 67 260 32"
              fill="none"
              stroke={url('glint')}
              strokeWidth="1.15"
            />
            <path
              d="M-20 108Q54 93 103 23T251-14Q152 6 115 32T-20 126Z"
              fill={url('spectrum')}
              opacity=".17"
            />
            <path
              d="M-40 242Q65 163 145 183T296 126Q231 206 147 188T-40 255Z"
              fill={url('glint')}
              opacity=".16"
            />
            <path
              d="M-14 324Q59 287 123 313T272 269"
              fill="none"
              stroke={url('spectrum')}
              strokeWidth="4"
              filter={url('bloom')}
              opacity=".53"
            />
          </g>
        </g>
        {cuts.map((cut, i) => (
          <clipPath key={i} id={id + 'cut' + i}>
            <polygon points={cut.points} />
          </clipPath>
        ))}
      </defs>
      <use href={field} opacity=".69" />
      {cuts.map((cut, i) => (
        <g key={cut.points} clipPath={url('cut' + i)}>
          <polygon points={cut.points} fill={cut.wash} fillOpacity={cut.alpha} />
          <use href={field} transform={cut.sample} />
        </g>
      ))}
      <g fill="none" stroke={url('glint')} strokeWidth=".65" opacity=".62">
        <path d="M0 100 47 52 91 0m-44 52 98-25 46-27m-46 27 63 52 42-23M208 79l20 46M0 327l16-59 49 59 117 6 49-57" />
      </g>
    </svg>
  )
})
