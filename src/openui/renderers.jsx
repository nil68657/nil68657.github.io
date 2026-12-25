// React renderers for the OpenUI library in ./library.js, and the block that renders
// one generated program (src/openui/programs/*.oui) on the page.
import { Renderer } from '@openuidev/react-lang'
import { ProjectShadows } from '../components/ProjectShadows'
import { createPortfolioLibrary } from './library'

// Child components arrive as parsed element nodes; their values sit on `.props`.
const propsOf = (nodes) => (nodes ?? []).map((node) => node?.props).filter(Boolean)

function ExternalArrow() {
  return (
    <svg className="arrow" viewBox="0 0 16 16" aria-hidden>
      <path d="M4 12 12 4M5 4h7v7" />
    </svg>
  )
}

function FigureList({ items, className }) {
  return (
    <dl className={className}>
      {propsOf(items).map((figure) => (
        <div key={figure.label}>
          <dt>{figure.label}</dt>
          <dd>{figure.value}</dd>
        </div>
      ))}
    </dl>
  )
}

const renderers = {
  Section: ({ props, renderNode }) => renderNode(props.content),

  Figures: ({ props }) => <FigureList items={props.items} className="figures" />,

  Cases: ({ props }) => (
    <div className="cases">
      {propsOf(props.items).map((story) => (
        <article className="window case" key={story.index}>
          <div className="window-bar" aria-hidden>
            <i />
            <i />
            <i />
            <span>impact/{story.company.toLowerCase()}.md</span>
          </div>
          <div className="window-body">
            <p className="case-meta">
              <span className="numeral">{story.index}</span>
              <span className="case-company">{story.company}</span>
              <span>{story.kicker}</span>
            </p>
            <h3>{story.title}</h3>
            <p className="case-body">{story.body}</p>
            <FigureList items={story.outcomes} className="case-outcomes" />
            <p className="tool-line">
              <span className="tool-line-label">stack:</span> {story.stack.join(' · ')}
            </p>
          </div>
        </article>
      ))}
    </div>
  ),

  Practices: ({ props }) => (
    <ol className="practices">
      {propsOf(props.items).map((practice) => (
        <li className="practice" key={practice.number}>
          <span className="numeral">{practice.number}</span>
          <h3>{practice.title}</h3>
          <p>{practice.body}</p>
          <p className="tool-line">{practice.items.join(' · ')}</p>
        </li>
      ))}
    </ol>
  ),

  Projects: ({ props }) => (
    <ProjectShadows>
      <ol className="projects">
        {propsOf(props.items).map((project) => (
          <li className="project" key={project.index}>
            <span className="numeral">{project.index}</span>
            <div>
              <h3>
                <a href={project.href} target="_blank" rel="noopener noreferrer">
                  {project.title}
                  <ExternalArrow />
                </a>
              </h3>
              <p>{project.body}</p>
              <p className="tool-line">{project.tags.join(' · ')}</p>
            </div>
          </li>
        ))}
      </ol>
    </ProjectShadows>
  ),

  Upstream: ({ props }) => {
    const repos = propsOf(props.repos)
    return (
      <div className="upstream">
        <p className="upstream-tally">
          <span className="ok">{props.landed} landed</span> · <span>{props.open} open</span> ·{' '}
          <span>{repos.length} repositories</span>
        </p>
        <div className="repos">
          {repos.map((repo) => {
            const [owner, name] = repo.name.split('/')
            return (
              <article className="repo" key={repo.name}>
                <h3>
                  <a href={`https://github.com/${repo.name}`} target="_blank" rel="noopener noreferrer">
                    <span className="repo-owner">{owner}/</span>
                    {name}
                  </a>
                </h3>
                <p className="repo-body">{repo.body}</p>
                <ul className="prs">
                  {propsOf(repo.prs).map((pr) => (
                    <li key={pr.number}>
                      <a
                        className="pr"
                        href={`https://github.com/${repo.name}/pull/${pr.number}`}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span className={`pr-state pr-state-${pr.state}`}>
                          <span aria-hidden>{pr.state === 'open' ? '○ ' : '✓ '}</span>
                          {pr.state}
                        </span>
                        <span className="pr-number">#{pr.number}</span>
                        <span className="pr-title">{pr.title}</span>
                      </a>
                      {pr.state === 'credited' && pr.via ? (
                        <a
                          className="pr-note"
                          href={`https://github.com/${repo.name}/pull/${pr.via}`}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          → landed in #{pr.via} with author credit
                        </a>
                      ) : null}
                      {pr.note ? (
                        <a className="pr-note" href={pr.noteHref} target="_blank" rel="noopener noreferrer">
                          {pr.note}
                        </a>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    )
  },

  Talks: ({ props }) => (
    <ol className="talks">
      {propsOf(props.items).map((talk) => (
        <li className="talk" key={talk.href}>
          <p className="talk-meta">
            <span className="talk-date">{talk.date}</span>
            <span>{talk.format}</span>
          </p>
          <div>
            <h3>
              <a href={talk.href} target="_blank" rel="noopener noreferrer">
                {talk.title}
                <ExternalArrow />
              </a>
            </h3>
            <p className="talk-event">{talk.event}</p>
            <p className="talk-body">{talk.body}</p>
          </div>
        </li>
      ))}
    </ol>
  ),

  Venues: ({ props }) => (
    <ul className="venues">
      {propsOf(props.items).map((venue) => (
        <li className="venue" key={venue.venue}>
          <h3>{venue.venue}</h3>
          <p>{venue.name}</p>
          <p className="venue-years">{venue.years.join(' · ')}</p>
        </li>
      ))}
    </ul>
  ),
}

const library = createPortfolioLibrary(renderers)

function logErrors(errors) {
  if (import.meta.env.DEV && errors.length) console.warn('OpenUI program errors', errors)
}

export function OpenUIBlock({ program }) {
  return <Renderer response={program} library={library} onError={logErrors} />
}
