// A five-lobed torus knot is machined from a virtual tube. Generate vector artwork
// once, sorting its faces by depth so the alternating over/under weave is visible.
type Vec = [number, number, number]
const tau = Math.PI * 2
const unit = (v: Vec): Vec => {
  const n = Math.hypot(...v)
  return [v[0] / n, v[1] / n, v[2] / n]
}
const cross = (a: Vec, b: Vec): Vec => [
  a[1] * b[2] - a[2] * b[1],
  a[2] * b[0] - a[0] * b[2],
  a[0] * b[1] - a[1] * b[0],
]
function vertex(t: number, a: number) {
  const radius = 44 + 18 * Math.cos(5 * t)
  const dr = -90 * Math.sin(5 * t)
  const c = Math.cos(2 * t),
    s = Math.sin(2 * t)
  const tangent = unit([dr * c - 2 * radius * s, dr * s + 2 * radius * c, 95 * Math.cos(5 * t)])
  const side = unit(cross(tangent, [0, 0, 1]))
  const up = cross(side, tangent)
  const normal = side.map((v, i) => v * Math.cos(a) + up[i] * Math.sin(a)) as Vec
  return {
    x: 80 + radius * c + 8.8 * normal[0],
    y: 80 + radius * s + 8.8 * normal[1],
    z: 19 * Math.sin(5 * t) + 8.8 * normal[2],
    normal,
  }
}
// The crystal relief uses continuous cross-section gradients so curved highlights
// stay smooth when the card is enlarged. Depth sorting preserves the woven shape.
function glassEngraving() {
  const steps = 320,
    radius = 8.8
  const line = Array.from({ length: steps }, (_, i) => {
    const t = (i * tau) / steps,
      r = 44 + 18 * Math.cos(5 * t),
      dr = -90 * Math.sin(5 * t)
    const c = Math.cos(2 * t),
      s = Math.sin(2 * t)
    const tangent = unit([dr * c - 2 * r * s, dr * s + 2 * r * c, 95 * Math.cos(5 * t)])
    const side = unit([-tangent[1], tangent[0], 0])
    const front = cross(tangent, side)
    return { x: 80 + r * c, y: 80 + r * s, z: 19 * Math.sin(5 * t), side, front }
  })
  const fixed = (n: number) => n.toFixed(2)
  const outline = (p: (typeof line)[number], sign: number) =>
    fixed(p.x + sign * radius * p.side[0]) + ',' + fixed(p.y + sign * radius * p.side[1])
  const gradients: string[] = []
  const strips: { z: number; svg: string }[] = []
  const bloom = (v: number, center: number, width: number) =>
    Math.exp(-((v - center) ** 2) / (width * width))
  for (let i = 0; i < steps; i++) {
    const p = line[i],
      q = line[(i + 1) % steps]
    const stops: string[] = []
    for (let j = 0; j <= 32; j++) {
      const a = -Math.cos((j * Math.PI) / 32),
        f = Math.sqrt(Math.max(0, 1 - a * a))
      const nx = a * p.side[0] + f * p.front[0],
        ny = a * p.side[1] + f * p.front[1],
        nz = f * p.front[2]
      const rx = 2 * nz * nx,
        ry = 2 * nz * ny,
        rz = 2 * nz * nz - 1
      const light = -0.53 * rx - 0.72 * ry + 0.29 * rz
      const rim = (1 - nz) ** 2.3,
        base = 48 + 54 * (-0.35 * nx - 0.47 * ny + 0.74 * nz) + 36 * rim
      const windowLight = 116 * bloom(light, 0.53, 0.28) + 72 * bloom(light, 0.65, 0.065)
      const tint = rx * 0.82 + ry * 0.3 - rz * 0.25
      const cyan = bloom(tint, -0.35, 0.22),
        violet = bloom(tint, 0.56, 0.21),
        amber = bloom(ry + 0.55 * rz, -0.73, 0.17)
      const rgb = [
        base * 0.78 + windowLight + 69 * violet + 82 * amber + 16 * rim,
        base + 6 + windowLight + 74 * cyan + 39 * amber,
        base * 1.06 + 18 + windowLight + 77 * violet + 69 * cyan,
      ]
      const tone =
        '#' +
        rgb
          .map((v) =>
            Math.min(255, Math.max(0, Math.round(v)))
              .toString(16)
              .padStart(2, '0'),
          )
          .join('')
      stops.push('<stop offset="' + ((a + 1) / 2).toFixed(4) + '" stop-color="' + tone + '"/>')
    }
    const ax = p.x - radius * p.side[0],
      ay = p.y - radius * p.side[1]
    gradients.push(
      '<linearGradient id="g' +
        i +
        '" gradientUnits="userSpaceOnUse" x1="' +
        fixed(ax) +
        '" y1="' +
        fixed(ay) +
        '" x2="' +
        fixed(2 * p.x - ax) +
        '" y2="' +
        fixed(2 * p.y - ay) +
        '">' +
        stops.join('') +
        '</linearGradient>',
    )
    const path =
      'M' + outline(p, -1) + 'L' + outline(q, -1) + 'L' + outline(q, 1) + 'L' + outline(p, 1) + 'Z'
    strips.push({
      z: (p.z + q.z) / 2,
      svg:
        '<path d="' +
        path +
        '" fill="url(#g' +
        i +
        ')" stroke="url(#g' +
        i +
        ')" stroke-width=".18"/>',
    })
  }
  strips.sort((a, b) => a.z - b.z)
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160"><defs>' +
    gradients.join('') +
    '</defs>' +
    strips.map((f) => f.svg).join('') +
    '</svg>'
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)
}

