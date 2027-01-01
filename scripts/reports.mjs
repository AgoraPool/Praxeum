// Regenerate the print companions before running the existing integrity checks.
// Editing one Markdown source on GitHub must never require editing a report.
import { writeFileSync } from 'node:fs'
import { renderBookReport } from './book-report.mjs'
import { renderStudyReport } from './study-report.mjs'
import { collectionReport, collectionCsv } from './collection-report.mjs'
import { claimReport } from './claim-report.mjs'
import { costReport } from './cost-report.mjs'
import { fullTextReport, fullTextCsv } from './fulltext-report.mjs'
import { reviewReport } from './review-report.mjs'
import { coverageReport } from './coverage.mjs'

const reports = {
  'BOOKS.md': renderBookReport,
  'STUDIES.md': renderStudyReport,
  'COLLECTION.md': collectionReport,
  'collection.csv': collectionCsv,
  'CLAIMS.md': claimReport,
  'COSTS.md': costReport,
  'FULLTEXT.md': fullTextReport,
  'fulltext.csv': fullTextCsv,
  'REVIEW.md': reviewReport,
  'COVERAGE.md': coverageReport,
}
for (const [file, build] of Object.entries(reports))
  writeFileSync(new URL('../docs/' + file, import.meta.url), build())
