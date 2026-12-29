// Swap every adjacent pair of characters on each line.
// A character is a Unicode code point, so each line is spread
// into code points first; that keeps emoji and other astral
// characters whole instead of tearing surrogate halves apart.
// Pairs restart at every line, an odd last character stays,
// and empty lines stay empty. The text ends with one LF, so
// splitting and rejoining on LF preserves the line structure
// and the final newline exactly.

import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

const inputName = readdirSync("/input").filter((name) => name.endsWith(".in")).sort()[0];
const text = readFileSync("/input/" + inputName, "utf8");

const swappedLines = text.split("\n").map((line) => {
  const chars = [...line];
  for (let i = 0; i + 1 < chars.length; i += 2) {
    const held = chars[i];
    chars[i] = chars[i + 1];
    chars[i + 1] = held;
  }
  return chars.join("");
});

mkdirSync("/output", { recursive: true });
const outputName = inputName.slice(0, -3) + ".out";
writeFileSync("/output/" + outputName, swappedLines.join("\n"), "utf8");

// Revision: code-point spread rechecked on an emoji line;
// astral characters swap whole, never as surrogate halves.
// Second look: empty lines pass through the split untouched.
