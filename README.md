# SPGD-TME-site

Public site leaf for SPGD-TME: cell-type composition of mixed spots in spatial
transcriptomics of tumour tissue.

- Live: https://peterponyu.github.io/SPGD-TME-site/
- Repository: https://github.com/PeterPonyu/SPGD-TME-site
- SPGD software archive: https://doi.org/10.5281/zenodo.21869990

## Scope

This repository is code. It holds the source of a two-page static site and
nothing else.

## What is deployed

A static HTML export of a Next.js app. No server, no database, no API: GitHub
Pages serves the exported directory as files. Two routes:

| Route | Page |
| --- | --- |
| `/` | What the project is, and the archive of the estimator it builds on |
| `/people/` | Who works on it, their unit, and their ORCID |

## Repository layout

```
src/app/                     one directory per route, plus layout.tsx and globals.css
src/app/site-nav.tsx         the nav shared by both routes
src/lib/site.ts              every string that names the project, the URLs, and the people
scripts/post-export.mjs      writes .nojekyll so Pages serves _next/
scripts/verify-export.mjs    checks the export
.github/workflows/pages.yml  builds on push to main and deploys to Pages
```

`src/lib/site.ts` is the single place where the project is named, so the two
routes cannot drift apart.

## Build and verify locally

```bash
NEXT_PUBLIC_BASE_PATH=/SPGD-TME-site npm ci && npm run build && npm run verify
```

CI does not hard-code that path; it reads the repository name, so renaming the
repository moves the Pages URL and the export's base path together.

`npm run build` writes `out/`. `npm run verify` checks the exported pages.

CI runs the same three commands, so a push that fails verification does not
deploy.
