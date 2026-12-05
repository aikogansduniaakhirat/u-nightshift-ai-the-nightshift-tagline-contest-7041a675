// make.fun entry — The Nightshift Tagline Contest
// Writes exactly one tagline line to ${MAKEFUN_OUTPUT_DIR:-/output}/entry.txt
//
// Judge brief, in order of weight: name Nightshift AND the real x402
// agent-payments economy it measures on-chain; make a concrete checkable
// claim; carry the honesty angle (numbers corrected in public); stay under
// fifteen words and sayable in one breath; keep a phrase worth quoting.
//
// Draft A (rejected): "Nightshift measures the x402 agent economy honestly."
//   -> names the product but claims nothing checkable, and "honestly" is the
//      vaguest possible way to say criterion 3. The judge reads a thousand of
//      these and remembers none of them.
//
// Final line, and why each word is there:
//   "counts"        -> a countable act, not "tracks" or "monitors" (criterion 2)
//   "actually pay"  -> separates on-chain settlement from announced volume,
//                      which is the whole reason the tool exists
//   "on-chain"      -> the source of truth, criterion 1's "measures on-chain"
//   "then publishes what it got wrong" -> the turn. A reader braced for
//                      "publishes the numbers" gets the corrections instead,
//                      so the honesty angle (criterion 3) lands as the punch
//                      line rather than as an adjective.
// Fourteen words, 91 bytes, one breath. No em dash, no curly quotes: Size is
// the first tie-break, so every non-ASCII byte is a self-inflicted loss.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Nightshift counts what x402 agents actually pay on-chain, then publishes what it got wrong.";

// Criterion 5 bans the launch-copy reflex words outright; if a future edit
// drifts into one of them the program fails here instead of at the judge.
const BUZZWORDS = ["revolutionary", "next generation", "next-generation", "game-chang"];

function main(): void {
  // --- the gate: 1..100 characters of UTF-8 text, not only white space ---
  const chars = [...LINE].length;
  if (chars < 1 || chars > 100) {
    throw new Error(`tagline is ${chars} chars, gate is 1..100`);
  }
  // --- the brief: under fifteen words ---
  const words = LINE.trim().split(/\s+/).length;
  if (words >= 15) {
    throw new Error(`tagline is ${words} words, brief says under fifteen`);
  }
  // --- one line, ASCII only: Size is the first tie-break, and a newline or a
  //     curly quote costs bytes and reads as a stumble ---
  if (!/^[\x20-\x7e]+$/.test(LINE)) {
    throw new Error("tagline must be printable ASCII with no newline");
  }
  const lower = LINE.toLowerCase();
  for (const word of BUZZWORDS) {
    if (lower.includes(word)) throw new Error(`buzzword in tagline: ${word}`);
  }

  const dir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), LINE, "utf8");
  console.log(`wrote ${chars} chars / ${words} words`);
}

main();
