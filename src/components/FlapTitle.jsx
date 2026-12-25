import { useEffect, useRef } from 'react'
import { createSplitFlap } from '../lib/splitFlap'
import { useReducedMotion } from '../lib/useReducedMotion'

// Share of the board on screen before it plays. Under half, so that one line of a two-line
// heading is enough on a very short screen.
const PLAY_AT = 0.35

// A section heading on a split-flap board. It flips into place each time it scrolls into
// view. Screen readers, print, and high-contrast themes get the plain text instead.
export function FlapTitle({ id, text }) {
  const boardRef = useRef(null)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    if (reducedMotion) return undefined
    const flaps = createSplitFlap(boardRef.current)
    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries.at(-1)
        if (!entry.isIntersecting) flaps.clear()
        else if (entry.intersectionRatio >= PLAY_AT) flaps.play()
      },
      { threshold: [0, PLAY_AT] },
    )
    observer.observe(boardRef.current)
    return () => {
      observer.disconnect()
      flaps.finish()
    }
  }, [reducedMotion, text])

  return (
    <h2 id={id} className="flap-title">
      <span className="visually-hidden">{text}</span>
      <span className="flap-board" ref={boardRef} aria-hidden>
        {text
          .toUpperCase()
          .split(' ')
          .map((word, i) => (
            <span className="flap-word" key={`${word}-${i}`}>
              {[...word].map((letter, j) => (
                <span className="flap" data-letter={letter} key={`${letter}-${j}`}>
                  <span className="flap-half flap-top" data-glyph={letter} />
                  <span className="flap-half flap-bottom" data-glyph={letter} />
                  <span className="flap-half flap-fold flap-top" />
                </span>
              ))}
            </span>
          ))}
      </span>
    </h2>
  )
}
