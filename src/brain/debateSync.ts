import type { Article } from '../library/types.ts'
import { changeSet } from '../library/changes.ts'
import { articleBody, parseArticle, parseBody } from '../nostr/article.ts'
import { claims, refreshClaimSearch } from './claimData.ts'
import { debates } from './debates.ts'
import { fullTexts } from './fullText.ts'
import { reviews } from './reviewData.ts'

// An article may have free-form sections. Update the interactive version only
// when its original fields can be recovered unambiguously.
function matches(a: Article, sizes: number[]) {
  return (
    a.sections.length === sizes.length &&
    sizes.every((n, i) => a.sections[i].paragraphs.length === n)
  )
}
const cite = /\s+\[\d+(?:,\s*\d+)*\]$/
const visible = (s: string) => s.replace(cite, '')
const { edit, reset } = changeSet()
// Never import proof links, source URLs, answer keys, group IDs or other
// controls from the network. The live Article map has already passed parseBody.
export function syncDebateEditions(live: Map<string, Article>): void {
  const restored = reset()
  if (!restored && !live.size) return

  for (const c of claims) {
    const a = live.get('claim-' + c.id)
    if (!a || !matches(a, c.comparison ? [1, 1, 1] : [1, 1])) continue
    const [reply, question, comparison] = a.sections
    edit(c, {
      title: a.title,
      defense: a.answer,
      reply: visible(reply.paragraphs[0]),
      question: question.paragraphs[0],
      ...(c.comparison && { comparison: { ...c.comparison, guide: comparison.paragraphs[0] } }),
    })
  }
  for (const r of reviews) {
    const a = live.get('debate-' + r.id)
    // Older signed counterarguments predate the final two sections.
    if (!a || !(matches(a, [1, 4, 1]) || matches(a, [1, 4, 1, 1, 1]))) continue
    const [reply, study, test, diagnosis, locator] = a.sections
    edit(r, {
      title: a.title,
      objection: a.answer,
      reply: visible(reply.paragraphs[0]),
      test: test.paragraphs[0],
      diagnosis: diagnosis?.paragraphs[0] ?? r.diagnosis,
    })
    const s = fullTexts[r.id]
    const [gap, finding, limit, verdict] = study.paragraphs
    edit(s, {
      heading: [study.heading, s.heading[1]],
      gap: [visible(gap), s.gap[1]],
      finding: [visible(finding), s.finding[1]],
      limit: [visible(limit), s.limit[1]],
      verdict: [verdict, s.verdict[1]],
      locator: [locator?.paragraphs[0] ?? s.locator[0], s.locator[1]],
    })
  }
  for (const d of debates) {
    const a = live.get('guide-' + d.id)
    if (!a || !matches(a, [...d.cases.map(() => 8), 2])) continue
    const [finding, open] = a.sections.at(-1)!.paragraphs
    edit(d, { title: a.title, summary: a.answer, finding, open })
    d.cases.forEach((c, i) => {
      const { heading, paragraphs } = a.sections[i]
      edit(c, {
        label: heading,
        situation: paragraphs[0],
        question: paragraphs[1],
        options: c.options.map<[string, string]>((_, j) => [
          paragraphs[2 + 2 * j].replace(/^[ABC]\. /, ''),
          paragraphs[3 + 2 * j],
        ]),
      })
    })
  }
  refreshClaimSearch()
}

// Restore fields that come from the linked reading or bibliography when
// importing a GitHub manuscript into the plain NIP-23 editor.
export function importDebateArticle(
  id: string,
  markdown: string,
  lang: 'en' | 'cs',
  original: Article,
): Article {
  const parsed = parseArticle(id, markdown)
  if (id !== original.id) throw new Error('Article ID mismatch')
  const sections = parsed.sections
  if (id.startsWith('claim-') && sections.length === original.sections.length - 1)
    sections.unshift(original.sections[0])
  if (
    !matches(
      parsed,
      original.sections.map((s) => s.paragraphs.length),
    )
  )
    throw new Error(
      lang === 'cs'
        ? 'Zkontrolujte nadpisy a počty odstavců v debatě.'
        : 'Check the debate headings and paragraph counts.',
    )
  if (id.startsWith('debate-') && !parsed.sources.length) {
    sections.forEach((section, i) => {
      section.paragraphs = section.paragraphs.map(
        (text, j) => text + (original.sections[i].paragraphs[j].match(cite)?.[0] ?? ''),
      )
    })
  }
  return parseBody(
    id,
    { ...original, title: parsed.title, summary: parsed.answer },
    articleBody(parsed),
  )
}
