// Revision after running/checking the entry: 158/160 chars printed and written to /output/entry.txt, kept.
// Winner picked from 8 candidates after pairwise ranking on specificity, twist, numbers, scene, memorability, voice.
// Cap check: 160 characters counted by Unicode code point; all numbers and ratios stay inside the single line.
// Patty beat: "85g 80/20 beef" gives the exact weight and fat ratio, then "smashed 2 min/side on 230°C flat-top" gives the crust technique.
// Cheese beat: "cheese on flip" melts a single American slice over the hot patty without a separate step or a broiler.
// Bun beat: "bun toasted 20s cut-side down" is the classic fast-food move that keeps the split bun from going soggy.
// Topping beat: "8g onion, 2 pickles" gives exact fast-food amounts — fine diced onion and two dill slices, nothing leafy.
// Sauce beat: "12g ketchup:mustard 3:1" pins the classic tangy ratio and total weight so the burger is not dry or dripping.
// Finish beat: "wrap 1 min" steams the bun and cheese together like a wrapped takeaway burger; total time is under 6 minutes.
// Why it beat the 90 g / 2 min-per-side draft: it ran over 160 characters and the 3:1 sauce ratio was missing.
// Why it beat the "1 tsp dried onion" draft: teaspoons are vague, and "wrap 1 min" plus a 3:1 sauce gave more classic fast-food detail.
// Why it beat the 100 g / 3:1 draft: 100 g was too thick for a smashed fast-food patty and it lacked the 20s toast time.
// Output: /output/entry.txt containing the single line plus trailing newline; logs length/cap and the line.
import { mkdirSync, writeFileSync } from "node:fs";
const text = "85g 80/20 beef, smashed 2 min/side on 230°C flat-top, cheese on flip, bun toasted 20s cut-side down, 8g onion, 2 pickles, 12g ketchup:mustard 3:1, wrap 1 min.";
const CAP = 160;
if ([...text].length > CAP) throw new Error(`Entry too long: ${[...text].length}/${CAP}`);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n");
console.log(`${[...text].length}/${CAP}`, text);
