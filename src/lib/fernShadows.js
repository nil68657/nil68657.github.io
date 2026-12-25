// Light and fern shadows for a set of cards, drawn on one canvas so a shadow that leaves one
// card carries on across the next. The ferns are Barnsley's fern, a fractal grown from four
// repeated transforms, blurred to look like shadows cast from different heights.

const SPRITE_WIDTH = 300
const SPRITE_HEIGHT = 560
const SPRITE_PADDING = 40
const FERN_HEIGHT = 9.9983 // tallest point of the fern in its own units
const POINTS = 90000

const FROND_SPACING = 210
const SHADOW_COLOR = [2, 4, 8]

// Running-average blur, one direction. Three passes each way come close to a Gaussian.
function blurLine(source, target, start, stride, length, radius) {
  let sum = 0
  for (let i = -radius; i <= radius; i += 1) {
    if (i >= 0 && i < length) sum += source[start + i * stride]
  }
  for (let i = 0; i < length; i += 1) {
    target[start + i * stride] = sum / (radius * 2 + 1)
    const entering = i + radius + 1
    const leaving = i - radius
    if (entering < length) sum += source[start + entering * stride]
    if (leaving >= 0) sum -= source[start + leaving * stride]
  }
}

function blur(values, width, height, radius) {
  let source = Float32Array.from(values) // the caller blurs the same fern twice
  let target = new Float32Array(values.length)
  for (let pass = 0; pass < 3; pass += 1) {
    for (let y = 0; y < height; y += 1) blurLine(source, target, y * width, 1, width, radius)
    ;[source, target] = [target, source]
    for (let x = 0; x < width; x += 1) blurLine(source, target, x, width, height, radius)
    ;[source, target] = [target, source]
  }
  return source
}

// How much light the fern blocks at each pixel, 0 to 1. The stem starts at the bottom centre.
function growFern() {
  const shade = new Float32Array(SPRITE_WIDTH * SPRITE_HEIGHT)
  const scale = (SPRITE_HEIGHT - SPRITE_PADDING * 2) / FERN_HEIGHT
  let x = 0
  let y = 0
  for (let i = 0; i < POINTS; i += 1) {
    const pick = Math.random()
    const previousX = x
    if (pick < 0.01) {
      x = 0
      y = 0.16 * y
    } else if (pick < 0.86) {
      x = 0.85 * previousX + 0.04 * y
      y = -0.04 * previousX + 0.85 * y + 1.6
    } else if (pick < 0.93) {
      x = 0.2 * previousX - 0.26 * y
      y = 0.23 * previousX + 0.22 * y + 1.6
    } else {
      x = -0.15 * previousX + 0.28 * y
      y = 0.26 * previousX + 0.24 * y + 0.44
    }
    const column = Math.round(SPRITE_WIDTH / 2 + x * scale)
    const row = Math.round(SPRITE_HEIGHT - SPRITE_PADDING - y * scale)
    shade[row * SPRITE_WIDTH + column] = 1
  }
  return shade
}

function makeSprite(fern, radius, gain, opacity) {
  const canvas = document.createElement('canvas')
  canvas.width = SPRITE_WIDTH
  canvas.height = SPRITE_HEIGHT
  const context = canvas.getContext('2d')
  const image = context.createImageData(SPRITE_WIDTH, SPRITE_HEIGHT)
  const soft = blur(fern, SPRITE_WIDTH, SPRITE_HEIGHT, radius)
  for (let i = 0; i < soft.length; i += 1) {
    image.data.set(SHADOW_COLOR, i * 4)
    image.data[i * 4 + 3] = Math.min(1, soft[i] * gain) * opacity * 255
  }
  context.putImageData(image, 0, 0)
  return canvas
}

export function createFernShadows({ canvas }) {
  const context = canvas.getContext('2d')
  if (!context) return null

  const fern = growFern()
  const near = makeSprite(fern, 1, 1.7, 0.78)
  const far = makeSprite(fern, 4, 1.9, 0.55)

  let width = 0
  let height = 0
  let cards = null
  let light = null
  let fronds = []

  // boxes: the cards as { left, top, width, height, radius } inside the canvas.
  function layout(nextWidth, nextHeight, boxes) {
    width = Math.max(1, Math.round(nextWidth))
    height = Math.max(1, Math.round(nextHeight))
    canvas.width = width
    canvas.height = height

    cards = new Path2D()
    for (const box of boxes) {
      if (cards.roundRect) cards.roundRect(box.left, box.top, box.width, box.height, box.radius)
      else cards.rect(box.left, box.top, box.width, box.height)
    }

    light = context.createLinearGradient(width, 0, 0, Math.min(height, width * 1.2))
    light.addColorStop(0, 'rgba(143, 196, 255, 0.21)')
    light.addColorStop(0.55, 'rgba(143, 196, 255, 0.13)')
    light.addColorStop(1, 'rgba(87, 215, 192, 0.08)')

    // Fronds reach in from alternating sides, all the way down.
    const length = Math.min(760, Math.max(360, width * 0.62))
    const amount = Math.ceil(height / FROND_SPACING) + 1
    fronds = Array.from({ length: amount }, (_, i) => {
      const fromRight = i % 2 === 0
      const variation = Math.sin(i * 12.9898) // fixed per frond, so a resize keeps the scene
      return {
        sprite: i % 3 === 2 ? far : near,
        x: fromRight ? width + 24 : -24,
        y: (i + 0.35) * FROND_SPACING + variation * 40,
        angle: (fromRight ? -1 : 1) * (1.12 + variation * 0.22),
        flip: i % 4 < 2 ? 1 : -1,
        size: (length * (1 + variation * 0.14)) / SPRITE_HEIGHT,
        phase: i * 1.7,
      }
    })
  }

  // seconds: any steadily rising clock.
  function draw(seconds) {
    context.clearRect(0, 0, width, height)
    context.save()
    context.clip(cards)
    context.fillStyle = 'rgba(12, 16, 22, 0.88)'
    context.fillRect(0, 0, width, height)
    context.fillStyle = light
    context.fillRect(0, 0, width, height)

    const breeze = 0.65 + 0.35 * Math.sin(seconds * 0.31)
    for (const frond of fronds) {
      const sway = Math.sin(seconds * 0.62 + frond.phase) * 0.05 * breeze
      const flutter = Math.sin(seconds * 1.7 + frond.phase * 2.3) * 0.012 * breeze
      context.save()
      context.translate(frond.x, frond.y)
      context.rotate(frond.angle + sway + flutter)
      context.transform(1, 0, sway * 1.6, 1, 0, 0) // the tip bends further than the stem
      context.scale(frond.size * frond.flip, frond.size)
      context.drawImage(frond.sprite, -SPRITE_WIDTH / 2, SPRITE_PADDING - SPRITE_HEIGHT)
      context.restore()
    }
    context.restore()
  }

  return { layout, draw }
}
