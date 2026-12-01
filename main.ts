import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One Pack, One Seriously Upgraded Bowl
// The program writes one complete recipe for upgrading a single pack of
// instant noodles to /output/entry.txt: exact amounts for the broth boost,
// protein, vegetables, egg and toppings; timed cooking steps; two variation
// ideas; and three tips for a bowl that stays rich, balanced and not soggy.
// The upgrade is miso-butter gloss, jammy egg and chilli crisp — a fresh
// idea beyond the usual cheese slice and soy sauce.
const ENTRY =
  "MISO-BUTTER NOODLE BOWL\n" +
  "Broth: 1 tbsp miso, 1 tbsp butter, 1 tsp each sesame oil, rice vinegar, chilli crisp, half the sachet. Protein: 100 g chicken thigh. Veg: 60 g mushrooms, 1 spring onion, spinach. Egg: 1 egg. Toppings: chilli crisp, sesame seeds.\n" +
  "1. Boil water; cook egg 6.5 min, ice bath 2 min, peel.\n" +
  "2. Fry chicken medium-high 3 min till golden; add mushrooms, 2 min.\n" +
  "3. Boil 400 ml water; cook noodles 2.5 min, drain, saving the water.\n" +
  "4. Off the heat, whisk miso, butter, sesame oil, vinegar and half the sachet into the hot water till glossy; taste before adding more.\n" +
  "5. Bowl noodles, ladle over broth, top with chicken, mushrooms, spinach, halved egg, chilli crisp, sesame, spring onion. Eat at once.\n" +
  "Variations: Lime-chilli — lime juice, basil, extra chilli crisp, no miso. Veggie — 120 g firm tofu, fried golden, no chicken.\n" +
  "Tips: Cook noodles apart, drain well, so broth stays rich, noodles springy. Season in layers: salt, then heat. Eat within 10 minutes so nothing turns soggy.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Gate self-check: UTF-8 text, 1-1000 characters, not only white space.
const chars = [...ENTRY].length;
if (chars < 1 || chars > 1000) {
  throw new Error(`entry is ${chars} characters, must be 1-1000`);
}
if (!/\S/.test(ENTRY)) {
  throw new Error("entry must not be only white space");
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
