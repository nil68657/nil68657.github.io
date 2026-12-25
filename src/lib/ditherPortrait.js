// Turns a cut-out portrait into dithered square pixels and simulates them as particles, so
// the picture can blow apart and pull itself back together. Plain 2D canvas, no libraries.
//
// All positions are in CSS pixels of the canvas, which covers the whole section so debris
// has room to fly. The canvas is drawn at one buffer pixel per CSS pixel on purpose: the
// squares are meant to look chunky, and it keeps each frame cheap on high-density screens.

const BAYER_8 = [
  0, 32, 8, 40, 2, 34, 10, 42, 48, 16, 56, 24, 50, 18, 58, 26, 12, 44, 4, 36, 14, 46, 6, 38, 60, 28, 52, 20, 62,
  30, 54, 22, 3, 35, 11, 43, 1, 33, 9, 41, 51, 19, 59, 27, 49, 17, 57, 25, 15, 47, 7, 39, 13, 45, 5, 37, 63, 31,
  55, 23, 61, 29, 53, 21,
]

// Brightness each palette entry stands for. Entry 0 is the empty page.
const LEVELS = [0, 0.3, 0.62, 1]

// How much to exaggerate fine detail before dithering, so eyes and mouth survive.
const SHARPEN = 0.9

const SHARD_CELLS = 7
const SPARK_SHARE = 0.16
const SHOCK_SPEED = 34 // pixels per step
const AIR_TIME = 20 // steps a cell flies freely before it is pulled home
const REST_DISTANCE = 0.35
const REST_SPEED = 0.06
const POINTER_RADIUS = 58
const POINTER_FADE = 0.86 // how fast the wake closes once the mouse stops

const clamp01 = (value) => Math.min(1, Math.max(0, value))

const smoothstep = (from, to, value) => {
  const t = clamp01((value - from) / (to - from))
  return t * t * (3 - 2 * t)
}

// Pushes each cell away from the average of its neighbours.
function sharpen(tones, columns, rows) {
  const result = new Float32Array(tones.length)
  for (let y = 0; y < rows; y += 1) {
    for (let x = 0; x < columns; x += 1) {
      let sum = 0
      let samples = 0
      for (let ny = Math.max(0, y - 1); ny <= Math.min(rows - 1, y + 1); ny += 1) {
        for (let nx = Math.max(0, x - 1); nx <= Math.min(columns - 1, x + 1); nx += 1) {
          sum += tones[ny * columns + nx]
          samples += 1
        }
      }
      const tone = tones[y * columns + x]
      result[y * columns + x] = clamp01(tone + (tone - sum / samples) * SHARPEN)
    }
  }
  return result
}

// Brightness of one cell, 0 to 1. Outside the person there is a faint glow around the head,
// which keeps dark hair visible against the dark page.
function toneAt(gray, alpha, u, v) {
  const person = Math.pow(gray, 1.25) * 0.95
  const glow = 0.24 * (1 - smoothstep(0.12, 0.52, Math.hypot((u - 0.51) * 0.95, v - 0.36)))
  const fade = 1 - smoothstep(0.66, 1, v)
  return (person * alpha + glow * (1 - alpha)) * fade
}

// Returns the lit cells as { column, row, level } arrays, using an ordered Bayer pattern.
export function ditherImage(image, columns, rows) {
  const canvas = document.createElement('canvas')
  canvas.width = columns
  canvas.height = rows
  const context = canvas.getContext('2d', { willReadFrequently: true })
  if (!context) return null
  context.imageSmoothingQuality = 'high'
  context.drawImage(image, 0, 0, columns, rows)
  const { data } = context.getImageData(0, 0, columns, rows)

  const raw = new Float32Array(columns * rows)
  for (let i = 0; i < raw.length; i += 1) {
    const u = (i % columns) / columns
    const v = Math.floor(i / columns) / rows
    raw[i] = toneAt(data[i * 4] / 255, data[i * 4 + 3] / 255, u, v)
  }
  const tones = sharpen(raw, columns, rows)

  const column = []
  const row = []
  const level = []
  for (let y = 0; y < rows; y += 1) {
    for (let x = 0; x < columns; x += 1) {
      const tone = tones[y * columns + x]
      let below = 0
      while (below < LEVELS.length - 2 && tone >= LEVELS[below + 1]) below += 1
      const position = (tone - LEVELS[below]) / (LEVELS[below + 1] - LEVELS[below])
      const threshold = (BAYER_8[(y % 8) * 8 + (x % 8)] + 0.5) / 64
      const chosen = position > threshold ? below + 1 : below
      if (chosen > 0) {
        column.push(x)
        row.push(y)
        level.push(chosen)
      }
    }
  }
  return { column, row, level }
}

