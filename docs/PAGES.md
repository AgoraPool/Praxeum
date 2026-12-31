# Hosting Praxeum

## Static hosting

Build with Node.js 24 and the committed lockfile.

```sh
npm ci
npm run build:pages
npm run test:pages
```

Serve the **contents of `dist/site/`**. Keep the hashed files in `assets/` next to `index.html`. The app uses relative paths and fragment links, so it works on a custom domain and on GitHub Pages at `/AncapBrain/`. For a local check, run `python3 -m http.server 3000 --directory dist/site` and open [the homepage](http://localhost:3000/#brain) or [the question index](http://localhost:3000/#brain/questions). Any static host with HTTPS works. Hash routes require no rewrite rules or custom 404 page.

The optional [workflow template](pages.yml) runs only on manual dispatch. To enable it in GitHub, put it at `.github/workflows/pages.yml` in the default branch. Select **GitHub Actions** in **Settings → Pages → Build and deployment**. From **Actions → Publish Praxeum**, run the workflow for the desired revision. It tests and uploads only the static site. Publishing makes everything in that artifact public, including the bundled texts. No signing key or Nostr account is needed.

After publishing, check a direct link such as `https://agorapool.github.io/AncapBrain/#note/crime-displacement` in a fresh tab. Refresh it, press `g l` for the bilingual library and try a search. The relay can be unavailable while the bundled readings remain accessible. The studio is unlisted and publishing still depends on the relay and a browser signer.

## Performance and verification

- The home page requests the index, fonts and the illustration. The application loads the larger reading and simulation modules on navigation. It loads the full search index on search intent and reuses it until a signed article changes.
- The build parses local article metadata in advance. The browser still verifies incoming signed events and processes local edits. When editing a repository article that adds a new Brain question, rerun the assets step or restart the development server to refresh the home index.
- Translation code and model weights load on demand. A reader can use the built-in Czech answers and reading guides without fetching the language packs. See [the translation guide](TRANSLATION.md).
- `npm run test:pages` opens the compiled site in Chromium under the repository prefix, with responses served only from that artifact. It exercises deep links, keyboard controls, filter fields, history, a new chart and narrow screens. It measures the home resource total and rejects first loads above 1.25 MB before compression. Set `CHROMIUM` to a Chrome or Chromium executable if needed. The test also prints an estimate using gzip on each response. Actual compression and caching depend on the host.
- The Pages build uses the checked-in Lean outputs. After a theorem or model change, run `npm run proofs` with the pinned Lean toolchain and commit the regenerated tables and audit before hosting.
- For downloadable single-file editions, run `npm run build:ui` and optionally `npm run offline` first. The single-file build clears `dist/`, so run `npm run build:pages` last when producing all three artifacts. Open the hosted edition through HTTP(S) so the browser can load its modules. The standalone HTML files can be kept separately.
