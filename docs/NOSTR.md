# Nostr publishing and discussion

The browser connects directly to the single secure WebSocket URL in [nostr.json](../nostr.json). The default is `wss://mosaic-relay.eu1.netbird.services/`. There is no relay discovery, cross-posting, automatic authentication or server-side signing. Rebuild after changing that file.

## Access and trust

The relay controls which public keys may write each kind. For a single publisher, configure the relay to accept kind **1088** from everyone and permit your publishing keys to write all kinds. The app has no hardcoded authors. Anyone can open the unlisted `#studio` route and ask their own signer to send an event. Only the relay can enforce your publishing rule.

The app reads the event kinds in the table below. Any key may supply a correctly signed event within that format. A signature identifies the signer. Readers still need to evaluate the claims, references and applicability of the linked theorems. If the relay allows unrestricted article writes, another key can supply the newest version of a slug. The byline exposes the active key and event ID.

| Kind | Use | Tags |
| --- | --- | --- |
| [30023](https://github.com/nostr-protocol/nips/blob/master/23.md) | Addressable article, including revisions | `d` holds the file slug. Include `title` and `t=ancap-brain`. The app adds `summary`, `published_at`, `topic`, `level`, `format`, additional `t` tags, `related`, `question` and `source`. |
| 1088 | Public comment, a site-specific use of this kind | On signed articles the app includes the article address in `a`, revision ID in `e` and author in `p`. The `a` and `e` markers are `root`. Every comment also carries `r` with the file URL and `t=ancap-brain`. |
| [5](https://github.com/nostr-protocol/nips/blob/master/09.md) | Deletion request | Only the signer's own events can be withdrawn. Studio sends `a`, `e` and `k=30023`. Address deletions cover revisions up to and including the request time. |

Articles carry the [Markdown body](../content/README.md) in `content`, without YAML. Repeat the tags for lists. Each source is an array of six strings in the order `["source", url, title, author, year, note]`. An article's [NIP-01](https://github.com/nostr-protocol/nips/blob/master/01.md) address is `30023:<hex pubkey>:<slug>`. Within an address, later timestamps win, with the smaller event ID breaking ties. The library then selects the most recent remaining address per slug. The original published date is retained on edits.

The optional `["brain", title, claim, objection, reply, limit]` tag adds a linked question. The article also carries a `["question", id]` tag per related built-in note. The five strings are plain text. The app validates the links and derives an `article-<slug>` ID so published questions cannot replace built-in ones. Revisions remove stale graph edges. Discussion remains on the article thread. See the [editor guide](../content/README.md#add-a-question-to-the-brain) for limits and examples.

The comment matcher prefers an article address so the thread follows revisions. An event-only reference applies just to that revision. For repository articles without a signed root, the exact `r` link is the thread identifier, for example `https://github.com/AgoraPool/AncapBrain/blob/main/content/articles/roads.md`. This works even when the repository is private. These links continue to match when the article first gets signed. Comment text is plain text limited to 2,000 Unicode code points. A signed comment exposes the text, timestamp and public key to anyone who can read or copy it.

## Availability and limits

- The relay sees the client's network address and requests. Opening a signed article adds a subscription for that article's comments. Search terms, debate choices, bookmarks and unsigned drafts stay in the browser.
- Reads reconnect automatically. Initial history requests cover up to 500 article events, 2,000 deletion requests and 2,000 comments. The active signed thread can fetch up to 2,000 more comments. Relay limits and same-second bursts may truncate older history. The client keeps up to 4,000 recent comments in memory.
- The browser stores a best-effort local cache scoped to the relay, limited to roughly two million UTF-16 code units and up to 350 recent comments. Cached signatures are verified again at startup. The repository edition is available even with no cache or network. A cache can be stale. Keep durable copies in Git.
- The [signer integration](../src/nostr/platform.ts) checks the returned signature, public key and exact requested payload before sending. A positive relay `OK` is required. After a timeout, check the thread or article before retrying. The client never retries a write automatically.
- Use `node tests/nostr-browser.mjs` after building to exercise the editor and discussion with an isolated simulated signer and relay. The test never broadcasts a real event.
