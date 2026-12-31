export interface Evidence {
  id: string
  title: string
  kind: 'Historical document' | 'Historical study' | 'Paper' | 'Statistics'
  author: string
  year: string
  url: string
  locator: string
  finding: string
  limit: string
  notes: string[]
  // Optional observed values with comparable units and labels.
  series?: { unit: string; values: [string, number][] }
}
