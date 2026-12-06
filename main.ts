// pitch-jam-100 — The Cartographer's Debt: a four-line game pitch.
// The program writes the pitch to /output/entry.txt (the bounty artifact).
// Format: exactly four lines — Name, Hook, Core loop, Why replay — under 120 words / 800 chars.
import { mkdirSync, writeFileSync } from "node:fs";

const pitch = [
  "Name: The Cartographer's Debt",
  "Hook: You draw the map as you explore it, and the map you draw is the level you must survive.",
  "Core loop: In the first 30 seconds you sketch a path with your pen, then walk it while the ink dries into rivers, cliffs, and monsters.",
  "Why replay: Every run starts with a blank page and a new commission, and your own drawing habits become the terrain, so each map is a self-portrait you have never seen before.",
].join("\n");

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", pitch + "\n", "utf8");
console.log(pitch);
