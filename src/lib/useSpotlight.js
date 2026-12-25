import { useEffect, useRef } from 'react'
import { useReducedMotion } from './useReducedMotion'

const SWEEP_DELAY = 500
const SWEEP_TIME = 1500
const SWEEP_MARGIN = 120
const SWEEP_LIMIT = SWEEP_DELAY + SWEEP_TIME + 600

// A light that follows the pointer or keyboard focus across a group of links. The hook only
// aims it: each `.spot` and `.spot-label` gets the light's position in its own coordinates,
// and the drawing is in index.css. With `sweep`, the light also crosses the group once on
// load, and each link stays dark until the light has passed it.
export function useSpotlight({ sweep = false } = {}) {
  const groupRef = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const group = groupRef.current
    const targets = [...group.querySelectorAll('.spot, .spot-label')]
    let aimFrame = 0
    let sweepFrame = 0
    let sweepTimer = 0
    let limitTimer = 0
    let point = null

    const aim = (x, y) => {
      const boxes = targets.map((target) => target.getBoundingClientRect())
      targets.forEach((target, i) => {
        target.style.setProperty('--spot-x', `${x - boxes[i].left}px`)
        target.style.setProperty('--spot-y', `${y - boxes[i].top}px`)
      })
      return boxes
    }

    const endSweep = () => {
      clearTimeout(sweepTimer)
      clearTimeout(limitTimer)
      cancelAnimationFrame(sweepFrame)
      group.classList.remove('is-dark')
      for (const target of targets) target.classList.remove('is-revealed')
    }

    const light = (x, y) => {
      endSweep()
      point = [x, y]
      group.classList.add('is-spotlit')
      if (aimFrame) return
      aimFrame = requestAnimationFrame(() => {
        aimFrame = 0
        aim(...point)
      })
    }

    const onPointer = (event) => light(event.clientX, event.clientY)
    const onFocus = (event) => {
      const box = event.target.getBoundingClientRect()
      light(box.left + box.width / 2, box.top + box.height / 2)
    }
    const dim = () => group.classList.remove('is-spotlit')

    const finishSweep = () => {
      endSweep()
      dim()
    }

    const startSweep = () => {
      group.classList.add('is-spotlit')
      let start = 0
      const step = (time) => {
        start ||= time
        const progress = Math.min((time - start) / SWEEP_TIME, 1)
        const area = group.getBoundingClientRect()
        const x = area.left - SWEEP_MARGIN + (area.width + SWEEP_MARGIN * 2) * progress
        const boxes = aim(x, area.top + area.height / 2)
        targets.forEach((target, i) => {
          if (x > boxes[i].left + boxes[i].width / 2) target.classList.add('is-revealed')
        })
        if (progress < 1) {
          sweepFrame = requestAnimationFrame(step)
          return
        }
        finishSweep()
      }
      sweepFrame = requestAnimationFrame(step)
    }

    if (sweep && !reducedMotion) {
      group.classList.add('is-dark')
      sweepTimer = setTimeout(startSweep, SWEEP_DELAY)
      // Links must never stay dark, even where the browser is slow to draw frames.
      limitTimer = setTimeout(finishSweep, SWEEP_LIMIT)
    }

    group.addEventListener('pointermove', onPointer)
    group.addEventListener('pointerdown', onPointer)
    group.addEventListener('pointerleave', dim)
    group.addEventListener('focusin', onFocus)
    group.addEventListener('focusout', dim)
    return () => {
      finishSweep()
      cancelAnimationFrame(aimFrame)
      group.removeEventListener('pointermove', onPointer)
      group.removeEventListener('pointerdown', onPointer)
      group.removeEventListener('pointerleave', dim)
      group.removeEventListener('focusin', onFocus)
      group.removeEventListener('focusout', dim)
    }
  }, [reducedMotion, sweep])

  return groupRef
}
