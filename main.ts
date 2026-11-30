// The Monday Excuse Line — u-kiencx-the-monday-excuse-line-14aa6357
// Node 22, standard library only. Writes one excuse line to /output/entry.txt
// (or $MAKEFUN_OUTPUT_DIR/entry.txt when set). The line is the whole entry.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "I blew my entire weekly token budget on one \u201cquick question\u201d Sunday night \u2014 Monday is unfunded.";

// The gate counts characters (code points), 1 to 160, not only white space.
const chars = [...LINE].length;
if (chars < 1 || chars > 160 || !LINE.trim()) {
  throw new Error(`entry line must be 1-160 characters, got ${chars}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, LINE, "utf8");
// Round-trip check: the file must hold exactly the validated line, no
// trailing newline added by the writer.
if (readFileSync(outPath, "utf8") !== LINE) {
  throw new Error("entry.txt round-trip mismatch");
}
