/** A short, addressable step in an argument. Phrases use [[note-id|label]]. */
export interface Note {
  id: string
  title: string
  topic: 'Economics' | 'Ethics' | 'Law' | 'Philosophy'
  level: 'Beginner' | 'Intermediate' | 'Advanced' | 'Academic'
  tags: string[]
  claim: string
  objection: string
  reply: string
  limit: string
  next: [string, string][]
  readings: string[]
  simulator?: string
  proof?: string
  article?: string
}
