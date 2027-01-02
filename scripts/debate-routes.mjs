import { writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { builtinNotes } from '../src/brain/data.ts'
import localNotes from '../src/art/web/localNotes.json' with { type: 'json' }
import { repositoryMaps } from '../src/library/repository.ts'
import { branchChoices, alternativeBranch } from '../src/library/branches.ts'
import { steps, debateTrail, readingUrl, pathFor } from '../src/library/path.ts'

// Only the labelled choices and their direct continuations count as branches.
// Search, citations, sidebar links and the next premise are independent exits.
export function auditRoutes(lang) {
  const texts = repositoryMaps[lang]
  const notes = builtinNotes
  const questions = new Map(
    notes.map((n) => ['question-' + n.id, lang === 'cs' ? { ...n, ...localNotes[n.id] } : n]),
  )
  const lookup = (id) => texts.get(id)
  const rows = new Map()
  const choices = (a) => branchChoices(a, questions.get(a.id), notes)
  const pending = new Map(steps.map((id) => [id, [id]]))
  for (const [id, path] of pending) {
    const a = lookup(id)
    if (!a) throw Error('Missing reading on ' + path.join(' → '))
    const edges = choices(a)
    const targets = [...edges.keys()]
    for (const next of targets) if (!pending.has(next)) pending.set(next, [...path, next])
    rows.set(id, {
      id,
      path,
      targets,
      sources: a.sources.length,
      abstractNotes: a.sources.flatMap((s, i) => (/\babstracts?\b/i.test(s.note) ? [i + 1] : [])),
      incoming: 0,
      ends: 0,
      recovered: 0,
    })
  }
  for (const row of rows.values()) for (const key of row.targets) rows.get(key).incoming++
  const examples = []
  function visit(path) {
    const row = rows.get(path.at(-1))
    const next = row.targets.filter((id) => !path.includes(id))
    if (!next.length) {
      row.ends++
      const hash = path.reduce((url, id) => readingUrl(id, url), '')
      const alt = alternativeBranch(path, hash, lookup, choices)
      if (!alt) return
      const prefix = path.slice(0, path.indexOf(alt.source.id) + 1)
      for (const { url, label } of alt.options) {
        const trail = debateTrail(url)
        const target = trail.at(-1)
        if (
          !label ||
          path.includes(target) ||
          !rows.get(alt.source.id).targets.includes(target) ||
          trail.slice(0, -1).join('/') !== prefix.join('/')
        )
          throw Error('Invalid alternative ' + url)
      }
      row.recovered++
      examples.push({ hash, source: alt.source.id, ...alt.options[0] })
    } else if (path.length < 7) for (const id of next) visit([...path, id])
  }
  for (const id of steps) visit([id])
  return { rows, examples }
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { rows } = auditRoutes('en')
  const cs = auditRoutes('cs').rows
  const lines = [
    'reading,shortest_path,choices,incoming,sources_en,sources_cs,mentions_abstract_en,all_choices_seen_by_six_hops,alternative_found,targets',
  ]
  const totals = {}
  for (const r of rows.values()) {
    const c = cs.get(r.id)
    if (c?.targets.join() !== r.targets.join()) throw Error('Different routes at ' + r.id)
    const group =
      pathFor(r.id)?.id ??
      (r.id.startsWith('challenge-')
        ? r.id.split('-')[1]
        : r.id === 'premise-conclusion'
          ? 'final'
          : r.id.startsWith('question-')
            ? 'question'
            : 'article')
    const t = (totals[group] ??= { readings: 0, choices: 0, ends: 0, alternative: 0 })
    t.readings++
    t.choices += r.targets.length
    t.ends += r.ends
    t.alternative += r.recovered
    lines.push(
      [
        r.id,
        r.path.join(' > '),
        r.targets.length,
        r.incoming,
        r.sources,
        c.sources,
        r.abstractNotes.join(' '),
        r.ends,
        r.recovered,
        r.targets.join(' '),
      ].join(','),
    )
  }
  console.table(totals)
  writeFileSync(new URL('../docs/debate-routes.csv', import.meta.url), lines.join('\n') + '\n')
}
