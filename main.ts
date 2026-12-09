// One Instant Noodle Pack, One Genius Upgrade — make.fun entry.
// Writes the single upgrade sentence to entry.txt in the directory given
// by MAKEFUN_OUTPUT_DIR (default: /output).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One upgrade, described once. The sentence never changes between runs,
// so the file this program writes is identical every time.
const UPGRADE =
  "Crack in an egg, a slice of cheese and butter, finish with chili crisp: the yolk melts into the broth and turns plain packet noodles into a rich, glossy, restaurant-worthy bowl.";

function resolveOutDir(): string {
  const dir = process.env.MAKEFUN_OUTPUT_DIR;
  return dir && dir.length > 0 ? dir : "/output";
}

function main(): void {
  const dir = resolveOutDir();
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), UPGRADE + "\n", "utf8");
}

main();