function engrave() {
  const faces: { z: number; path: string }[] = []
  const steps = 160,
    sides = 20
  const mesh = Array.from({ length: steps }, (_, i) =>
    Array.from({ length: sides }, (_, j) => vertex((i * tau) / steps, (j * tau) / sides)),
  )
  for (let i = 0; i < steps; i++)
    for (let j = 0; j < sides; j++) {
      const next = (i + 1) % steps,
        edge = (j + 1) % sides
      const quad = [mesh[i][j], mesh[next][j], mesh[next][edge], mesh[i][edge]]
      const n = unit(
        quad.reduce<Vec>(
          (a, v) => [a[0] + v.normal[0], a[1] + v.normal[1], a[2] + v.normal[2]],
          [0, 0, 0],
        ),
      )
      if (n[2] < -0.12) continue
      const lighting = n[0] * -0.46 + n[1] * -0.63 + n[2] * 0.63
      const stripe = Math.sin(lighting * 8.5 + 0.35)
      const shade = Math.round(
        Math.max(23, Math.min(251, 109 + 83 * lighting + 47 * stripe + (j % 3 === 0 ? 8 : 0))),
      )
      const tone =
        'rgb(' + [shade, Math.min(255, shade + 2), Math.min(255, shade + 2)].join(',') + ')'
      const points = quad.map((v) => v.x.toFixed(2) + ' ' + v.y.toFixed(2)).join('L')
      faces.push({
        z: quad.reduce((a, v) => a + v.z, 0),
        path:
          '<path d="M' +
          points +
          'Z" fill="' +
          tone +
          '" stroke="' +
          tone +
          '" stroke-width=".42"/>',
      })
    }
  faces.sort((a, b) => a.z - b.z)
  const svg =
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 160 160">' +
    faces.map((f) => f.path).join('') +
    '</svg>'
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg)
}
const metalKnot = engrave()
let glassKnot: string | undefined
export function knotImage(glass: boolean) {
  if (!glass) return metalKnot
  return (glassKnot ??= glassEngraving())
}

// Artwork maintenance: from the Vite development page's console, run
// await (await import('/src/cards/engraving.ts')).saveEngraving('glass')
// and replace the file of the same name in src/cards/artwork/.
export async function renderEngraving(finish: 'metal' | 'glass') {
  const image = new Image()
  image.src = knotImage(finish === 'glass')
  await image.decode()
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = 800
  const brush = canvas.getContext('2d')
  if (!brush) throw new Error('需要 Canvas 2D 来导出雕纹')
  brush.drawImage(image, 0, 0, canvas.width, canvas.height)
  return canvas.toDataURL('image/webp', .98)
}
export async function saveEngraving(finish: 'metal' | 'glass') {
  const link = document.createElement('a')
  link.href = await renderEngraving(finish)
  link.download = 'knot-' + finish + '.webp'
  link.click()
}

