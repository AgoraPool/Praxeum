/** A single, section-specific argument. Citation keys also resolve to records in the evidence archive. */
export type Study = [
  section: string,
  title: string,
  reasoning: string,
  challenge: string,
  reply: string,
  test: string,
  citations: string[],
  proof?: string,
]

export type Source = [
  author: string,
  title: string,
  year: string,
  url: string,
  locator: string,
  kind: 'Journal' | 'Book' | 'Primary' | 'Review' | 'Working paper',
  finding: string,
  limit: string,
]
