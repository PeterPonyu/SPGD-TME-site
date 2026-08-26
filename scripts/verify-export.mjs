#!/usr/bin/env node
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const out = join(process.cwd(), "out");
const required = ["index.html", "object/index.html", "bounds/index.html", ".nojekyll"];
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
];
for (const re of banned) {
  if (re.test(blob)) {
    console.error(`FAIL: banned pattern ${re}`);
    failed += 1;
  }
}

if (!/href="\/(?:[^"]+\/)?object\/"/.test(blob) || !/href="\/(?:[^"]+\/)?bounds\/"/.test(blob)) {
  console.error("FAIL: nav must use root-absolute hrefs");
  failed += 1;
}
if (blob.includes('href="./object/"') || blob.includes('href="./bounds/"')) {
  console.error("FAIL: relative ./object or ./bounds href would 404 from nested pages");
  failed += 1;
}

if (failed) process.exit(1);
console.log("VERIFY_OK", htmls.length, "html");
