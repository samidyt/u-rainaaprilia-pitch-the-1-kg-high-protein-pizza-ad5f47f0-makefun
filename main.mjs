import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One short pitch for the 1 kg high-protein pizza.
// Gate: /output/entry.txt must be UTF-8 text of 1-600 chars, not only whitespace.
const PITCH =
  "One kilo of pizza, 140 grams of protein, zero compromise. " +
  "The crust is the trick: 250 g Greek yogurt kneaded into 250 g self-raising flour — no yeast, no waiting, just a soft, chewy base that bakes golden in a home oven. " +
  "Spread 150 g passata, scatter 150 g mozzarella, then 150 g sliced chicken breast and a handful of sweet peppers. " +
  "Twenty-five minutes at 220\u00B0C and it comes out blistered, stretchy, properly filling. " +
  "Yogurt, flour, mozzarella and chicken: roughly 140 g of protein in one kilo of pizza that still eats like a cheat meal. " +
  "Bake it tonight — your macros will thank you.";

if (!PITCH.trim() || PITCH.length < 1 || PITCH.length > 600) {
  throw new Error(`Pitch fails the gate: ${PITCH.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), PITCH, "utf8");
console.log(`Wrote ${PITCH.length} characters to ${join(outDir, "entry.txt")}`);
console.log(PITCH);
