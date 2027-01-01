import { filterField, filterWords, attachFilter } from './studioFilter'
import './studio.css'
import { $, esc, icon } from '../shared/ui'
import { normalize } from '../shared/normalize'
import { translateCzech } from '../translation/czech'
import { builtinNotes } from '../brain/data'
import { refreshCatalog } from '../library/catalog'
import { repositoryMaps, origins } from '../library/repository'
import { shelves } from '../library/editions'
import { importStructuredArticle, repositoryPath } from '../library/structured'
import { readManuscript } from '../library/includes'
import { topics, levels, formats, type Article } from '../library/types'
import { articleBody, brainFields, parseBody, formatArticle } from './article'
import { validSlug, articleTemplate, type EditionLanguage } from './events'
import { wikiTemplates } from './wiki'
import { definitions } from '../glossary/index'
import {
  endpoint,
  publication,
  publications,
  publishArticle,
  withdraw,
  updateStatus,
} from './platform'

const textFields = [
  'id',
  'title',
  'summary',
  'tags',
  'notes',
  'related',
  'challenges',
  'body',
] as const
const fields = [...textFields, 'topic', 'level', 'kind'] as const
type Field = (typeof fields)[number]
type Draft = {
  values: Record<Field, string>
  brain?: Article['brain']
  attached?: boolean
  sources: Record<string, string>[]
  base?: string
  locked: boolean
}
const refFields = ['title', 'author', 'year', 'url', 'note'] as const
const el = (key: string) => $('#editor-' + key) as HTMLInputElement
const pick = () => $('#editor-pick') as HTMLSelectElement
const questionPicker = () => $('#editor-question') as HTMLSelectElement
const questionLabels = {
  title: 'Question',
  claim: 'Claim',
  objection: 'Objection',
  reply: 'Reply',
  limit: 'Limit',
}
const questions = [...builtinNotes].sort((a, b) => a.title.localeCompare(b.title))
const options = (items: readonly string[]) => items.map((s) => `<option>${s}</option>`).join('')
const split = (s: string) =>
  s
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
const message = (error: unknown) =>
  error instanceof Error ? error.message : 'Could not finish the operation.'
