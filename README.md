# Oestromania

The public docs and browser-example site for Loam + Logos.

- Site: https://mederosdigital.github.io/oestromania/
- Documentation: https://mederosdigital.github.io/oestromania/docs/
- Wasm gallery: https://mederosdigital.github.io/oestromania/examples/

All demos are **Wasm-only**. JavaScript/TypeScript handles loading, input, and rendering; simulation runs in Wasm. Ordinary examples show code once they run live in-browser. **Easel → Theoframe is the sole live-demo-only exception**: no code view, source download, or source maps.

This repository is a publishing surface. It contains curated public documentation and an imported production gallery, not the private engine checkout or its scratch files.

## Preview and check

```sh
python3 scripts/check-site.py
python3 -m http.server 8080 --directory site
```

Open http://127.0.0.1:8080/. All internal paths work both locally and under the `/oestromania/` Pages prefix.

## Update the gallery

Build and validate the gallery in its source project first. Then import only its generated distribution:

```sh
python3 scripts/import-gallery.py /path/to/loam/web/dist --dry-run
python3 scripts/import-gallery.py /path/to/loam/web/dist
python3 scripts/check-site.py
git diff --stat
```

The importer accepts built assets and refuses source files, source maps, hidden files, symlinks, local filesystem paths, and credential-like strings. Cycle allows only the canonical clean road bicycle, its metadata, recovered mount targets, and two exact-path credit/license notices; model weights, source human meshes, rejected drafts, and private inference arrays are refused. Theoframe has a strict per-file allowlist: generated Wasm/loading glue, build metadata, and required license notices only. It never reads upstream source or separate scan assets. `site/examples/_snapshot.json` records imported files, sizes, and SHA-256 integrity fingerprints.

The importer also points the gallery’s project link to this public documentation and adds a small return link to the docs. The existing snapshot is replaced only if it contains its import manifest.

## Publish

Push `main`, or run **Deploy Pages** manually. The workflow validates the static site, uploads only `site/`, and deploys through GitHub Pages. It has no engine-source credentials, dependency builds, or access to local files. The repository uses Pages’ GitHub Actions build mode.

To update documentation, edit the HTML in `site/docs/` and shared CSS in `site/assets/site.css`. Keep claims tied to what actually runs. Planned examples get neither a live button nor code.

## Distribution

Original project code and site materials remain under the owner’s terms; this repository does not grant an open-source license to private Loam/Logos implementations. Third-party software and bundled Easel materials retain their own notices. Theoframe’s required license notices are included alongside its public runtime bundle.
