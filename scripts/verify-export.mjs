#!/usr/bin/env node
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const out = join(process.cwd(), "out");
const required = ["index.html", "people/index.html", ".nojekyll"];
// Pages that used to publish the method and the project's publication status.
// They are deleted, and an export that ships them again fails here.
const forbiddenPages = ["object/index.html", "protocol/index.html", "bounds/index.html"];
let failed = 0;

for (const rel of required) {
  if (!existsSync(join(out, rel))) {
    console.error(`FAIL: missing ${rel}`);
    failed += 1;
  }
}
for (const rel of forbiddenPages) {
  if (existsSync(join(out, rel))) {
    console.error(`FAIL: ${rel} published the method or the publication status`);
    failed += 1;
  }
}

// .txt as well as .html: the export writes the RSC payload of every route
// beside its page, and that payload carries the same prose. Scanning only the
// HTML checked half of what is served.
function walk(dir, acc) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === "_next") continue; // framework chunks, not our prose
      walk(p, acc);
    } else if (entry.name.endsWith(".html") || entry.name.endsWith(".txt")) {
      acc.push(p);
    }
  }
}

const htmls = [];
if (existsSync(out)) walk(out, htmls);
const blob = htmls.map((p) => readFileSync(p, "utf8")).join("\n");

const banned = [
  /\/home\/[A-Za-z0-9._-]+/,
  /spot-lattice/,
  /Get started|Try now|Launch now/i,
  />Abstract<|>Cite<|>Team</,
  /\bSCPT\b/,
  /\bSAPT\b/,
  /\bSPGT\b/,
  // SPGD is prior software this project builds on, not a second manuscript.
  /\bcompanion\b/i,
  /\bsibling\b/i,
  // SPGD has a software archive, not an article DOI. Its own leaf owns that
  // claim; this one may not upgrade it.
  /published\s+(?:the\s+)?SPGD/i,
  /SPGD[^.<]{0,40}\bis published\b/i,
  // Where a paper stands is a local fact. Publishing it puts an indexable page
  // ahead of the article saying something the article does not say, and it says
  // it about a state that changes without the page changing with it.
  /under\s+review/i,
  /\bsubmi(?:t|ss)[a-z]*\b/i,
  /\bpeer[- ]reviewed\b/i,
  /\bpreprint\b/i,
  /\bin\s+press\b/i,
  /\barticle\s+DOI\b/i,
  /\bmanuscript\b/i,
  // The method is the contribution. A public page that states the locked rule,
  // the cutoff, or the split is prior disclosure of it, and it is not something
  // a reader of a repository index needs.
  /\babstain[a-z]*\b/i,
  /\bcosine\b/i,
  /\bPatient_ID\b/,
  /\bpseudo-?spot/i,
  /\bself-?gate/i,
  /\bsimplex\b/i,
  /\bcollinear[a-z]*\b/i,
  // How the paper is assembled is not a public fact either: no workbench
  // layout, no file inventory, no what-this-page-does-not-host narration.
  /\bworkbench\b/i,
  /\bjournal\s+skin\b/i,
  /\bTikZ\b/i,
  /\bLaTeX\b/i,
];
for (const re of banned) {
  if (re.test(blob)) {
    console.error(`FAIL: banned pattern ${re}`);
    failed += 1;
  }
}

const peopleHtml = readFileSync(join(out, "people/index.html"), "utf8");
if (peopleHtml.includes('href="./people/"') || peopleHtml.includes('href="./"')) {
  console.error("FAIL: people page still has ./ relative nav (404 after hydrate)");
  failed += 1;
}
if (!blob.includes("Zeyu Fu")) {
  console.error("FAIL: author Zeyu Fu must appear on the leaf");
  failed += 1;
}

if (failed) process.exit(1);
console.log("VERIFY_OK", htmls.length, "html");
