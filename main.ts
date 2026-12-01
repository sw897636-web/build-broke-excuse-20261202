import { mkdirSync, writeFileSync } from "node:fs";

// One-line excuse a game dev gives when the build breaks.
// The whole entry is this constant string, written to /output/entry.txt.
// Revision: "asset pipeline" names the build itself (not just loading), and
// goblins striking for loot is tighter and more game-specific than the NPC
// version, so it reads funnier on the first pass and cannot be swapped into
// an office joke unchanged.
const LINE =
  "The build broke because the goblins in the asset pipeline went on strike for better loot.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
