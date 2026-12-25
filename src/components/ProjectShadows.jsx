import { useEffect, useRef, useState } from 'react'
import { createFernShadows } from '../lib/fernShadows'
import { useReducedMotion } from '../lib/useReducedMotion'

const FRAME_INTERVAL = 32

// Lights the project cards inside it and drifts fern shadows across them. The canvas sits
// under the cards, so text is never covered. Until it is ready, and without canvas support,
// the cards keep their plain background.
export function ProjectShadows({ children }) {
  const canvasRef = useRef(null)
  const [lit, setLit] = useState(false)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    const stage = canvas.parentElement
    const shadows = createFernShadows({ canvas })
    if (!shadows) return undefined

    let frame = 0
    let lastDraw = 0
    let elapsed = 0

    const layout = () => {
      const outer = stage.getBoundingClientRect()
      const boxes = [...stage.querySelectorAll('.project')].map((card) => {
        const box = card.getBoundingClientRect()
        return {
          left: box.left - outer.left,
          top: box.top - outer.top,
          width: box.width,
          height: box.height,
          radius: Number.parseFloat(getComputedStyle(card).borderTopLeftRadius) || 0,
        }
      })
      shadows.layout(outer.width, outer.height, boxes)
      shadows.draw(elapsed)
    }

    const tick = (time) => {
      frame = requestAnimationFrame(tick)
      if (time - lastDraw < FRAME_INTERVAL) return
      // Cap the gap, so the ferns carry on from where they were after a pause.
      elapsed += Math.min(time - lastDraw, 100) / 1000
      lastDraw = time
      shadows.draw(elapsed)
    }

    const pause = () => {
      cancelAnimationFrame(frame)
      frame = 0
    }

    layout()
    setLit(true)

    const resizeObserver = new ResizeObserver(layout)
    resizeObserver.observe(stage)

    const visibilityObserver = new IntersectionObserver((entries) => {
      if (!entries.at(-1).isIntersecting) pause()
      else if (!frame && !reducedMotion) frame = requestAnimationFrame(tick)
    })
    visibilityObserver.observe(stage)

    return () => {
      pause()
      resizeObserver.disconnect()
      visibilityObserver.disconnect()
    }
  }, [reducedMotion])

  return (
    <div className={lit ? 'project-stage is-lit' : 'project-stage'}>
      <canvas className="project-shadows" ref={canvasRef} aria-hidden />
      {children}
    </div>
  )
}
