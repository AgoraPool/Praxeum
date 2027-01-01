import { studies, type FullText } from './fullTextData.ts'

export const fullTexts: Record<string, FullText> = Object.fromEntries(studies.map((s) => [s.id, s]))
export const textByWork = new Map<string, FullText>()
export const fullTextCs: Record<string, string> = {}
for (const s of studies) {
  if (s.work) textByWork.set(s.work, s)
  for (const [en, cs] of [s.heading, s.gap, s.finding, s.limit, s.verdict, s.locator])
    fullTextCs[en] = cs
}

export const fitLabels = {
  direct: 'Direct test',
  partial: 'Partial test',
  analogy: 'Analogy',
}
export const versionLabels = {
  published: 'Published article',
  accepted: 'Accepted manuscript',
}
export const reviewIntro =
  'Read the full study behind each of the 56 debates. Scores refer to the original readings.'
