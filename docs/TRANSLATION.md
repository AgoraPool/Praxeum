# Reading in English and Czech

## Quick start

Choose **Library → Books & sources**. The language switch changes the reading guides and catalog controls. Use the separate source-language filter for Czech or English originals, translations or works with links in both languages. Original titles and edition details stay visible. A translation can differ in pagination, included essays or revision date.

Select **Stručně česky** on any built-in Brain question to see the Czech title and short answer. Choosing Czech in the catalog opens these answers by default. Search accepts queries with or without Czech diacritics. Try `Kdo by stavel silnice` or `Havlicek`.

The **Translate · Přeložit** icon opens the translator. On a question, article, argument study, book section or evidence record, choose the current reading or paste a passage. Elsewhere, paste the text directly. Adjust the direction using the arrows, then press **Translate · Přeložit** or Ctrl/⌘ Enter. The original reading stays available behind the panel. Translation runs in batches and can be stopped. Check names, terms, quotations and numbers against the original before relying on them.

External documents open on the publisher’s site. To translate a passage, copy it into the translator. The app does not fetch whole third-party pages, extract PDF text, translate scans or replace an edition with generated prose. The wider interface, simulations and Lean source remain in English.

## Jak na překlad

V knihovně otevřete **Books & sources** a zvolte **Česky**. Tím změníte jazyk průvodců a ovládání katalogu. Zvlášť můžete filtrovat jazyk samotných zdrojů. U některých děl najdete odkaz na české i anglické vydání. Názvy děl zůstávají v jazyce vydání.

U každé původní otázky v sekci Brain otevřete **Stručně česky**. Po volbě češtiny v katalogu se české odpovědi zobrazují automaticky. Funguje i hledání bez diakritiky.

Přes ikonu **Translate · Přeložit** otevřete překladač. Můžete přeložit právě čtený článek nebo vložit vlastní úryvek, třeba z knihy v PDF. Šipkami zvolte směr a stiskněte **Translate · Přeložit** nebo Ctrl/⌘ Enter. Text zůstává ve vašem zařízení. Při prvním použití může prohlížeč stáhnout od Mozilly jazykový model o velikosti přibližně 22 až 23 MB. Offline verze obsahuje oba modely. Před citováním ověřte jména, odborné výrazy a čísla v originále.

## Operation and privacy

- The catalog guides and short answers are bundled editorial translations. No model or translation service is required to read those passages.
- The translation panel prefers an already available on-device browser Translator API language pair. Otherwise it starts [Bergamot](https://github.com/browsermt/bergamot-translator) in a dedicated Web Worker. The software runs locally. No API key, account or external inference server is needed.
- Text is never sent to a translation vendor or to Nostr by the translator. The regular edition may fetch only model files from Mozilla’s attachment CDN, which receives the usual connection information including the IP address. That download uses no credentials or referrer. The catalog links open independently. The app’s existing Nostr subscriptions remain separate.
- On the first request for a direction, the standard build checks for cached assets, then downloads any missing files and verifies their sizes and SHA-256 digests before loading. Browser storage limits and private mode can prevent persistence. Models are reused between requests, with an idle timeout of three minutes. A bounded in-memory cache reuses translated reading passages. Pasted text is excluded from that cache. The reading panel takes a snapshot and leaves the original signed event intact. It excludes Nostr signatures, comments, drafts, controls and formal code.
- Use HTTPS or localhost and a modern browser with WebAssembly, Web Workers, Web Crypto and gzip decompression. Offline mode uses the same worker with embedded compressed weights. The app may still attempt to connect to its configured Nostr relay. Opening an external source still requires access to the site hosting it.

## Rebuild and test

After `npm ci`, run `npm run build:ui` for the regular edition, then `npm run offline` to create `dist/Praxeum-offline.html`. The latter downloads six pinned assets listed in [models.json](../src/translation/models.json) into the ignored `.languages` directory. To reuse verified local files, set `MODEL_CACHE` to a directory of assets named by the SHA-256 hashes in the manifest.

Run `node tests/translation-browser.mjs` after the offline build. The test uses the real worker and models from that cache, checks both directions, exercises switching, cancellation and repeated use, and loads the large standalone file with all model requests blocked. No external API or mock translation output is required. With both the model cache and a Pages build in place, run `TEST_PAGES=1 node tests/translation-browser.mjs` to exercise lazy loading of the translator from a project subdirectory.

## Attribution and redistribution

The [Mozilla Public License 2.0](TRANSLATION-LICENSE.txt) covers the [Bergamot worker](https://www.npmjs.com/package/@browsermt/bergamot-translator/v/0.4.9) and the [Mozilla Firefox Translations models](https://github.com/mozilla/firefox-translations-models). The `tiny` Czech–English and English–Czech 1.0 models and their vocabulary and shortlist files are identified by their hashes in the manifest, sourced from [Firefox Remote Settings](https://firefox.settings.services.mozilla.com/v1/buckets/main/collections/translations-models/records).

[The packaging script](../scripts/translation-assets.mjs) adapts the worker to load its bindings and WebAssembly without fetching executable code at runtime. The app's Sources page includes the license, attribution and [source instructions](https://github.com/AgoraPool/AncapBrain/blob/main/scripts/translation-assets.mjs). Retain these notices when distributing the HTML files.
