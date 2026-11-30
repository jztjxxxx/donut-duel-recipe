// One-Kilo Cloud Donuts — a complete donut recipe for 1 kg of high-protein flour.
// Writes the recipe to /output/entry.txt and self-checks it fits the 1–1000
// character gate (UTF-8 text, not only whitespace).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `One-Kilo Cloud Donuts

Ingredients: high-protein bread flour 1000 g, instant dry yeast 14 g, sugar 120 g, salt 18 g, eggs 200 g (4 large), milk 420 g, butter 100 g.

Method: Whisk flour, yeast, sugar and salt. Add eggs and milk, mix to a dough, knead in the butter, then knead 12 minutes to a windowpane — strong flour needs full kneading for gluten. Cover, proof 60–75 minutes at 27°C until doubled. Punch down and rest 10 minutes. Roll 1.5 cm thick, cut rings, proof again 35 minutes — a gentle poke springs back slowly. Fry at 175°C, about 75 seconds a side, until deep golden. Drain on a wire rack.

Toppings: Vanilla glaze — whisk powdered sugar, milk and vanilla; dip while warm. Cinnamon sugar — roll hot donuts in cinnamon sugar.

Tips: (1) Keep oil at 175–180°C and never crowd the pot, for crisp, never greasy, donuts. (2) Give strong-flour dough its full proof time and trust the poke test, so rings rise fully. (3) Glaze while warm, store airtight — milk and eggs keep the crumb soft.`;

const outDir = "/output";
const outFile = join(outDir, "entry.txt");

const chars = [...RECIPE].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry.txt must be 1–1000 characters, got ${chars}`);
}
if (!RECIPE.trim()) {
  throw new Error("entry.txt must not be only whitespace");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, RECIPE, "utf8");
console.log(`Wrote ${outFile} (${chars} characters)`);
