import { filterField, filterWords, attachFilter } from './studioFilter'
import { normalize } from '../shared/normalize'
import { $, esc, icon } from '../shared/ui'
import { builtinNotes } from '../brain/data'
import {
  definitions,
  definitionById,
  repositoryDefinitions,
  definitionEvents,
  termUrl,
} from '../glossary/index'
import { refreshDefinitions } from '../glossary/live'
import { validTermId } from '../glossary/entry'
import { dictionary } from '../glossary/match'
import { formatDefinition, parseDefinition, pairDefinition } from '../glossary/markdown'
import type { Definition } from '../glossary/types'
import { endpoint, publishWiki, removeWiki, updateStatus } from './platform'
import { wikiSlug, wikiTemplates } from './wiki'

type Language = 'en' | 'cs'
type Draft = {
  slug: string
  en: string
  cs: string
  base: Partial<Record<Language, string>>
}
const drafts = new Map<string, Draft>()
const empty = (lang: Language) =>
  '---\ntitle: \n' +
  (lang === 'en' ? 'topic: Economics\nnote: calculation\n' : '') +
  'aliases: []\n---\n\n'

function draftFor(id: string, term?: Definition): Draft {
  const versions = definitionEvents.get(id)
  const file = (lang: Language) =>
    term && (!term.only || term.only === lang) ? formatDefinition(term, lang) : empty(lang)
  return {
    slug: id,
    en: file('en'),
    cs: file('cs'),
    base: { en: versions?.en?.id, cs: versions?.cs?.id },
  }
}

