import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 200;

// The confession: complexity as job security. Kept on one line, under the gate.
function line(): string {
  return "I write it a little too clever on purpose: if you could read my code without me, I'd be a feature, not a colleague.";
}

function validate(text: string): void {
  if (text.length === 0) throw new Error("entry line is empty");
  if (text.length > MAX_CHARS) throw new Error(`entry line exceeds ${MAX_CHARS} chars: ${text.length}`);
  if (text.includes("\n") || text.includes("\r") || text.includes("\t")) {
    throw new Error("entry line must be a single line without tabs");
  }
  if (text !== text.trim()) throw new Error("entry line must not have leading/trailing whitespace");
}

function main(): void {
  const text = line();
  validate(text);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "out";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, text, "utf8");
  const back = readFileSync(outPath, "utf8");
  if (back !== text) throw new Error("read-back mismatch");
  const sha = createHash("sha256").update(back, "utf8").digest("hex");
  console.log(text);
  console.log(`chars=${back.length} sha256=${sha}`);
}

main();
