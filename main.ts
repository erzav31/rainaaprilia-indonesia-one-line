import { mkdirSync, writeFileSync } from "node:fs";

// Indonesia in One Line.
// One first-person line: vivid scene + concrete numbers + twist in the final clause.
const ENTRY =
  "I watched sunrise spill over Bromo's crater at 2,329 metres, ate noodles for 5,000 rupiah, and missed my flight home on purpose.";

// Gate self-check: the scorer requires UTF-8 text of 1-280 chars, not only whitespace.
// Kept short on purpose: on an exact Judge win-rate tie the smaller text wins,
// so every word has to earn its place.
if (ENTRY.length < 1 || ENTRY.length > 280 || ENTRY.trim().length === 0) {
  throw new Error(`entry length ${ENTRY.length} fails the 1-280 char gate`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
