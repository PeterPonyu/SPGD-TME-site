import { writeFileSync } from "node:fs";
import { join } from "node:path";

writeFileSync(join(process.cwd(), "out", ".nojekyll"), "");
console.log("post-export: wrote out/.nojekyll");
