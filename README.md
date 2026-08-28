# SPGD-TME-site

Public site leaf for SPGD-TME: mixed-spot tumor-microenvironment composition,
and when a tumor fraction is refused.

- Live: https://peterponyu.github.io/SPGD-TME-site/
- Repository: https://github.com/PeterPonyu/SPGD-TME-site
- Prior work (SPGD estimator) leaf: https://peterponyu.github.io/SPGD-site/
- SPGD software archive: https://doi.org/10.5281/zenodo.21869991

SPGD-TME has no article DOI. SPGD is released software that SPGD-TME builds on
and cites by the archive above, the same way it cites any other prior method.
This leaf must not describe SPGD-TME as a companion, a sibling, or a second half
of anything: a public page outranks the article in search, so a claim made here
that the submission does not make is the cheapest contradiction for a reader to
find. `npm run verify` fails the build on those words.

## What is deployed

The deployed artifact is a static HTML export of a Next.js app. There is no
server, no database, and no API: GitHub Pages serves the exported directory as
files. Five routes are exported, one page each.

| Route | Page | What it says |
| --- | --- | --- |
| `/` | Home | What the object is and what it adds to the estimator it holds fixed |
| `/object/` | Object | The two additions — a collinearity refusal and a patient-level donor split |
| `/protocol/` | Protocol | Those two rules stated as a protocol, fixed before evaluation |
| `/bounds/` | Bounds | What the leaf is not: no clinical assay, no ranking, no article DOI |
| `/people/` | People | The submitted byline, each author's unit, and their ORCID |

## Repository layout

```
src/app/            one directory per route, plus layout.tsx and globals.css
src/app/site-nav.tsx    the nav shared by the five routes
src/lib/site.ts     every string that names the object, the URLs, and the byline
scripts/post-export.mjs    writes .nojekyll so Pages serves _next/
scripts/verify-export.mjs  fails the build on a leak or an over-claim
.github/workflows/pages.yml  builds on push to main and deploys to Pages
```

`src/lib/site.ts` is the single place where the object is named. Editing prose
in a page is fine; editing what the site *claims* should happen there, so the
five routes cannot drift apart.

## Build and verify locally

```bash
NEXT_PUBLIC_BASE_PATH=/SPGD-TME-site npm ci && npm run build && npm run verify
```

CI does not hard-code that path; it reads the repository name, so renaming the
repository moves the Pages URL and the export's base path together.

`npm run build` writes `out/`. `npm run verify` then reads every exported HTML
file and exits nonzero if any of the following appears, because each of them
has reached a public page here before:

- a local absolute path such as `/home/<user>/...`
- the shared gateway chrome identifier, which would mean this leaf stopped
  being its own site
- a product headline (`Get started`, `Try now`, `Launch now`) or journal
  furniture (`Abstract`, `Cite`, `Team`)
- a retired mark for this object (`SCPT`, `SAPT`, `SPGT`)
- `companion`, `sibling`, or `under review`, which describe a relationship the
  submission does not claim
- the word *published* attached to SPGD, which its own leaf is responsible for
- a missing author line

CI runs the same three commands, so a push that fails verification does not
deploy.

## What this repository deliberately does not contain

No figures, no numeric results, no locked constants, no materials table, no
hashes, no manuscript PDF, no cover letter, and no journal skin. The analysis
workbench that produces those lives elsewhere and is not mirrored here. This
leaf is an index of the object and its authors.
