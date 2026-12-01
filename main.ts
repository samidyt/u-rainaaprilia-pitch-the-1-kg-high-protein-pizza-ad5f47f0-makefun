// Pitch the 1 kg High-Protein Pizza — make.fun entrypoint (Node 22 type-stripping).
// One-sitting pitch for a 1 kg pizza at ~140 g protein: yogurt-flour crust, passata,
// mozzarella, chicken breast, sweet peppers — 25 min at 220C in a home oven.
// Writes the pitch (gate: 1-600 chars UTF-8) to /output/entry.txt and prints it.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "One kilo of pizza, 140 grams of protein, zero compromise. The crust is the trick: 250 g Greek yogurt kneaded into 250 g self-raising flour — no yeast, no waiting, just a soft, chewy base that bakes golden in a home oven. Spread 150 g passata, scatter 150 g mozzarella, then 150 g sliced chicken breast and a handful of sweet peppers. Twenty-five minutes at 220°C and it comes out blistered, stretchy, properly filling. Yogurt, flour, mozzarella and chicken: roughly 140 g of protein in one kilo of pizza that still eats like a cheat meal. Bake it tonight — your macros will thank you.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });

function checkGate(text: string): string {
  const trimmed = text.trim();
  if (trimmed.length < 1 || trimmed.length > 600) {
    console.error(`gate fail: ${trimmed.length} chars (need 1-600)`);
    process.exit(1);
  }
  return trimmed;
}

const entry = checkGate(ENTRY);

writeFileSync(join(outDir, "entry.txt"), entry);
console.log(entry);
