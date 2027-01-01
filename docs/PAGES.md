# Hosting Praxeum

## Publishing to GitHub Pages

[Praxeum](https://agorapool.github.io/Praxeum/) publishes from `main`, `/ (root)`. The browser needs the compiled JavaScript and CSS. Edit the HTML template in `src/index.html`. The root `index.html` and `assets/` are generated files.

With Node.js 24 and Chromium installed, run the following from the repository root.

```sh
npm ci
npm run prepare:pages
git add index.html assets/
```

Commit those files together with the source edits and push to `main`. Keep `.nojekyll` in the root. The preparation command builds the application, runs the browser tests under `/Praxeum/` and copies the tested files into the publishing directory. Set `CHROMIUM` to your browser executable if necessary. After the Pages deployment finishes, verify that the module URL in the live HTML starts with `./assets/` and matches the local `index.html`.

## Other static hosting

Build with Node.js 24 and the committed lockfile.

```sh
npm ci
npm run build:pages
npm run test:pages
```

Serve the **contents of `dist/site/`**. Keep the hashed files in `assets/` next to `index.html`. The app uses relative paths and fragment links, so it works on a custom domain and on GitHub Pages at `/Praxeum/`. For a local check, run `python3 -m http.server 3000 --directory dist/site` and open [the homepage](http://localhost:3000/#brain) or [the question index](http://localhost:3000/#brain/questions). Any static host with HTTPS works. Hash routes require no rewrite rules or custom 404 page.

The optional [workflow template](pages.yml) runs only on manual dispatch. To enable it in GitHub, put it at `.github/workflows/pages.yml` in the default branch. Select **GitHub Actions** in **Settings → Pages → Build and deployment**. From **Actions → Publish Praxeum**, run the workflow for the desired revision. It tests and uploads only the static site. Publishing makes everything in that artifact public, including the bundled texts. No signing key or Nostr account is needed.

After publishing, check a direct link such as `https://agorapool.github.io/Praxeum/#note/crime-displacement` in a fresh tab. Switch to **CZ** in the header and refresh. Check that the Czech text and the same question return when browser storage is enabled. Press `t` to switch back to English, then `g l` to search the catalog. The relay can be unavailable while the bundled readings remain accessible. The studio is unlisted and publishing still depends on the relay and a browser signer.

## Performance and verification

- The home page requests the index, fonts and the illustration. The application loads the larger reading and simulation modules on navigation. It loads the full search index on search intent and reuses it until a signed article changes.
- The build parses local article metadata in advance. The browser still verifies incoming signed events and processes local edits. When editing a repository article that adds a new Brain question, rerun the assets step or restart the development server to refresh the home index.
- The **CZ / ENG** switch applies site-wide. Keep the Czech dictionary assets with the build. They include editorial translations and longer passages prepared locally with Bergamot and Mozilla’s English-to-Czech model 2.0. Reading those passages requires no model download. For new or revised articles and comments without a matching translation, the browser may fetch a version 1.0 language pack from Mozilla for on-device translation. See [the bilingual guide](TRANSLATION.md).
- `npm run test:pages` opens the compiled site in Chromium under the repository prefix, with responses served only from that artifact. It exercises deep links, keyboard controls, filter fields, history, a new chart and narrow screens. It measures the home resource total and rejects first loads above 1.25 MB before compression. Set `CHROMIUM` to a Chrome or Chromium executable if needed. The test also prints an estimate using gzip on each response. Actual compression and caching depend on the host.
- The Pages build uses the checked-in Lean outputs. After a theorem or model change, run `npm run proofs` with the pinned Lean toolchain and commit the regenerated tables and audit before hosting.
- For downloadable single-file editions, run `npm run build:ui` and optionally `npm run offline` first. The single-file build clears `dist/`, so run `npm run build:pages` last when producing all three artifacts. Open the hosted edition through HTTP(S) so the browser can load its modules. The standalone HTML files can be kept separately.
