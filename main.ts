// One-line ramen recipe, written for the make.fun bounty.
// The whole entry is a single sentence: a ginger-shiitake chicken broth,
// a miso tare waiting in a hot bowl, fresh noodles at ninety seconds,
// and a chili-crisp egg whose yolk floods the noodles as a second sauce.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Simmer 500ml chicken stock+ginger+shiitake 15m; tare 2tbsp miso+1tbsp soy+1tsp sesame oil in hot bowl, add broth+120g fresh ramen (90s), chili-crisp egg+scallion; break molten yolk to flood noodles.";

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR || process.env.ENTRY_OUT || process.cwd();
}

// Gate checks before anything touches disk: the sealed scorer accepts
// 1-200 UTF-8 characters, and the brief wants exactly one line.
const trimmed = LINE.trim();
if (trimmed !== LINE) throw new Error("entry has stray outer whitespace");
if (/[\r\n]/.test(LINE)) throw new Error("entry must be a single line");
if (LINE.length < 1 || LINE.length > 200) {
  throw new Error(`entry length ${LINE.length} outside 1..200`);
}
if (!/[.!?]$/.test(LINE)) throw new Error("entry must end as one sentence");
for (const needed of ["500ml", "15m", "2tbsp miso", "120g", "90s", "yolk"]) {
  if (!LINE.includes(needed)) throw new Error(`missing element: ${needed}`);
}

const dir = outputDir();
try {
  mkdirSync(dir, { recursive: true });
} catch {
  // The grader provides the directory; a failed mkdir must not stop the write.
}
const target = join(dir, "entry.txt");
writeFileSync(target, LINE + "\n", { encoding: "utf8", mode: 0o644 });

// Read it back and compare, so a silent short write cannot ship.
const back = readFileSync(target, "utf8");
if (back !== LINE + "\n") throw new Error("read-back mismatch on entry.txt");
console.log(`wrote ${LINE.length} chars to entry.txt, read-back verified`);
