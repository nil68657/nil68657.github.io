// OpenUI component library for the portfolio's data sections.
//
// The schemas live here without JSX so two callers can share them:
//   - scripts/build-openui.mjs turns src/data/portfolio.js into OpenUI Lang programs
//     (src/openui/programs/*.oui) with no renderers attached;
//   - src/openui/renderers.jsx attaches the React renderers used on the page.
// Prop order matters: OpenUI Lang passes arguments by position in schema key order.
import { createLibrary, defineComponent } from '@openuidev/react-lang'
import { z } from 'zod/v4'

const none = () => null

export function createPortfolioLibrary(renderers = {}) {
  const define = (name, description, props) =>
    defineComponent({ name, description, props, component: renderers[name] ?? none })

  const Figure = define(
    'Figure',
    'A headline number with a short label',
    z.object({
      value: z.string().describe('The number as displayed, e.g. "2 PB"'),
      label: z.string().describe('What the number measures'),
    }),
  )

  const Figures = define('Figures', 'A row of headline numbers', z.object({ items: z.array(Figure.ref) }))

  const Case = define(
    'Case',
    'One impact story: an employer, what was built, measured outcomes, and the stack',
    z.object({
      index: z.string(),
      company: z.string(),
      kicker: z.string().describe('Short category line'),
      title: z.string(),
      body: z.string(),
      outcomes: z.array(Figure.ref),
      stack: z.array(z.string()),
    }),
  )

  const Cases = define('Cases', 'A list of impact stories', z.object({ items: z.array(Case.ref) }))

  const Practice = define(
    'Practice',
    'An area of expertise with the tools used in it',
    z.object({
      number: z.string(),
      title: z.string(),
      body: z.string(),
      items: z.array(z.string()),
    }),
  )

  const Practices = define('Practices', 'A list of expertise areas', z.object({ items: z.array(Practice.ref) }))

  const Project = define(
    'Project',
    'A personal project with a public link',
    z.object({
      index: z.string(),
      title: z.string(),
      body: z.string(),
      tags: z.array(z.string()),
      href: z.string().describe('Public repository or site URL'),
    }),
  )

  const Projects = define('Projects', 'A list of personal projects', z.object({ items: z.array(Project.ref) }))

  const PullRequest = define(
    'PullRequest',
    'One upstream pull request. state is merged, credited (landed inside a maintainer PR, number in via), or open',
    z.object({
      number: z.number(),
      title: z.string(),
      state: z.enum(['merged', 'credited', 'open']),
      via: z.number().optional().describe('Maintainer PR the fix landed in, for credited'),
      note: z.string().optional(),
      noteHref: z.string().optional(),
    }),
  )

  const Repo = define(
    'Repo',
    'An upstream repository and the pull requests sent to it',
    z.object({
      name: z.string().describe('owner/repo on GitHub'),
      body: z.string(),
      prs: z.array(PullRequest.ref),
    }),
  )

  const Upstream = define(
    'Upstream',
    'Open-source contributions grouped by repository, with landed and open totals',
    z.object({
      landed: z.number(),
      open: z.number(),
      repos: z.array(Repo.ref),
    }),
  )

  const Talk = define(
    'Talk',
    'One conference talk with a link to its event page',
    z.object({
      date: z.string().describe('Month and year, e.g. "Jun 2026"'),
      event: z.string(),
      format: z.string().describe('Talk, session, or roundtable'),
      title: z.string(),
      body: z.string().describe('One line on what the talk covers'),
      href: z.string().describe('Public event page'),
    }),
  )

  const Talks = define('Talks', 'A list of conference talks, newest first', z.object({ items: z.array(Talk.ref) }))

  const Venue = define(
    'Venue',
    'A conference reviewed for, with the years',
    z.object({
      venue: z.string().describe('Publisher and short name, e.g. "ACM PLDI"'),
      name: z.string().describe('Full conference name'),
      years: z.array(z.string()),
    }),
  )

  const Venues = define('Venues', 'Conferences reviewed for', z.object({ items: z.array(Venue.ref) }))

  const Section = define(
    'Section',
    'Root of every program: one block of page content',
    z.object({
      content: z.union([
        Figures.ref,
        Cases.ref,
        Practices.ref,
        Projects.ref,
        Upstream.ref,
        Talks.ref,
        Venues.ref,
      ]),
    }),
  )

  return createLibrary({
    root: 'Section',
    components: [
      Section,
      Figure,
      Figures,
      Case,
      Cases,
      Practice,
      Practices,
      Project,
      Projects,
      PullRequest,
      Repo,
      Upstream,
      Talk,
      Talks,
      Venue,
      Venues,
    ],
  })
}
