# English and Czech · Angličtina a čeština

[Edit the paired Markdown files · Upravit anglické a české texty](../content/README.md)

A matching Czech file is read directly. It can have different paragraphs or citations. Change the corresponding file in `content/cs/` when you revise the English text. External source titles stay in the published language.

Česká verze se načítá přímo z odpovídajícího souboru v `content/cs/`. Může mít vlastní členění i citace. Při změně anglického znění zkontrolujte také českou verzi.

## Reading in either language

Choose **CZ / ENG** in the header or press `t` outside a text field to switch the whole site. The current page stays open. The browser remembers your choice when local storage is available. If single-key shortcuts are off, use the header.

In **Library → Books & sources**, the **Source language** filter selects editions independently of the site language. For example, choose **CZ** and **Anglické texty** to read Czech guides to English works. Search accepts `Havlicek` without diacritics. Original source titles, external documents, code, formulas and drafts stay in their original form.

### Where translations come from

- Editors prepared Czech text for the interface, model labels, questions, study titles, core notes, catalog guides and selected articles, including [roads](../content/articles/roads.md) and [economic calculation](../content/articles/calculation.md).
- Many longer passages were translated locally in advance using Bergamot and Mozilla Firefox Translations’ English-to-Czech model version 2.0. The [bundled translations](../content/cs/) require no model download to read. Editorial translations take precedence.
- New or revised article text and public comments without a matching translation can be translated on your device. Praxeum first checks for an available browser translator. Otherwise a Bergamot worker uses Mozilla’s version 1.0 English-to-Czech or Czech-to-English model. If translation fails, the original stays visible.

Translation changes only what you see. It leaves signed Nostr events intact. Check names, numbers and quotations against the original before citing a passage.

### Privacy and offline use

The translator keeps text on your device. When a language pack is missing, the regular edition may download about 22–23 MB from Mozilla per direction. Mozilla receives ordinary connection information, including your IP address. Praxeum verifies the files and caches them when possible. The offline edition embeds both packs. Nostr connections and external links work separately.

## Čtení v češtině a angličtině

Přepínačem **CZ / ENG** v záhlaví změníte jazyk celého webu. Mimo textové pole můžete také stisknout `t`, pokud máte zapnuté jednoklávesové zkratky. Zůstanete na otevřené stránce. Pokud prohlížeč umožňuje místní ukládání dat, zapamatuje si vaši volbu.

V části **Knihovna → Knihy a prameny** vybíráte jazyk samotných vydání zvlášť. Zvolte například **CZ** a **Anglické texty**, chcete-li si česky přečíst průvodce k anglickým dílům. Hledat můžete i bez diakritiky, třeba `Havlicek`. Názvy zdrojů, externí dokumenty, kód, vzorce i vaše rozepsané texty zůstávají v původní podobě.

### Jak vznikají překlady

- Redakce připravila české texty rozhraní, popisky modelů, otázky, názvy rozborů, základní výklady, průvodce četbou a vybrané články včetně textů o [silnicích](../content/articles/roads.md) a [ekonomické kalkulaci](../content/articles/calculation.md).
- Řadu delších pasáží jsme předem přeložili na místním počítači pomocí nástroje Bergamot a modelu Mozilla Firefox Translations pro překlad z angličtiny do češtiny ve verzi 2.0. [Hotové překlady](../content/cs/) si přečtete bez stahování modelu. Redakční překlady mají přednost.
- U nových či upravených článků a veřejných komentářů bez odpovídajícího překladu může překlad vzniknout přímo na vašem zařízení. Praxeum nejdřív ověří dostupnost překladače v prohlížeči. Jinak použije Bergamot a model Mozilly ve verzi 1.0 pro příslušný směr překladu mezi češtinou a angličtinou. Pokud se překlad nezdaří, uvidíte originál.

Překlad mění jen zobrazení. Podepsané události na Nostru zůstávají beze změny. Před citováním si v originále ověřte jména, čísla a přesné znění.

### Soukromí a čtení bez připojení

Překládaný text zůstává na vašem zařízení. Pokud jazykový balíček chybí, běžná verze může od Mozilly stáhnout přibližně 22–23 MB pro každý směr překladu. Mozilla při tom získá běžné údaje o spojení včetně vaší IP adresy. Praxeum soubory ověří a podle možností je uloží pro další použití. Verze pro čtení bez připojení obsahuje oba balíčky. Připojení k Nostru a odkazy na externí zdroje fungují nezávisle na překladu.

## Offline build · Sestavení pro práci bez připojení

```sh
npm ci
npm run build:ui
npm run offline
```

The last command embeds the six files from the [model manifest](../src/translation/models.json) in `dist/Praxeum-offline.html`. Set `MODEL_CACHE` to reuse files named by their SHA-256 hashes. The default cache is `.languages`.

Poslední příkaz vloží šest souborů ze [seznamu modelů](../src/translation/models.json) do `dist/Praxeum-offline.html`. Proměnnou `MODEL_CACHE` nastavíte adresář se soubory pojmenovanými podle jejich otisků SHA-256. Výchozí adresář je `.languages`.

## Credits and licensing · Autoři a licence

[Mozilla Public License 2.0](TRANSLATION-LICENSE.txt) · [Bergamot 0.4.9](https://www.npmjs.com/package/@browsermt/bergamot-translator/v/0.4.9) · [Firefox Translations models](https://github.com/mozilla/firefox-translations-models) · [Firefox Remote Settings](https://firefox.settings.services.mozilla.com/v1/buckets/main/collections/translations-models/records) · [Worker packaging changes](../scripts/translation-assets.mjs)

Keep the license and attribution notices when redistributing the HTML files. Při dalším šíření souborů HTML zachovejte licenci a údaje o autorství.
