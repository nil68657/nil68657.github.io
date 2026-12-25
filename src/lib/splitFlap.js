// Drives a split-flap board, the kind airports used for departures. Each tile flips through
// a few letters and colour chips before it lands on its own letter.
//
// Expects `.flap` tiles with a data-letter and three children: top half, bottom half, and
// the fold that swings between them. Halves draw their letter from data-glyph in CSS.

const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
const CHIPS = ['#azure', '#teal', '#ember'] // painted as a solid colour, not a letter
const CHIP_SHARE = 0.16
const FLIP_MS = 78
const STAGGER_MS = 38
const MIN_FLIPS = 4
const MAX_FLIPS = 8
const GRACE_MS = 500

const pick = (list) => list[Math.floor(Math.random() * list.length)]

function paint(half, glyph) {
  const isChip = glyph.startsWith('#')
  const letter = isChip ? '' : glyph
  const chip = isChip ? glyph.slice(1) : ''
  if (half.dataset.glyph !== letter) half.dataset.glyph = letter
  if ((half.dataset.chip ?? '') !== chip) half.dataset.chip = chip
}

export function createSplitFlap(board) {
  const tiles = [...board.querySelectorAll('.flap')].map((element) => {
    const [top, bottom, fold] = element.children
    return { top, bottom, fold, letter: element.dataset.letter, shown: element.dataset.letter, stack: [], delay: 0 }
  })
  let frame = 0
  let limit = 0
  let start = 0
  let armed = true

  const rest = (tile, glyph) => {
    paint(tile.top, glyph)
    paint(tile.bottom, glyph)
    tile.fold.style.visibility = 'hidden'
    tile.shown = glyph
  }

  // position: how many flips the tile has done, with a fraction for the one in progress.
  const pose = (tile, position) => {
    const flips = tile.stack.length - 1
    if (position >= flips) {
      rest(tile, tile.letter)
      return false
    }
    const index = Math.max(0, Math.floor(position))
    const turn = Math.max(0, position - index) ** 1.4 // falls faster as it goes
    const from = tile.stack[index]
    const to = tile.stack[index + 1]
    const falling = turn < 0.5
    paint(tile.top, to)
    paint(tile.bottom, from)
    paint(tile.fold, falling ? from : to)
    tile.fold.className = `flap-half flap-fold ${falling ? 'flap-top' : 'flap-bottom'}`
    tile.fold.style.visibility = 'visible'
    tile.fold.style.transform = `perspective(320px) rotateX(${falling ? -180 * turn : 180 * (1 - turn)}deg)`
    tile.shown = from
    return true
  }

  const stop = () => {
    clearTimeout(limit)
    cancelAnimationFrame(frame)
    frame = 0
  }

  const finish = () => {
    stop()
    for (const tile of tiles) rest(tile, tile.letter)
  }

  const tick = (time) => {
    start ||= time
    let moving = false
    for (const tile of tiles) {
      if (pose(tile, (time - start - tile.delay) / FLIP_MS)) moving = true
    }
    frame = moving ? requestAnimationFrame(tick) : 0
  }

  return {
    // Runs once, then waits for clear() before it will run again.
    play() {
      if (!armed) return
      armed = false
      start = 0
      tiles.forEach((tile, i) => {
        const flips = MIN_FLIPS + Math.floor(Math.random() * (MAX_FLIPS - MIN_FLIPS + 1))
        const passing = Array.from({ length: flips - 1 }, () =>
          Math.random() < CHIP_SHARE ? pick(CHIPS) : pick(LETTERS),
        )
        tile.stack = [tile.shown, ...passing, tile.letter]
        tile.delay = i * STAGGER_MS
      })
      frame = requestAnimationFrame(tick)
      // The heading must not stay scrambled where the browser is slow to draw frames.
      limit = setTimeout(finish, tiles.length * STAGGER_MS + (MAX_FLIPS + 1) * FLIP_MS + GRACE_MS)
    },
    clear() {
      stop()
      armed = true
      for (const tile of tiles) rest(tile, '')
    },
    finish,
  }
}
