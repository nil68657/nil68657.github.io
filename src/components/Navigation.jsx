import { useCallback, useEffect } from 'react'
import { SECTIONS } from '../data/sections'
import { useSpotlight } from '../lib/useSpotlight'

export function Navigation({ menuOpen, setMenuOpen }) {
  const close = useCallback(() => setMenuOpen(false), [setMenuOpen])
  const linksRef = useSpotlight()

  useEffect(() => {
    if (!menuOpen) return undefined
    const onKeyDown = (event) => {
      if (event.key === 'Escape') close()
    }
    // Past this width the menu and its toggle are hidden, so it must not stay open.
    const wide = window.matchMedia('(min-width: 961px)')
    const onWide = () => {
      if (wide.matches) close()
    }
    window.addEventListener('keydown', onKeyDown)
    wide.addEventListener('change', onWide)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      wide.removeEventListener('change', onWide)
    }
  }, [close, menuOpen])

  return (
    <nav className="masthead" aria-label="Primary navigation">
      <div className="shell masthead-row">
        <a className="wordmark" href="#top" onClick={close} aria-label="Nilanjan Chatterjee, home">
          <span className="wordmark-path">~/nilanjan</span>
          <span className="wordmark-cursor" aria-hidden />
        </a>

        <ul className="masthead-links spotlight" ref={linksRef}>
          {SECTIONS.map(({ id, label }) => (
            <li key={id}>
              <a href={`#${id}`}>
                <span className="spot-label">{label}</span>
              </a>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? 'close' : 'menu'}
        </button>
      </div>

      <div id="mobile-nav" className={`mobile-nav${menuOpen ? ' is-open' : ''}`} hidden={!menuOpen}>
        <ol className="shell">
          {SECTIONS.map(({ id, label }) => (
            <li key={id}>
              <a href={`#${id}`} onClick={close}>
                {label}
              </a>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  )
}