function sourceRow(record: Record<string, string>) {
  const block = document.createElement('fieldset')
  block.className = 'source-form'
  block.innerHTML = `<legend>Reference <span></span></legend>${refFields.map((name) => `<label>${name === 'url' ? 'HTTPS URL' : name[0].toUpperCase() + name.slice(1)}<input data-ref="${name}" type="text"></label>`).join('')}<button type="button" class="remove-source">${icon('X', 14)}Remove</button>`
  for (const name of refFields)
    block.querySelector<HTMLInputElement>('[data-ref=' + name + ']')!.value = record[name] ?? ''
  $('#source-fields').append(block)
}
function numberSources() {
  document
    .querySelectorAll('.source-form legend span')
    .forEach((el, i) => (el.textContent = String(i + 1)))
}
function snapshot(): Draft['values'] {
  return Object.fromEntries(fields.map((key) => [key, el(key).value])) as Draft['values']
}
function parseChoices(input: string) {
  const links = new Map<string, string>()
  for (const line of input.split('\n')) {
    if (!line.trim()) continue
    const split = line.indexOf('|')
    if (split < 1) throw Error('Use one article ID | objection per line.')
    const id = line.slice(0, split).trim()
    if (links.has(id)) throw Error('Use a different destination for each objection.')
    links.set(id, line.slice(split + 1).trim())
  }
  return links.size ? Object.fromEntries(links) : undefined
}
function questionValues() {
  return Object.fromEntries(
    brainFields.map((key) => [key, el('brain-' + key).value]),
  ) as NonNullable<Article['brain']>
}
function updateQuestionFields() {
  $('#editor-brain-fields').hidden = !el('attach').checked
  const linked = new Set(split(el('notes').value))
  for (const option of questionPicker().options) option.disabled = linked.has(option.value)
}
function sourceValues() {
  return [...document.querySelectorAll('.source-form')].map((row) =>
    Object.fromEntries(
      [...row.querySelectorAll<HTMLInputElement>('[data-ref]')].map((f) => [
        f.dataset.ref!,
        f.value,
      ]),
    ),
  )
}
function fromArticle(lang: EditionLanguage, a?: Article): Draft {
  return {
    values: {
      id: a?.id ?? '',
      title: a?.title ?? '',
      summary: a?.summary ?? '',
      body: a ? articleBody(a) : '',
      topic: a?.topic ?? topics[0],
      level: a?.level ?? levels[0],
      kind: a?.kind ?? 'Explainer',
      tags: a?.tags.some((tag) => tag.includes(','))
        ? JSON.stringify(a.tags)
        : (a?.tags.join(', ') ?? ''),
      notes: a?.notes?.join(', ') ?? '',
      related: a?.related.join(', ') ?? '',
      challenges: Object.entries(a?.challenges ?? {})
        .map(([target, text]) => target + ' | ' + text)
        .join('\n'),
    },
    sources: a?.sources.map((s) => ({ ...s })) ?? [],
    brain: a?.brain,
    attached: !!a?.brain,
    locked: !!a,
    base: a ? publication(a.id, lang)?.event.id : undefined,
  }
}
function setDraft(draft: Draft) {
  for (const key of fields) el(key).value = draft.values[key] ?? ''
  for (const key of brainFields) el('brain-' + key).value = draft.brain?.[key] ?? ''
  el('attach').checked = !!draft.attached
  const details = $('#editor-brain') as HTMLDetailsElement
  details.open = !!draft.attached
  updateQuestionFields()
  el('id').readOnly = draft.locked
  if (draft.values.id) el('id').dataset.custom = 'yes'
  $('#source-fields').replaceChildren()
  draft.sources.forEach(sourceRow)
  numberSources()
}
function collect() {
  const v = snapshot()
  if (!validSlug(v.id))
    throw new Error(
      'Use a lowercase slug with letters, numbers and single hyphens. Simulator names are reserved.',
    )
  // Preserve embedded commas in imported tags without changing the usual
  // comma-separated input for new articles.
  const tags: string[] = v.tags.trimStart().startsWith('["') ? JSON.parse(v.tags) : split(v.tags)
  if (tags.includes('ancap-brain')) throw new Error('The tag ancap-brain is added automatically.')
  return parseBody(
    v.id,
    {
      title: v.title,
      summary: v.summary.trim() || undefined,
      tags,
      topic: v.topic,
      kind: v.kind,
      level: v.level,
      related: split(v.related),
      notes: split(v.notes),
      challenges: parseChoices(v.challenges),
      brain: el('attach').checked ? questionValues() : undefined,
      sources: sourceValues() as unknown as Article['sources'],
    },
    v.body,
  )
}
function previewQuestion(a: Article) {
  const brain = a.brain
  if (!brain) return ''
  const links = (a.notes ?? []).map((id) => {
    const target = builtinNotes.find((note) => note.id === id)!
    return `<li><a href="#note/${target.id}">${esc(target.title)}</a></li>`
  })
  return `<section class="question-preview">
    <p class="byline">Brain question</p><h2>${esc(brain.title)}</h2>
    ${brainFields
      .slice(1)
      .map((key) => `<h3>${questionLabels[key]}</h3><p>${esc(brain[key])}</p>`)
      .join('')}
    <h3>Linked questions</h3><ul>${links.join('')}</ul></section>`
}
function preview(a: Article) {
  return `<article><p class="byline">${a.topic} · ${a.level} · ${a.kind}</p><h1>${esc(a.title)}</h1>
   <p class="lead">${esc(a.answer)}</p>
   ${a.sections.map((s) => `<section><h2>${esc(s.heading)}</h2>${s.paragraphs.map((p) => `<p>${esc(p)}</p>`).join('')}</section>`).join('')}
   ${a.sources.length ? `<section><h2>Sources &amp; notes</h2><ol>${a.sources.map((s) => `<li>${esc(s.author)} · ${esc(s.title)} (${esc(s.year)}) — ${esc(s.note)}</li>`).join('')}</ol></section>` : ''}
   ${
     a.challenges
       ? `<section><h2>Debate choices</h2><ol>${Object.entries(a.challenges)
           .map(([id, label]) => `<li>${esc(label)} · <code>${esc(id)}</code></li>`)
           .join('')}</ol></section>`
       : ''
   }
   ${previewQuestion(a)}</article>`
}
type Session = {
  slug?: string
  dirty: boolean
  busy: boolean
  base?: string
  lang: EditionLanguage
}
let view: Session | undefined
const url = (lang: EditionLanguage, slug = '') => '#studio/' + slug + '/' + lang
const activeEdition = (slug: string, lang: EditionLanguage) =>
  publication(slug, lang)?.article ?? repositoryMaps[lang].get(slug)