// '#5da8ff' to the byte order ImageData uses when written as 32-bit integers.
function packColor(hex) {
  const value = Number.parseInt(hex.trim().slice(1), 16)
  return ((255 << 24) | ((value & 255) << 16) | (value & 0xff00) | (value >> 16)) >>> 0
}

// colors: { levels: [deep, mid, light], hot, warm }, all as six-digit hex.
export function createDitherField({ canvas, image, colors }) {
  const context = canvas.getContext('2d')
  if (!context) return null

  const levelColors = [0, ...colors.levels.map(packColor)]
  const hot = packColor(colors.hot)
  const warm = packColor(colors.warm)

  let width = 0
  let height = 0
  let frame = null
  let pixels = null
  let cell = 3
  let count = 0
  let homeX, homeY, x, y, vx, vy, kickX, kickY, launch, shardAngle, shardPower, color, spark
  let age = Infinity
  let busyUntil = 0
  let pointer = null
  let pointerForce = 0

  function layout(canvasWidth, canvasHeight, box) {
    width = Math.max(1, Math.round(canvasWidth))
    height = Math.max(1, Math.round(canvasHeight))
    canvas.width = width
    canvas.height = height
    frame = context.createImageData(width, height)
    pixels = new Uint32Array(frame.data.buffer)

    cell = box.width >= 440 ? 3 : 2
    const columns = Math.max(1, Math.floor(box.width / cell))
    const rows = Math.max(1, Math.floor(box.height / cell))
    const cells = ditherImage(image, columns, rows)
    count = cells ? cells.level.length : 0

    homeX = new Float32Array(count)
    homeY = new Float32Array(count)
    vx = new Float32Array(count)
    vy = new Float32Array(count)
    kickX = new Float32Array(count)
    kickY = new Float32Array(count)
    launch = new Float32Array(count)
    shardAngle = new Float32Array(count)
    shardPower = new Float32Array(count)
    color = new Uint32Array(count)
    spark = new Uint8Array(count)

    // Neighbouring cells share most of their heading, so the picture breaks into shards
    // before the shards break into dust.
    const shards = new Map()
    for (let i = 0; i < count; i += 1) {
      homeX[i] = Math.round(box.left) + cells.column[i] * cell
      homeY[i] = Math.round(box.top) + cells.row[i] * cell
      color[i] = levelColors[cells.level[i]]
      spark[i] = Math.random() < SPARK_SHARE ? 1 : 0
      const key = Math.floor(cells.row[i] / SHARD_CELLS) * 4096 + Math.floor(cells.column[i] / SHARD_CELLS)
      if (!shards.has(key)) shards.set(key, [Math.random() - 0.5, Math.random()])
      const [angle, power] = shards.get(key)
      shardAngle[i] = angle
      shardPower[i] = power
    }
    x = homeX.slice()
    y = homeY.slice()
    age = Infinity
  }

  // Blow outward from a point. The shock reaches far cells later than near ones. With
  // `fromPoint`, everything starts packed at that point instead.
  function explode(originX, originY, { fromPoint = false } = {}) {
    const reach = 260 + Math.min(width, 1400) * 0.12
    const strength = Math.min(1, 0.55 + width / 2400)
    busyUntil = 0
    for (let i = 0; i < count; i += 1) {
      const awayX = homeX[i] - originX
      const awayY = homeY[i] - originY
      const distance = Math.hypot(awayX, awayY)
      const heading = Math.atan2(awayY, awayX) + shardAngle[i] * 0.9 + (Math.random() - 0.5) * 0.35
      const force = fromPoint ? 1 : 1 / (1 + distance / reach)
      const speed = (7 + shardPower[i] * 17 + Math.random() * 6) * force * strength
      kickX[i] = Math.cos(heading) * speed
      kickY[i] = Math.sin(heading) * speed
      launch[i] = fromPoint ? 1 : 1 + Math.floor(distance / SHOCK_SPEED)
      busyUntil = Math.max(busyUntil, launch[i] + 1)
      if (fromPoint) {
        x[i] = originX + awayX * 0.04
        y[i] = originY + awayY * 0.04
        vx[i] = 0
        vy[i] = 0
      }
    }
    age = 0
  }

  // One 1/60 s step. Returns true while anything is still moving.
  function step() {
    age += 1
    let moving = age <= busyUntil + AIR_TIME * 2
    const radiusSquared = POINTER_RADIUS * POINTER_RADIUS
    pointerForce = pointer ? pointerForce * POINTER_FADE : 0
    if (pointerForce < 0.02) pointer = null
    else moving = true
    for (let i = 0; i < count; i += 1) {
      if (age === launch[i]) {
        vx[i] += kickX[i]
        vy[i] += kickY[i]
      }
      // 0 while flying free, 1 when fully pulled home. Shards with more power fly longer.
      const pull = age < launch[i] ? 1 : clamp01((age - launch[i] - AIR_TIME * (1 + shardPower[i])) / 50)
      const toHomeX = homeX[i] - x[i]
      const toHomeY = homeY[i] - y[i]
      const damping = 0.93 - pull * 0.15
      let nextVx = (vx[i] + toHomeX * 0.06 * pull) * damping
      let nextVy = (vy[i] + toHomeY * 0.06 * pull) * damping
      if (pointer) {
        const fromX = x[i] - pointer.x
        const fromY = y[i] - pointer.y
        const squared = fromX * fromX + fromY * fromY
        if (squared < radiusSquared && squared > 0.01) {
          const distance = Math.sqrt(squared)
          const push = ((1 - distance / POINTER_RADIUS) * 3.4 * pointerForce) / distance
          nextVx += fromX * push
          nextVy += fromY * push
        }
      }
      vx[i] = nextVx
      vy[i] = nextVy
      x[i] += nextVx
      y[i] += nextVy
      if (
        !moving &&
        (Math.abs(toHomeX) > REST_DISTANCE ||
          Math.abs(toHomeY) > REST_DISTANCE ||
          Math.abs(nextVx) > REST_SPEED ||
          Math.abs(nextVy) > REST_SPEED)
      ) {
        moving = true
      }
    }
    return moving
  }

  function draw() {
    pixels.fill(0)
    for (let i = 0; i < count; i += 1) {
      const left = Math.round(x[i])
      const top = Math.round(y[i])
      if (left < 0 || top < 0 || left + cell > width || top + cell > height) continue
      let paint = color[i]
      if (spark[i] && age < busyUntil + AIR_TIME) {
        const speed = Math.abs(vx[i]) + Math.abs(vy[i])
        if (speed > 12) paint = hot
        else if (speed > 4) paint = warm
      }
      for (let dy = 0; dy < cell; dy += 1) {
        const start = (top + dy) * width + left
        for (let dx = 0; dx < cell; dx += 1) pixels[start + dx] = paint
      }
    }
    context.putImageData(frame, 0, 0)
  }

  function settle() {
    x.set(homeX)
    y.set(homeY)
    vx.fill(0)
    vy.fill(0)
    age = Infinity
  }

  return {
    layout,
    explode,
    step,
    draw,
    settle,
    clear: () => context.clearRect(0, 0, width, height),
    setPointer: (next) => {
      pointer = next
      pointerForce = next ? 1 : 0
    },
  }
}
