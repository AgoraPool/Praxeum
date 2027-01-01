# Editing definitions

Open the [English entries](../content/definitions/) or [Czech entries](../content/cs/definitions/) on GitHub. Each concept has the same filename in both folders. The ID in `market-price.md` keeps [the public link](https://agorapool.github.io/Praxeum/#definitions/market-price) stable when the wording changes.

## GitHub

To revise one language, edit its Markdown file and commit to `main`. To add a concept, add both files to the same branch and merge them together. In GitHub's web editor, press `.` on the repository page to edit multiple files in a single commit.

The English file holds the shared topic and associated Brain question. Use an existing question ID for `note`. Pick `Economics`, `Ethics`, `Law` or `Philosophy` for `topic`.

```markdown
---
title: Market price
topic: Economics
note: calculation
aliases:
  - market prices
---

The price at which a good trades in a given market at a particular time.
```

The Czech file only needs the localized title, alternative spellings and explanation.

```markdown
---
title: Tržní cena
aliases:
  - tržní ceny
  - tržních cen
---

Cena, za kterou se na daném trhu v určitou chvíli obchoduje.
```

Write one plain paragraph of at least 30 characters. Omit `aliases` if none are needed. List inflected forms you want linked in articles, using letters, numbers, spaces and hyphens. The longest matching phrase takes precedence. Capitalized acronyms preserve case. Each title and alias must refer to a single concept across both languages.

## Nostr

1. Open [Definition studio](https://agorapool.github.io/Praxeum/#studio-wiki). Search by English or Czech title, alias, filename or ID. Select a term or start a new one. Use the same ID as the Markdown filename without `.md`.
2. Select **English** or **Česky**. Edit the Markdown directly or choose **Import .md**. **Preview** shows the current language. **Download .md** saves that language for GitHub. The in-memory draft lasts until you reload or close the page.
3. For a new definition, complete both tabs. Select **Sign and publish** and confirm the public event in your NIP-07 signer. Repeat on the other tab if its address differs. A shared title such as *Lean 4* uses a single **EN + CZ** signature. The relay must allow kind `30818` for the publisher.
4. Sign revisions with the same account. NIP-54 uses the normalized title as the `d` tag. To rename a signed title that changes this address, save the draft, withdraw the old edition and publish the new one. Withdrawal sends a kind `5` request that other clients and relays may retain or ignore.

A verified Nostr edition takes precedence in its language. Withdrawal reveals the next available edition or the repository text. If a new term exists only on Nostr and just one language has arrived, that language is shown until the translation arrives. Publishing and committing remain separate actions.

Praxeum identifies its [NIP-54](https://github.com/nostr-protocol/nips/blob/master/54.md) entries by `t=ancap-brain` and `term-id`. Each includes the title, language, aliases, topic and question. A shared address keeps language-specific names and aliases as extra metadata. The wire text escapes Djot punctuation so the definition displays literally. The reader ignores invalid signatures, malformed entries, unknown questions and aliases that collide with other concepts.
