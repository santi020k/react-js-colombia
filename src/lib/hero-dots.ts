import shapes from '../data/shapes.json'
import { bandAt, bands, createRandom, fillShape, type Point } from './dots'

/**
 * The hero's 2,525 dots. They open as the electrons of the community's atom, leave its orbits and
 * settle as "2027". The flag stays still while people move through it: a dot takes the color of
 * the band it is in. The page draws the same two pictures in SVG for visitors who ask for less
 * motion and until this module takes over.
 */
const orbitTime = 1000
const departures = 900
const flightTime = 1300
const settledAt = orbitTime + departures + flightTime

const gap = 70
const lineGap = 90
const orbitTilts = [0, Math.PI / 3, -Math.PI / 3]
const colors = { yellow: '#ffde2e', blue: '#1f7bea', red: '#ee3a57' }

interface Dot {
  home: Point
  /** Radius share inside the nucleus, or the place on an orbit. */
  orbit: number
  angle: number
  drift: number
  leaves: number
  bend: number
  push: Point
}

interface Layout {
  dots: Dot[]
  radius: number
  stage: DOMRect
  size: { width: number; height: number }
}

const easeInOut = (value: number) => (value < 0.5 ? 4 * value ** 3 : 1 - (-2 * value + 2) ** 3 / 2)

/** The shape is drawn once at the stage's size and read back, so the dots only fill the digits. */
const digitsAt = (width: number, height: number) => {
  const canvas = document.createElement('canvas')
  canvas.width = Math.ceil(width)
  canvas.height = Math.ceil(height)
  const context = canvas.getContext('2d', { willReadFrequently: true })
  if (!context) return
  const { twenty, twentySeven } = shapes
  const stacked = width / height < 2
  const scale = stacked ? width / twenty.width : width / (twenty.width + gap + twentySeven.width)
  const second = stacked ? { x: 0, y: twenty.height + lineGap } : { x: twenty.width + gap, y: 0 }
  context.scale(scale, scale)
  context.fill(new Path2D(twenty.path))
  context.translate(second.x, second.y)
  context.fill(new Path2D(twentySeven.path))
  const { data } = context.getImageData(0, 0, canvas.width, canvas.height)
  return (x: number, y: number) => (data[(Math.floor(y) * canvas.width + Math.floor(x)) * 4 + 3] ?? 0) > 127
}

const createLayout = (hero: HTMLElement, stageElement: HTMLElement, count: number): Layout | undefined => {
  const bounds = hero.getBoundingClientRect()
  const box = stageElement.getBoundingClientRect()
  const stage = new DOMRect(box.x - bounds.x, box.y - bounds.y, box.width, box.height)
  const inside = digitsAt(stage.width, stage.height)
  if (!inside) return
  const random = createRandom(2027)
  const { points, step } = fillShape(inside, stage.width, stage.height, count, random)
  // Neighbors in the atom stay neighbors on the way out, so the flight reads as one crowd.
  points.sort((a, b) => a.x - b.x)
  const dots = points.map((home, index): Dot => {
    const nucleus = random() < 0.13
    return {
      home: { x: home.x + stage.x, y: home.y + stage.y },
      orbit: nucleus ? -1 : index % orbitTilts.length,
      angle: random() * Math.PI * 2,
      drift: nucleus ? Math.sqrt(random()) : (random() + random() - 1) * 0.75,
      leaves: orbitTime + ((index / points.length) * 0.7 + random() * 0.3) * departures,
      bend: (random() - 0.5) * 180,
      push: { x: 0, y: 0 }
    }
  })
  return { dots, radius: Math.max(0.7, step * 0.34), stage, size: { width: bounds.width, height: bounds.height } }
}

const atomPosition = (dot: Dot, stage: DOMRect, time: number): Point => {
  const size = Math.min(stage.height * 1.18, stage.width)
  const center = { x: stage.x + stage.width / 2, y: stage.y + stage.height / 2 }
  if (dot.orbit < 0) {
    const distance = dot.drift * size * 0.085
    return { x: center.x + Math.cos(dot.angle) * distance, y: center.y + Math.sin(dot.angle) * distance }
  }
  const tilt = orbitTilts[dot.orbit] ?? 0
  const angle = dot.angle + time * 0.0011
  const width = size * (0.135 + dot.drift * 0.03)
  const height = size * (0.47 + dot.drift * 0.03)
  const x = Math.cos(angle) * width
  const y = Math.sin(angle) * height
  return {
    x: center.x + x * Math.cos(tilt) - y * Math.sin(tilt),
    y: center.y + x * Math.sin(tilt) + y * Math.cos(tilt)
  }
}

