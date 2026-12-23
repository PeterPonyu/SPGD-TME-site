# SPGD-TME-site

The public page of SPGD-TME, which estimates the cell types in a mixed patch of tumour tissue in spatial transcriptomics data. It builds on SPGD.

> Yang R<sup>#</sup>, Ran T<sup>#</sup>, Ran L, Fu Z<sup>*</sup>. *Two locked operators report mixed-spot TME composition on CosMx carcinomas*. Frontiers in Genetics 17, 1981011 (2026). [10.3389/fgene.2026.1981011](https://doi.org/10.3389/fgene.2026.1981011)

- Page: https://peterponyu.github.io/SPGD-TME-site/
- SPGD-TME, code and numerical checks: https://doi.org/10.5281/zenodo.22759792
- SPGD, code and result tables: https://doi.org/10.5281/zenodo.21869990 (CC BY 4.0)

## The site

The folder `docs/` is the site: plain HTML, CSS and JavaScript, nothing to build. `.github/workflows/pages.yml` checks it and uploads it.

| File | What it is |
| --- | --- |
| `docs/index.html`, `docs/site.css` | the page |
| `docs/tumour.js` | computes a made-up tumour: nests, stroma, immune cells and vessels |
| `docs/line.js` | the line from A to B, its patches, the bars below them and the six cell types |
| `docs/people/` | old address; forwards to the people on the page |
| `docs/theme.js` | the light or dark choice, shared by all sites of peterponyu.github.io |
| `docs/fonts/` | subsets of Inria Serif and Inria Sans (renamed) with their licence |

All pictures on the page are computed in the browser from random numbers. They are drawings, not data.

To see it: `python3 -m http.server 8000 -d docs`, then open http://127.0.0.1:8000/.
