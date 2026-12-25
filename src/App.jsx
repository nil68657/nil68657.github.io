import { useEffect, useState } from 'react'
import { DitherPortrait } from './components/DitherPortrait'
import { ExperienceTimeline } from './components/ExperienceTimeline'
import { FlapTitle } from './components/FlapTitle'
import { MandelbrotBackdrop } from './components/MandelbrotBackdrop'
import { Navigation } from './components/Navigation'
import { SectionLinks } from './components/SectionLinks'
import { EXPERIENCES, PROFILE } from './data/portfolio'
import { OpenUIBlock } from './openui/renderers'
import expertiseProgram from './openui/programs/expertise.oui?raw'
import impactProgram from './openui/programs/impact.oui?raw'
import metricsProgram from './openui/programs/metrics.oui?raw'
import projectsProgram from './openui/programs/projects.oui?raw'
import scholarProgram from './openui/programs/scholar.oui?raw'
import speakingProgram from './openui/programs/speaking.oui?raw'
import upstreamProgram from './openui/programs/upstream.oui?raw'

function ArrowUpRight() {
  return (
    <svg className="arrow" viewBox="0 0 16 16" aria-hidden>
      <path d="M4 12 12 4M5 4h7v7" />
    </svg>
  )
}

// A shell prompt line above each section heading, e.g. "$ ls ./projects".
function Prompt({ children }) {
  return (
    <p className="prompt">
      <span className="prompt-path">~/nilanjan</span>
      <span className="prompt-sign" aria-hidden>
        $
      </span>{' '}
      {children}
    </p>
  )
}

function SectionHead({ id, command, title, children }) {
  return (
    <header className="section-head">
      <Prompt>{command}</Prompt>
      <FlapTitle id={id} text={title} />
      {children ? <p className="section-lede">{children}</p> : null}
    </header>
  )
}

function useScrollProgress() {
  useEffect(() => {
    let frame = 0
    const update = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight
      const progress = scrollable > 0 ? window.scrollY / scrollable : 0
      document.documentElement.style.setProperty('--scroll-progress', `${progress * 100}%`)
      frame = 0
    }
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])
}

const current = EXPERIENCES[0]

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  useScrollProgress()

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  return (
    <>
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <MandelbrotBackdrop />
      <div className="scroll-progress" aria-hidden />
      <div className="page-noise" aria-hidden />
      <Navigation menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <div className="page-content">
        <main id="main-content">
          <header id="top" className="hero shell">
            <div className="hero-copy">
              <Prompt>whoami</Prompt>
              <h1>Nilanjan Chatterjee</h1>
              <p className="hero-role">
                {current.title} <span className="dim">@</span> <span className="accent">AMD</span>
                <span className="dim"> · {PROFILE.location}</span>
              </p>
              <p className="hero-lede">
                I’ve built data platforms for 13 years. At AMD I own the lakehouse that carries silicon
                validation and manufacturing data to the GPU clusters where our models are trained and served.
              </p>
              <SectionLinks />
              <p className="hero-actions">
                <a className="button" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
                  linkedin
                  <ArrowUpRight />
                </a>
                <a className="button" href={PROFILE.github} target="_blank" rel="noopener noreferrer">
                  github
                  <ArrowUpRight />
                </a>
              </p>
            </div>

            <aside className="window hero-aside" aria-label="At a glance">
              <div className="window-bar" aria-hidden>
                <i />
                <i />
                <i />
                <span>profile.yaml</span>
              </div>
              <dl className="window-body yaml">
                <div>
                  <dt>now</dt>
                  <dd>
                    {current.title}, {current.company}
                  </dd>
                </div>
                <div>
                  <dt>since</dt>
                  <dd>2013</dd>
                </div>
                <div>
                  <dt>industries</dt>
                  <dd>semiconductor, financial services, cloud, telecom</dd>
                </div>
                <div>
                  <dt>upstream</dt>
                  <dd>
                    <a href="#open-source">duckdb, pg_duckdb, dask, ibis, pgrust</a>
                  </dd>
                </div>
              </dl>
            </aside>
          </header>

          <section className="shell figures-band" aria-label="Career highlights">
            <OpenUIBlock program={metricsProgram} />
          </section>

          <section id="impact" className="shell section" aria-labelledby="impact-heading">
            <SectionHead id="impact-heading" command="cat ./impact/*.md" title="Real-world impact" />
            <OpenUIBlock program={impactProgram} />
          </section>

          <section id="experience" className="shell section" aria-labelledby="experience-heading">
            <SectionHead id="experience-heading" command="git log --author=nilanjan --since=2013" title="Experience" />
            <ExperienceTimeline />
          </section>

          <section id="expertise" className="shell section" aria-labelledby="expertise-heading">
            <SectionHead id="expertise-heading" command="ls ./expertise" title="Expertise" />
            <OpenUIBlock program={expertiseProgram} />
          </section>

          <section id="projects" className="shell section" aria-labelledby="projects-heading">
            <SectionHead id="projects-heading" command="ls ~/side-projects" title="Projects" />
            <OpenUIBlock program={projectsProgram} />
          </section>

          <section id="open-source" className="shell section" aria-labelledby="open-source-heading">
            <SectionHead
              id="open-source-heading"
              command="gh search prs --author=nil68657"
              title="Open-source contributions"
            >
              Merged means the PR landed as written. Credited means a maintainer folded the fix into a combined PR
              and kept author credit.
            </SectionHead>
            <OpenUIBlock program={upstreamProgram} />
          </section>

          <section id="speaking" className="shell section" aria-labelledby="speaking-heading">
            <SectionHead id="speaking-heading" command="ls -t ./talks" title="Speaking engagements" />
            <OpenUIBlock program={speakingProgram} />
          </section>

          <section id="research" className="shell section" aria-labelledby="research-heading">
            <SectionHead id="research-heading" command="cat ./research.md" title="Research & peer review">
              Invited reviewer for IEEE and ACM conferences, including:
            </SectionHead>
            <OpenUIBlock program={scholarProgram} />
            <p className="scholar-link">
              <a className="button" href={PROFILE.scholar} target="_blank" rel="noopener noreferrer">
                google scholar
                <ArrowUpRight />
              </a>
            </p>
          </section>

          <section id="contact" className="contact" aria-labelledby="contact-heading">
            <div className="shell section contact-layout">
              <div className="contact-copy">
                <Prompt>mail nilanjan</Prompt>
                <FlapTitle id="contact-heading" text="Contact" />
                <p className="contact-links">
                  <a className="button button-primary" href={`mailto:${PROFILE.email}`}>
                    {PROFILE.email}
                  </a>
                  <a className="button" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
                    linkedin
                    <ArrowUpRight />
                  </a>
                  <a className="button" href={PROFILE.github} target="_blank" rel="noopener noreferrer">
                    github
                    <ArrowUpRight />
                  </a>
                  <a className="button" href={PROFILE.leetcode} target="_blank" rel="noopener noreferrer">
                    leetcode
                    <ArrowUpRight />
                  </a>
                </p>
              </div>
              <DitherPortrait />
            </div>
          </section>
        </main>

        <footer className="shell site-footer">
          <p>© {new Date().getFullYear()} Nilanjan Chatterjee</p>
          <p>
            {PROFILE.role} · {PROFILE.location}
          </p>
        </footer>
      </div>
    </>
  )
}