const positionAt = (dot: Dot, stage: DOMRect, time: number): Point => {
  const progress = Math.min(1, Math.max(0, (time - dot.leaves) / flightTime))
  if (progress === 1) return dot.home
  const start = atomPosition(dot, stage, Math.min(time, dot.leaves))
  const eased = easeInOut(progress)
  const x = start.x + (dot.home.x - start.x) * eased
  const y = start.y + (dot.home.y - start.y) * eased
  return { x, y: y + Math.sin(progress * Math.PI) * dot.bend }
}

const reach = 90

/** Ease a dot toward the place the pointer leaves for it. Returns whether it still moves. */
const pushFrom = (dot: Dot, pointer: Point | undefined) => {
  let goal = { x: 0, y: 0 }
  if (pointer) {
    const away = { x: dot.home.x - pointer.x, y: dot.home.y - pointer.y }
    const distance = Math.hypot(away.x, away.y) || 1
    const force = distance < reach ? (1 - distance / reach) ** 2 * 34 : 0
    goal = { x: (away.x / distance) * force, y: (away.y / distance) * force }
  }
  const change = { x: (goal.x - dot.push.x) * 0.16, y: (goal.y - dot.push.y) * 0.16 }
  dot.push.x += change.x
  dot.push.y += change.y
  return Math.abs(change.x) + Math.abs(change.y) > 0.02
}

const start = (hero: HTMLElement) => {
  const canvas = hero.querySelector('canvas')
  const stageElement = hero.querySelector<HTMLElement>('[data-hero-stage]')
  const context = canvas?.getContext('2d')
  if (!(canvas && context && stageElement)) return

  const count = Number(hero.dataset['heroDots'])
  let layout = createLayout(hero, stageElement, count)
  let elapsed = 0
  let previous: number | undefined
  let pointer: Point | undefined
  let frame = 0

  const resize = () => {
    if (!layout) return
    const density = Math.min(window.devicePixelRatio, 2)
    canvas.width = Math.round(layout.size.width * density)
    canvas.height = Math.round(layout.size.height * density)
    context.setTransform(density, 0, 0, density, 0, 0)
  }

  const draw = ({ dots, radius, size, stage }: Layout) => {
    context.clearRect(0, 0, size.width, size.height)
    const paths = { yellow: new Path2D(), blue: new Path2D(), red: new Path2D() }
    let moving = elapsed < settledAt
    for (const dot of dots) {
      const position = positionAt(dot, stage, elapsed)
      if (elapsed >= settledAt && pushFrom(dot, pointer)) moving = true
      const x = position.x + dot.push.x
      const y = position.y + dot.push.y
      const path = paths[bandAt((position.y - stage.y) / stage.height)]
      path.moveTo(x + radius, y)
      path.arc(x, y, radius, 0, Math.PI * 2)
    }
    for (const band of bands) {
      context.fillStyle = colors[band]
      context.fill(paths[band])
    }
    return moving
  }

  const tick = (now: number) => {
    frame = 0
    if (!layout) return
    // Real time, so a slow device skips frames and still finishes the opening within five seconds.
    elapsed += now - (previous ?? now)
    previous = now
    const moving = draw(layout)
    hero.dataset['heroState'] = elapsed < settledAt ? 'opening' : 'settled'
    if (moving) request()
    else previous = undefined
  }

  const request = () => {
    if (frame === 0) frame = requestAnimationFrame(tick)
  }

  resize()
  request()

  // A hidden tab stops the clock, so nobody comes back to a finished opening.
  document.addEventListener('visibilitychange', () => {
    previous = undefined
  })

  new ResizeObserver(() => {
    const { height, width } = hero.getBoundingClientRect()
    if (width === layout?.size.width && height === layout.size.height) return
    layout = createLayout(hero, stageElement, count)
    resize()
    if (layout) draw(layout)
    request()
  }).observe(hero)

  hero.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch') return
    const bounds = hero.getBoundingClientRect()
    pointer = { x: event.clientX - bounds.x, y: event.clientY - bounds.y }
    request()
  })
  hero.addEventListener('pointerleave', () => {
    pointer = undefined
    request()
  })
}

const opening = document.querySelector<HTMLElement>('[data-hero-dots]')
if (opening && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) start(opening)
