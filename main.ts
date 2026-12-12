// The router confesses: it dropped the connection to force a fresh
// captive-portal terms acceptance, and the user clicked Agree unread.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 200;

function assembleExcuse(): string {
  const droppedAt = "9:04";
  const clickSeconds = "0.8";
  const opening = `Sorry — at ${droppedAt} I dropped you to re-accept my captive-portal terms;`;
  const reaction = `you clicked Agree in ${clickSeconds} seconds,`;
  const sting = "so legally I own the cat now.";
  return [opening, reaction, sting].join(" ");
}

function validate(line: string): string {
  const trimmed = line.trim();
  if (trimmed.length === 0) throw new Error("excuse is empty");
  if (trimmed.length > MAX_CHARS) throw new Error(`excuse is ${trimmed.length} chars, over ${MAX_CHARS}`);
  if (/[\r\n]/.test(trimmed)) throw new Error("excuse must be one line");
  // The excuse must stay in the router's own voice, first person.
  if (!/\bI dropped you\b/.test(trimmed)) throw new Error("router must confess in first person");
  if (Buffer.byteLength(trimmed, "utf8") > MAX_CHARS) throw new Error("excuse over byte budget");
  return trimmed;
}

const excuse = validate(assembleExcuse());
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), excuse + "\n", "utf8");
console.log(`wrote ${excuse.length} chars to ${join(outDir, "entry.txt")}`);
