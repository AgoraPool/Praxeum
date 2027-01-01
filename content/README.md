# Editing an article

There are two ways to edit the same material. Use the unlisted studio for live publication. Use a Markdown file for a versioned copy that ships with the app.

## Building the Czech and English collection

The [project mission](../README.md#mission) gives equal weight to answering questions and building a library readers can explore independently. Seek out original Czech and English works on libertarianism, anarcho-capitalism and Austrian economics, alongside translations, historical documents, peer-reviewed studies, datasets and serious critiques.

Keep the original title and language visible. When a translation is available, link the two editions and credit the translator. Identify the edition, relevant pages or tables and a stable source link. Distinguish full texts, excerpts, translations and editorial summaries. Link to the publisher or archive when redistribution rights are unclear.

## Publish from the studio

1. Open the app on HTTPS or localhost. Append `#studio` to the URL for a new draft, or use `#studio/roads` to edit the roads article. No editor link appears in the reader.
2. Select an article or enter a new title. Check its slug. The slug becomes its permanent link, such as `#read/roads`. Use a new slug for a separate article.
3. Put your short answer first. Add sections with `##` and separate paragraphs with blank lines. Put the sources in the order you cite them. Use `[1]` and `[1, 2]` in the text.
4. Choose **Preview** to check the reading and **Download .md** to save an editable copy. Drafts are local to the current tab and can survive a reload when session storage is enabled. Closing the tab can lose them.
5. Choose **Sign and publish** and confirm the exact event in a [NIP-07](https://github.com/nostr-protocol/nips/blob/master/07.md) browser extension. The app waits for the relay to accept the event before it reports success. Only the extension handles your private key. Never paste an nsec into the editor or repository.
6. Use **Open article** to see the result and share its URL. The reader shows the signer, event ID and Nostr address in the signed byline.

To revise, select the existing article and keep the same Nostr account and slug. To undo an edit, load the earlier text and sign a new revision. If another revision arrives during editing, download your draft before discarding it. Load the latest version and apply your changes there.

**Withdraw Nostr edition** requests deletion of the signed article. Only the original key can sign that request. Clients or other relays may retain a copy. A bundled copy becomes visible again if it exists. To remove an article from both places, also remove its file, update incoming links and rebuild the site.

## Add a question to the Brain

Expand **Brain questions** in the editor and select at least one related question. Enable **Include a new Brain question** and fill in the short answer, strongest objection, reply and limit. Preview the question alongside the article, then sign or download them together. Ordinary readings can still link to questions without adding one.

A question inherits its article’s level, topic and tags. An article called `tin-prices.md` creates `#note/article-tin-prices` and `#map/article-tin-prices`. It appears in search, the question index and the backlinks of the questions you selected. The article and question follow the same revision and withdrawal rules, including any bundled fallback.

## Edit in GitHub

1. Open [articles](articles/) and select a file, then click the pencil to edit it. For a new article, choose **Add file → Create new file** and enter a name such as `tin-prices.md`.
2. Edit the text or copy the example below. Choose **Commit changes** and commit to `main`, or merge a pull request into `main`.
3. Check [Publish Praxeum](https://github.com/AgoraPool/Praxeum/actions/workflows/pages.yml). Once it succeeds, open `https://agorapool.github.io/Praxeum/#read/tin-prices` with your own filename in place of `tin-prices`, omitting `.md`.

The filename without the extension is the slug. Use lowercase letters, digits and single hyphens, with at most 80 characters. All [simulator IDs](../src/nostr/events.ts) are reserved, including `rental-access`, `uncertain-choice` and `exit-ledger`. Keep published filenames stable so bookmarks and discussions keep working.

For a new file named `tin-prices.md`, the following sample is ready to copy.

```markdown
---
title: "What does a change in the price of tin tell us?"
topic: Economics
level: Beginner
kind: Explainer
tags: [Hayek, prices, knowledge]
related: [calculation, hayek]
notes: [calculation, knowledge]
brain:
  title: "Do I need to know why tin got scarce?"
  claim: "A price increase gives buyers a reason to use less even before they know its cause."
  objection: "If the cause is temporary, switching machinery today could waste money."
  reply: "A buyer can first economize on uses that are cheap to change, then investigate before replacing equipment."
  limit: "The price alone cannot tell the buyer how long the shortage will last."
sources:
  - author: F. A. Hayek
    title: The Use of Knowledge in Society
    year: 1945
    url: https://doi.org/10.2307/1809376
    note: Section VI gives the tin example and discusses substitution.
---

A higher price gives buyers a reason to economize on tin even if they have no idea which mine closed or which new use appeared. [1]

## What remains unknown?

A buyer seeing only the new price cannot tell which of these changes occurred. Whether the price reflects costs imposed on third parties is a separate question.
```

Only `title` and a lead paragraph are required. The summary defaults to the first 160 characters of the lead. Omitted classifications default to Economics, Beginner and Explainer.

| Field | Accepted values |
| --- | --- |
| `topic` | Economics, Ethics, Philosophy, Law |
| `level` | Beginner, Intermediate, Advanced, Academic |
| `kind` | Explainer, Argument, Critique, Paper |
| `tags` | Search terms. Reserve `ancap-brain` for the site tag. |
| `related` | Other file slugs or simulator IDs. See [the catalog](../src/library/catalog.ts). |
| `notes` | Question IDs from `#note/…`. These create links in both directions. |
| `brain` | Optional question with five plain text fields. Use up to 160 characters for `title` and 600 for each other field. Link one or more distinct built-in IDs in `notes`. |
| `sources` | Author, title, year, absolute HTTPS URL and a note identifying the relevant passage. Cite every listed source. |

The reader supports lead text, headings, paragraphs and numeric citations. Embedded HTML is rejected. Other Markdown formatting stays literal. Quote YAML strings that contain a colon followed by a space. For an academic paper, separate premises, derivations, evidence, objections and limitations, then link the relevant primary sources.

[GitHub Pages](../docs/PAGES.md) automatically picks up new articles and supplies default cover art. You only need to commit the Markdown file. If a check fails, open the failed step in the workflow log, correct the article and commit again.

**Which version do readers see?** A signed edition takes precedence over a file with the same slug. A Git commit never signs or broadcasts an event. To publish a file change live, load the rebuilt app, select that article, choose **Load repository version**, review the text and sign. Alternatively, use **Import .md** directly in the current studio. Download and commit the Markdown after signing if you want the offline edition to match.

See [the Nostr event format and relay policy](../docs/NOSTR.md) for details.
