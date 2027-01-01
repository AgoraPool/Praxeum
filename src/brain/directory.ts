import { workEntries } from '../collection/search'
import { questions } from '../translation/questions'
import { answers } from '../translation/answers'
import { studySearch } from '../studies/view'
import { critiqueById, notes, evidence, noteFields } from './data'
import { articles, catalog, entryUrl, refreshCatalog } from '../library/catalog'
import { bookRows, bookName } from './bookData'
import { debates } from './debates'
import { claims, claimKeywords, costGroup, historyGroup } from './claimData'
import { rankedReviews, reviewTerms } from './review'
import { reviewIntro } from './fullText'
import { definitionEntries } from '../glossary/view'

export function entries() {
  refreshCatalog()
  return [
    {
      title: 'Counterarguments',
      url: '#claims/review',
      kind: 'Index',
      tags: 'full text studies audit debates socialist Marxist objections new evidence plné texty studií protiargumenty audit námitky marxismus socialismus nové důkazy',
      body: reviewIntro,
    },
    {
      title: 'Third round',
      url: '#claims/follow-up',
      kind: 'Index',
      tags: '27 questions Marxist socialist evidence counterarguments latest research priority námitky priority výzkumu nové rozbory',
      body: 'Counterarguments',
    },
    {
      title: 'Socialism & the state',
      url: '#claims',
      kind: 'Index',
      tags: 'debate guide Marxist socialist statist objections rebuttals debunk socialism socialismus marxismus etatismus námitky kritika',
      body: 'Claims are paraphrases. Follow each argument to the original sources.',
    },
    {
      title: costGroup,
      url: '#claims/costs',
      kind: 'Index',
      tags: 'unpaid care work social reproduction colonial taxation forced labor austerity sovereign debt neplacená péče sociální reprodukce koloniální daně nucená práce škrty státní dluh kdo platí',
      body: 'Who bears the costs of care, forced labor and austerity?',
    },
    {
      title: historyGroup,
      url: '#claims/history',
      kind: 'Index',
      tags: 'historical critiques of capitalism socialism Marxist debate evidence dějiny kapitalismu historická kritika kapitalismu marxismus',
      body: 'Peer-reviewed studies of historical claims about capitalism',
    },
    {
      title: 'Common critiques',
      url: '#critiques',
      kind: 'Index',
      tags: 'FAQ criticism critiques common objections counterarguments',
      body: 'Browse objections and replies',
    },
    {
      title: 'Book index',
      url: '#books',
      kind: 'Index',
      tags: 'book books index urza rothbard anthology anarchokapitalismus faq',
      body: 'Search both books',
    },
    {
      title: 'Argument studies',
      url: '#studies',
      kind: 'Index',
      tags: 'research advanced studies proofs academic',
      body: 'Read the detailed case and the critique',
    },
    {
      title: 'Books & sources',
      url: '#collection',
      kind: 'Index',
      tags: 'Czech English bilingual library knihovna česky knihy prameny',
      body: 'Browse the collection',
    },
    {
      title: 'Definitions',
      url: '#definitions',
      kind: 'Index',
      tags: 'glossary definition dictionary terms slovník definice pojmy',
      body: 'Find a term',
    },
    {
      title: 'All articles',
      url: '#library/articles',
      kind: 'Index',
      tags: 'long form articles readings clanky články',
      body: 'Reading library',
    },
    ...notes.map((n) => ({
      title: n.title,
      url: '#note/' + n.id,
      kind: 'Note',
      tags: [n.id, questions[n.id], ...n.tags, n.topic, critiqueById.get(n.id)?.prompt].join(' '),
      body: [...noteFields(n), answers[n.id]].join(' '),
    })),
    ...definitionEntries(),
    ...debates.map((d) => ({
      title: d.title,
      url: '#debate/' + d.id,
      kind: 'Debate',
      tags: ['guided debates', d.id, d.level, ...d.cases.map((c) => c.label)].join(' '),
      body: d.summary,
    })),
    ...claims.map((c) => ({
      title: c.title,
      url: '#claims/' + c.id,
      kind: 'Debate',
      tags: claimKeywords(c),
      body: [c.defense, c.reply, c.question].join(' '),
    })),
    ...rankedReviews.map((r) => ({
      title: r.title,
      url: '#claims/review/' + r.id,
      kind: 'Debate',
      tags: 'counterarguments objections protiargumenty námitky ' + r.id,
      body: reviewTerms(r.id),
    })),
    ...catalog.map((c) => ({
      title: c.title,
      url: entryUrl(c),
      kind: c.kind,
      tags: c.tags.join(' '),
      body: [
        c.summary,
        ...(articles.find((a) => a.id === c.id)?.sources.map((s) => s.title + ' ' + s.author) ??
          []),
      ].join(' '),
    })),
    ...evidence.map((r) => ({
      title: r.title,
      url: '#archive/' + r.id,
      kind: r.kind,
      tags: [r.author, r.year, r.kind, ...r.notes].join(' '),
      body: r.finding,
    })),
    ...workEntries,
    ...studySearch,
    ...bookRows.map((r) => ({
      title: r.title + ' · ' + (r.id.startsWith('R') ? 'Rothbard' : 'Urza'),
      url: '#books/' + r.id,
      kind: 'Book',
      tags: [r.original, bookName(r.id), r.locator].join(' '),
      body: r.argument + ' ' + r.examination,
    })),
  ]
}