const paired = (lang: EditionLanguage): EditionLanguage => (lang === 'cs' ? 'en' : 'cs')
const extraGroups: Record<string, string> = {
  book: 'Book arguments',
  reference: 'Sources',
  example: 'Examples',
  guide: 'Guided debates',
  claim: 'Debate claims',
  work: 'Reading guides',
}
const groupNames: Record<string, string> = {
  'Book arguments': 'Argumenty z knih',
  'Reading guides': 'Průvodci četbou',
  'Add translation': 'Doplnit překlad',
  Examples: 'Příklady',
}
window.addEventListener('praxeum-language', () => {
  if (view) showList()
})
export function leaveStudio() {
  view = undefined
}
function showStatus(text: string, state = 'info') {
  const status = $('#editor-status')
  status.dataset.state = state
  status.textContent = text
}
function showList() {
  if (!view) return
  const select = pick()
  const { slug, lang } = view
  const groups = new Map<string, string[]>()
  const active = new Map(repositoryMaps[lang])
  const other = new Map(repositoryMaps[paired(lang)])
  for (const [id, item] of publications(lang)) active.set(id, item.article)
  for (const [id, item] of publications(paired(lang))) other.set(id, item.article)
  const words = filterWords()
  const cs = document.documentElement.lang === 'cs'
  el('filter').placeholder = cs ? 'Název nebo ID…' : 'Title or slug…'
  el('language').setAttribute('aria-label', cs ? 'Jazyk vydání' : 'Edition language')
  const labelFor = (label: string) =>
    cs ? (groupNames[label] ?? translateCzech(label) ?? label) : label
  let matches = 0
  for (const id of new Set([...active.keys(), ...other.keys()])) {
    const article = active.get(id) ?? other.get(id)!
    if (words.length) {
      const key = normalize(id + ' ' + article.title + ' ' + (other.get(id)?.title ?? ''))
      if (!words.every((word) => key.includes(word))) continue
    }
    const origin = origins.get(id)
    const group = !active.has(id)
      ? 'Add translation'
      : origin
        ? shelves[origin.shelf]
        : (extraGroups[id.split('-')[0]] ?? 'Readings')
    if (!groups.has(group)) groups.set(group, [])
    groups
      .get(group)!
      .push(`<option value="${id}" translate="no">${esc(article.title)} · ${id}</option>`)
    matches++
  }
  const label = (cs ? 'Výsledky' : 'Results') + ' · ' + matches
  select.innerHTML =
    (words.length
      ? `<option value="" disabled>${label}</option>`
      : '<option value="">New article</option>') +
    Array.from(
      groups,
      ([label, options]) =>
        `<optgroup label="${esc(labelFor(label)).replaceAll('"', '&quot;')}">${options.join('')}</optgroup>`,
    ).join('')
  select.value = slug ?? ''
  if (select.selectedIndex < 0) select.selectedIndex = 0
  $('#editor-results').textContent = words.length ? label : ''
}
export function refreshStudio() {
  if (!view || view.busy) return
  showList()
  const slug = view.slug
  const fresh = slug ? publication(slug, view.lang) : undefined
  if (view.base !== fresh?.event.id) {
    if (view.dirty) {
      showStatus(
        'Another revision arrived. Download your draft before loading the latest version.',
        'error',
      )
      return
    }
    showStudio(slug, view.lang)
  }
}
export function showStudio(slug?: string, selection?: string) {
  if (slug && !validSlug(slug)) slug = undefined
  const lang =
    selection === 'cs' || selection === 'en'
      ? selection
      : document.documentElement.lang === 'cs'
        ? 'cs'
        : 'en'
  const original = slug ? repositoryMaps[lang].get(slug) : undefined
  const opposite = slug ? activeEdition(slug, paired(lang)) : undefined
  const initial = slug ? activeEdition(slug, lang) : undefined
  const live = slug ? publication(slug, lang)?.event : undefined
  const session: Session = { slug, dirty: false, busy: false, base: live?.id, lang }
  view = session
  const cache = () =>
    'ancap-brain.studio.v1:' +
    endpoint +
    ':' +
    (lang === 'cs' ? 'cs:' : '') +
    (session.slug ? '/' + session.slug : 'new')
  $('#main').innerHTML = `<div class="wrap page studio">
    <div class="studio-head"><div><h1>Article studio</h1><p>Draft here, then sign with your Nostr extension.</p></div>
    <div><span data-nostr-status></span><small>${esc(endpoint)}</small></div></div>
    <div class="studio-chooser">
      <select aria-label="Edition language" id="editor-language" translate="no">
        <option value="en" lang="en">English</option>
        <option value="cs" lang="cs">Čeština</option>
      </select>
      ${filterField}
      <select aria-label="Select article" id="editor-pick"></select>
      <a href="${url(lang)}" class="studio-btn" id="new-article">${icon('Plus', 16)} New article</a>
      <button id="editor-import" class="studio-btn">Import .md</button>
      <input id="editor-upload" type="file" accept=".md,text/markdown" hidden>
      <button id="editor-download" class="studio-btn">${icon('Download', 16)} Download .md</button>
    </div>
    <div class="studio-grid">
      <section class="panel write-pane">
        <div class="panel-top"><div class="mode-pick"><button id="editor-write" aria-pressed="true">Write</button><button id="editor-preview" aria-pressed="false">Preview</button></div><span id="editor-count"></span></div>
        <div id="write-fields">
          <label>Title<input id="editor-title" placeholder="What question are you answering?"></label>
          <label>Article slug<input id="editor-id" autocapitalize="off" spellcheck="false" placeholder="private-roads"></label>
          <label>Summary<textarea id="editor-summary" rows="2" placeholder="Defaults to the lead paragraph"></textarea></label>
          <label>Article body<textarea id="editor-body" rows="17" placeholder="Start with a short answer.&#10;&#10;## First argument&#10;&#10;Write a paragraph here."></textarea></label>
          <p>Separate paragraphs with blank lines. Use ## for section headings and [1] for the first source. The reader uses plain text for safety.</p>
          <details id="editor-brain">
            <summary>Brain questions <small>Optional</small></summary>
            <p>Link this reading to existing questions. You can also add a new question to the argument map.</p>
            <label>Add a link<select id="editor-question">
              <option value="">Choose an existing question…</option>
              ${questions.map((n) => `<option value="${n.id}">${esc(n.title)}</option>`).join('')}
            </select></label>
            <label>Brain question IDs<input id="editor-notes" placeholder="walmart, roads"></label>
            <label class="attach-question"><input type="checkbox" id="editor-attach">Include a new Brain question</label>
            <div id="editor-brain-fields" hidden>
              <p>Link at least one existing question above. Use plain text in all five fields. Allow up to 160 characters for the question and 600 for each response.</p>
              <label>Question<input id="editor-brain-title" placeholder="What would a skeptic ask?"></label>
              <label>Claim<textarea id="editor-brain-claim" rows="3" placeholder="Give a short answer."></textarea></label>
              <label>Objection<textarea id="editor-brain-objection" rows="3" placeholder="State the strongest challenge."></textarea></label>
              <label>Reply<textarea id="editor-brain-reply" rows="3" placeholder="Respond with a concrete example."></textarea></label>
              <label>Limit<textarea id="editor-brain-limit" rows="3" placeholder="Where does the argument stop?"></textarea></label>
            </div>
          </details>
          <details id="editor-refs"><summary>Sources and citations</summary><div id="source-fields"></div><button id="add-source" class="studio-btn">${icon('Plus', 15)} Add source</button></details>
        </div><div id="studio-preview" class="reader" translate="no" lang="${lang}" hidden></div>
      </section>
      <aside><div class="panel publish-pane">
        <h2>Publication</h2>
        <label>Topic<select id="editor-topic">${options(topics)}</select></label>
        <div class="pair-fields"><label>Level<select id="editor-level">${options(levels)}</select></label>
        <label>Format<select id="editor-kind">${options(formats.filter((f) => f !== 'Simulator'))}</select></label></div>
        <label>Tags<input id="editor-tags" placeholder="Prices, markets, Mises"></label>
        <label>Related article IDs<input id="editor-related" placeholder="roads, calculation"></label>
        <label>Debate choices · one article ID | objection per line<textarea id="editor-challenges" rows="3" placeholder="question-commons | We could share the spring."></textarea></label>
        <p>Separate entries with commas. Publishing sends a public NIP-23 event to the configured relay. Sign with the same account to update an article.</p>
        <button id="editor-publish" class="action">${icon('ArrowUp', 16)} <span>Sign and publish</span> <span translate="no">· ${lang === 'cs' ? 'CZ' : 'ENG'}</span></button>
        <div id="editor-status" role="status"></div>
        <div class="studio-tools">
        <button id="editor-event">Download unsigned article · NIP-23</button>
        <a href="#studio-wiki" data-cs="Upravit definice">Edit definitions</a>
        <button id="editor-wiki">Download unsigned definitions · NIP-54</button>
        <a id="editor-read" ${initial ? `href="#read/${initial.id}"` : 'hidden'}>Open article ${icon('ArrowRight', 15)}</a>
        <button id="editor-reset">Discard local draft</button>
        ${
          original
            ? `<button id="editor-restore">Load repository version</button>
          <a target="_blank" rel="noopener noreferrer" data-cs="Upravit zdroj na GitHubu" href="https://github.com/AgoraPool/Praxeum/edit/main/${repositoryPath(original.id, lang)}">Edit source on GitHub</a>`
            : ''
        }
        ${!initial && opposite ? '<button id="editor-copy" data-cs="Zkopírovat text z anglické nebo české verze">Copy text from other edition</button>' : ''}
        <button id="editor-delete" ${live ? '' : 'hidden'}>Withdraw Nostr edition</button>
        </div>
      </div>
      <p class="studio-help">This unlisted page is accessible to anyone who knows its address. The relay decides which signatures may publish. Local drafts stay in this tab.</p></aside>
    </div>
  </div>`
  el('language').value = lang
  el('language').onchange = () => {
    location.hash = url(paired(lang), session.slug)
  }
  for (const name of [
    'title',
    'summary',
    'body',
    'challenges',
    ...brainFields.map((f) => 'brain-' + f),
  ])
    el(name).lang = lang
  attachFilter(showList, (id) => (location.hash = url(lang, id)))
  showList()
  updateStatus()
  let draft = fromArticle(lang, initial)
  if (!initial && slug) {
    draft.values.id = slug
    draft.locked = true
  }
  let restored = false
  try {
    const previous = sessionStorage.getItem(cache())
    if (previous) {
      const saved = JSON.parse(previous)
      if (saved.values && Array.isArray(saved.sources)) {
        saved.values.challenges ??= draft.values.challenges
        draft = saved
        session.base = draft.base
        restored = true
        session.dirty = true
      }
    }
  } catch {
    /* The editor works without storage. */
  }
  setDraft(draft)
  const wordCount = () =>
    ($('#editor-count').textContent =
      (el('body').value.trim().match(/\S+/g) ?? []).length + ' words')
  wordCount()
  showStatus(
    restored
      ? 'Draft restored in this tab.'
      : live
        ? 'Editing a signed Nostr edition.'
        : original
          ? 'Editing a repository article.'
          : 'New draft. No keys are stored here.',
  )
  const editMode = (on: boolean) => {
    if (!on) $('#studio-preview').innerHTML = preview(collect())
    $('#write-fields').hidden = !on
    $('#studio-preview').hidden = on
    $('#editor-write').setAttribute('aria-pressed', String(on))
    $('#editor-preview').setAttribute('aria-pressed', String(!on))
  }
  function save() {
    session.dirty = true
    wordCount()
    try {
      sessionStorage.setItem(
        cache(),
        JSON.stringify({
          values: snapshot(),
          attached: el('attach').checked,
          brain: questionValues(),
          sources: sourceValues(),
          base: session.base,
          locked: el('id').readOnly,
        }),
      )
      showStatus('Draft saved in this tab.')
    } catch {
      showStatus('Storage unavailable. Download your draft to keep a copy.')
    }
  }
  const clear = () => {
    try {
      sessionStorage.removeItem(cache())
    } catch {}
  }
  function busy(on: boolean) {
    session.busy = on
    document
      .querySelectorAll<HTMLInputElement>(
        '.studio input,.studio button,.studio select,.studio textarea',
      )
      .forEach((el) => (el.disabled = on))
  }
  $('#editor-pick').onchange = () => (location.hash = url(lang, pick().value))
  $('.studio-grid').oninput = (e) => {
    if (e.target === questionPicker()) {
      const ids = new Set(split(el('notes').value))
      if (questionPicker().value) ids.add(questionPicker().value)
      el('notes').value = [...ids].join(', ')
      questionPicker().value = ''
    }
    if (e.target === el('attach') || e.target === el('notes') || e.target === questionPicker())
      updateQuestionFields()
    if (e.target === el('title') && !el('id').readOnly && !el('id').dataset.custom) {
      el('id').value = el('title')
        .value.normalize('NFKD')
        .toLowerCase()
        .replace(/\p{M}/gu, '')
        .replace(/[^a-z0-9]+/g, '-')
        .slice(0, 80)
        .replace(/^-|-$/g, '')
    }
    if (e.target === el('id')) el('id').dataset.custom = 'yes'
    if (!$('#studio-preview').hidden) editMode(true)
    save()
  }
  $('#add-source').onclick = () => {
    sourceRow({})
    numberSources()
    save()
  }
  $('#source-fields').onclick = (e) => {
    const row = (e.target as Element).closest('.remove-source')
    if (row) {
      row.closest('fieldset')!.remove()
      numberSources()
      save()
    }
  }
  $('#editor-write').onclick = () => editMode(true)
  $('#editor-preview').onclick = () => {
    try {
      editMode(false)
    } catch (err) {
      showStatus(message(err), 'error')
    }
  }
  function download(name: string, data: string, type: string) {
    const link = document.createElement('a')
    link.download = name
    link.href = URL.createObjectURL(new Blob([data], { type: type + ';charset=utf-8' }))
    link.click()
    setTimeout(() => URL.revokeObjectURL(link.href), 1000)
  }
  $('#editor-wiki').onclick = () => {
    const rows = wikiTemplates(definitions)
    download(
      'definitions.jsonl',
      rows.map((row) => JSON.stringify(row)).join('\n') + '\n',
      'application/x-ndjson',
    )
  }
  $('#editor-event').onclick = () => {
    try {
      const a = collect()
      const previous = publication(a.id, lang)?.event
      const event = articleTemplate(
        a,
        previous?.id === session.base ? previous : undefined,
        undefined,
        undefined,
        lang,
      )
      download(a.id + '.json', JSON.stringify(event, null, 2) + '\n', 'application/json')
    } catch (e) {
      showStatus(message(e), 'error')
    }
  }
  $('#editor-download').onclick = () => {
    try {
      const a = collect()
      download(a.id + '.md', formatArticle(a), 'text/markdown')
    } catch (e) {
      showStatus(message(e), 'error')
    }
  }
  $('#editor-import').onclick = () => el('upload').click()
  el('upload').onchange = async () => {
    const file = el('upload').files?.[0]
    if (!file) return
    el('upload').value = ''
    try {
      if (file.size > 700000) throw new Error('Choose a smaller Markdown file.')
      const id = file.name.replace(/\.md$/i, '')
      const markdown = await file.text()
      const a = importStructuredArticle(id, markdown, lang) ?? readManuscript(id, markdown, lang)
      if (
        session !== view ||
        (session.dirty && !confirm('Replace the current draft with this file?'))
      )
        return
      if (session.slug && a.id !== session.slug)
        throw new Error('Choose New article first, or import a file with the same slug.')
      const imported = fromArticle(lang, a)
      if (!session.slug && activeEdition(a.id, lang))
        throw new Error('Select the existing article before importing an update.')
      imported.locked = !!session.slug
      session.base = imported.base
      setDraft(imported)
      editMode(true)
      save()
    } catch (e) {
      if (session === view) showStatus(message(e), 'error')
    }
  }
  $('#editor-reset').onclick = () => {
    if (!session.dirty || confirm('Discard this tab’s draft and load the latest version?')) {
      clear()
      showStudio(session.slug, lang)
    }
  }
  if (original)
    $('#editor-restore').onclick = () => {
      if (session.dirty && !confirm('Replace this tab’s draft with the repository version?')) return
      const copy = fromArticle(lang, original)
      session.base = copy.base
      setDraft(copy)
      editMode(true)
      save()
    }
  if (!initial && opposite)
    $('#editor-copy').onclick = () => {
      if (session.dirty && !confirm('Replace this draft with the other edition?')) return
      setDraft(fromArticle(lang, opposite))
      editMode(true)
      save()
    }
  $('#editor-publish').onclick = async () => {
    try {
      const article = collect()
      if (session.slug !== article.id && activeEdition(article.id, lang))
        throw new Error('This slug exists. Select that article to edit it.')
      busy(true)
      showStatus('Waiting for your signer and relay confirmation…', 'pending')
      const event = await publishArticle(article, session.base, lang)
      if (view !== session) return
      clear()
      session.slug = article.id
      refreshCatalog()
      showList()
      session.base = event.id
      session.dirty = false
      el('id').readOnly = true
      history.replaceState(history.state, '', url(lang, article.id))
      $('#editor-read').hidden = false
      $('#editor-read').setAttribute('href', '#read/' + article.id)
      $('#editor-delete').hidden = false
      showStatus('Published. The relay accepted the signed article.', 'success')
    } catch (e) {
      if (view === session) showStatus(message(e), 'error')
    } finally {
      if (view === session) busy(false)
    }
  }
  $('#editor-delete').onclick = async () => {
    const target = session.slug ? publication(session.slug, lang)?.event : undefined
    if (!target || !session.slug || target.id !== session.base)
      return showStatus('Reload this revision before withdrawing it.', 'error')
    if (
      !confirm(
        'Send a signed Nostr deletion request? A repository copy will remain visible if one exists. Other clients may retain copies.',
      )
    )
      return
    try {
      busy(true)
      await withdraw(target)
      if (view !== session) return
      session.base = undefined
      $('#editor-delete').hidden = true
      $('#editor-read').hidden = !original && !publication(session.slug, lang)
      save()
      showStatus('The relay accepted the deletion request. A local draft remains.', 'success')
    } catch (e) {
      if (view === session) showStatus(message(e), 'error')
    } finally {
      if (view === session) busy(false)
    }
  }
}
