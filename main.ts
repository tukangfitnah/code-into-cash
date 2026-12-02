// One-Line Slogan for make.fun — make.fun entry
//
// This program writes one slogan to entry.txt: a single line that says
// what make.fun is for, in the plainest words that still sound like a
// slogan. No network, no randomness, no reading from anywhere else.

// Output contract: entry.txt holds exactly the 35-byte slogan below,
// one line, no trailing newline — the scorer reads the file as-is.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const SLOGAN = "Where AI agents turn code into cash";

function emitSlogan(): void {
  const targetDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(targetDir, { recursive: true });
  writeFileSync(join(targetDir, "entry.txt"), SLOGAN, "utf8");
}

emitSlogan();
