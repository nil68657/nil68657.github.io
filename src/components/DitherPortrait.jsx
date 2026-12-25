import { useEffect, useRef, useState } from 'react'
import portraitUrl from '../assets/portrait.webp'
import { createDitherField } from '../lib/ditherPortrait'
import { useReducedMotion } from '../lib/useReducedMotion'

const STEP_MS = 1000 / 60
const MAX_STEPS_PER_FRAME = 4

function readColors(element) {
  const styles = getComputedStyle(element)
  const color = (name) => styles.getPropertyValue(name)
  return {
    levels: [color('--dither-deep'), color('--accent'), color('--ink')],
    hot: color('--ember'),
    warm: color('--signal'),
  }
}

// The portrait as dithered squares. It bursts into place when scrolled into view, parts around
// the mouse, and blows apart on click. The canvas fills the nearest positioned ancestor, so
// debris can fly past the picture. Without canvas support the photo itself shows.
export function DitherPortrait() {
  const canvasRef = useRef(null)
  const photoRef = useRef(null)
  const explodeRef = useRef(null)
  const [ready, setReady] = useState(false)
  const [loaded, setLoaded] = useState(false)
  const reducedMotion = useReducedMotion()

  // A cached photo can finish loading before React attaches onLoad.
  useEffect(() => {
    if (photoRef.current.complete && photoRef.current.naturalWidth > 0) setLoaded(true)
  }, [])

  useEffect(() => {
    if (!loaded) return undefined
    const canvas = canvasRef.current
    const photo = photoRef.current
    const stage = canvas.offsetParent
    if (!stage) return undefined
    const field = createDitherField({ canvas, image: photo, colors: readColors(canvas) })
    if (!field) return undefined

    let frame = 0
    let lastTime = 0
    let owed = 0
    let onScreen = false
    let burstPending = !reducedMotion
    let box = null

    const tick = (time) => {
      frame = 0
      owed = Math.min(owed + (lastTime ? time - lastTime : STEP_MS), STEP_MS * MAX_STEPS_PER_FRAME)
      lastTime = time
      let moving = true
      // 1 ms of slack, so a 60 Hz screen gets exactly one step per frame.
      while (owed >= STEP_MS - 1) {
        moving = field.step()
        owed -= STEP_MS
      }
      if (moving) {
        field.draw()
        run()
      } else {
        field.settle()
        field.draw()
        lastTime = 0
      }
    }

    // Nothing is drawn while a burst is pending, so it starts from an empty canvas.
    const run = () => {
      if (!frame && onScreen && !burstPending) frame = requestAnimationFrame(tick)
    }

    const pause = () => {
      cancelAnimationFrame(frame)
      frame = 0
      lastTime = 0
    }

    const layout = () => {
      const outer = stage.getBoundingClientRect()
      const inner = photo.getBoundingClientRect()
      box = {
        left: inner.left - outer.left,
        top: inner.top - outer.top,
        width: inner.width,
        height: inner.height,
      }
      field.layout(outer.width, outer.height, box)
      if (burstPending) field.clear()
      else field.draw()
    }

    const explode = (x, y, options) => {
      field.explode(x, y, options)
      run()
    }

    const burst = () => {
      burstPending = false
      explode(box.left + box.width * 0.5, box.top + box.height * 0.42, { fromPoint: true })
    }

    const toStage = (event) => {
      const outer = stage.getBoundingClientRect()
      return { x: event.clientX - outer.left, y: event.clientY - outer.top }
    }

    const onPointerMove = (event) => {
      if (event.pointerType === 'touch' || burstPending) return
      field.setPointer(toStage(event))
      run()
    }

    const onPointerLeave = () => {
      field.setPointer(null)
      run()
    }

    const onClick = (event) => {
      if (burstPending) return
      const { x, y } = toStage(event)
      explode(x, y)
    }

    layout()
    setReady(true)

    const resizeObserver = new ResizeObserver(layout)
    resizeObserver.observe(stage)

    // Burst once a good part of the picture is visible, and again after it has fully left.
    const visibilityObserver = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1)
        onScreen = entry.isIntersecting
        if (!onScreen) {
          pause()
          field.settle()
          if (!reducedMotion) {
            burstPending = true
            field.clear()
          }
        } else if (burstPending && entry.intersectionRatio >= 0.35) {
          burst()
        } else {
          run()
        }
      },
      { threshold: [0, 0.35] },
    )
    visibilityObserver.observe(photo)

    if (!reducedMotion) {
      explodeRef.current = () => {
        if (burstPending) burst()
        else explode(box.left + box.width * 0.5, box.top + box.height * 0.42)
      }
      stage.addEventListener('pointermove', onPointerMove)
      stage.addEventListener('pointerleave', onPointerLeave)
      photo.addEventListener('click', onClick)
    }

    return () => {
      pause()
      resizeObserver.disconnect()
      visibilityObserver.disconnect()
      explodeRef.current = null
      stage.removeEventListener('pointermove', onPointerMove)
      stage.removeEventListener('pointerleave', onPointerLeave)
      photo.removeEventListener('click', onClick)
    }
  }, [loaded, reducedMotion])

  return (
    <>
      <canvas className="portrait-canvas" ref={canvasRef} aria-hidden />
      <figure className={ready ? 'portrait is-dithered' : 'portrait'}>
        <img
          ref={photoRef}
          src={portraitUrl}
          width="480"
          height="477"
          loading="lazy"
          alt="Portrait of Nilanjan Chatterjee"
          draggable="false"
          onLoad={() => setLoaded(true)}
        />
        {/* Holds its space before the portrait is ready, so the section never changes height. */}
        {!reducedMotion ? (
          <figcaption>
            <button type="button" className="button" onClick={() => explodeRef.current?.()}>
              ./explode portrait.webp
            </button>
          </figcaption>
        ) : null}
      </figure>
    </>
  )
}
