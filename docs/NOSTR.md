# Nostr publishing and discussion

The browser connects directly to the single secure WebSocket URL in [nostr.json](../nostr.json). The default is `wss://mosaic-relay.eu1.netbird.services/`. There is no relay discovery, cross-posting, automatic authentication or server-side signing. Rebuild after changing that file.

## Access and trust

The relay controls which public keys may write each kind. For a single publisher, allow public writes of kind **1111** and reserve article and wiki publishing for the intended keys. Keep kind **1088** readable for earlier discussions. New comments do not require permission to write 1088. The app has no hardcoded authors. Anyone can open the unlisted `#studio` route and ask their own signer to send an event. Only the relay can enforce your publishing rule.

The app reads the event kinds in the table below. Any key may supply a correctly signed event within that format. A signature identifies the signer. Readers still need to evaluate the claims, references and applicability of the linked theorems. If the relay allows unrestricted article writes, another key can supply the newest version of a slug. The byline exposes the active key and event ID.

| Kind | Use | Tags |
| --- | --- | --- |
| [30023](https://github.com/nostr-protocol/nips/blob/master/23.md) | Addressable article, including revisions | `d` holds the file slug. Include `title` and `t=ancap-brain`. The app adds `summary`, `published_at`, `topic`, `level`, `format`, additional `t` tags, `related`, `question` and `source`. |
| 1088 | Legacy public comment | Signed articles have the address in `a`, revision ID in `e` and author in `p`. The `a` and `e` markers are `root`. Web threads use the exact article URL in `r`. |
| [1111](https://github.com/nostr-protocol/nips/blob/master/22.md) | Standard top-level reply on a signed article | Address in `A` and `a`, kind `30023` in `K` and `k`, author in `P` and `p`, and revision ID in `e`. |
| [1111](https://github.com/nostr-protocol/nips/blob/master/73.md#webpages) | Standard top-level reply on a web article | Identical canonical HTTPS URL in `I` and `i`, and `web` in `K` and `k`. |
| [5](https://github.com/nostr-protocol/nips/blob/master/09.md) | Deletion request | Only the signer's own events can be withdrawn. Studio sends `a`, `e` and `k=30023`. Address deletions cover revisions up to and including the request time. |

Articles carry the [Markdown body](../content/README.md) in `content`, without YAML. Exports join wrapped lines within paragraphs, keep blank lines and section headings, and reject embedded HTML. Each distinct topic gets its own `t` tag alongside the site tag. Each source is an array of six strings in the order `["source", url, title, author, year, note]`. An article's [NIP-01](https://github.com/nostr-protocol/nips/blob/master/01.md) address is `30023:<hex pubkey>:<slug>`. Within an address, later timestamps win, with the smaller event ID breaking ties. The library then selects the most recent remaining address per slug. Revisions preserve the first `published_at` on the signer's own address. A different author starts a separate publication history.

The optional `["brain", title, claim, objection, reply, limit]` tag adds a linked question. The article also carries a `["question", id]` tag per related built-in note. The five strings are plain text. The app validates the links and derives an `article-<slug>` ID so published questions cannot replace built-in ones. Revisions remove stale graph edges. Discussion remains on the article thread. See the [editor guide](../content/README.md#add-a-question-to-the-brain) for limits and examples.

## Comment compatibility

[NIP-23](https://github.com/nostr-protocol/nips/blob/master/23.md#replies--comments) specifies NIP-22 kind **1111** for article replies. The default configuration uses 1111 for every new comment. To support an older relay that permits only legacy comments, set the numeric field `"commentKind": 1088` in [nostr.json](../nostr.json) and rebuild. Both modes read both formats. The app never sends both kinds for one submission.

For articles without a signed root, [NIP-73](https://github.com/nostr-protocol/nips/blob/master/73.md#webpages) identifies the page with a normalized URL without a fragment. A repository article uses its file URL, for example `https://github.com/AgoraPool/Praxeum/blob/main/content/articles/roads.md`. A generated edition has no Markdown file. Its URL includes a query such as `https://agorapool.github.io/Praxeum/?article=question-ancap`. New comments use Praxeum URLs. The reader also matches earlier signed comments at the exact corresponding `AncapBrain` URLs for both kinds. These URLs are identifiers, so reading comments requires no requests to GitHub. The reader keeps the web discussion visible when the article first gets signed, including older comments that used file URLs.

On a signed edition the reader checks that NIP-22 root and parent tags identify the article and its author. An address thread follows revisions even when the parent `e` records the edition originally read. An explicit `E` root or ID-only parent targets one revision. Extra `p` mentions are allowed. Nested replies, unrelated web pages and conflicting references are excluded. The app never follows relay hints in tags.

Comment text is plain text limited to 2,000 Unicode code points. A signed comment exposes the text, timestamp and public key to anyone who can read or copy it. Each submission asks for one signature. A relay rejection leaves the draft in place and never triggers a retry under a different kind.

## Availability and limits

- The relay sees the client's network address and requests. Opening an article sends its current and former URLs together in a single `#I` filter. Signed editions add separate reads for legacy comments by address (`#a`) and NIP-22 comments by root address (`#A`) or revision ID (`#E`). Closing a subscription for one kind leaves the other reads running. Search terms, debate choices, bookmarks and unsigned drafts stay in the browser.
- Reads reconnect automatically. Initial history requests cover up to 2,000 article events, 2,000 deletion requests and 2,000 kind 1088 comments. The active signed thread can fetch up to 2,000 further legacy comments and up to 1,000 kind 1111 comments per root filter. Reads start with 100 events per page and overlap ties at the timestamp boundary. A relay enforcing a smaller fixed request limit can truncate older history, especially when many articles share a timestamp. The client keeps up to 4,000 recent comments in memory.
- The browser stores a best-effort local cache scoped to the relay, limited to roughly two million UTF-16 code units and up to 350 recent comments. Cached signatures are verified again at startup. The repository edition is available even with no cache or network. A cache can be stale. Keep durable copies in Git.
- The [signer integration](../src/nostr/platform.ts) checks the returned signature, public key and exact requested payload before sending. A positive relay `OK` is required. After a timeout, check the thread or article before retrying. The client never retries a write automatically.
- Use `node tests/nostr-browser.mjs` after building to exercise the editor and discussion with an isolated simulated signer and relay. The test never broadcasts a real event.

## Prepare unsigned templates offline

In `#studio`, select a reading from the list to download its current draft as unsigned NIP-23 JSON. The definitions button exports the complete bilingual glossary in JSON Lines format. Both downloads run locally without a signer. The reader loads its dictionary from the repository. It does not subscribe to kind 30818 or publish definitions automatically.

Run the following command from the project root using Node.js 24 and the installed dependencies. Choose a directory outside the repository. The command creates the directory if needed and replaces the two named files on subsequent runs.

```sh
node scripts/export-nostr.mjs ../praxeum-unsigned
```

The equivalent npm command is `npm run export:nostr -- ../praxeum-unsigned`. The exporter reads the local sources only. It never requests a public key or signature, opens a relay connection or broadcasts an event. Each UTF-8 JSON Lines record contains only `kind`, `created_at`, `content` and `tags`.

- `articles.jsonl` contains [NIP-23](https://github.com/nostr-protocol/nips/blob/master/23.md) templates for the original Markdown readings and the article editions of questions, studies, evidence and counterarguments. Each uses its own slug. All records in a run share one preparation time. The exporter treats each article as a first publication because it has no signed history. Before signing elsewhere, check the timestamp and retain the original `published_at` when revising an existing address.
- `definitions.jsonl` contains [NIP-54](https://github.com/nostr-protocol/nips/blob/master/54.md) kind **30818** templates. Each English or Czech title supplies a lowercase Unicode `d` with spaces replaced by hyphens, retaining accents and numbers. Display titles remain intact in `title`. Definitions use literal, Djot-escaped paragraphs. The same concept with matching normalized titles gets one bilingual template so neither language replaces the other. Conflicting addresses across concepts stop the export.
- Glossary templates carry `t=ancap-brain` and site-specific `term-id`, `lang` and `alias` tags. The two languages share a term ID. Each entry carries the aliases used for matching in its language or languages. These are local lookup hints. The exporter creates no redirect events.

Run `node --test tests/export-nostr.test.mjs` to validate the output in a temporary directory, including every article's decoding and the uniqueness of glossary addresses.
