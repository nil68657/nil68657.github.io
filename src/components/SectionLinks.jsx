import { SECTIONS } from '../data/sections'
import { useSpotlight } from '../lib/useSpotlight'

// Links to the main sections, at the top of the page.
export function SectionLinks() {
  const groupRef = useSpotlight({ sweep: true })
  return (
    <ul className="section-links spotlight" ref={groupRef} aria-label="Sections">
      {SECTIONS.filter(({ hero }) => hero).map(({ id, hero }) => (
        <li key={id}>
          <a className="button spot" href={`#${id}`}>
            <span className="spot-label">./{hero}</span>
          </a>
        </li>
      ))}
    </ul>
  )
}
