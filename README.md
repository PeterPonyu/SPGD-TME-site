# SPGD-TME-site

Public site leaf for SPGD-TME: cell-type composition of mixed spots in spatial
transcriptomics of tumour tissue.

- Live: https://peterponyu.github.io/SPGD-TME-site/
- Repository: https://github.com/PeterPonyu/SPGD-TME-site
- SPGD software archive: https://doi.org/10.5281/zenodo.21869991

## Scope

This repository is code. It holds the source of a two-page static site and
nothing else.

Where the work stands — whether anything is written, submitted, in review, or
out — is a local fact and is not published here. A page that carries it is an
indexable statement about a state that changes without the page changing with
it, and it is not something a reader of a repository index needs.

The method is not published here either. No rule, no cutoff, no split, no
figure, no numeric result, no locked constant, no materials table, no hash, no
`.tex` source, no R or TikZ workflow, and no PDF. `npm run verify` fails the
build on the vocabulary of all of these, so it cannot come back by an edit that
looked harmless.

## What is deployed

A static HTML export of a Next.js app. No server, no database, no API: GitHub
Pages serves the exported directory as files. Two routes:

| Route | Page |
| --- | --- |
| `/` | What the project is, and the archive of the estimator it builds on |
| `/people/` | Who works on it, their unit, and their ORCID |

Three earlier routes (`/object/`, `/protocol/`, `/bounds/`) stated the method
and the publication status. They are deleted, and `npm run verify` fails if an
export ships them again.

## Repository layout

```
src/app/                     one directory per route, plus layout.tsx and globals.css
src/app/site-nav.tsx         the nav shared by both routes
src/lib/site.ts              every string that names the project, the URLs, and the people
scripts/post-export.mjs      writes .nojekyll so Pages serves _next/
scripts/verify-export.mjs    fails the build on a leak or an over-claim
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

`npm run build` writes `out/`. `npm run verify` then reads every exported HTML
file and exits nonzero on any of the following, each of which has reached a
public page here before:

- a local absolute path such as `/home/<user>/...`
- the shared gateway chrome identifier, which would mean this leaf stopped
  being its own site
- a product headline (`Get started`, `Try now`, `Launch now`) or journal
  furniture (`Abstract`, `Cite`, `Team`)
- a retired mark for this project (`SCPT`, `SAPT`, `SPGT`)
- `companion` or `sibling`, which describe a relationship this project does not
  have with SPGD
- the word *published* attached to SPGD, which its own leaf is responsible for
- publication status of any kind, or the vocabulary of the method and of how
  the writing is assembled
- a missing author line

CI runs the same three commands, so a push that fails verification does not
deploy.
