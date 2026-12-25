// Turns src/data/portfolio.js into OpenUI Lang programs, one per page section.
// Runs before `vite` and `vite build` (see package.json), so the programs never drift
// from the data. Each program is parsed back with the library's own parser and the
// script exits non-zero on any OpenUI error.
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createParser, jsonToOpenUI } from '@openuidev/lang-core'
import {
  CAPABILITIES,
  IMPACT_STORIES,
  METRICS,
  OSS_CONTRIBUTIONS,
  PROJECTS,
  REVIEWING,
  TALKS,
} from '../src/data/portfolio.js'
import { createPortfolioLibrary } from '../src/openui/library.js'

const outDir = join(dirname(fileURLToPath(import.meta.url)), '../src/openui/programs')
const library = createPortfolioLibrary()

// Drop undefined props so optional arguments are omitted, not written as null.
const el = (typeName, props) => ({
  type: 'element',
  typeName,
  partial: false,
  props: Object.fromEntries(Object.entries(props).filter(([, value]) => value !== undefined)),
})

const figure = ({ value, label }) => el('Figure', { value, label })
const allPrs = OSS_CONTRIBUTIONS.flatMap((repo) => repo.prs)

const programs = {
  metrics: el('Figures', { items: METRICS.map(figure) }),
  impact: el('Cases', {
    items: IMPACT_STORIES.map((story) =>
      el('Case', {
        index: story.index,
        company: story.company,
        kicker: story.eyebrow,
        title: story.title,
        body: story.description,
        outcomes: story.outcomes.map(figure),
        stack: story.stack,
      }),
    ),
  }),
  expertise: el('Practices', {
    items: CAPABILITIES.map((capability) =>
      el('Practice', {
        number: capability.number,
        title: capability.title,
        body: capability.description,
        items: capability.items,
      }),
    ),
  }),
  projects: el('Projects', {
    items: PROJECTS.map((project) =>
      el('Project', {
        index: project.index,
        title: project.title,
        body: project.description,
        tags: project.tags,
        href: project.href,
      }),
    ),
  }),
  upstream: el('Upstream', {
    landed: allPrs.filter((pr) => pr.state !== 'open').length,
    open: allPrs.filter((pr) => pr.state === 'open').length,
    repos: OSS_CONTRIBUTIONS.map((repo) =>
      el('Repo', {
        name: repo.repo,
        body: repo.description,
        prs: repo.prs.map((pr) =>
          el('PullRequest', {
            number: pr.number,
            title: pr.title,
            state: pr.state,
            via: pr.via,
            note: pr.note,
            noteHref: pr.noteHref,
          }),
        ),
      }),
    ),
  }),
  speaking: el('Talks', {
    items: TALKS.map((talk) =>
      el('Talk', {
        date: talk.date,
        event: talk.event,
        format: talk.format,
        title: talk.title,
        body: talk.description,
        href: talk.href,
      }),
    ),
  }),
  scholar: el('Venues', { items: REVIEWING.map(({ venue, name, years }) => el('Venue', { venue, name, years })) }),
}

const parser = createParser(library.toJSONSchema(), library.root)
mkdirSync(outDir, { recursive: true })

let failed = false
for (const [name, content] of Object.entries(programs)) {
  const source = jsonToOpenUI(el('Section', { content }), library)
  const { meta } = parser.parse(source)
  if (meta.errors.length) {
    failed = true
    console.error(`openui: ${name}.oui has errors`)
    for (const error of meta.errors) console.error(`  ${error.code}: ${error.message}`)
  }
  writeFileSync(join(outDir, `${name}.oui`), `${source}\n`)
}

if (failed) process.exit(1)
console.log(`openui: wrote ${Object.keys(programs).length} programs to src/openui/programs`)