export function showWikiStudio(id = '') {
  refreshDefinitions()
  if (!validTermId(id)) id = ''
  const original = repositoryDefinitions.find((d) => d.id === id)
  const isCs = document.documentElement.lang === 'cs'
  let active: Language = isCs ? 'cs' : 'en'
  let draft = drafts.get(id) ?? draftFor(id, definitionById.get(id))
  $('#main').innerHTML = `<div class="wrap page studio" id="wiki-studio">
    <div class="studio-head">
      <div><h1 data-cs="Editor definic">Definition studio</h1>
        <a href="#studio">${icon('ArrowLeft', 14)} <span data-cs="Články">Article studio</span></a>
      </div>
      <div><span data-nostr-status></span><small>${esc(endpoint)}</small></div>
    </div>
    <div class="studio-chooser">
      ${filterField}
      <select aria-label="Select definition" id="editor-pick" translate="no"></select>
      <a class="studio-btn" href="#studio-wiki" data-cs="Nová definice">New definition</a>
      <button class="studio-btn" id="wiki-import">Import .md</button>
      <input id="wiki-file" type="file" accept=".md,text/markdown" hidden>
      <button class="studio-btn" id="wiki-download" data-cs="Stáhnout .md">Download .md</button>
    </div>
    <div class="studio-grid">
      <section class="panel write-pane">
        <div class="panel-top">
          <div class="mode-pick" translate="no">
            <button id="wiki-en">English</button><button id="wiki-cs">Česky</button>
          </div>
          <button id="wiki-preview">Preview</button>
        </div>
        <label><span data-cs="Společný identifikátor">Shared definition ID</span>
          <input id="wiki-id" autocapitalize="off" spellcheck="false" placeholder="market-price">
        </label>
        <label><span id="wiki-path" translate="no" style="overflow-wrap:anywhere"></span>
          <textarea id="wiki-markdown" translate="no" rows="16"></textarea>
        </label>
        <p class="studio-help" data-cs="Do anglického souboru patří společné téma a odkaz na otázku. V obou jazycích uveďte název, případné další tvary a jeden odstavec.">Set the shared topic and question ID in the English file. Give each language a title, optional aliases and one paragraph.</p>
        <div class="reader" id="studio-preview" translate="no" hidden></div>
      </section>
      <aside><div class="panel publish-pane">
        <h2>Publication</h2>
        <p data-cs="Před zveřejněním vyplňte obě verze. Každý jazyk podepište zvlášť. Pokud se názvy shodují, jeden podpis pokryje obě verze.">Complete both versions before publishing. Sign each language separately. When titles share a NIP-54 address, one signature publishes both versions.</p>
        <button id="editor-publish" class="action" translate="no"></button>
        <div id="editor-status" role="status"></div>
        <div class="studio-tools">
          <a id="wiki-github" target="_blank" rel="noopener noreferrer" data-cs="Upravit zdroj na GitHubu" ${original ? '' : 'hidden'}>Edit source on GitHub</a>
          <a id="wiki-read" hidden data-cs="Otevřít definici">Open definition</a>
          <button id="wiki-reset" data-cs="Zahodit koncept a načíst aktuální verzi">Discard draft and load current version</button>
          <button id="wiki-restore" ${original ? '' : 'hidden'}>Load repository version</button>
          <button id="editor-delete" hidden>Withdraw Nostr edition</button>
        </div>
      </div>
      <p class="studio-help" data-cs="Koncepty se uchovávají v paměti do obnovení této stránky. Publikování na Nostru nemění soubory na GitHubu.">Drafts stay in memory until you reload this page. Publishing on Nostr leaves the GitHub files unchanged.</p></aside>
    </div>
  </div>`
  updateStatus()
  const root = $('#wiki-studio')
  const pick = $('#editor-pick') as HTMLSelectElement
  const slug = $('#wiki-id') as HTMLInputElement
  const text = $('#wiki-markdown') as HTMLTextAreaElement
  const upload = $('#wiki-file') as HTMLInputElement
  const read = $('#wiki-read') as HTMLAnchorElement
  const preview = $('#studio-preview')
  const status = $('#editor-status')
  const submit = $('#editor-publish')
  const remove = $('#editor-delete')
  function report(message = '', state = 'info') {
    status.dataset.state = state
    status.textContent = message
  }
  function paths() {
    $('#wiki-path').textContent =
      'content/' + (active === 'cs' ? 'cs/' : '') + 'definitions/' + (draft.slug || 'id') + '.md'
    if (original)
      ($('#wiki-github') as HTMLAnchorElement).href =
        'https://github.com/AgoraPool/Praxeum/edit/main/content/' +
        (active === 'cs' ? 'cs/' : '') +
        'definitions/' +
        original.id +
        '.md'
    read.hidden = !definitionById.has(draft.slug)
    if (!read.hidden) read.href = termUrl(draft.slug)
    remove.hidden = !definitionEvents.get(id)?.[active]
    const pair = definitionEvents.get(id)
    remove.textContent =
      pair?.en && pair.en === pair.cs
        ? isCs
          ? 'Stáhnout obě verze z Nostru'
          : 'Withdraw both Nostr editions'
        : isCs
          ? 'Stáhnout verzi z Nostru'
          : 'Withdraw Nostr edition'
    preview.hidden = true
    let both = false
    try {
      const term = pairDefinition(draft.slug, parseDefinition(draft.en), parseDefinition(draft.cs))
      both = wikiTemplates([term]).length === 1
    } catch {
      /* An incomplete draft can still be saved or downloaded. */
    }
    submit.textContent =
      (isCs ? 'Podepsat a zveřejnit' : 'Sign and publish') +
      ' · ' +
      (both ? 'EN + CZ' : active === 'en' ? 'EN' : 'CZ')
  }
  function showList() {
    const words = filterWords()
    const list = definitions
      .filter((d) => {
        if (!words.length) return true
        const key = normalize(
          [d.id, ...d.en.slice(2), d.en[0], ...d.cs.slice(2), d.cs[0]].join(' '),
        )
        return words.every((w) => key.includes(w))
      })
      .sort((a, b) => a[active][0].localeCompare(b[active][0], active))
    const label = (isCs ? 'Výsledky' : 'Results') + ' · ' + list.length
    const first = new Option(words.length ? label : isCs ? 'Nová definice' : 'New definition', '')
    first.disabled = words.length > 0
    pick.replaceChildren(first, ...list.map((d) => new Option(d[active][0] + ' · ' + d.id, d.id)))
    pick.value = id
    if (pick.selectedIndex < 0) pick.selectedIndex = 0
    $('#editor-results').textContent = words.length ? label : ''
  }
  function load() {
    showList()
    slug.value = draft.slug
    slug.readOnly = !!id
    text.lang = active
    text.value = draft[active]
    for (const lang of ['en', 'cs'])
      $('#wiki-' + lang).setAttribute('aria-pressed', String(lang === active))
    paths()
  }
  function save() {
    draft[active] = text.value
    draft.slug = slug.value.trim()
    drafts.set(id, draft)
    report()
    paths()
  }
  function collect() {
    if (!id && definitionById.has(draft.slug)) throw new Error('Choose the existing entry first.')
    const term = pairDefinition(draft.slug, parseDefinition(draft.en), parseDefinition(draft.cs))
    if (!builtinNotes.some((n) => n.id === term.note))
      throw new Error('Use an existing Brain question ID for note.')
    for (const terms of [definitions, repositoryDefinitions]) {
      const updated = [...terms.filter((t) => t.id !== term.id), term]
      dictionary(updated)
      wikiTemplates(updated, 0)
    }
    return term
  }
  async function run(task: () => void | Promise<void>) {
    const fields = root.querySelectorAll<HTMLInputElement>('input,button,textarea,select')
    fields.forEach((f) => (f.disabled = true))
    report()
    try {
      await task()
    } catch (e) {
      report(e instanceof Error ? e.message : 'Operation failed.', 'error')
    } finally {
      fields.forEach((f) => (f.disabled = false))
    }
  }
  function reset(term?: Definition) {
    drafts.delete(id)
    draft = draftFor(id, term)
    report()
    load()
  }
  slug.oninput = text.oninput = save
  attachFilter(showList, (key) => (location.hash = 'studio-wiki/' + key))
  pick.onchange = () => (location.hash = 'studio-wiki' + (pick.value ? '/' + pick.value : ''))
  for (const lang of ['en', 'cs'] as const) {
    $('#wiki-' + lang).onclick = () => {
      active = lang
      report()
      load()
    }
  }
  $('#wiki-reset').onclick = () => reset(definitionById.get(id))
  $('#wiki-restore').onclick = () => reset(original)
  $('#wiki-import').onclick = () => upload.click()
  upload.onchange = () =>
    run(async () => {
      const file = upload.files?.[0]
      upload.value = ''
      if (!file) return
      const name = file.name.replace(/\.md$/i, '')
      if (file.size > 96_000 || !validTermId(name) || (draft.slug && draft.slug !== name))
        throw new Error('Choose the matching Markdown file.')
      const source = await file.text()
      parseDefinition(source)
      if (!root.isConnected) return
      slug.value = name
      text.value = source
      save()
    })
  $('#wiki-download').onclick = () =>
    run(() => {
      if (!validTermId(draft.slug)) throw new Error('Choose a lowercase definition ID.')
      const link = document.createElement('a')
      link.download = draft.slug + '.md'
      link.href = URL.createObjectURL(
        new Blob([text.value], { type: 'text/markdown;charset=utf-8' }),
      )
      link.click()
      setTimeout(() => URL.revokeObjectURL(link.href), 1000)
    })
  $('#wiki-preview').onclick = () =>
    run(() => {
      const [title, body, ...aliases] = parseDefinition(text.value).value
      preview.innerHTML = `<article><h2>${esc(title)}</h2><p>${esc(body)}</p><small>${esc(aliases.join(' · '))}</small></article>`
      preview.hidden = false
      preview.scrollIntoView({ block: 'nearest' })
    })
  submit.onclick = () =>
    run(async () => {
      const term = collect()
      const template = wikiTemplates([term]).find((t) =>
        t.tags.some(([key, value]) => key === 'lang' && value === active),
      )!
      const versions = definitionEvents.get(id)
      for (const language of ['en', 'cs'] as const) {
        const current = versions?.[language]
        if (current?.id !== draft.base[language])
          throw new Error('Another revision arrived. Save your draft and load the current version.')
        if (
          current &&
          !current.tags.some(([key, value]) => key === 'd' && value === wikiSlug(term[language][0]))
        )
          throw new Error(
            'This title changes the NIP-54 address. Download your draft and withdraw the old edition before renaming it.',
          )
      }
      report(isCs ? 'Čekám na podpis…' : 'Waiting for your signer…')
      const event = await publishWiki(template, draft.base[active])
      for (const [, code] of template.tags.filter(([key]) => key === 'lang'))
        draft.base[code as Language] = event.id
      drafts.delete(id)
      drafts.set(term.id, draft)
      refreshDefinitions()
      if (!root.isConnected) return
      if (!id) {
        location.hash = 'studio-wiki/' + term.id
        return
      }
      load()
      report(isCs ? 'Zveřejněno na Nostru.' : 'Published on Nostr.', 'success')
    })
  remove.onclick = () =>
    run(async () => {
      const version = definitionEvents.get(id)?.[active]
      if (!version || draft.base[active] !== version.id)
        throw new Error('Load the current version before withdrawing it.')
      if (!confirm(remove.textContent + '?')) return
      await removeWiki(version)
      refreshDefinitions()
      if (!root.isConnected) return
      reset(definitionById.get(id))
      report(isCs ? 'Žádost o smazání odeslána.' : 'Deletion request sent.', 'success')
    })
  root.addEventListener('focusin', () => {
    if (definitionEvents.get(id)?.[active]?.id !== draft.base[active])
      report('A newer edition is available. Save your draft and load the current version.', 'error')
  })
  load()
}
