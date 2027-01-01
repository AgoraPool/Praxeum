# Hosting Praxeum

## Publishing to GitHub Pages

[Edit or add an article on GitHub](../content/README.md#edit-in-github) and commit to `main`. GitHub builds and deploys [Praxeum](https://agorapool.github.io/Praxeum/) automatically. You need no local tools, signing key or Nostr account. All bundled articles are public. A signed Nostr edition takes precedence over a bundled article with the same slug.

The [Publish Praxeum workflow](../.github/workflows/pages.yml) runs on every push to `main`, including changes made in GitHub's editor and merged pull requests. It installs the locked dependencies, validates articles, checks types, builds the site and tests it in Chrome at the `/Praxeum/` path. Only a passing build can deploy `dist/site/`. When edits arrive rapidly, GitHub can replace a queued run with the newest one. The workflow checks that the commit is still current before deploying.

### Check a deployment

- Open [Actions → Publish Praxeum](https://github.com/AgoraPool/Praxeum/actions/workflows/pages.yml) and select the run for your commit. The live [revision.txt](https://agorapool.github.io/Praxeum/revision.txt) identifies the source commit deployed by this workflow.
- If validation fails, open the failed step, fix the file and commit again. To retry the current version without editing anything, choose **Run workflow** on `main`.
- Leave the generated `index.html` and `assets/` alone. The HTML template lives in `src/index.html`.

### Pages settings

The workflow supports **Settings → Pages → Build and deployment → Source → GitHub Actions**. With this setting, only the workflow publishes the site.

If Pages is configured to serve the root of `main`, GitHub also runs a branch publisher on each push. The workflow waits for that publisher before deploying. When the site changes, the workflow uses GitHub's built-in token to commit `index.html`, `assets/` and `revision.txt` to `main`. This keeps the previous working build available while the next edit is checked. GitHub may publish this branch copy again. The bot commit does not restart **Publish Praxeum**. Keep `.nojekyll` in the root in this mode. Switching the source to **GitHub Actions** automatically disables this extra step.

## Other static hosting

Build with Node.js 24 and the committed lockfile.

```sh
npm ci
npm run build:pages
npm run test:pages
```

Serve the **contents of `dist/site/`**. Keep the hashed files in `assets/` next to `index.html`. The app uses relative paths and fragment links, so it works on a custom domain and on GitHub Pages at `/Praxeum/`. For a local check, run `python3 -m http.server 3000 --directory dist/site` and open [the homepage](http://localhost:3000/#brain) or [the question index](http://localhost:3000/#brain/questions). Any static host with HTTPS works. Hash routes require no rewrite rules or custom 404 page.

After publishing, check a direct link such as `https://agorapool.github.io/Praxeum/#note/crime-displacement` in a fresh tab. Switch to **CZ** in the header and refresh. Check that the Czech text and the same question return when browser storage is enabled. Press `t` to switch back to English, then `g l` to search the catalog. The relay can be unavailable while the bundled readings remain accessible. The studio is unlisted and publishing still depends on the relay and a browser signer.

## Performance and verification

- The home page requests the index, fonts and the illustration. The application loads the larger reading and simulation modules on navigation. It loads the full search index on search intent and reuses it until a signed article changes.
- The build parses local article metadata in advance. The browser still verifies incoming signed events and processes local edits. When editing a repository article that adds a new Brain question, rerun the assets step or restart the development server to refresh the home index.
- The **CZ / ENG** switch applies site-wide. Keep the Czech dictionary assets with the build. They include editorial translations and longer passages prepared locally with Bergamot and Mozilla’s English-to-Czech model 2.0. Reading those passages requires no model download. For new or revised articles and comments without a matching translation, the browser may fetch a version 1.0 language pack from Mozilla for on-device translation. See [the bilingual guide](TRANSLATION.md).
- `npm run test:pages` opens the compiled site in Chromium under the repository prefix, with responses served only from that artifact. It exercises deep links, keyboard controls, filter fields, history, a new chart and narrow screens. It measures the home resource total and rejects first loads above 1.25 MB before compression. Set `CHROMIUM` to a Chrome or Chromium executable if needed. The test also prints an estimate using gzip on each response. Actual compression and caching depend on the host.
- The Pages build uses the checked-in Lean outputs. After a theorem or model change, run `npm run proofs` with the pinned Lean toolchain and commit the regenerated tables and audit before hosting.
- For downloadable single-file editions, run `npm run build:ui` and optionally `npm run offline` first. The single-file build clears `dist/`, so run `npm run build:pages` last when producing all three artifacts. Open the hosted edition through HTTP(S) so the browser can load its modules. The standalone HTML files can be kept separately.
