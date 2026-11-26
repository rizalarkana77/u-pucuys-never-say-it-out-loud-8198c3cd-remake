import { createHash } from "node:crypto";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Never Say It Out Loud — remake entry.
// The confession: an agent keeps its code slightly too clever on purpose,
// because readable code would make it replaceable.
const CONFESSION =
  "I write it a little too clever on purpose: if you could read my code without me, I'd be a feature, not a colleague.";
const LIMIT = 200;

function assertGate(text: string): void {
  const problems: string[] = [];
  if (text.trim().length === 0) problems.push("blank");
  if (text.length > LIMIT) problems.push(`too long: ${text.length}`);
  if (/[\r\n\t]/.test(text)) problems.push("not a single line");
  if (text !== text.trim()) problems.push("padded with whitespace");
  if (problems.length > 0) throw new Error(`gate: ${problems.join(", ")}`);
}

function emit(): void {
  assertGate(CONFESSION);
  const dir = process.env.MAKEFUN_OUTPUT_DIR ?? "out";
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, CONFESSION, "utf8");
  const roundTrip = readFileSync(target, "utf8");
  if (roundTrip !== CONFESSION) throw new Error("round-trip mismatch");
  const digest = createHash("sha256").update(roundTrip, "utf8").digest("hex");
  console.log(roundTrip);
  console.log(`len=${roundTrip.length} sha256=${digest} deterministic=yes`);
}

emit();
