#!/usr/bin/env node
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const out = join(process.cwd(), "out");
const required = [
  "index.html",
  "object/index.html",
  "people/index.html",
  "protocol/index.html",
  "bounds/index.html",
  ".nojekyll",
];
let failed = 0;

for (const rel of required) {
  if (!existsSync(join(out, rel))) {
    console.error(`FAIL: missing ${rel}`);
    failed += 1;
  }
}

function walk(dir, acc) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const p = join(dir, entry.name);
    if (entry.isDirectory()) walk(p, acc);
    else if (entry.name.endsWith(".html")) acc.push(p);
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
  // The submission presents this work as standalone: SPGD is prior software it
  // cites, not a second manuscript. A public page that outranks the article and
  // describes a relationship the paper does not claim is the cheapest
  // contradiction for a reviewer to find, so the words fail the build.
  /\bcompanion\b/i,
  /\bsibling\b/i,
  /under\s+review/i,
  // SPGD has a software archive, not an article DOI. Its own leaf owns that
  // claim; this one may not upgrade it.
  /published\s+(?:the\s+)?SPGD/i,
  /SPGD[^.<]{0,40}\bis published\b/i,
];
for (const re of banned) {
  if (re.test(blob)) {
    console.error(`FAIL: banned pattern ${re}`);
    failed += 1;
  }
}

const objectHtml = readFileSync(join(out, "object/index.html"), "utf8");
if (objectHtml.includes('href="./bounds/"') || objectHtml.includes('href="./object/"')) {
  console.error("FAIL: object page still has ./ relative nav (404 after hydrate)");
  failed += 1;
}
if (!blob.includes("Zeyu Fu")) {
  console.error("FAIL: author Zeyu Fu must appear on the leaf");
  failed += 1;
}

if (failed) process.exit(1);
console.log("VERIFY_OK", htmls.length, "html");
