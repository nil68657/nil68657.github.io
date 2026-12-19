import { useEffect, useState } from 'react'
import { ExperienceTimeline } from './components/ExperienceTimeline'
import { Navigation } from './components/Navigation'
import { EXPERIENCES, PROFILE } from './data/portfolio'
import { OpenUIBlock } from './openui/renderers'
import expertiseProgram from './openui/programs/expertise.oui?raw'
import impactProgram from './openui/programs/impact.oui?raw'
import metricsProgram from './openui/programs/metrics.oui?raw'
import projectsProgram from './openui/programs/projects.oui?raw'
import upstreamProgram from './openui/programs/upstream.oui?raw'

function ArrowUpRight() {
  return (
    <svg className="arrow" viewBox="0 0 16 16" aria-hidden>
      <path d="M4 12 12 4M5 4h7v7" />
    </svg>
  )
}

function SectionHead({ id, number, kicker, title, children }) {
  return (
    <header className="section-head">
      <p className="section-kicker">
        <span className="numeral">§ {number}</span>
        {kicker}
      </p>
      <h2 id={id}>{title}</h2>
      {children ? <p className="section-lede">{children}</p> : null}
    </header>
  )
}

const current = EXPERIENCES[0]

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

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
      <Navigation menuOpen={menuOpen} setMenuOpen={setMenuOpen} />

      <main id="main-content">
        <header id="top" className="hero shell">
          <div className="hero-copy">
            <p className="hero-kicker">
              {PROFILE.role} · {PROFILE.location}
            </p>
            <h1>
              Data architecture for <em>silicon, fraud, and telecom.</em>
            </h1>
            <p className="hero-lede">
              I’m Nilanjan Chatterjee. I’ve built data platforms for 13 years. At AMD I own the lakehouse that
              carries silicon validation and manufacturing data to the GPU clusters where our models are trained
              and served.
            </p>
            <p className="hero-actions">
              <a href="#impact">Read the case studies</a>
              <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
                LinkedIn
                <ArrowUpRight />
              </a>
              <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
                GitHub
                <ArrowUpRight />
              </a>
            </p>
          </div>

          <aside className="hero-aside" aria-label="At a glance">
            <p className="aside-label">At a glance</p>
            <dl>
              <div>
                <dt>Now</dt>
                <dd>
                  {current.title}, {current.company}
                </dd>
              </div>
              <div>
                <dt>Industries</dt>
                <dd>Semiconductor, financial services, cloud, telecom</dd>
              </div>
              <div>
                <dt>Upstream</dt>
                <dd>
                  <a href="#open-source">DuckDB, pg_duckdb, Dask, Ibis, pgrust</a>
                </dd>
              </div>
            </dl>
          </aside>
        </header>

        <section className="shell figures-band" aria-label="Career highlights">
          <OpenUIBlock program={metricsProgram} />
        </section>

        <section id="impact" className="shell section" aria-labelledby="impact-heading">
          <SectionHead
            id="impact-heading"
            number="01"
            kicker="Selected work"
            title="Three platforms and what they changed."
          />
          <OpenUIBlock program={impactProgram} />
        </section>

        <section className="shell principle" aria-label="Architecture philosophy">
          <blockquote>
            <p>“Good architecture makes the right path the easy one.”</p>
          </blockquote>
        </section>

        <section id="experience" className="shell section" aria-labelledby="experience-heading">
          <SectionHead
            id="experience-heading"
            number="02"
            kicker="Experience, 2013 to now"
            title="Six companies, thirteen years."
          >
            I started on a 50-node Spark cluster at Cognizant in Bangalore. Today I set the data architecture at
            AMD.
          </SectionHead>
          <ExperienceTimeline />
        </section>

        <section id="expertise" className="shell section" aria-labelledby="expertise-heading">
          <SectionHead
            id="expertise-heading"
            number="03"
            kicker="Expertise"
            title="What I work on, and the tools I use for it."
          />
          <OpenUIBlock program={expertiseProgram} />
        </section>

        <section id="projects" className="shell section" aria-labelledby="projects-heading">
          <SectionHead
            id="projects-heading"
            number="04"
            kicker="Personal projects"
            title="Things I build on my own time."
          />
          <OpenUIBlock program={projectsProgram} />
        </section>

        <section id="open-source" className="shell section" aria-labelledby="open-source-heading">
          <SectionHead
            id="open-source-heading"
            number="05"
            kicker="Upstream open source"
            title="Fixes sent to DuckDB, pg_duckdb, Dask, Ibis, and pgrust."
          >
            Merged means the PR landed as written. Credited means a maintainer folded the fix into a combined PR
            and kept author credit.
          </SectionHead>
          <OpenUIBlock program={upstreamProgram} />
        </section>

        <section id="contact" className="shell contact" aria-labelledby="contact-heading">
          <p className="section-kicker">
            <span className="numeral">§ 06</span>
            Contact
          </p>
          <h2 id="contact-heading">
            Email is the fastest way to <em>reach me.</em>
          </h2>
          <p className="contact-links">
            <a href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>
            <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn
              <ArrowUpRight />
            </a>
            <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
              GitHub
              <ArrowUpRight />
            </a>
            <a href={PROFILE.leetcode} target="_blank" rel="noopener noreferrer">
              LeetCode
              <ArrowUpRight />
            </a>
          </p>
        </section>
      </main>

      <footer className="shell site-footer">
        <p>© {new Date().getFullYear()} Nilanjan Chatterjee</p>
        <p>
          {PROFILE.role} · {PROFILE.location}
        </p>
        <p>Data sections render from OpenUI Lang.</p>
      </footer>
    </>
  )
}
