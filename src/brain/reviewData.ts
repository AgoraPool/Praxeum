import compiled from '../art/web/reviews.json' with { type: 'json' }

// Each score concerns the earlier reading at fc2d22c. Keep this baseline
// separate from the reply and the journal evidence added after the audit.
export type Review = {
  id: string
  gap: 0 | 1 | 2
  evidence: 0 | 1 | 2
  title: string
  objection: string
  diagnosis: string
  test: string
  section: string
  reply: string
}
export const reviews = compiled.reviews as Review[]
export const reviewCs: Record<string, string> = compiled.reviewCs
