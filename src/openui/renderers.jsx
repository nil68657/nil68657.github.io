// React renderers for the OpenUI library in ./library.js, and the block that renders
// one generated program (src/openui/programs/*.oui) on the page.
import { Renderer } from '@openuidev/react-lang'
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
        <article className="case" key={story.index}>
          <p className="case-meta">
            <span className="numeral">{story.index}</span>
            <span>{story.company}</span>
            <span>{story.kicker}</span>
          </p>
          <h3>{story.title}</h3>
          <p className="case-body">{story.body}</p>
          <FigureList items={story.outcomes} className="case-outcomes" />
          <p className="tool-line">
            <span className="tool-line-label">Stack</span> {story.stack.join(' · ')}
          </p>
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
  ),

  Upstream: ({ props }) => {
    const repos = propsOf(props.repos)
    return (
      <div className="upstream">
        <p className="upstream-tally">
          <strong>{props.landed}</strong> landed, <strong>{props.open}</strong> open, across{' '}
          <strong>{repos.length}</strong> repositories.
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
                        <span className={`pr-state pr-state-${pr.state}`}>{pr.state}</span>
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
                          landed in #{pr.via} with author credit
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
}

const library = createPortfolioLibrary(renderers)

function logErrors(errors) {
  if (import.meta.env.DEV && errors.length) console.warn('OpenUI program errors', errors)
}

export function OpenUIBlock({ program }) {
  return <Renderer response={program} library={library} onError={logErrors} />
}
