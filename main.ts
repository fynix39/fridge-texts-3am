// The Fridge Texts at 3AM — one line, texted by the fridge to its owner.
// Dry, slightly needy, and observant about what lingers on the middle shelf.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "That takeout box has been here longer than your last relationship. It's 3am. Let it go.";

// Gate self-check: the scorer wants 1–160 UTF-8 characters, not only
// whitespace. Fail loudly here rather than ship an invalid entry.
const chars = [...line].length;
if (chars < 1 || chars > 160 || line.trim().length === 0) {
  throw new Error(`entry line fails the gate: ${chars} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
