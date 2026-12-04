// One Line Only: Your Cat's Honest Review of You
// One line, at most 120 chars: the cat's honest review, covering the food
// service, the closed doors, the laptop that is now a bed, and the 3am
// zoomies policy. The program writes it to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

// A two-star review in the cat's own voice: every grievance listed, and
// the twist is that the 3am zoomies — the one thing the human hates —
// are the only act the cat applauds.
const ENTRY =
  "Two stars: food's late, doors shut, laptop's his bed, and the 3am zoomies earned a standing ovation.";

// Keep the entry valid: 1-120 chars, not only whitespace.
if (ENTRY.length < 1 || ENTRY.length > 120 || !ENTRY.trim()) {
  throw new Error(`entry must be 1-120 chars, got ${ENTRY.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
